"use client";

import {
  DeleteButton,
  EditButton,
  List,
  useTable,
} from "@refinedev/antd";
import { Image, Space, Table, Typography } from "antd";

import type { CmsGalleryItem } from "@/types/content";

export default function GalleryList() {
  const { tableProps } = useTable<CmsGalleryItem>({
    resource: "gallery",
    syncWithLocation: true,
    sorters: { initial: [{ field: "order", order: "asc" }] },
  });

  return (
    <List title="Галерея">
      <Table {...tableProps} rowKey="id" scroll={{ x: 900 }}>
        <Table.Column
          dataIndex="src"
          title="Изображение"
          render={(value) =>
            value ? (
              <Image
                src={value}
                alt="Изображение галереи"
                width={80}
                height={60}
                style={{ objectFit: "cover", borderRadius: 4 }}
              />
            ) : (
              "—"
            )
          }
        />
        <Table.Column dataIndex="title" title="Название" />
        <Table.Column dataIndex="category" title="Категория" />
        <Table.Column
          dataIndex="className"
          title="Классы раскладки"
          render={(value) => (
            <Typography.Text code ellipsis style={{ maxWidth: 220 }}>
              {value}
            </Typography.Text>
          )}
        />
        <Table.Column dataIndex="order" title="Порядок" />
        <Table.Column
          title=""
          render={(_, record) => (
            <Space>
              <EditButton size="small" recordItemId={record.id} />
              <DeleteButton size="small" recordItemId={record.id} />
            </Space>
          )}
        />
      </Table>
    </List>
  );
}
