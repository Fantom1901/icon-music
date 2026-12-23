"use client";

import { Button, Result } from "antd";

interface AdminErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function AdminError({ error, reset }: AdminErrorProps) {
  return (
    <Result
      status="500"
      title="Произошла ошибка"
      subTitle={error.message || "Не удалось загрузить раздел админ-панели."}
      extra={
        <Button type="primary" onClick={reset}>
          Попробовать снова
        </Button>
      }
    />
  );
}
