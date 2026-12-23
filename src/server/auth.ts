import { cookies } from "next/headers";

import { ADMIN_SESSION_COOKIE, isValidAdminSession } from "@/lib/auth";

/**
 * Проверяет активную админ-сессию по cookie.
 * Используется для защиты приватных методов API.
 */
export async function isAdminRequest(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;

  return isValidAdminSession(token);
}
