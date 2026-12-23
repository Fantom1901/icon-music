import React from "react";

import { BusinessServices } from "@/components/sections/business/business-services";
import { BusinessCases } from "@/components/sections/business/cases";
import { BusinessHero } from "@/components/sections/business/hero";
import { createPageMetadata } from "@/lib/seo";
import { Contacts } from "@components/sections/shared/contacts";

import type { Metadata } from "next";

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
