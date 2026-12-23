"use client";

import {
  DevtoolsPanel,
  DevtoolsProvider as DevtoolsProviderBase,
} from "@refinedev/devtools";
import React from "react";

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
