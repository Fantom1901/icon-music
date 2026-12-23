"use client";

import dataProviderSimpleRest from "@refinedev/simple-rest";

import { API_URL } from "@/lib/api";

import type { DataProvider } from "@refinedev/core";

export { API_URL };

export const dataProvider: DataProvider = dataProviderSimpleRest(API_URL);
