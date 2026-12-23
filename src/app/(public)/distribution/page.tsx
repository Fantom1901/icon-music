import { DistributionContent } from "@/components/sections/distribution/distribution-content";
import { createPageMetadata } from "@/lib/seo";

import type { Metadata } from "next";

export const metadata: Metadata = createPageMetadata({
  title: "Дистрибуция | ICON MUSIC",
  description:
    "Доставка релизов на стриминговые площадки, финансовая отчётность, оформление и редакторский питчинг.",
  path: "/distribution",
});

export default function DistributionPage() {
  return <DistributionContent />;
}
