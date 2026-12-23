import { notFound } from "next/navigation";

import { submissionsService } from "@/services/submissions.service";
import { LabelApplicationDetails } from "@components/admin/label-application-details";


interface LabelApplicationDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function LabelApplicationDetailPage({
  params,
}: LabelApplicationDetailPageProps) {
  const { id } = await params;
  const application = submissionsService.getLabelApplicationById(id);
  if (!application) notFound();

  return <LabelApplicationDetails application={application} />;
}
