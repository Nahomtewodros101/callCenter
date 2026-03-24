import { CTASection } from "@/components/cta-section";
import { FeaturesSection } from "@/components/features-section";
import { HeroSection } from "@/components/hero-section";
import { LogosSection } from "@/components/logos-section";
import { PricingSection } from "@/components/pricing-section";
import { SolutionsSection } from "@/components/solutions-section";
import { TestimonialsSection } from "@/components/testimonials-section";

export default function MarketingPage() {
  return (
    <>
      <HeroSection />
      <LogosSection />
      <FeaturesSection />
      <SolutionsSection />
      <TestimonialsSection />
      <PricingSection />
      <CTASection />
    </>
  );
}
