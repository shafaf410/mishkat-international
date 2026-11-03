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
          Section 03 (Pillars) AND Section 04 (ServicesPreview):
          Both sections share the exact same static Kaaba & Royal Clock Tower twilight background!
          The background stays static in the viewport while the 3 Pillar cards and 6 Service cards glide above it!
        */}
        <div className="relative w-full">
          {/* Static Background Image: 100% pure, natural, and vibrant with NO black overlays */}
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
          </div>

          {/* Scrolling Content: The 3 Pillar Cards and 6 Service Cards move smoothly ABOVE the static background */}
          <div className="relative -mt-[100vh] z-10">
            <Pillars />
            <ServicesPreview />
          </div>
        </div>

        {/* 
          Section 05 (Why Mishkat) AND Section 06 (Partnership Timeline):
          Both sections share the exact same static Madinah Masjid an-Nabawi Umbrellas sunset background!
          The background stays static in the viewport while the Ground Leadership cards and Partnership Timeline glide above it!
        */}
        <div className="relative w-full">
          {/* Static Background Image: 100% pure, natural, and vibrant with NO black overlays */}
          <div className="sticky top-0 w-full h-screen overflow-hidden pointer-events-none -z-10">
            <Image
              src="/images/madinah-nabawi-umbrellas.jpg"
              alt="Madinah Masjid an-Nabawi Giant Architectural Umbrellas at Sunset"
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Scrolling Content: WhyMishkat and PartnershipTimeline move smoothly ABOVE the static background */}
          <div className="relative -mt-[100vh] z-10">
            <WhyMishkat />
            <PartnershipTimeline />
          </div>
        </div>

        {/* Subsequent Sections (Brand Promise, Final CTA) */}
        <div className="relative z-10 bg-[#FAF6F0]">
          <BrandPromise />
          <FinalCTA />
        </div>
      </div>
    </PageTransition>
  );
}
