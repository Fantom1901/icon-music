import { NextResponse } from "next/server";

import {
  createResource,
  isResource,
  listResource,
} from "@/server/mock-db";
import { applyListQuery, parseListQuery } from "@/server/query";

interface RouteContext {
  params: Promise<{ resource: string }>;
}

function notFound(resource: string): NextResponse {
  return NextResponse.json(
    {
      statusCode: 404,
      error: "Not Found",
      message: `Unknown resource: ${resource}`,
    },
    { status: 404 }
  );
}

export async function GET(
  request: Request,
  { params }: RouteContext
): Promise<NextResponse> {
  const { resource } = await params;

  if (!isResource(resource)) {
    return notFound(resource);
  }

  const query = parseListQuery(new URL(request.url).searchParams);
  const { rows, total } = applyListQuery(listResource(resource), query);

  return NextResponse.json(rows, {
    headers: {
      "X-Total-Count": String(total),
      "Access-Control-Expose-Headers": "X-Total-Count",
    },
  });
}

export async function POST(
  request: Request,
  { params }: RouteContext
): Promise<NextResponse> {
  const { resource } = await params;

  if (!isResource(resource)) {
    return notFound(resource);
  }

  const body = (await request.json()) as Record<string, unknown>;

  return NextResponse.json(createResource(resource, body), { status: 201 });
}
