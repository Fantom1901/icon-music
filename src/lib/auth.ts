export const ADMIN_SESSION_COOKIE = "admin_session";

const SESSION_SALT = "icon-music-admin-session";

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD?.trim() || "admin123";
}

export async function createAdminSessionToken(
  password: string = getAdminPassword()
): Promise<string> {
  const data = new TextEncoder().encode(`${SESSION_SALT}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function isValidAdminSession(
  token: string | undefined
): Promise<boolean> {
  if (!token) {
    return false;
  }

  const expectedToken = await createAdminSessionToken();

  if (token.length !== expectedToken.length) {
    return false;
  }

  let difference = 0;

  for (let index = 0; index < token.length; index += 1) {
    difference |= token.charCodeAt(index) ^ expectedToken.charCodeAt(index);
  }

  return difference === 0;
}
