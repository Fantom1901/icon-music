"use client";

import { Select } from "antd";
import React from "react";

interface ListFilterSelectProps {
  placeholder: string;
  value?: string;
  options: Array<{ value: string; label: string }>;
  onChange: (value?: string) => void;
}

/**
 * Простой фильтр-селект над таблицей Refine.
 */
export function ListFilterSelect({
  placeholder,
  value,
  options,
  onChange,
}: ListFilterSelectProps) {
  return (
    <Select
      allowClear
      placeholder={placeholder}
      style={{ width: 200, marginBottom: 16 }}
      value={value}
      options={options}
      onChange={(next) => onChange(next)}
    />
  );
}
