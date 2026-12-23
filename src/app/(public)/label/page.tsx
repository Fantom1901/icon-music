import { createPageMetadata } from "@/lib/seo";
import { LabelArtists } from "@components/sections/label/artists";
import { LabelHero } from "@components/sections/label/hero";
import { HowToJoin } from "@components/sections/label/how-to-join";

import type { Metadata } from "next";

export const metadata: Metadata = createPageMetadata({
  title: "Музыкальный лейбл | ICON MUSIC",
  description:
    "Первый дальневосточный музыкальный лейбл: продвижение артистов, продюсирование, менеджмент и выпуск релизов.",
  path: "/label",
});

export default function LabelPage() {
  return (
    <main className="w-full">
      <LabelHero />
      <HowToJoin />
      <LabelArtists />
    </main>
  );
}
