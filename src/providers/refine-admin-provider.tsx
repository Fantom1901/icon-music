// src/providers/refine-admin-provider.tsx
"use client";

import React, { Suspense } from "react";
import { Refine } from "@refinedev/core";
import { DevtoolsProvider } from "@providers/devtools";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";
import { useNotificationProvider } from "@refinedev/antd";
import routerProvider from "@refinedev/nextjs-router";

import { dataProvider } from "@providers/data-provider";
import { ColorModeContextProvider } from "@contexts/color-mode";
import { AntdProvider } from "@/providers/antd-provider";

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
                  { name: "demos", list: "/admin/demos", meta: { label: "Демо-заявки" } },
                  { name: "general-requests", list: "/admin/requests", meta: { label: "Общие заявки" } },
                  { name: "label-applications", list: "/admin/label-applications", meta: { label: "Заявки на лейбл" } },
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