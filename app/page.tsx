import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { LogosSection } from "@/components/logos-section";
import { FeaturesSection } from "@/components/features-section";
import { SolutionsSection } from "@/components/solutions-section";
import { PricingSection } from "@/components/pricing-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="relative">
      <Header key="header" />
      <HeroSection />
      <LogosSection />
      <FeaturesSection />
      <SolutionsSection />
      <PricingSection />
      <TestimonialsSection />
      <Footer />
    </main>
  );
}
