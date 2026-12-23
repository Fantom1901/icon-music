"use client";

import { DateField, List, ShowButton, useTable } from "@refinedev/antd";
import { Table, Typography } from "antd";
import { useState } from "react";

import { SUBMISSION_STATUSES } from "@/types/admin";
import { ListFilterSelect } from "@components/admin/list-filter-select";
import { SubmissionStatusSelect } from "@components/admin/submission-status-select";

import type { RequestRecord } from "@/types/admin";

export default function RequestsList() {
  const [status, setStatus] = useState<string>();

  const { tableProps } = useTable<RequestRecord>({
    resource: "requests",
    syncWithLocation: true,
    filters: {
      permanent: [{ field: "status", operator: "eq", value: status }],
    },
  });

  return (
    <List title="Общие заявки">
      <ListFilterSelect
        placeholder="Статус"
        value={status}
        options={SUBMISSION_STATUSES.map((item) => ({
          value: item.value,
          label: item.label,
        }))}
        onChange={setStatus}
      />
      <Table {...tableProps} rowKey="id" scroll={{ x: 800 }}>
        <Table.Column dataIndex="name" title="Имя" />
        <Table.Column dataIndex="phone" title="Телефон" />
        <Table.Column dataIndex="email" title="Email" />
        <Table.Column
          dataIndex="message"
          title="Сообщение"
          render={(value) => (
            <Typography.Text ellipsis style={{ maxWidth: 240 }}>
              {value}
            </Typography.Text>
          )}
        />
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
              resource="requests"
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
