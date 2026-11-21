// src/app/layout.tsx
import { Metadata } from "next";
import { Inter, Unbounded } from "next/font/google";
import { cookies } from "next/headers";
import React, { Suspense } from "react";
import { Refine } from "@refinedev/core";
import { DevtoolsProvider } from "@providers/devtools";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";
import { useNotificationProvider } from "@refinedev/antd";
import routerProvider from "@refinedev/nextjs-router";

import { dataProvider } from "@providers/data-provider";
import { ColorModeContextProvider } from "@contexts/color-mode";
import { AntdProvider } from "@/providers/antd-provider";

import "@refinedev/antd/dist/reset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "ICON Music",
  description: "ICON Music — музыкальный лейбл и дистрибуция",
};

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  variable: "--font-unbounded",
  display: "swap",
});

export default async function RootLayout({
                                           children,
                                         }: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const theme = cookieStore.get("theme");
  const defaultMode = theme?.value === "dark" ? "dark" : "light";

  return (
    <html lang="ru" className={`${inter.variable} ${unbounded.variable}`}>
    <body className="antialiased bg-black text-white">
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
    </body>
    </html>
  );
}