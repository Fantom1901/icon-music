"use client";

import { DateField, Show } from "@refinedev/antd";
import { useShow } from "@refinedev/core";
import { Descriptions, Typography } from "antd";

import { FileList } from "@components/admin/file-list";
import { SubmissionStatusSelect } from "@components/admin/submission-status-select";

import type { DemoSubmissionRecord } from "@/types/admin";

export default function DemoSubmissionShow() {
  const { query, result: record } = useShow<DemoSubmissionRecord>();

  return (
    <Show isLoading={query.isLoading} title="Демо-заявка">
      <Descriptions column={1} bordered size="small">
        <Descriptions.Item label="Имя">{record?.name}</Descriptions.Item>
        <Descriptions.Item label="Телефон">{record?.phone}</Descriptions.Item>
        <Descriptions.Item label="Дата">
          {record?.submittedAt && (
            <DateField value={record.submittedAt} format="DD.MM.YYYY HH:mm" />
          )}
        </Descriptions.Item>
        <Descriptions.Item label="Статус">
          {record && (
            <SubmissionStatusSelect
              resource="demos"
              id={String(record.id)}
              value={record.status}
            />
          )}
        </Descriptions.Item>
        <Descriptions.Item label="Демо-файлы">
          <FileList files={record?.demos} playable />
        </Descriptions.Item>
        <Descriptions.Item label="ID">
          <Typography.Text type="secondary">{record?.id}</Typography.Text>
        </Descriptions.Item>
      </Descriptions>
    </Show>
  );
}
