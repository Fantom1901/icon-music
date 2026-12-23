"use client";

import { Create, SaveButton, useForm } from "@refinedev/antd";
import { Form, Input, InputNumber } from "antd";

import { UploadInput } from "@components/admin/upload-input";
import type { CmsTrack } from "@/types/content";

export default function TrackCreate() {
  const { formProps, saveButtonProps } = useForm<CmsTrack>({
    resource: "tracks",
  });

  return (
    <Create saveButtonProps={saveButtonProps} title="Новый трек">
      <Form {...formProps} layout="vertical">
        <Form.Item label="Артист" name="artist" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Название" name="title" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item
          label="Длительность"
          name="duration"
          rules={[{ required: true }]}
        >
          <Input placeholder="2:48" />
        </Form.Item>
        <Form.Item
          label="Ссылка на Яндекс Музыку"
          name="yandexMusicUrl"
          rules={[{ required: true }]}
        >
          <Input placeholder="https://music.yandex.ru/..." />
        </Form.Item>
        <Form.Item label="Аудио (URL или загрузка)" name="audioUrl">
          <UploadInput accept="audio/mpeg" placeholder="/uploads/track.mp3" />
        </Form.Item>
        <Form.Item label="Обложка (URL или загрузка)" name="coverUrl">
          <UploadInput accept="image/*" placeholder="/images/cover.jpg" />
        </Form.Item>
        <Form.Item label="Порядок вывода" name="order">
          <InputNumber min={0} style={{ width: 160 }} />
        </Form.Item>
      </Form>
    </Create>
  );
}
