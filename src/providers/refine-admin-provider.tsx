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