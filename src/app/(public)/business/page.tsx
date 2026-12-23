import React from "react";
import type { Metadata } from "next";
import { BusinessHero } from "@/components/sections/business/hero";
import { BusinessServices } from "@/components/sections/business/BusinessServices";
import { BusinessCases } from "@/components/sections/business/cases";
import { Contacts } from "@components/sections/shared/contacts";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Корпоративным клиентам | ICON MUSIC",
  description:
    "Продакшн аудиорекламы, саунд-дизайн, корпоративные гимны и треки под ключ для брендов.",
  path: "/business",
});

export default function BusinessPage() {
  return (
    <main>
      <BusinessHero />
      <BusinessServices />
      <BusinessCases />
      <Contacts />
    </main>
  );
}
