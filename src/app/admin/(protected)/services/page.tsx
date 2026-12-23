"use client";

import {
  DeleteButton,
  EditButton,
  List,
  useTable,
} from "@refinedev/antd";
import { Space, Table, Tag } from "antd";
import { useState } from "react";

import { ListFilterSelect } from "@components/admin/list-filter-select";

import type { CmsService } from "@/types/content";

const AUDIENCE_OPTIONS = [
  { value: "studio", label: "Услуги студии" },
  { value: "business", label: "Услуги для бизнеса" },
];

export default function ServicesList() {
  const [audience, setAudience] = useState<string>();

  const { tableProps } = useTable<CmsService>({
    resource: "services",
    syncWithLocation: true,
    sorters: { initial: [{ field: "order", order: "asc" }] },
    filters: {
      permanent: [{ field: "audience", operator: "eq", value: audience }],
    },
  });

  return (
    <List title="Услуги">
      <ListFilterSelect
        placeholder="Раздел"
        value={audience}
        options={AUDIENCE_OPTIONS}
        onChange={setAudience}
      />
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
