"use client";

import {
  DeleteButton,
  EditButton,
  List,
  UrlField,
  useTable,
} from "@refinedev/antd";
import { Image, Space, Table } from "antd";

import type { CmsTrack } from "@/types/content";

export default function TracksList() {
  const { tableProps } = useTable<CmsTrack>({
    resource: "tracks",
    syncWithLocation: true,
    sorters: { initial: [{ field: "order", order: "asc" }] },
  });

  return (
    <List title="Треки">
      <Table {...tableProps} rowKey="id" scroll={{ x: 900 }}>
        <Table.Column
          dataIndex="coverUrl"
          title="Обложка"
          render={(value) =>
            value ? (
              <Image
                src={value}
                alt="Обложка"
                width={48}
                height={48}
                style={{ objectFit: "cover", borderRadius: 4 }}
              />
            ) : (
              "—"
            )
          }
        />
        <Table.Column dataIndex="artist" title="Артист" />
        <Table.Column dataIndex="title" title="Название" />
        <Table.Column dataIndex="duration" title="Длительность" />
        <Table.Column
          dataIndex="yandexMusicUrl"
          title="Ссылка"
          render={(value) => <UrlField value={value} />}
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
