"use client";

import { DateField, Show } from "@refinedev/antd";
import { useShow } from "@refinedev/core";
import { Descriptions, Tag, Typography } from "antd";

import { FileList } from "@components/admin/file-list";
import { SubmissionStatusSelect } from "@components/admin/submission-status-select";

import type { DistributionSubmissionRecord } from "@/types/admin";

export default function DistributionSubmissionShow() {
  const { query, result: record } = useShow<DistributionSubmissionRecord>();
  const { release, pitching } = record ?? {};

  return (
    <Show
      isLoading={query.isLoading}
      title={
        record?.type === "pitching" ? "Заявка на питчинг" : "Заявка на дистрибуцию"
      }
    >
      <Descriptions column={1} bordered size="small" title="Общее">
        <Descriptions.Item label="Тип">
          <Tag color={record?.type === "release" ? "geekblue" : "purple"}>
            {record?.type === "release" ? "Релиз" : "Питчинг"}
          </Tag>
        </Descriptions.Item>
        <Descriptions.Item label="Дата">
          {record?.submittedAt && (
            <DateField value={record.submittedAt} format="DD.MM.YYYY HH:mm" />
          )}
        </Descriptions.Item>
        <Descriptions.Item label="Статус">
          {record && (
            <SubmissionStatusSelect
              resource="distribution-submissions"
              id={String(record.id)}
              value={record.status}
            />
          )}
        </Descriptions.Item>
      </Descriptions>

      {release && (
        <Descriptions
          column={1}
          bordered
          size="small"
          title="Релиз"
          style={{ marginTop: 24 }}
        >
          <Descriptions.Item label="Email">{release.email}</Descriptions.Item>
          <Descriptions.Item label="Телефон">{release.phone}</Descriptions.Item>
          <Descriptions.Item label="Артист">{release.artistName}</Descriptions.Item>
          <Descriptions.Item label="Название релиза">
            {release.releaseTitle}
          </Descriptions.Item>
          <Descriptions.Item label="Жанр">{release.genre}</Descriptions.Item>
          <Descriptions.Item label="Версия">{release.version}</Descriptions.Item>
          <Descriptions.Item label="Тип релиза">
            {release.releaseType}
          </Descriptions.Item>
          <Descriptions.Item label="План">{release.distributionType}</Descriptions.Item>
          <Descriptions.Item label="Треки">
            {release.tracks?.length ? release.tracks.join(", ") : "—"}
          </Descriptions.Item>
          <Descriptions.Item label="Дата релиза">
            {release.releaseDate}
          </Descriptions.Item>
          <Descriptions.Item label="Автор музыки">
            {release.musicAuthor}
          </Descriptions.Item>
          <Descriptions.Item label="Автор текста">
            {release.lyricsAuthor}
          </Descriptions.Item>
          <Descriptions.Item label="Ненормативная лексика">
            {release.hasExplicitLyrics ? "Да" : "Нет"}
          </Descriptions.Item>
          <Descriptions.Item label="Ссылка на трек">
            {release.trackUrl ? (
              <a href={release.trackUrl} target="_blank" rel="noreferrer">
                {release.trackUrl}
              </a>
            ) : (
              "—"
            )}
          </Descriptions.Item>
          <Descriptions.Item label="Обложка">
            <FileList files={release.coverFile ? [release.coverFile] : []} />
          </Descriptions.Item>
          <Descriptions.Item label="Документ">
            <FileList files={release.docFile ? [release.docFile] : []} />
          </Descriptions.Item>
        </Descriptions>
      )}

      {pitching && (
        <Descriptions
          column={1}
          bordered
          size="small"
          title="Питчинг"
          style={{ marginTop: 24 }}
        >
          <Descriptions.Item label="Артист">{pitching.artistAlias}</Descriptions.Item>
          <Descriptions.Item label="Релиз">
            {pitching.releaseTitle}
          </Descriptions.Item>
          <Descriptions.Item label="Жанр">{pitching.genre}</Descriptions.Item>
          <Descriptions.Item label="Статистика">
            {pitching.streamingStats || "—"}
          </Descriptions.Item>
          <Descriptions.Item label="Об артисте">
            <Typography.Paragraph style={{ whiteSpace: "pre-wrap", margin: 0 }}>
              {pitching.aboutArtist}
            </Typography.Paragraph>
          </Descriptions.Item>
        </Descriptions>
      )}
    </Show>
  );
}
