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

const DEMO_SUBMISSION_DELAY_MS = 1000;

const distributionSubmissions: DistributionSubmission[] = [];

let submissionSequence = 0;

function createMockId(prefix: string): string {
  submissionSequence += 1;
  return `${prefix}-${Date.now()}-${submissionSequence}`;
}

function formatSubmissionDate(): string {
  return new Date().toLocaleDateString("ru-RU");
}

function delay(milliseconds: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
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
  await delay(DEMO_SUBMISSION_DELAY_MS);

  const submission: DemoSubmission = {
    id: createMockId("demo"),
    name: input.name,
    phone: input.phone,
    submittedAt: formatSubmissionDate(),
    demos: input.demos,
  };

  demoSubmissions.push(submission);

  return submission;
}

export function getGeneralSubmissions(): GeneralSubmission[] {
  return generalSubmissions;
}

export async function createGeneralSubmission(
  input: ContactFormValues
): Promise<GeneralSubmission> {
  const isEmail = input.contact.includes("@");
  const submission: GeneralSubmission = {
    id: createMockId("request"),
    name: input.name,
    phone: isEmail ? "" : input.contact,
    email: isEmail ? input.contact : "",
    message: input.message,
    submittedAt: formatSubmissionDate(),
  };

  generalSubmissions.push(submission);

  return submission;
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
  const application: LabelApplication = {
    ...input,
    id: createMockId("label"),
    submittedAt: formatSubmissionDate(),
  };

  labelApplications.push(application);

  return application;
}

export function getDistributionSubmissions(): DistributionSubmission[] {
  return distributionSubmissions;
}

export async function createReleaseSubmission(
  input: ReleaseFormValues
): Promise<DistributionSubmission> {
  const submission: DistributionSubmission = {
    id: createMockId("release"),
    type: "release",
    submittedAt: formatSubmissionDate(),
    release: input,
  };

  distributionSubmissions.push(submission);

  return submission;
}

export async function createPitchingSubmission(
  input: PitchingFormValues
): Promise<DistributionSubmission> {
  const submission: DistributionSubmission = {
    id: createMockId("pitching"),
    type: "pitching",
    submittedAt: formatSubmissionDate(),
    pitching: input,
  };

  distributionSubmissions.push(submission);

  return submission;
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
