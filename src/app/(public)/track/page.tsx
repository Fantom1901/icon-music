import React from "react";
import type { Metadata } from "next";
import { TrackHero } from "@/components/sections/track/hero";
import { TrackFeatures } from "@/components/sections/track/features";
import { PortfolioSection } from "@components/sections/shared";
import { Contacts } from "@components/sections/shared";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Трек под ключ | ICON MUSIC",
  description:
    "Создание авторской песни с нуля: текст, музыка, запись вокала, сведение, мастеринг и передача исключительных прав.",
  path: "/track",
});

export default function TrackPage() {
  return (
    <main>
      <TrackHero />
      <TrackFeatures />
      <PortfolioSection />
      <Contacts />
    </main>
  );
}
