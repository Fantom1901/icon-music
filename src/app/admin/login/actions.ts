"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import {
  ADMIN_SESSION_COOKIE,
  createAdminSessionToken,
  getAdminPassword,
} from "@/lib/auth";

export interface LoginActionResult {
  error?: string;
}

const SESSION_MAX_AGE = 60 * 60 * 8;

export async function loginAdmin(
  password: string
): Promise<LoginActionResult> {
  if (password !== getAdminPassword()) {
    return { error: "Неверный пароль" };
  }

  const token = await createAdminSessionToken();
  const cookieStore = await cookies();

  cookieStore.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });

  redirect("/admin");
}

export async function logoutAdmin(): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.delete(ADMIN_SESSION_COOKIE);
  redirect("/admin/login");
}
