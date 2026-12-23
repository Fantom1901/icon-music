"use client";

import { DateField, List, ShowButton, useTable } from "@refinedev/antd";
import { Table } from "antd";
import { useState } from "react";

import { SUBMISSION_STATUSES } from "@/types/admin";
import { ListFilterSelect } from "@components/admin/list-filter-select";
import { SubmissionStatusSelect } from "@components/admin/submission-status-select";

import type { LabelApplicationRecord } from "@/types/admin";

export default function LabelApplicationsList() {
  const [status, setStatus] = useState<string>();

  const { tableProps } = useTable<LabelApplicationRecord>({
    resource: "label-applications",
    syncWithLocation: true,
    filters: {
      permanent: [{ field: "status", operator: "eq", value: status }],
    },
  });

  return (
    <List title="Заявки на лейбл">
      <ListFilterSelect
        placeholder="Статус"
        value={status}
        options={SUBMISSION_STATUSES.map((item) => ({
          value: item.value,
          label: item.label,
        }))}
        onChange={setStatus}
      />
      <Table {...tableProps} rowKey="id" scroll={{ x: 900 }}>
        <Table.Column dataIndex="artistName" title="Артист / проект" />
        <Table.Column dataIndex="location" title="Откуда" />
        <Table.Column dataIndex="phone" title="Телефон" />
        <Table.Column dataIndex="email" title="Email" />
        <Table.Column
          dataIndex="submittedAt"
          title="Дата"
          render={(value) => (
            <DateField value={value} format="DD.MM.YYYY HH:mm" />
          )}
        />
        <Table.Column
          dataIndex="status"
          title="Статус"
          render={(value, record) => (
            <SubmissionStatusSelect
              resource="label-applications"
              id={String(record.id)}
              value={value}
            />
          )}
        />
        <Table.Column
          title=""
          render={(_, record) => (
            <ShowButton size="small" recordItemId={record.id} />
          )}
        />
      </Table>
    </List>
  );
}
