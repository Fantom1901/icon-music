// src/providers/refine-admin-provider.tsx
"use client";

import {
  AppstoreOutlined,
  AudioOutlined,
  CloudUploadOutlined,
  CustomerServiceOutlined,
  DashboardOutlined,
  InboxOutlined,
  MessageOutlined,
  PictureOutlined,
  StarOutlined,
  TagsOutlined,
  TeamOutlined,
  ToolOutlined,
} from "@ant-design/icons";
import { useNotificationProvider } from "@refinedev/antd";
import { Refine } from "@refinedev/core";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";
import routerProvider from "@refinedev/nextjs-router";
import React, { Suspense } from "react";

import { AntdProvider } from "@/providers/antd-provider";
import { i18nProvider } from "@/providers/i18n-provider";
import { ColorModeContextProvider } from "@contexts/color-mode";
import { dataProvider } from "@providers/data-provider";
import { DevtoolsProvider } from "@providers/devtools";

import type { ResourceProps } from "@refinedev/core";

interface RefineAdminProviderProps {
  children: React.ReactNode;
  defaultMode: "light" | "dark";
}

/**
 * Ресурсы Refine. Группировка меню делается через `meta.parent`:
 * узел-родитель без `list` рендерится штатным `<ThemedSider />` как подменю.
 */
const resources: ResourceProps[] = [
  {
    name: "overview",
    list: "/admin",
    meta: { label: "Обзор", icon: <DashboardOutlined /> },
  },
  {
    name: "submissions",
    meta: { label: "Заявки", icon: <InboxOutlined /> },
  },
  {
    name: "demos",
    list: "/admin/demos",
    show: "/admin/demos/:id",
    meta: {
      label: "Демо-заявки",
      parent: "submissions",
      icon: <CustomerServiceOutlined />,
    },
  },
  {
    name: "requests",
    list: "/admin/requests",
    show: "/admin/requests/:id",
    meta: {
      label: "Общие заявки",
      parent: "submissions",
      icon: <MessageOutlined />,
    },
  },
  {
    name: "label-applications",
    list: "/admin/label-applications",
    show: "/admin/label-applications/:id",
    meta: {
      label: "Заявки на лейбл",
      parent: "submissions",
      icon: <TeamOutlined />,
    },
  },
  {
    name: "distribution-submissions",
    list: "/admin/distribution-submissions",
    show: "/admin/distribution-submissions/:id",
    meta: {
      label: "Дистрибуция",
      parent: "submissions",
      icon: <CloudUploadOutlined />,
    },
  },
  {
    name: "content",
    meta: { label: "Контент", icon: <AppstoreOutlined /> },
  },
  {
    name: "tracks",
    list: "/admin/tracks",
    create: "/admin/tracks/create",
    edit: "/admin/tracks/edit/:id",
    meta: { label: "Треки", parent: "content", icon: <AudioOutlined /> },
  },
  {
    name: "reviews",
    list: "/admin/reviews",
    create: "/admin/reviews/create",
    edit: "/admin/reviews/edit/:id",
    meta: { label: "Отзывы", parent: "content", icon: <StarOutlined /> },
  },
  {
    name: "services",
    list: "/admin/services",
    create: "/admin/services/create",
    edit: "/admin/services/edit/:id",
    meta: { label: "Услуги", parent: "content", icon: <ToolOutlined /> },
  },
  {
    name: "pricing",
    list: "/admin/pricing",
    create: "/admin/pricing/create",
    edit: "/admin/pricing/edit/:id",
    meta: { label: "Прайс-лист", parent: "content", icon: <TagsOutlined /> },
  },
  {
    name: "gallery",
    list: "/admin/gallery",
    create: "/admin/gallery/create",
    edit: "/admin/gallery/edit/:id",
    meta: { label: "Галерея", parent: "content", icon: <PictureOutlined /> },
  },
];

export function RefineAdminProvider({
  children,
  defaultMode,
}: RefineAdminProviderProps) {
  return (
    <Suspense>
      <RefineKbarProvider>
        <AntdProvider defaultMode={defaultMode}>
          <ColorModeContextProvider defaultMode={defaultMode}>
            <DevtoolsProvider>
              <Refine
                routerProvider={routerProvider}
                dataProvider={dataProvider}
                i18nProvider={i18nProvider}
                notificationProvider={useNotificationProvider}
                resources={resources}
                options={{
                  syncWithLocation: true,
                  warnWhenUnsavedChanges: true,
                  projectId: "f2m2y3-5O05g8-JRf3gf",
                  disableTelemetry: true,
                  title: { text: "ICON ADMIN" },
                }}
              >
                {children}
                <RefineKbar />
              </Refine>
            </DevtoolsProvider>
          </ColorModeContextProvider>
        </AntdProvider>
      </RefineKbarProvider>
    </Suspense>
  );
}
