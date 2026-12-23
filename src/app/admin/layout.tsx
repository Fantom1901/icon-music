import type { ReactNode } from "react";

// AntD reset подключается только для админки. Tailwind (globals.css) здесь
// намеренно отсутствует — см. корневой layout и (public)/layout.
import "@refinedev/antd/dist/reset.css";

interface AdminRootLayoutProps {
  children: ReactNode;
}

export default function AdminRootLayout({ children }: AdminRootLayoutProps) {
  return children;
}
