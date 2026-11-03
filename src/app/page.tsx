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
        Next Page / Content:
        Glides smoothly upward into view with luxury physical easing as the video finishes!
      */}
      <div
        id="mishkat-content"
        className={`relative z-20 will-change-transform transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          unlocked
            ? "opacity-100 translate-y-0 shadow-[0_-25px_60px_rgba(0,0,0,0.25)] pointer-events-auto"
            : "opacity-0 translate-y-24 pointer-events-none"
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
