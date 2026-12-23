"use client";

import {
  DeleteButton,
  EditButton,
  List,
  useTable,
} from "@refinedev/antd";
import { Image, Space, Table, Typography } from "antd";

import type { CmsReview } from "@/types/content";

export default function ReviewsList() {
  const { tableProps } = useTable<CmsReview>({
    resource: "reviews",
    syncWithLocation: true,
    sorters: { initial: [{ field: "order", order: "asc" }] },
  });

  return (
    <List title="Отзывы">
      <Table {...tableProps} rowKey="id" scroll={{ x: 900 }}>
        <Table.Column
          dataIndex="avatar"
          title="Аватар"
          render={(value) =>
            value ? (
              <Image
                src={value}
                alt="Аватар"
                width={48}
                height={48}
                style={{ objectFit: "cover", borderRadius: "50%" }}
              />
            ) : (
              "—"
            )
          }
        />
        <Table.Column dataIndex="name" title="Имя" />
        <Table.Column dataIndex="role" title="Роль" />
        <Table.Column dataIndex="badge" title="Бейдж" />
        <Table.Column
          dataIndex="text"
          title="Текст"
          render={(value) => (
            <Typography.Text ellipsis style={{ maxWidth: 280 }}>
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
