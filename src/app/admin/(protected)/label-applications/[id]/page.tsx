import { notFound } from "next/navigation";

import { LabelApplicationDetails } from "@components/admin/label-application-details";
import { labelApplications } from "@data/admin-submissions";

interface LabelApplicationDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function LabelApplicationDetailPage({
  params,
}: LabelApplicationDetailPageProps) {
  const { id } = await params;
  const application = labelApplications.find((item) => item.id === id);
  if (!application) notFound();

  return <LabelApplicationDetails application={application} />;
}
