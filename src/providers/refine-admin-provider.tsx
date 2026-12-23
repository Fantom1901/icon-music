// src/providers/refine-admin-provider.tsx
"use client";

import { useNotificationProvider } from "@refinedev/antd";
import { Refine } from "@refinedev/core";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";
import routerProvider from "@refinedev/nextjs-router";
import React, { Suspense } from "react";

import { AntdProvider } from "@/providers/antd-provider";
import { ColorModeContextProvider } from "@contexts/color-mode";
import { dataProvider } from "@providers/data-provider";
import { DevtoolsProvider } from "@providers/devtools";

interface RefineAdminProviderProps {
  children: React.ReactNode;
  defaultMode: "light" | "dark";
}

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
                notificationProvider={useNotificationProvider}
                resources={[
                  {
                    name: "demos",
                    list: "/admin/demos",
                    show: "/admin/demos/:id",
                    meta: { label: "Демо-заявки", group: "Заявки" },
                  },
                  {
                    name: "requests",
                    list: "/admin/requests",
                    show: "/admin/requests/:id",
                    meta: { label: "Общие заявки", group: "Заявки" },
                  },
                  {
                    name: "label-applications",
                    list: "/admin/label-applications",
                    show: "/admin/label-applications/:id",
                    meta: { label: "Заявки на лейбл", group: "Заявки" },
                  },
                  {
                    name: "distribution-submissions",
                    list: "/admin/distribution-submissions",
                    show: "/admin/distribution-submissions/:id",
                    meta: { label: "Дистрибуция", group: "Заявки" },
                  },
                  {
                    name: "tracks",
                    list: "/admin/tracks",
                    create: "/admin/tracks/create",
                    edit: "/admin/tracks/edit/:id",
                    meta: { label: "Треки", group: "Контент" },
                  },
                  {
                    name: "reviews",
                    list: "/admin/reviews",
                    create: "/admin/reviews/create",
                    edit: "/admin/reviews/edit/:id",
                    meta: { label: "Отзывы", group: "Контент" },
                  },
                  {
                    name: "services",
                    list: "/admin/services",
                    create: "/admin/services/create",
                    edit: "/admin/services/edit/:id",
                    meta: { label: "Услуги", group: "Контент" },
                  },
                  {
                    name: "pricing",
                    list: "/admin/pricing",
                    create: "/admin/pricing/create",
                    edit: "/admin/pricing/edit/:id",
                    meta: { label: "Прайс-лист", group: "Контент" },
                  },
                  {
                    name: "gallery",
                    list: "/admin/gallery",
                    create: "/admin/gallery/create",
                    edit: "/admin/gallery/edit/:id",
                    meta: { label: "Галерея", group: "Контент" },
                  },
                ]}
                options={{
                  syncWithLocation: true,
                  warnWhenUnsavedChanges: true,
                  projectId: "f2m2y3-5O05g8-JRf3gf",
                  disableTelemetry: true,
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