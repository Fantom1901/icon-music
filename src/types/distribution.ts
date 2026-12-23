import type { DemoFile } from "@/types/demo";

export type DistributionTab = "release" | "pitching";

export type ReleaseType = "Single" | "EP" | "Album" | "Mixtape";

export type ReleaseVersion =
  | "Original"
  | "Live"
  | "Cover"
  | "Remix"
  | "Instrumental";

export type DistributionPlan =
  | "Базовая"
  | "Расширенная"
  | "Профессиональная";

export interface ReleaseFormValues {
  email: string;
  phone: string;
  artistName: string;
  releaseTitle: string;
  titleNotes?: string;
  genre: string;
  version: ReleaseVersion;
  distributionType: DistributionPlan;
  releaseType: ReleaseType;
  tracks: string[];
  trackUrl: string;
  releaseDate: string;
  creationDate?: string;
  musicAuthor: string;
  lyricsAuthor: string;
  tiktokTimestamp?: string;
  ringtoneTimestamp?: string;
  hasExplicitLyrics: boolean;
  coverFileName?: string;
  docFileName?: string;
  coverFile?: DemoFile;
  docFile?: DemoFile;
}

export interface PitchingFormValues {
  artistAlias: string;
  releaseTitle: string;
  genre: string;
  aboutArtist: string;
  streamingStats?: string;
}

export interface DistributionSubmission {
  id: string;
  type: DistributionTab;
  submittedAt: string;
  release?: ReleaseFormValues;
  pitching?: PitchingFormValues;
}
