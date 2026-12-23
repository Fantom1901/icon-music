"use client";

import { UploadOutlined } from "@ant-design/icons";
import { Button, Input, Space } from "antd";
import React, { useRef, useState } from "react";

import { uploadFile } from "@/lib/api";

interface UploadInputProps {
  value?: string;
  onChange?: (value: string) => void;
  accept?: string;
  placeholder?: string;
}

/**
 * Поле URL с загрузкой файла через `POST /api/upload`.
 * Совместимо с antd `Form.Item` (value/onChange).
 */
export function UploadInput({
  value,
  onChange,
  accept,
  placeholder,
}: UploadInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFile = async (
    event: React.ChangeEvent<HTMLInputElement>
  ): Promise<void> => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setIsUploading(true);

    try {
      const uploaded = await uploadFile(file);
      onChange?.(uploaded.url);
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  };

  return (
    <Space.Compact style={{ width: "100%" }}>
      <Input
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange?.(event.target.value)}
      />
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        style={{ display: "none" }}
        onChange={handleFile}
      />
      <Button
        icon={<UploadOutlined />}
        loading={isUploading}
        onClick={() => inputRef.current?.click()}
      />
    </Space.Compact>
  );
}
