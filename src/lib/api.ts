export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "/api";

export interface UploadedFile {
  url: string;
  name: string;
  size?: number;
}

/**
 * Загрузка файла по контракту `POST /api/upload` -> `{ url, name, size }`.
 */
export async function uploadFile(file: File): Promise<UploadedFile> {
  const body = new FormData();
  body.append("file", file);

  const response = await fetch(`${API_URL}/upload`, {
    method: "POST",
    body,
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error(`Upload failed: ${response.status}`);
  }

  return (await response.json()) as UploadedFile;
}
