"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import WidgetShowcase from "@/components/sections/WidgetShowcase";
import StatsSection from "@/components/sections/StatsSection";
import FeaturesGrid from "@/components/sections/FeaturesGrid";
import AIAgentsSection from "@/components/sections/AIAgentsSection";
import SocialProof from "@/components/sections/SocialProof";
import PricingSection from "@/components/sections/PricingSection";
import HowItWorks from "@/components/sections/HowItWorks";
import CTASection from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <WidgetShowcase />
        <StatsSection />
        <FeaturesGrid />
        <AIAgentsSection />
        <HowItWorks />
        <SocialProof />
        <PricingSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
