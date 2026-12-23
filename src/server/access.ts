export const SUBMISSION_RESOURCES = [
  "demos",
  "requests",
  "label-applications",
  "distribution-submissions",
];

export const CONTENT_RESOURCES = [
  "tracks",
  "reviews",
  "services",
  "pricing",
  "gallery",
];

export function isSubmissionResource(resource: string): boolean {
  return SUBMISSION_RESOURCES.includes(resource);
}

export function isContentResource(resource: string): boolean {
  return CONTENT_RESOURCES.includes(resource);
}
