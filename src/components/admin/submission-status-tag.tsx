"use client";

import { Tag } from "antd";

import { statusColor, statusLabel, type SubmissionStatus } from "@/types/admin";

interface SubmissionStatusTagProps {
  status?: SubmissionStatus;
}

/**
 * Цветной `Tag` со статусом заявки — для колонок списков.
 * Редактирование статуса доступно на странице просмотра.
 */
export function SubmissionStatusTag({ status }: SubmissionStatusTagProps) {
  return <Tag color={statusColor(status)}>{statusLabel(status)}</Tag>;
}
