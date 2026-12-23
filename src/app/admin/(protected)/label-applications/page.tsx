"use client";

import { Card, Space, Table, Typography } from "antd";
import Link from "next/link";

import { submissionsService } from "@/services/submissions.service";

import type { LabelApplication } from "@/types/label";
import type { ColumnsType } from "antd/es/table";

const columns: ColumnsType<LabelApplication> = [
  { title: "Артист / проект", dataIndex: "artistName", key: "artistName" },
  { title: "Откуда", dataIndex: "location", key: "location" },
  { title: "Телефон", dataIndex: "phone", key: "phone" },
  { title: "Email", dataIndex: "email", key: "email" },
  { title: "Дата", dataIndex: "submittedAt", key: "submittedAt" },
  {
    title: "",
    key: "action",
    render: (_, record) => (
      <Link href={`/admin/label-applications/${record.id}`}>Открыть</Link>
    ),
  },
];

export default function LabelApplicationsPage() {
  const labelApplications = submissionsService.getLabelApplications();

  return (
    <Space direction="vertical" size={20} style={{ width: "100%" }}>
      <div className="admin-page-title">
        <Typography.Title level={2}>Заявки на лейбл</Typography.Title>
        <Typography.Text type="secondary">
          Информация об артисте, проектах, музыке и условиях сотрудничества.
          Данные демонстрационные.
        </Typography.Text>
      </div>
      <Card>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={labelApplications}
          pagination={{ pageSize: 10 }}
          scroll={{ x: 850 }}
        />
      </Card>
    </Space>
  );
}
