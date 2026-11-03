"use client";

import { useState, useCallback } from "react";
import Hero from "@/components/home/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import Pillars from "@/components/home/Pillars";
import ServicesPreview from "@/components/home/ServicesPreview";
import WhyMishkat from "@/components/home/WhyMishkat";
import PartnershipTimeline from "@/components/home/PartnershipTimeline";
import BrandPromise from "@/components/home/BrandPromise";
import FinalCTA from "@/components/home/FinalCTA";
import PageTransition from "@/components/animations/PageTransition";

export default function HomePage() {
  const [unlocked, setUnlocked] = useState(false);

  const handleComplete = useCallback(() => {
    setUnlocked(true);
  }, []);

  return (
    <PageTransition>
      {/* 
        Hero Section: 120-frame scroll animation of the Hospitality brand film.
        No text blocking the video.
      */}
      <Hero onComplete={handleComplete} isUnlocked={unlocked} />

      {/* 
        Next Page / Content:
        Strictly hidden until the video scroll or auto-scroll finishes!
      */}
      <div
        id="mishkat-content"
        className={`transition-all duration-1000 ease-out ${
          unlocked
            ? "opacity-100 translate-y-0 block"
            : "opacity-0 pointer-events-none hidden"
        }`}
      >
        <AboutPreview />
        <Pillars />
        <ServicesPreview />
        <WhyMishkat />
        <PartnershipTimeline />
        <BrandPromise />
        <FinalCTA />
      </div>
    </PageTransition>
  );
}
