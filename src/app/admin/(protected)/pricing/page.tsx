"use client";

import {
  DeleteButton,
  EditButton,
  List,
  useTable,
} from "@refinedev/antd";
import { Space, Table, Typography } from "antd";

import type { CmsPricingItem } from "@/types/content";

export default function PricingList() {
  const { tableProps } = useTable<CmsPricingItem>({
    resource: "pricing",
    syncWithLocation: true,
    sorters: { initial: [{ field: "order", order: "asc" }] },
  });

  return (
    <List title="Прайс-лист">
      <Table {...tableProps} rowKey="id" scroll={{ x: 900 }}>
        <Table.Column dataIndex="title" title="Услуга" />
        <Table.Column
          dataIndex="subtitle"
          title="Описание"
          render={(value) => (
            <Typography.Text ellipsis style={{ maxWidth: 320 }}>
              {value}
            </Typography.Text>
          )}
        />
        <Table.Column dataIndex="price" title="Цена" />
        <Table.Column dataIndex="unit" title="Единица" />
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
