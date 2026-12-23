"use client";

import { DateField, Show } from "@refinedev/antd";
import { useShow } from "@refinedev/core";
import { Descriptions, Space, Typography } from "antd";

import { FileList } from "@components/admin/file-list";
import { SubmissionStatusSelect } from "@components/admin/submission-status-select";

import type { LabelApplicationRecord } from "@/types/admin";

export default function LabelApplicationShow() {
  const { query, result: record } = useShow<LabelApplicationRecord>();

  const links = (items?: string[]) =>
    items && items.length > 0 ? (
      <Space direction="vertical" size={2}>
        {items.map((item) => (
          <a key={item} href={item} target="_blank" rel="noreferrer">
            {item}
          </a>
        ))}
      </Space>
    ) : (
      "—"
    );

  return (
    <Show
      isLoading={query.isLoading}
      title={record?.artistName ?? "Заявка на лейбл"}
    >
      <Descriptions column={1} bordered size="small">
        <Descriptions.Item label="Артист / проект">
          {record?.artistName}
        </Descriptions.Item>
        <Descriptions.Item label="Откуда">{record?.location}</Descriptions.Item>
        <Descriptions.Item label="Телефон">{record?.phone}</Descriptions.Item>
        <Descriptions.Item label="Email">{record?.email}</Descriptions.Item>
        <Descriptions.Item label="Дата">
          {record?.submittedAt && (
            <DateField value={record.submittedAt} format="DD.MM.YYYY HH:mm" />
          )}
        </Descriptions.Item>
        <Descriptions.Item label="Статус">
          {record && (
            <SubmissionStatusSelect
              resource="label-applications"
              id={String(record.id)}
              value={record.status}
            />
          )}
        </Descriptions.Item>
        <Descriptions.Item label="Об артисте">
          <Typography.Paragraph style={{ whiteSpace: "pre-wrap", margin: 0 }}>
            {record?.about}
          </Typography.Paragraph>
        </Descriptions.Item>
        <Descriptions.Item label="Прошлые проекты">
          <Typography.Paragraph style={{ whiteSpace: "pre-wrap", margin: 0 }}>
            {record?.pastProjects}
          </Typography.Paragraph>
        </Descriptions.Item>
        <Descriptions.Item label="Ссылки на музыку">
          {links(record?.streamingLinks)}
        </Descriptions.Item>
        <Descriptions.Item label="Достижения релизов">
          <Typography.Paragraph style={{ whiteSpace: "pre-wrap", margin: 0 }}>
            {record?.releaseAchievements}
          </Typography.Paragraph>
        </Descriptions.Item>
        <Descriptions.Item label="График релизов">
          <Typography.Paragraph style={{ whiteSpace: "pre-wrap", margin: 0 }}>
            {record?.releaseSchedule}
          </Typography.Paragraph>
        </Descriptions.Item>
        <Descriptions.Item label="Планируемая музыка">
          <Typography.Paragraph style={{ whiteSpace: "pre-wrap", margin: 0 }}>
            {record?.plannedMusic}
          </Typography.Paragraph>
        </Descriptions.Item>
        <Descriptions.Item label="Сотрудничество">
          <Typography.Paragraph style={{ whiteSpace: "pre-wrap", margin: 0 }}>
            {record?.collaboration}
          </Typography.Paragraph>
        </Descriptions.Item>
        <Descriptions.Item label="Соцсети">
          {links(record?.socialLinks)}
        </Descriptions.Item>
        <Descriptions.Item label="Промо-визуалы">
          <FileList files={record?.promoVisuals} />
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
