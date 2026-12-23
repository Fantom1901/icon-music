// src/app/(admin)/layout.tsx (или где у вас расположен AdminLayout)
import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { AdminShell } from "@components/admin/admin-shell";
import { RefineAdminProvider } from "@/providers/refine-admin-provider";

import "@refinedev/antd/dist/reset.css";
import "./admin.css";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const cookieStore = await cookies();
  const theme = cookieStore.get("theme");
  const defaultMode = theme?.value === "dark" ? "dark" : "light";

  return (
    <RefineAdminProvider defaultMode={defaultMode}>
      <AdminShell>{children}</AdminShell>
    </RefineAdminProvider>
  );
}