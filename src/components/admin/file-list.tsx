"use client";

import { Space, Tag } from "antd";
import React from "react";

import type { DemoFile } from "@/types/demo";

interface FileListProps {
  files?: DemoFile[];
  playable?: boolean;
}

export function FileList({ files, playable = false }: FileListProps) {
  if (!files || files.length === 0) {
    return <span>—</span>;
  }

  return (
    <Space direction="vertical" size={4}>
      {files.map((file) => {
        if (!file.url) {
          return <Tag key={file.name}>{file.name}</Tag>;
        }

        if (playable) {
          return (
            <audio
              key={file.name}
              controls
              preload="none"
              src={file.url}
              aria-label={`Прослушать ${file.name}`}
            />
          );
        }

        return (
          <a key={file.name} href={file.url} target="_blank" rel="noreferrer">
            {file.name}
          </a>
        );
      })}
    </Space>
  );
}
