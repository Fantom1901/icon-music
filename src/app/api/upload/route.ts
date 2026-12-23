import { NextResponse } from "next/server";

import { isAdminRequest } from "@/server/auth";

const MAX_SIZE = 25 * 1024 * 1024; // 25 MB

/**
 * Mock-загрузка файлов по контракту `POST /api/upload`.
 * Доступно только из админки. Реальный бэкенд вернёт постоянный URL хранилища.
 */
export async function POST(request: Request): Promise<NextResponse> {
  if (!(await isAdminRequest())) {
    return NextResponse.json(
      { statusCode: 401, error: "Unauthorized", message: "Admin session required" },
      { status: 401 }
    );
  }

  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json(
      { statusCode: 400, error: "Bad Request", message: "file is required" },
      { status: 400 }
    );
  }

  if (file.size > MAX_SIZE) {
    return NextResponse.json(
      { statusCode: 413, error: "Payload Too Large", message: "file too large" },
      { status: 413 }
    );
  }

  return NextResponse.json({
    url: `/uploads/mock/${Date.now()}-${file.name}`,
    name: file.name,
    size: file.size,
  });
}
