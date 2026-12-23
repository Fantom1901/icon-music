import { NextResponse } from "next/server";

import { isContentResource, isSubmissionResource } from "@/server/access";
import { isAdminRequest } from "@/server/auth";
import { createResource, isResource, listResource } from "@/server/mock-db";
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

function unauthorized(): NextResponse {
  return NextResponse.json(
    {
      statusCode: 401,
      error: "Unauthorized",
      message: "Admin session required",
    },
    { status: 401 }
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

  // Контент читается публично, заявки — только из админки.
  if (!isContentResource(resource) && !(await isAdminRequest())) {
    return unauthorized();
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

  // Публично создаются только заявки; контент и остальное — из админки.
  if (!isSubmissionResource(resource) && !(await isAdminRequest())) {
    return unauthorized();
  }

  const body = (await request.json()) as Record<string, unknown>;

  return NextResponse.json(createResource(resource, body), { status: 201 });
}
