"use client";

import dataProviderSimpleRest from "@refinedev/simple-rest";

import type { DataProvider } from "@refinedev/core";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "https://api.fake-rest.refine.dev";

export const dataProvider: DataProvider = dataProviderSimpleRest(API_URL);
