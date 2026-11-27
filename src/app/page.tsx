"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { StepsBannerSection } from "@/components/StepsBannerSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { PricingSection } from "@/components/PricingSection";
import { FaqAndContactSection } from "@/components/FaqAndContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [selectedTierId, setSelectedTierId] = useState<string>("kaffah");

  return (
    <div className="min-h-screen flex flex-col bg-[#F1F3EE] text-[#111511]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <StepsBannerSection />
        <PortfolioSection />
        <PricingSection onSelectTier={setSelectedTierId} />
        <FaqAndContactSection selectedTierId={selectedTierId} />
      </main>
      <Footer />
    </div>
  );
}
