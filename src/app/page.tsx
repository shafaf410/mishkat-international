"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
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

      <div
        id="mishkat-content"
        className="relative z-10 w-full shadow-[0_-20px_60px_rgba(0,0,0,0.6)]"
      >
        {/* Section 02: About Mishkat (Kept as is: Sunny morning Clock Tower background) */}
        <AboutPreview />

        {/* 
          Section 03: Operational Foundation (Pillars)
          Static Kaaba & Royal Clock Tower twilight background with the 3 cards moving above it!
        */}
        <div className="relative w-full">
          {/* Static Background Image: Pinned in viewport while scrolling through Pillars */}
          <div className="sticky top-0 w-full h-screen overflow-hidden pointer-events-none -z-10">
            <Image
              src="/images/makkah-twilight-kaaba.jpg"
              alt="Makkah Holy Kaaba and Royal Clock Tower at Twilight"
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-cover object-center"
            />
            {/* Cinematic dark atmospheric scrim for pristine card contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/60" />
            <div className="absolute inset-0 bg-black/20" />
          </div>

          {/* Scrolling Content: The 3 Cards move smoothly ABOVE the static background */}
          <div className="relative -mt-[100vh] z-10">
            <Pillars />
          </div>
        </div>

        {/* Subsequent Sections (Services, Why Mishkat, Timeline, etc.) */}
        <div className="relative z-10 bg-[#FAF6F0]">
          <ServicesPreview />
          <WhyMishkat />
          <PartnershipTimeline />
          <BrandPromise />
          <FinalCTA />
        </div>
      </div>
    </PageTransition>
  );
}
