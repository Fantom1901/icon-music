"use client";

import { Button, Flex, Layout, Menu, Typography } from "antd";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { logoutAdmin } from "@/app/admin/login/actions";

import type { MenuProps } from "antd";
import type { ReactNode } from "react";

const { Sider, Header, Content } = Layout;

const menuItems: MenuProps["items"] = [
  { key: "/admin", label: <Link href="/admin">Обзор</Link> },
  { key: "/admin/demos", label: <Link href="/admin/demos">Демо-заявки</Link> },
  {
    key: "/admin/requests",
    label: <Link href="/admin/requests">Общие заявки</Link>,
  },
  {
    key: "/admin/label-applications",
    label: <Link href="/admin/label-applications">Заявки на лейбл</Link>,
  },
];

interface AdminShellProps {
  children: ReactNode;
}

export function AdminShell({ children }: AdminShellProps) {
  const pathname = usePathname();
  const selectedKey =
    menuItems
      ?.map((item) => item?.key)
      .filter((key): key is string => typeof key === "string")
      .sort((a, b) => b.length - a.length)
      .find((key) => pathname === key || pathname.startsWith(`${key}/`)) ??
    "/admin";

  const handleLogout = () => {
    void logoutAdmin();
  };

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
        <Header className="admin-header">
          <Flex align="center" justify="space-between" style={{ width: "100%" }}>
            <Typography.Text strong>Панель управления</Typography.Text>
            <Button onClick={handleLogout}>Выйти</Button>
          </Flex>
        </Header>
        <Content className="admin-content">{children}</Content>
      </Layout>
    </Layout>
  );
}
