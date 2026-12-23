import { NextResponse } from "next/server";

const MAX_SIZE = 25 * 1024 * 1024; // 25 MB

/**
 * Mock-загрузка файлов по контракту `POST /api/upload`.
 * Реальный бэкенд вернёт постоянный URL хранилища.
 */
export async function POST(request: Request): Promise<NextResponse> {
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
