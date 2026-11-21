import { HeroSection } from "@/components/sections/hero";
import { ServicesSection } from "@/components/sections/services";
import { GallerySection } from "@/components/sections/gallery";
import { PricingSection } from "@/components/sections/pricing";
import { PortfolioSection } from "@/components/sections/shared";
import { WhyUsSection } from "@/components/sections/why-us";
import { ReviewsSection } from "@components/sections/reviews/ReviewsSection";

export default function HomePage() {
  return (
    <main className="w-full">
      <HeroSection />
      <ServicesSection />
      <GallerySection />
      <PricingSection />
      <PortfolioSection />
      <WhyUsSection />
      <ReviewsSection/>
    </main>
  );
}