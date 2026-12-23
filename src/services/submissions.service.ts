import { API_URL } from "@/lib/api";

import {
  demoSubmissions,
  generalSubmissions,
  labelApplications,
} from "@/data/admin-submissions";

import type {
  DemoSubmission,
  DemoSubmissionInput,
} from "@/types/demo";
import type {
  DistributionSubmission,
  PitchingFormValues,
  ReleaseFormValues,
} from "@/types/distribution";
import type {
  LabelApplication,
  LabelApplicationInput,
} from "@/types/label";
import type {
  ContactFormValues,
  GeneralSubmission,
} from "@/types/submission";

/**
 * Публичные формы отправляют заявки на FastAPI-бэкенд.
 * `credentials: "include"` нужен, чтобы браузер приложил cookie на :8000.
 */
async function postJson<T>(path: string, body: unknown): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return (await response.json()) as T;
}

export function getDemoSubmissions(): DemoSubmission[] {
  return demoSubmissions;
}

export function getDemoSubmissionById(
  id: string
): DemoSubmission | undefined {
  return demoSubmissions.find((submission) => submission.id === id);
}

export async function createDemoSubmission(
  input: DemoSubmissionInput
): Promise<DemoSubmission> {
  return postJson<DemoSubmission>("/demos", {
    name: input.name,
    phone: input.phone,
    demos: input.demos,
  });
}

export function getGeneralSubmissions(): GeneralSubmission[] {
  return generalSubmissions;
}

export async function createGeneralSubmission(
  input: ContactFormValues
): Promise<GeneralSubmission> {
  const isEmail = input.contact.includes("@");

  return postJson<GeneralSubmission>("/requests", {
    name: input.name,
    phone: isEmail ? "" : input.contact,
    email: isEmail ? input.contact : "",
    message: input.message,
  });
}

export function getLabelApplications(): LabelApplication[] {
  return labelApplications;
}

export function getLabelApplicationById(
  id: string
): LabelApplication | undefined {
  return labelApplications.find((application) => application.id === id);
}

export async function createLabelApplication(
  input: LabelApplicationInput
): Promise<LabelApplication> {
  return postJson<LabelApplication>("/label-applications", input);
}

export function getDistributionSubmissions(): DistributionSubmission[] {
  return [];
}

export async function createReleaseSubmission(
  input: ReleaseFormValues
): Promise<DistributionSubmission> {
  return postJson<DistributionSubmission>("/distribution-submissions", {
    type: "release",
    release: input,
  });
}

export async function createPitchingSubmission(
  input: PitchingFormValues
): Promise<DistributionSubmission> {
  return postJson<DistributionSubmission>("/distribution-submissions", {
    type: "pitching",
    pitching: input,
  });
}

export const submissionsService = {
  getDemoSubmissions,
  getDemoSubmissionById,
  createDemoSubmission,
  getGeneralSubmissions,
  createGeneralSubmission,
  getLabelApplications,
  getLabelApplicationById,
  createLabelApplication,
  getDistributionSubmissions,
  createReleaseSubmission,
  createPitchingSubmission,
};
