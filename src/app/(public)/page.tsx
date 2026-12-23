import { GallerySection } from "@/components/sections/gallery";
import { HeroSection } from "@/components/sections/hero";
import { PricingSection } from "@/components/sections/pricing";
import { ServicesSection } from "@/components/sections/services";
import { PortfolioSection } from "@/components/sections/shared";
import { WhyUsSection } from "@/components/sections/why-us";
import { createPageMetadata } from "@/lib/seo";
import { ReviewsSection } from "@components/sections/reviews/reviews-section";

import type { Metadata } from "next";

export const metadata: Metadata = createPageMetadata({
  title: "Студия звукозаписи во Владивостоке | ICON MUSIC",
  description:
    "Запись вокала и инструментов, сведение и мастеринг, аранжировки, треки под ключ, дистрибуция и продвижение артистов.",
  path: "/",
});

export default function HomePage() {
  return (
    <main className="w-full">
      <HeroSection />
      <ServicesSection />
      <GallerySection />
      <PricingSection />
      <PortfolioSection />
      <WhyUsSection />
      <ReviewsSection />
    </main>
  );
}
