import { NextResponse } from "next/server";

import { isContentResource } from "@/server/access";
import { isAdminRequest } from "@/server/auth";
import {
  deleteResource,
  getResource,
  isResource,
  updateResource,
} from "@/server/mock-db";

interface RouteContext {
  params: Promise<{ resource: string; id: string }>;
}

function notFound(message: string): NextResponse {
  return NextResponse.json(
    { statusCode: 404, error: "Not Found", message },
    { status: 404 }
  );
}

function unauthorized(): NextResponse {
  return NextResponse.json(
    { statusCode: 401, error: "Unauthorized", message: "Admin session required" },
    { status: 401 }
  );
}

export async function GET(
  _request: Request,
  { params }: RouteContext
): Promise<NextResponse> {
  const { resource, id } = await params;

  if (!isResource(resource)) {
    return notFound(`Unknown resource: ${resource}`);
  }

  // Контент читается публично, заявки — только из админки.
  if (!isContentResource(resource) && !(await isAdminRequest())) {
    return unauthorized();
  }

  const row = getResource(resource, id);

  return row ? NextResponse.json(row) : notFound(`Row ${id} not found`);
}

export async function PATCH(
  request: Request,
  { params }: RouteContext
): Promise<NextResponse> {
  const { resource, id } = await params;

  if (!isResource(resource)) {
    return notFound(`Unknown resource: ${resource}`);
  }

  if (!(await isAdminRequest())) {
    return unauthorized();
  }

  const body = (await request.json()) as Record<string, unknown>;
  const row = updateResource(resource, id, body);

  return row ? NextResponse.json(row) : notFound(`Row ${id} not found`);
}

export async function DELETE(
  _request: Request,
  { params }: RouteContext
): Promise<NextResponse> {
  const { resource, id } = await params;

  if (!isResource(resource)) {
    return notFound(`Unknown resource: ${resource}`);
  }

  if (!(await isAdminRequest())) {
    return unauthorized();
  }

  return deleteResource(resource, id)
    ? NextResponse.json({ id })
    : notFound(`Row ${id} not found`);
}
