"use client";

import { DateField, Show } from "@refinedev/antd";
import { useShow } from "@refinedev/core";
import { Descriptions, Typography } from "antd";

import { SubmissionStatusSelect } from "@components/admin/submission-status-select";

import type { RequestRecord } from "@/types/admin";

export default function RequestShow() {
  const { query, result: record } = useShow<RequestRecord>();

  return (
    <Show isLoading={query.isLoading} title="Общая заявка">
      <Descriptions column={1} bordered size="small">
        <Descriptions.Item label="Имя">{record?.name}</Descriptions.Item>
        <Descriptions.Item label="Телефон">{record?.phone || "—"}</Descriptions.Item>
        <Descriptions.Item label="Email">{record?.email || "—"}</Descriptions.Item>
        <Descriptions.Item label="Дата">
          {record?.submittedAt && (
            <DateField value={record.submittedAt} format="DD.MM.YYYY HH:mm" />
          )}
        </Descriptions.Item>
        <Descriptions.Item label="Статус">
          {record && (
            <SubmissionStatusSelect
              resource="requests"
              id={String(record.id)}
              value={record.status}
            />
          )}
        </Descriptions.Item>
        <Descriptions.Item label="Сообщение">
          <Typography.Paragraph style={{ whiteSpace: "pre-wrap", margin: 0 }}>
            {record?.message}
          </Typography.Paragraph>
        </Descriptions.Item>
        <Descriptions.Item label="ID">
          <Typography.Text type="secondary">{record?.id}</Typography.Text>
        </Descriptions.Item>
      </Descriptions>
    </Show>
  );
}
