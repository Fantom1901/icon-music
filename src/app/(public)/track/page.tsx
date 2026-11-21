import React from "react";
import { TrackHero } from "@/components/sections/track/hero";
import { TrackFeatures } from "@/components/sections/track/features";
import { PortfolioSection } from "@components/sections/shared";
import { Contacts } from "@components/sections/shared";


export const metadata = {
  title: "Трек под ключ | ICON MUSIC",
  description:
    "Создание авторской песни с нуля: текст, музыка, запись вокала, сведение, мастеринг и передача исключительных прав.",
};

export default function TrackPage() {
  return (
    <main>
      <TrackHero />
      <TrackFeatures />
      <PortfolioSection/>
      <Contacts/>
    </main>
  );
}