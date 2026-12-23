"use client";

import { Create, SaveButton, useForm } from "@refinedev/antd";
import { Form, Input, InputNumber, Select } from "antd";

import type { CmsService, ServiceAudience } from "@/types/content";

const audienceOptions: Array<{ value: ServiceAudience; label: string }> = [
  { value: "studio", label: "Услуги студии" },
  { value: "business", label: "Услуги для бизнеса" },
];

export default function ServiceCreate() {
  const { formProps, saveButtonProps } = useForm<CmsService>({
    resource: "services",
  });

  return (
    <Create saveButtonProps={saveButtonProps} title="Новая услуга">
      <Form {...formProps} layout="vertical">
        <Form.Item label="Название" name="title" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Описание" name="description" rules={[{ required: true }]}>
          <Input.TextArea rows={3} />
        </Form.Item>
        <Form.Item
          label="Иконка (lucide)"
          name="icon"
          rules={[{ required: true }]}
        >
          <Input placeholder="Mic" />
        </Form.Item>
        <Form.Item
          label="Раздел"
          name="audience"
          initialValue="studio"
          rules={[{ required: true }]}
        >
          <Select options={audienceOptions} />
        </Form.Item>
        <Form.Item label="Порядок вывода" name="order">
          <InputNumber min={0} style={{ width: 160 }} />
        </Form.Item>
      </Form>
    </Create>
  );
}
