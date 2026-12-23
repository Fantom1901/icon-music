"use client";

import { DateField, List, ShowButton, useTable } from "@refinedev/antd";
import { Table } from "antd";

import { FileList } from "@components/admin/file-list";
import { SubmissionStatusSelect } from "@components/admin/submission-status-select";

import type { DemoSubmissionRecord } from "@/types/admin";

export default function DemoSubmissionsList() {
  const { tableProps } = useTable<DemoSubmissionRecord>({
    resource: "demos",
    syncWithLocation: true,
  });

  return (
    <List title="Демо-заявки">
      <Table {...tableProps} rowKey="id" scroll={{ x: 800 }}>
        <Table.Column dataIndex="name" title="Имя" />
        <Table.Column dataIndex="phone" title="Телефон" />
        <Table.Column
          dataIndex="demos"
          title="Демо-файлы"
          render={(files) => <FileList files={files} playable />}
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
              resource="demos"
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
