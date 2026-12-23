"use client";

import { Edit, SaveButton, useForm } from "@refinedev/antd";
import { Form, Input, InputNumber } from "antd";

import type { CmsPricingItem } from "@/types/content";

export default function PricingEdit() {
  const { formProps, saveButtonProps } = useForm<CmsPricingItem>({
    resource: "pricing",
    action: "edit",
  });

  return (
    <Edit saveButtonProps={saveButtonProps} title="Редактирование позиции">
      <Form {...formProps} layout="vertical">
        <Form.Item label="Услуга" name="title" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Описание" name="subtitle" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Цена" name="price" rules={[{ required: true }]}>
          <Input placeholder="от 5 000 ₽" />
        </Form.Item>
        <Form.Item label="Единица" name="unit">
          <Input placeholder="/ час" />
        </Form.Item>
        <Form.Item label="Порядок вывода" name="order">
          <InputNumber min={0} style={{ width: 160 }} />
        </Form.Item>
      </Form>
    </Edit>
  );
}
