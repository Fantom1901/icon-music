import type { MockRow } from "./mock-db";

export interface ParsedListQuery {
  start: number;
  end?: number;
  sort?: string;
  order: "asc" | "desc";
  q?: string;
  filters: Array<{ field: string; op: "eq" | "gte" | "lte"; value: string }>;
}

const RESERVED = new Set(["_start", "_end", "_sort", "_order", "q"]);

export function parseListQuery(searchParams: URLSearchParams): ParsedListQuery {
  const filters: ParsedListQuery["filters"] = [];

  searchParams.forEach((value, key) => {
    if (RESERVED.has(key)) {
      return;
    }

    const op = key.endsWith("_gte")
      ? "gte"
      : key.endsWith("_lte")
        ? "lte"
        : "eq";
    const field = op === "eq" ? key : key.replace(/_(gte|lte)$/, "");

    filters.push({ field, op, value });
  });

  return {
    start: Number(searchParams.get("_start") ?? 0),
    end: searchParams.has("_end")
      ? Number(searchParams.get("_end"))
      : undefined,
    sort: searchParams.get("_sort") ?? undefined,
    order: searchParams.get("_order") === "desc" ? "desc" : "asc",
    q: searchParams.get("q") ?? undefined,
    filters,
  };
}

function compare(a: unknown, b: unknown): number {
  const na = Number(a);
  const nb = Number(b);

  if (!Number.isNaN(na) && !Number.isNaN(nb)) {
    return na - nb;
  }

  return String(a).localeCompare(String(b), "ru");
}

function matchFilter(row: MockRow, filter: ParsedListQuery["filters"][number]): boolean {
  const value = row[filter.field];

  if (filter.op === "eq") {
    if (Array.isArray(value)) {
      return value.some((item) => String(item) === filter.value);
    }

    return String(value ?? "") === filter.value;
  }

  const rowValue = value ?? "";
  const result = compare(rowValue, filter.value);

  return filter.op === "gte" ? result >= 0 : result <= 0;
}

function matchQuery(row: MockRow, q: string): boolean {
  const needle = q.toLowerCase();

  return Object.values(row).some((value) =>
    Array.isArray(value)
      ? value.some((item) => String(item).toLowerCase().includes(needle))
      : String(value ?? "").toLowerCase().includes(needle)
  );
}

export function applyListQuery(
  rows: MockRow[],
  query: ParsedListQuery
): { rows: MockRow[]; total: number } {
  let result = rows;

  if (query.filters.length > 0) {
    result = result.filter((row) =>
      query.filters.every((filter) => matchFilter(row, filter))
    );
  }

  if (query.q) {
    result = result.filter((row) => matchQuery(row, query.q as string));
  }

  const total = result.length;

  if (query.sort) {
    const { sort, order } = query;
    result = [...result].sort((a, b) => {
      const cmp = compare(a[sort], b[sort]);

      return order === "desc" ? -cmp : cmp;
    });
  }

  const end = query.end ?? query.start + 25;
  result = result.slice(query.start, end);

  return { rows: result, total };
}
