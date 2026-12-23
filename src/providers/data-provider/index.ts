"use client";

import dataProviderSimpleRest, { axiosInstance } from "@refinedev/simple-rest";

import { API_URL } from "@/lib/api";

import type { DataProvider } from "@refinedev/core";

export { API_URL };

// Cookie админ-сессии (`admin_session`) должен уходить на бэкенд :8000.
axiosInstance.defaults.withCredentials = true;

export const dataProvider: DataProvider = dataProviderSimpleRest(
  API_URL,
  axiosInstance
);
