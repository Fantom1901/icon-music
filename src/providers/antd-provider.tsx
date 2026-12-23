"use client"; // <-- Самое главное

import { StyleProvider } from "@ant-design/cssinjs";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider, theme as antdTheme } from "antd";
import React from "react";

interface AntdProviderProps {
  children: React.ReactNode;
  defaultMode: "light" | "dark";
}

export const AntdProvider: React.FC<AntdProviderProps> = ({ children, defaultMode }) => {
  return (
    <AntdRegistry>
      {/*
       * `layer` НЕ включаем: админка изолирована от Tailwind (globals.css
       * подключается только в (public)), поэтому AntD-стили должны идти
       * вне @layer и рендериться нативно, как в обычном AntD-приложении.
       */}
      <StyleProvider hashPriority="high">
        <ConfigProvider
          theme={{
            algorithm: defaultMode === "dark" ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
          }}
        >
          {children}
        </ConfigProvider>
      </StyleProvider>
    </AntdRegistry>
  );
};
