import type { DemoFile } from "@/types/demo";

export interface LabelApplication {
  id: string;
  artistName: string;
  about: string;
  location: string;
  pastProjects: string;
  streamingLinks: string[];
  releaseAchievements: string;
  promoVisuals: DemoFile[];
  releaseSchedule: string;
  plannedMusic: string;
  demos: DemoFile[];
  collaboration: string;
  socialLinks: string[];
  phone: string;
  email: string;
  submittedAt: string;
}

export type LabelApplicationInput = Omit<
  LabelApplication,
  "id" | "submittedAt"
>;
