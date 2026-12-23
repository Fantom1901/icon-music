"use client";

import type { DataProvider } from "@refinedev/core";
import dataProviderSimpleRest from "@refinedev/simple-rest";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "https://api.fake-rest.refine.dev";

export const dataProvider: DataProvider = dataProviderSimpleRest(API_URL);
