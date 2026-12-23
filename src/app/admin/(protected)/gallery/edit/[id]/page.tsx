"use client";

import { Edit, SaveButton, useForm } from "@refinedev/antd";
import { Form, Input, InputNumber } from "antd";

import { UploadInput } from "@components/admin/upload-input";
import type { CmsGalleryItem } from "@/types/content";

export default function GalleryEdit() {
  const { formProps, saveButtonProps } = useForm<CmsGalleryItem>({
    resource: "gallery",
    action: "edit",
  });

  return (
    <Edit
      saveButtonProps={saveButtonProps}
      title="Редактирование элемента галереи"
    >
      <Form {...formProps} layout="vertical">
        <Form.Item label="Название" name="title" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Категория" name="category" rules={[{ required: true }]}>
          <Input placeholder="Control Room A" />
        </Form.Item>
        <Form.Item
          label="Изображение (URL или загрузка)"
          name="src"
          rules={[{ required: true }]}
        >
          <UploadInput accept="image/*" placeholder="/images/gallery/..." />
        </Form.Item>
        <Form.Item label="Alt-текст" name="alt" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item
          label="Классы раскладки"
          name="className"
          rules={[{ required: true }]}
        >
          <Input placeholder="lg:col-span-7" />
        </Form.Item>
        <Form.Item label="object-position" name="objectPosition">
          <Input placeholder="center 55%" />
        </Form.Item>
        <Form.Item label="Порядок вывода" name="order">
          <InputNumber min={0} style={{ width: 160 }} />
        </Form.Item>
      </Form>
    </Edit>
  );
}
