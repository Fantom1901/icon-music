"use client";

import { Card, Space, Tag, Typography } from "antd";
import Link from "next/link";

import type { DemoSubmission } from "@/types/demo";

interface DemoSubmissionDetailsProps {
  submission: DemoSubmission;
}

export function DemoSubmissionDetails({
  submission,
}: DemoSubmissionDetailsProps) {
  return (
    <Space direction="vertical" size={20} style={{ width: "100%" }}>
      <div className="admin-page-title">
        <Link href="/admin/demos">← Все демо-заявки</Link>
        <Typography.Title level={2} style={{ marginTop: 16 }}>
          {submission.name}
        </Typography.Title>
        <Typography.Text type="secondary">
          Получена {submission.submittedAt}
        </Typography.Text>
      </div>
      <Card>
        <div className="admin-detail-list">
          <Detail label="Имя" value={submission.name} />
          <Detail label="Телефон" value={submission.phone} />
          <div className="admin-detail-item admin-detail-item--wide">
            <Typography.Text className="admin-detail-label">
              Демо-файлы
            </Typography.Text>
            <div className="admin-file-list">
              {submission.demos.map((file) => (
                <Tag key={file.name}>
                  {file.url ? (
                    <audio
                      controls
                      preload="none"
                      src={file.url}
                      aria-label={`Прослушать ${file.name}`}
                    />
                  ) : (
                    file.name
                  )}
                </Tag>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </Space>
  );
}

interface DetailProps {
  label: string;
  value: string;
}

function Detail({ label, value }: DetailProps) {
  return (
    <div className="admin-detail-item">
      <Typography.Text className="admin-detail-label">{label}</Typography.Text>
      <Typography.Paragraph className="admin-detail-value">
        {value}
      </Typography.Paragraph>
    </div>
  );
}
