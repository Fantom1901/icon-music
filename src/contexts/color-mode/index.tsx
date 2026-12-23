"use client";

import { RefineThemes } from "@refinedev/antd";
import { ConfigProvider, App as AntdApp, theme } from "antd";
import Cookies from "js-cookie";
import React, {
  type PropsWithChildren,
  createContext,
  useEffect,
  useState,
} from "react";

type ColorMode = "light" | "dark";

interface ColorModeContextType {
  mode: ColorMode;
  setMode: (mode: string) => void;
}

export const ColorModeContext = createContext<ColorModeContextType>(
  {} as ColorModeContextType
);

interface ColorModeContextProviderProps {
  defaultMode?: ColorMode;
}

export const ColorModeContextProvider: React.FC<
  PropsWithChildren<ColorModeContextProviderProps>
> = ({ children, defaultMode }) => {
  const [isMounted, setIsMounted] = useState<boolean>(false);
  const [mode, setMode] = useState<ColorMode>(defaultMode ?? "light");

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      const theme = Cookies.get("theme");
      setMode(theme === "dark" ? "dark" : "light");
    }
  }, [isMounted]);

  const setColorMode = () => {
    if (mode === "light") {
      setMode("dark");
      Cookies.set("theme", "dark");
    } else {
      setMode("light");
      Cookies.set("theme", "light");
    }
  };

  const { darkAlgorithm, defaultAlgorithm } = theme;

  return (
    <ColorModeContext.Provider
      value={{
        setMode: setColorMode,
        mode,
      }}
    >
      <ConfigProvider
        // you can change the theme colors here. example: ...RefineThemes.Magenta,
        theme={{
          ...RefineThemes.Blue,
          algorithm: mode === "light" ? defaultAlgorithm : darkAlgorithm,
        }}
      >
        <AntdApp>{children}</AntdApp>
      </ConfigProvider>
    </ColorModeContext.Provider>
  );
};
