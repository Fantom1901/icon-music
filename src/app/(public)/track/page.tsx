import React from "react";

import { TrackFeatures } from "@/components/sections/track/features";
import { TrackHero } from "@/components/sections/track/hero";
import { createPageMetadata } from "@/lib/seo";
import { PortfolioSection } from "@components/sections/shared";
import { Contacts } from "@components/sections/shared";

import type { Metadata } from "next";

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
