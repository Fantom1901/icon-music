"use client";

import { Card, Space, Table, Typography } from "antd";

import { submissionsService } from "@/services/submissions.service";

import type { GeneralSubmission } from "@/types/submission";
import type { ColumnsType } from "antd/es/table";

const columns: ColumnsType<GeneralSubmission> = [
  { title: "Имя", dataIndex: "name", key: "name" },
  { title: "Телефон", dataIndex: "phone", key: "phone" },
  { title: "Email", dataIndex: "email", key: "email" },
  {
    title: "Сообщение",
    dataIndex: "message",
    key: "message",
    ellipsis: true,
  },
  { title: "Дата", dataIndex: "submittedAt", key: "submittedAt" },
];

export default function GeneralRequestsPage() {
  const generalSubmissions = submissionsService.getGeneralSubmissions();

  return (
    <Space direction="vertical" size={20} style={{ width: "100%" }}>
      <div className="admin-page-title">
        <Typography.Title level={2}>Общие заявки</Typography.Title>
        <Typography.Text type="secondary">
          Обращения из формы в футере. Данные демонстрационные.
        </Typography.Text>
      </div>
      <Card>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={generalSubmissions}
          pagination={{ pageSize: 10 }}
          scroll={{ x: 700 }}
        />
      </Card>
    </Space>
  );
}
