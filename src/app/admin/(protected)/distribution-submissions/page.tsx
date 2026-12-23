"use client";

import { DateField, List, ShowButton, useTable } from "@refinedev/antd";
import { Space, Table, Tag } from "antd";
import { useState } from "react";

import { SUBMISSION_STATUSES } from "@/types/admin";
import { ListFilterSelect } from "@components/admin/list-filter-select";
import { SubmissionStatusSelect } from "@components/admin/submission-status-select";

import type { DistributionSubmissionRecord } from "@/types/admin";

const TYPE_OPTIONS = [
  { value: "release", label: "Релиз" },
  { value: "pitching", label: "Питчинг" },
];

export default function DistributionSubmissionsList() {
  const [status, setStatus] = useState<string>();
  const [type, setType] = useState<string>();

  const { tableProps } = useTable<DistributionSubmissionRecord>({
    resource: "distribution-submissions",
    syncWithLocation: true,
    filters: {
      permanent: [
        { field: "status", operator: "eq", value: status },
        { field: "type", operator: "eq", value: type },
      ],
    },
  });

  return (
    <List title="Дистрибуция и питчинг">
      <Space size={12} wrap>
        <ListFilterSelect
          placeholder="Тип"
          value={type}
          options={TYPE_OPTIONS}
          onChange={setType}
        />
        <ListFilterSelect
          placeholder="Статус"
          value={status}
          options={SUBMISSION_STATUSES.map((item) => ({
            value: item.value,
            label: item.label,
          }))}
          onChange={setStatus}
        />
      </Space>
      <Table {...tableProps} rowKey="id" scroll={{ x: 900 }}>
        <Table.Column
          dataIndex="type"
          title="Тип"
          render={(value) => (
            <Tag color={value === "release" ? "geekblue" : "purple"}>
              {value === "release" ? "Релиз" : "Питчинг"}
            </Tag>
          )}
        />
        <Table.Column
          title="Артист / проект"
          render={(_, record) =>
            record.release?.artistName ?? record.pitching?.artistAlias ?? "—"
          }
        />
        <Table.Column
          title="Релиз"
          render={(_, record) =>
            record.release?.releaseTitle ??
            record.pitching?.releaseTitle ??
            "—"
          }
        />
        <Table.Column dataIndex="submittedAt" title="Дата" render={(value) => (
          <DateField value={value} format="DD.MM.YYYY HH:mm" />
        )} />
        <Table.Column
          dataIndex="status"
          title="Статус"
          render={(value, record) => (
            <SubmissionStatusSelect
              resource="distribution-submissions"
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
