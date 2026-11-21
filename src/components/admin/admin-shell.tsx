"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Layout, Menu, Typography } from "antd";
import type { MenuProps } from "antd";

const { Sider, Header, Content } = Layout;

const menuItems: MenuProps["items"] = [
  { key: "/admin", label: <Link href="/admin">Обзор</Link> },
  { key: "/admin/demos", label: <Link href="/admin/demos">Демо-заявки</Link> },
  { key: "/admin/requests", label: <Link href="/admin/requests">Общие заявки</Link> },
  {
    key: "/admin/label-applications",
    label: <Link href="/admin/label-applications">Заявки на лейбл</Link>,
  },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const selectedKey =
    menuItems
      ?.map((item) => item?.key)
      .filter((key): key is string => typeof key === "string")
      .sort((a, b) => b.length - a.length)
      .find((key) => pathname === key || pathname.startsWith(`${key}/`)) ?? "/admin";

  return (
    <Layout className="admin-layout">
      <Sider breakpoint="lg" collapsedWidth="0" className="admin-sider">
        <Link href="/admin" className="admin-brand">
          ICON <span>ADMIN</span>
        </Link>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selectedKey]}
          items={menuItems}
        />
      </Sider>
      <Layout>

        <Content className="admin-content">{children}</Content>
      </Layout>
    </Layout>
  );
}
