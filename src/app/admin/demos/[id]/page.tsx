import { notFound } from "next/navigation";
import { demoSubmissions } from "@data/admin-submissions";
import { DemoSubmissionDetails } from "@components/admin/demo-submission-details";

export default async function DemoSubmissionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const submission = demoSubmissions.find((item) => item.id === id);
  if (!submission) notFound();

  return <DemoSubmissionDetails submission={submission} />;
}
