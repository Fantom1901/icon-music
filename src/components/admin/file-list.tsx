"use client";

import { DownloadOutlined } from "@ant-design/icons";
import { Image, Space, Typography } from "antd";
import React from "react";

import type { DemoFile } from "@/types/demo";

interface FileListProps {
  files?: DemoFile[];
  /** Для аудио: рендерить встроенный плеер. */
  playable?: boolean;
}

const IMAGE_EXTENSIONS = /\.(png|jpe?g|gif|webp|avif|svg|bmp)$/i;

function isImage(file: DemoFile): boolean {
  return IMAGE_EXTENSIONS.test(file.url ?? file.name);
}

/**
 * Список файлов заявки: аудиоплеер для демо, превью для картинок,
 * ссылка + кнопка скачивания для остальных форматов.
 */
export function FileList({ files, playable = false }: FileListProps) {
  if (!files || files.length === 0) {
    return <Typography.Text type="secondary">—</Typography.Text>;
  }

  return (
    <Space direction="vertical" size={8} style={{ width: "100%" }}>
      {files.map((file, index) => {
        const key = `${file.name}-${index}`;

        if (!file.url) {
          return (
            <Typography.Text key={key} type="secondary">
              {file.name}
            </Typography.Text>
          );
        }

        return (
          <Space key={key} direction="vertical" size={4} style={{ width: "100%" }}>
            {playable && (
              <audio
                controls
                preload="none"
                src={file.url}
                aria-label={`Прослушать ${file.name}`}
                style={{ height: 32, maxWidth: 260 }}
              />
            )}
            {!playable && isImage(file) && (
              <Image
                src={file.url}
                alt={file.name}
                width={80}
                height={80}
                style={{ objectFit: "cover", borderRadius: 4 }}
              />
            )}
            <Space size={8} wrap>
              <Typography.Link href={file.url} target="_blank" rel="noreferrer">
                {file.name}
              </Typography.Link>
              <Typography.Link href={file.url} download={file.name}>
                <DownloadOutlined /> Скачать
              </Typography.Link>
            </Space>
          </Space>
        );
      })}
    </Space>
  );
}
