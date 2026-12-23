"use client";

import { DateField, List, ShowButton, useTable } from "@refinedev/antd";
import { Table, Tag } from "antd";

import { SubmissionStatusSelect } from "@components/admin/submission-status-select";

import type { DistributionSubmissionRecord } from "@/types/admin";

export default function DistributionSubmissionsList() {
  const { tableProps } = useTable<DistributionSubmissionRecord>({
    resource: "distribution-submissions",
    syncWithLocation: true,
  });

  return (
    <List title="Дистрибуция и питчинг">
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
