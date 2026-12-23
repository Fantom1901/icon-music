"use client";

import { Create, SaveButton, useForm } from "@refinedev/antd";
import { Form, Input, InputNumber } from "antd";

import { UploadInput } from "@components/admin/upload-input";
import type { CmsReview } from "@/types/content";

export default function ReviewCreate() {
  const { formProps, saveButtonProps } = useForm<CmsReview>({
    resource: "reviews",
  });

  return (
    <Create saveButtonProps={saveButtonProps} title="Новый отзыв">
      <Form {...formProps} layout="vertical">
        <Form.Item label="Имя" name="name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Роль" name="role" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Бейдж" name="badge">
          <Input placeholder="2 млн прослушиваний" />
        </Form.Item>
        <Form.Item
          label="Аватар (URL или загрузка)"
          name="avatar"
          rules={[{ required: true }]}
        >
          <UploadInput accept="image/*" placeholder="/images/reviews/..." />
        </Form.Item>
        <Form.Item label="Текст" name="text" rules={[{ required: true }]}>
          <Input.TextArea rows={4} />
        </Form.Item>
        <Form.Item label="Порядок вывода" name="order">
          <InputNumber min={0} style={{ width: 160 }} />
        </Form.Item>
      </Form>
    </Create>
  );
}
