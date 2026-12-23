export interface DemoFile {
  name: string;
  url?: string;
}

export interface DemoSubmission {
  id: string;
  name: string;
  phone: string;
  submittedAt: string;
  demos: DemoFile[];
}

export interface DemoSubmissionInput {
  name: string;
  phone: string;
  demos: DemoFile[];
}
