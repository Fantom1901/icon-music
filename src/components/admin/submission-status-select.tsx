"use client";

import { Select } from "antd";
import { useUpdate } from "@refinedev/core";

import { SUBMISSION_STATUSES, type SubmissionStatus } from "@/types/admin";

interface SubmissionStatusSelectProps {
  resource: string;
  id: string;
  value?: SubmissionStatus;
}

export function SubmissionStatusSelect({
  resource,
  id,
  value,
}: SubmissionStatusSelectProps) {
  const { mutate, mutation } = useUpdate();

  return (
    <Select<SubmissionStatus>
      value={value ?? "new"}
      loading={mutation.isPending}
      style={{ width: 150 }}
      options={SUBMISSION_STATUSES.map((status) => ({
        value: status.value,
        label: status.label,
      }))}
      onChange={(status) =>
        mutate({
          resource,
          id,
          values: { status },
          successNotification: {
            message: "Статус обновлён",
            description: `Новый статус: ${
              SUBMISSION_STATUSES.find((item) => item.value === status)?.label
            }`,
            type: "success",
          },
        })
      }
    />
  );
}
