import type { DemoSubmission } from "./demo";
import type { DistributionSubmission } from "./distribution";
import type { LabelApplication } from "./label";
import type { GeneralSubmission } from "./submission";

export type SubmissionStatus = "new" | "in_progress" | "done" | "rejected";

export interface SubmissionMeta {
  status: SubmissionStatus;
  adminNote?: string;
}

export const SUBMISSION_STATUSES: Array<{
  value: SubmissionStatus;
  label: string;
  color: string;
}> = [
  { value: "new", label: "Новая", color: "blue" },
  { value: "in_progress", label: "В работе", color: "gold" },
  { value: "done", label: "Обработана", color: "green" },
  { value: "rejected", label: "Отклонена", color: "red" },
];

export function statusLabel(status?: SubmissionStatus): string {
  return SUBMISSION_STATUSES.find((item) => item.value === status)?.label ?? "—";
}

export function statusColor(status?: SubmissionStatus): string {
  return SUBMISSION_STATUSES.find((item) => item.value === status)?.color ?? "default";
}

export type DemoSubmissionRecord = DemoSubmission & SubmissionMeta;
export type RequestRecord = GeneralSubmission & SubmissionMeta;
export type LabelApplicationRecord = LabelApplication & SubmissionMeta;
export type DistributionSubmissionRecord = DistributionSubmission &
  SubmissionMeta;
