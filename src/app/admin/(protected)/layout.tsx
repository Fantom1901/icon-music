import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { AdminShell } from "@components/admin/admin-shell";
import { RefineAdminProvider } from "@/providers/refine-admin-provider";

interface AdminLayoutProps {
  children: ReactNode;
}

export default async function AdminLayout({ children }: AdminLayoutProps) {
  const cookieStore = await cookies();
  const theme = cookieStore.get("theme");
  const defaultMode = theme?.value === "dark" ? "dark" : "light";

  return (
    <RefineAdminProvider defaultMode={defaultMode}>
      <AdminShell>{children}</AdminShell>
    </RefineAdminProvider>
  );
}
