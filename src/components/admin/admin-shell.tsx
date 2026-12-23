"use client";

import { LogoutOutlined } from "@ant-design/icons";
import { ThemedLayout } from "@refinedev/antd";
import { Button, Layout, Space, Typography, theme } from "antd";
import Link from "next/link";

import { logoutAdmin } from "@/app/admin/login/actions";

import type { TitleProps } from "@refinedev/core";
import type { ReactNode } from "react";

/**
 * Логотип в сайдбаре: «ICON ADMIN». В свёрнутом виде показываем только «IC».
 */
function AdminTitle({ collapsed }: TitleProps) {
  return (
    <Link
      href="/admin"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        textDecoration: "none",
        color: "inherit",
        fontWeight: 700,
        letterSpacing: "0.08em",
        whiteSpace: "nowrap",
      }}
    >
      <span style={{ fontSize: 18 }}>{collapsed ? "IC" : "ICON"}</span>
      {!collapsed && (
        <span style={{ fontSize: 10, color: "#a6a9b2", letterSpacing: "0.12em" }}>
          ADMIN
        </span>
      )}
    </Link>
  );
}

/**
 * Кастомный хедер: штатный `<ThemedHeader />` без `authProvider` рендерится
 * пустым, поэтому здесь держим заголовок и кнопку «Выйти».
 */
function AdminHeader() {
  const { token } = theme.useToken();

  return (
    <Layout.Header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 64,
        padding: "0 24px",
        background: token.colorBgContainer,
        borderBottom: `1px solid ${token.colorBorderSecondary}`,
      }}
    >
      <Typography.Text strong>Панель управления</Typography.Text>
      <Space>
        <Button
          icon={<LogoutOutlined />}
          onClick={() => {
            void logoutAdmin();
          }}
        >
          Выйти
        </Button>
      </Space>
    </Layout.Header>
  );
}

interface AdminShellProps {
  children: ReactNode;
}

export function AdminShell({ children }: AdminShellProps) {
  return (
    <ThemedLayout Header={AdminHeader} Title={AdminTitle}>
      {children}
    </ThemedLayout>
  );
}
