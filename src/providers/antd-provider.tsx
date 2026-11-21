"use client"; // <-- Самое главное

import React from "react";
import { ConfigProvider, theme as antdTheme } from "antd";
import { StyleProvider } from "@ant-design/cssinjs";
import { AntdRegistry } from "@ant-design/nextjs-registry";

interface AntdProviderProps {
  children: React.ReactNode;
  defaultMode: "light" | "dark";
}

export const AntdProvider: React.FC<AntdProviderProps> = ({ children, defaultMode }) => {
  return (
    <AntdRegistry>
      {/* Теперь StyleProvider живет в клиентской среде и не ругается */}
      <StyleProvider layer hashPriority="high">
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
