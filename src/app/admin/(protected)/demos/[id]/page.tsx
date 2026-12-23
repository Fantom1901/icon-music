import { notFound } from "next/navigation";

import { submissionsService } from "@/services/submissions.service";
import { DemoSubmissionDetails } from "@components/admin/demo-submission-details";


interface DemoSubmissionDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function DemoSubmissionDetailPage({
  params,
}: DemoSubmissionDetailPageProps) {
  const { id } = await params;
  const submission = submissionsService.getDemoSubmissionById(id);
  if (!submission) notFound();

  return <DemoSubmissionDetails submission={submission} />;
}
