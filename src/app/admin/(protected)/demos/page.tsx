"use client";

import { Card, Space, Table, Tag, Typography } from "antd";
import Link from "next/link";

import { submissionsService } from "@/services/submissions.service";

import type { DemoSubmission } from "@/types/demo";
import type { ColumnsType } from "antd/es/table";

const columns: ColumnsType<DemoSubmission> = [
  { title: "Имя", dataIndex: "name", key: "name" },
  { title: "Телефон", dataIndex: "phone", key: "phone" },
  {
    title: "Демо-файлы",
    dataIndex: "demos",
    key: "demos",
    render: (files: DemoSubmission["demos"]) => (
      <Space wrap>
        {files.map((file) => (
          <Tag key={file.name}>{file.name}</Tag>
        ))}
      </Space>
    ),
  },
  { title: "Дата", dataIndex: "submittedAt", key: "submittedAt" },
  {
    title: "",
    key: "action",
    render: (_, record) => <Link href={`/admin/demos/${record.id}`}>Открыть</Link>,
  },
];

export default function DemoSubmissionsPage() {
  const demoSubmissions = submissionsService.getDemoSubmissions();

  return (
    <Space direction="vertical" size={20} style={{ width: "100%" }}>
      <div className="admin-page-title">
        <Typography.Title level={2}>Демо-заявки</Typography.Title>
        <Typography.Text type="secondary">
          Имя, контактный номер и музыкальные демо. Данные демонстрационные.
        </Typography.Text>
      </div>
      <Card>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={demoSubmissions}
          pagination={{ pageSize: 10 }}
          scroll={{ x: 700 }}
        />
      </Card>
    </Space>
  );
}
