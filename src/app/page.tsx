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
        Smooth cinematic single-scroll glide.
      */}
      <Hero onComplete={handleComplete} isUnlocked={unlocked} />

      {/* 
        Section 02 and Subsequent Content:
        Elevated on z-10 with a luxury shadow, seamlessly sliding up over
        the pinned video in a continuous architectural curtain glide!
      */}
      <div
        id="mishkat-content"
        className="relative z-10 bg-[#FAF6F0] shadow-[0_-20px_60px_rgba(0,0,0,0.5)]"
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
