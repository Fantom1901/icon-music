"use client";

import { Card, Col, Row, Space, Typography } from "antd";
import Link from "next/link";

import {
  demoSubmissions,
  generalSubmissions,
  labelApplications,
} from "@data/admin-submissions";

interface AdminOverviewSection {
  title: string;
  href: string;
  count: number;
  description: string;
}

const sections: AdminOverviewSection[] = [
  {
    title: "Демо-заявки",
    href: "/admin/demos",
    count: demoSubmissions.length,
    description: "Имя, телефон и прикреплённые демо",
  },
  {
    title: "Общие заявки",
    href: "/admin/requests",
    count: generalSubmissions.length,
    description: "Сообщения из формы в футере",
  },
  {
    title: "Заявки на лейбл",
    href: "/admin/label-applications",
    count: labelApplications.length,
    description: "Профили артистов и материалы проекта",
  },
];

export default function AdminOverviewPage() {
  return (
    <Space direction="vertical" size={24} style={{ width: "100%" }}>
      <div className="admin-page-title">
        <Typography.Title level={2}>Обзор</Typography.Title>
        <Typography.Text type="secondary">
          Заявки и обращения. Данные на этой странице демонстрационные.
        </Typography.Text>
      </div>
      <Row gutter={[16, 16]}>
        {sections.map((section) => (
          <Col key={section.href} xs={24} md={8}>
            <Link href={section.href}>
              <Card hoverable>
                <Typography.Text type="secondary">
                  {section.title}
                </Typography.Text>
                <Typography.Title level={2} style={{ margin: "12px 0 4px" }}>
                  {section.count}
                </Typography.Title>
                <Typography.Text type="secondary">
                  {section.description}
                </Typography.Text>
              </Card>
            </Link>
          </Col>
        ))}
      </Row>
    </Space>
  );
}
