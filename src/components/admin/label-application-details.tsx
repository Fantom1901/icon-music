"use client";

import { Card, Space, Tag, Typography } from "antd";
import Link from "next/link";

import type { DemoFile } from "@/types/demo";
import type { LabelApplication } from "@/types/label";

interface LabelApplicationDetailsProps {
  application: LabelApplication;
}

export function LabelApplicationDetails({
  application,
}: LabelApplicationDetailsProps) {
  const details: Array<[string, string, boolean?]> = [
    ["Имя артиста / название проекта", application.artistName],
    ["Откуда автор", application.location],
    ["Рассказ об артисте и проекте", application.about, true],
    ["Проекты, над которыми работал", application.pastProjects, true],
    [
      "Ссылки на музыку на стриминговых площадках",
      application.streamingLinks.join("\n"),
      true,
    ],
    ["Достижения релизов", application.releaseAchievements, true],
    ["График будущих релизов", application.releaseSchedule, true],
    ["Какую музыку планирует выпускать", application.plannedMusic, true],
    ["Как видит сотрудничество с лейблом", application.collaboration, true],
    ["Социальные сети", application.socialLinks.join("\n"), true],
    ["Номер телефона", application.phone],
    ["Email", application.email],
  ];

  return (
    <Space direction="vertical" size={20} style={{ width: "100%" }}>
      <div className="admin-page-title">
        <Link href="/admin/label-applications">← Все заявки на лейбл</Link>
        <Typography.Title level={2} style={{ marginTop: 16 }}>
          {application.artistName}
        </Typography.Title>
        <Typography.Text type="secondary">
          Получена {application.submittedAt}. Данные демонстрационные.
        </Typography.Text>
      </div>
      <Card title="Информация о заявке">
        <div className="admin-detail-list">
          {details.map(([label, value, wide]) => (
            <div
              className={`admin-detail-item${wide ? " admin-detail-item--wide" : ""}`}
              key={label}
            >
              <Typography.Text className="admin-detail-label">
                {label}
              </Typography.Text>
              <Typography.Paragraph className="admin-detail-value">
                {value}
              </Typography.Paragraph>
            </div>
          ))}
          <AttachmentList label="Промо-визуалы" files={application.promoVisuals} />
          <AttachmentList label="Демо-файлы" files={application.demos} />
        </div>
      </Card>
    </Space>
  );
}

interface AttachmentListProps {
  label: string;
  files: DemoFile[];
}

function AttachmentList({ label, files }: AttachmentListProps) {
  return (
    <div className="admin-detail-item admin-detail-item--wide">
      <Typography.Text className="admin-detail-label">{label}</Typography.Text>
      <div className="admin-file-list">
        {files.map((file) => (
          <Tag key={file.name}>
            {file.url && label === "Демо-файлы" ? (
              <audio
                controls
                preload="none"
                src={file.url}
                aria-label={`Прослушать ${file.name}`}
              />
            ) : file.url ? (
              <a href={file.url} target="_blank" rel="noreferrer">
                {file.name}
              </a>
            ) : (
              file.name
            )}
          </Tag>
        ))}
      </div>
    </div>
  );
}
