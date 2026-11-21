import { notFound } from "next/navigation";
import { labelApplications } from "@data/admin-submissions";
import { LabelApplicationDetails } from "@components/admin/label-application-details";

export default async function LabelApplicationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const application = labelApplications.find((item) => item.id === id);
  if (!application) notFound();

  return <LabelApplicationDetails application={application} />;
}
