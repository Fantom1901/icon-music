"use client";

import { useList } from "@refinedev/core";
import { Card, Col, Row, Space, Typography } from "antd";
import Link from "next/link";
import React from "react";


interface AdminSection {
  title: string;
  href: string;
  resource: string;
  description: string;
}

const submissionSections: AdminSection[] = [
  {
    title: "Демо-заявки",
    href: "/admin/demos",
    resource: "demos",
    description: "Имя, телефон и прикреплённые демо",
  },
  {
    title: "Общие заявки",
    href: "/admin/requests",
    resource: "requests",
    description: "Сообщения из формы в футере",
  },
  {
    title: "Заявки на лейбл",
    href: "/admin/label-applications",
    resource: "label-applications",
    description: "Профили артистов и материалы проекта",
  },
  {
    title: "Дистрибуция",
    href: "/admin/distribution-submissions",
    resource: "distribution-submissions",
    description: "Релизы и питчинг",
  },
];

const contentSections: AdminSection[] = [
  {
    title: "Треки",
    href: "/admin/tracks",
    resource: "tracks",
    description: "Портфолио студии",
  },
  {
    title: "Отзывы",
    href: "/admin/reviews",
    resource: "reviews",
    description: "Отзывы артистов и клиентов",
  },
  {
    title: "Услуги",
    href: "/admin/services",
    resource: "services",
    description: "Услуги студии и бизнеса",
  },
  {
    title: "Прайс-лист",
    href: "/admin/pricing",
    resource: "pricing",
    description: "Стоимость услуг",
  },
  {
    title: "Галерея",
    href: "/admin/gallery",
    resource: "gallery",
    description: "Изображения студии",
  },
];

function SectionCard({ section }: { section: AdminSection }) {
  const { query } = useList({
    resource: section.resource,
    pagination: { pageSize: 1 },
  });

  return (
    <Col xs={24} sm={12} md={8} lg={6}>
      <Link href={section.href}>
        <Card hoverable style={{ height: "100%" }}>
          <Typography.Text type="secondary">{section.title}</Typography.Text>
          <Typography.Title level={2} style={{ margin: "12px 0 4px" }}>
            {query.isLoading ? "…" : (query.data?.total ?? 0)}
          </Typography.Title>
          <Typography.Text type="secondary">
            {section.description}
          </Typography.Text>
        </Card>
      </Link>
    </Col>
  );
}

function SectionGroup({
  title,
  sections,
}: {
  title: string;
  sections: AdminSection[];
}) {
  return (
    <Space direction="vertical" size={12} style={{ width: "100%" }}>
      <Typography.Title level={4} style={{ margin: 0 }}>
        {title}
      </Typography.Title>
      <Row gutter={[16, 16]}>
        {sections.map((section) => (
          <SectionCard key={section.resource} section={section} />
        ))}
      </Row>
    </Space>
  );
}

export default function AdminOverviewPage() {
  return (
    <Space direction="vertical" size={24} style={{ width: "100%" }}>
      <div style={{ marginBottom: 24 }}>
        <Typography.Title level={2} style={{ marginTop: 0 }}>
          Обзор
        </Typography.Title>
        <Typography.Text type="secondary">
          Заявки и управление контентом сайта.
        </Typography.Text>
      </div>
      <SectionGroup title="Заявки" sections={submissionSections} />
      <SectionGroup title="Контент" sections={contentSections} />
    </Space>
  );
}
