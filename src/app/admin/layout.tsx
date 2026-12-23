import type { ReactNode } from "react";

import "@refinedev/antd/dist/reset.css";
import "./admin.css";

interface AdminRootLayoutProps {
  children: ReactNode;
}

export default function AdminRootLayout({ children }: AdminRootLayoutProps) {
  return children;
}
