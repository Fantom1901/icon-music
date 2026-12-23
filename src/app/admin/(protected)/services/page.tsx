"use client";

import {
  DeleteButton,
  EditButton,
  List,
  useTable,
} from "@refinedev/antd";
import { Space, Table, Tag } from "antd";

import type { CmsService } from "@/types/content";

export default function ServicesList() {
  const { tableProps } = useTable<CmsService>({
    resource: "services",
    syncWithLocation: true,
    sorters: { initial: [{ field: "order", order: "asc" }] },
  });

  return (
    <List title="Услуги">
      <Table {...tableProps} rowKey="id" scroll={{ x: 900 }}>
        <Table.Column
          dataIndex="audience"
          title="Раздел"
          render={(value) => (
            <Tag color={value === "business" ? "gold" : "blue"}>
              {value === "business" ? "Бизнес" : "Студия"}
            </Tag>
          )}
        />
        <Table.Column dataIndex="title" title="Название" />
        <Table.Column dataIndex="icon" title="Иконка" />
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
