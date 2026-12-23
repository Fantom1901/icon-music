import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/hero";
import { ServicesSection } from "@/components/sections/services";
import { GallerySection } from "@/components/sections/gallery";
import { PricingSection } from "@/components/sections/pricing";
import { PortfolioSection } from "@/components/sections/shared";
import { WhyUsSection } from "@/components/sections/why-us";
import { ReviewsSection } from "@components/sections/reviews/ReviewsSection";
import { createPageMetadata } from "@/lib/seo";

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
