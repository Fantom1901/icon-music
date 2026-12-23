import { notFound } from "next/navigation";
import { demoSubmissions } from "@data/admin-submissions";
import { DemoSubmissionDetails } from "@components/admin/demo-submission-details";

interface DemoSubmissionDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function DemoSubmissionDetailPage({
  params,
}: DemoSubmissionDetailPageProps) {
  const { id } = await params;
  const submission = demoSubmissions.find((item) => item.id === id);
  if (!submission) notFound();

  return <DemoSubmissionDetails submission={submission} />;
}
