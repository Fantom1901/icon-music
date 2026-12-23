"use client";

import React from "react";
import {
  DevtoolsPanel,
  DevtoolsProvider as DevtoolsProviderBase,
} from "@refinedev/devtools";

interface DevtoolsProviderProps {
  children: React.ReactNode;
}

export const DevtoolsProvider = ({ children }: DevtoolsProviderProps) => {
  return (
    <DevtoolsProviderBase>
      {children}
      <DevtoolsPanel />
    </DevtoolsProviderBase>
  );
};
