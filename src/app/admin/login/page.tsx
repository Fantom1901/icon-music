"use client";

import { Alert, Button, Card, Form, Input, Typography } from "antd";
import { useState } from "react";

import { loginAdmin } from "./actions";

interface LoginFormValues {
  password: string;
}

export default function AdminLoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  const handleFinish = async (values: LoginFormValues) => {
    setError(null);
    setIsPending(true);

    const result = await loginAdmin(values.password);

    if (result?.error) {
      setError(result.error);
      setIsPending(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        background: "#f5f6f8",
      }}
    >
      <Card style={{ width: "100%", maxWidth: 380 }}>
        <Typography.Title level={3} style={{ marginTop: 0 }}>
          ICON ADMIN
        </Typography.Title>
        <Typography.Paragraph type="secondary">
          Вход в панель управления
        </Typography.Paragraph>

        {error && (
          <Alert
            type="error"
            message={error}
            showIcon
            style={{ marginBottom: 16 }}
          />
        )}

        <Form<LoginFormValues>
          layout="vertical"
          onFinish={handleFinish}
          requiredMark={false}
        >
          <Form.Item
            name="password"
            label="Пароль"
            rules={[{ required: true, message: "Введите пароль" }]}
          >
            <Input.Password
              autoComplete="current-password"
              placeholder="Введите пароль"
            />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={isPending} block>
            Войти
          </Button>
        </Form>
      </Card>
    </div>
  );
}
