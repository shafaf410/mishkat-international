"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import ScrollReveal from "../animations/ScrollReveal";

export default function Pillars() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });

  return (
    <section
      ref={containerRef}
      className="relative w-full py-20 sm:py-28 lg:py-36 bg-[#F7F2E9] text-[#172D50] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center">
        
        {/* Centered Top Heading with generous breathing room */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 lg:mb-16 space-y-3 sm:space-y-4">
          <ScrollReveal delay={0.1}>
            <div className="flex items-center justify-center gap-3">
              <span className="w-8 h-[1.5px] bg-[#B59155]" />
              <span className="text-[11px] sm:text-xs font-sans font-semibold tracking-[0.25em] uppercase text-[#A8874E]">
                OPERATIONAL FOUNDATION
              </span>
              <span className="w-8 h-[1.5px] bg-[#B59155]" />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.18}>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal leading-[1.12] tracking-tight text-[#172D50]">
              Built on What Truly<br className="hidden sm:block" /> Matters.
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.25}>
            <p className="text-sm sm:text-base text-[#555555] font-light leading-relaxed max-w-xl mx-auto pt-1">
              Three structural cornerstones providing international travel agencies with operational certainty and great peace of mind.
            </p>
          </ScrollReveal>
        </div>

        {/* The Architectural Semicircular Grand Arch (Kaaba & Colonnade) */}
        <div className="relative w-full max-w-[500px] sm:max-w-[680px] lg:max-w-[840px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.96, y: 24 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full h-[220px] sm:h-[300px] lg:h-[380px] rounded-t-full overflow-hidden -mb-28 sm:-mb-36 lg:-mb-48 border-t-2 border-x-2 border-[#C5A46D]/60 shadow-2xl bg-[#0E1D33]"
          >
            <Image
              src="/images/pillar-haram-arch.jpg"
              alt="Masjid al-Haram and Holy Kaaba Colonnade Arch"
              fill
              priority
              unoptimized
              className="object-cover object-top brightness-95"
            />
            {/* Soft sunset & gold vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          </motion.div>
        </div>

        {/* The Three Arched Foreground Feature Cards (Generously Spaced & Elevated) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 lg:gap-8 max-w-6xl mx-auto w-full relative z-10 px-2 sm:px-4">
          
          {/* Card 01: Pre-Purchased Hotel Inventory (White Card) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col justify-between rounded-[26px] sm:rounded-[32px] lg:rounded-[36px] bg-white border border-[#E8DFC8] shadow-lg hover:shadow-2xl p-6 sm:p-7 lg:p-8 transition-all duration-500 hover:-translate-y-1.5"
          >
            <div>
              {/* Arched Top Image */}
              <div className="relative aspect-[16/11] w-full rounded-t-[20px] sm:rounded-t-[24px] lg:rounded-t-[28px] rounded-b-[10px] overflow-hidden bg-navy-950 mb-5 sm:mb-6">
                <Image
                  src="/images/pillar-card-1.jpg"
                  alt="Pre-Purchased Hotel Inventory - Masjid an-Nabawi"
                  fill
                  unoptimized
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Tag / Number */}
              <div className="flex items-center gap-2.5 text-xs font-sans font-bold text-[#A8874E] tracking-wider mb-2">
                <span>01</span>
                <span className="w-8 h-[1.5px] bg-[#B59155] inline-block" />
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl sm:text-3xl text-[#172D50] font-normal leading-snug mb-3 group-hover:text-[#A8874E] transition-colors">
                Pre-Purchased<br /> Hotel Inventory
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#555555] font-light leading-relaxed mb-6">
                Pre-secured room blocks in Makkah and Madinah across Haram-adjacent, mid-tier and value categories.
              </p>
            </div>

            {/* Circular Arrow Button */}
            <div className="pt-2">
              <Link
                href="/services/hotel-bookings"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#C5A46D]/60 flex items-center justify-center text-[#172D50] group-hover:bg-[#C5A46D] group-hover:text-white group-hover:border-[#C5A46D] transition-all duration-300"
                aria-label="Explore Pre-Purchased Hotel Inventory"
              >
                <ArrowRight className="w-4 h-4 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>

          {/* Card 02: Owned & Operated Transport Fleet (Deep Navy Hero Card) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.85, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col justify-between rounded-[26px] sm:rounded-[32px] lg:rounded-[36px] bg-[#122744] border border-[#C5A46D]/60 shadow-2xl p-6 sm:p-7 lg:p-8 text-white hover:shadow-2xl transition-all duration-500 md:-translate-y-4 hover:-translate-y-5"
          >
            <div>
              {/* Arched Top Image */}
              <div className="relative aspect-[16/11] w-full rounded-t-[20px] sm:rounded-t-[24px] lg:rounded-t-[28px] rounded-b-[10px] overflow-hidden bg-navy-950 mb-5 sm:mb-6">
                <Image
                  src="/images/pillar-card-2.jpg"
                  alt="Owned & Operated Transport Fleet - Basma al Mustaqbal"
                  fill
                  unoptimized
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Tag / Number */}
              <div className="flex items-center gap-2.5 text-xs font-sans font-bold text-[#C5A46D] tracking-wider mb-2">
                <span>02</span>
                <span className="w-8 h-[1.5px] bg-[#C5A46D] inline-block" />
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal leading-snug mb-3 group-hover:text-[#C5A46D] transition-colors">
                Owned & Operated<br /> Transport Fleet
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-cream/80 font-light leading-relaxed mb-6">
                Through our group transport company Basma al Mustaqbal, we coordinate airport transfers, intercity journeys and Ziyarat coach programs.
              </p>
            </div>

            {/* Circular Arrow Button */}
            <div className="pt-2">
              <Link
                href="/services/transportation"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#C5A46D]/70 flex items-center justify-center text-[#C5A46D] group-hover:bg-[#C5A46D] group-hover:text-[#122744] transition-all duration-300"
                aria-label="Explore Ground Transportation Fleet"
              >
                <ArrowRight className="w-4 h-4 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>

          {/* Card 03: 24/7 On-Ground Support (White Card) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.85, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col justify-between rounded-[26px] sm:rounded-[32px] lg:rounded-[36px] bg-white border border-[#E8DFC8] shadow-lg hover:shadow-2xl p-6 sm:p-7 lg:p-8 transition-all duration-500 hover:-translate-y-1.5"
          >
            <div>
              {/* Arched Top Image */}
              <div className="relative aspect-[16/11] w-full rounded-t-[20px] sm:rounded-t-[24px] lg:rounded-t-[28px] rounded-b-[10px] overflow-hidden bg-navy-950 mb-5 sm:mb-6">
                <Image
                  src="/images/pillar-card-3.jpg"
                  alt="24/7 On-Ground Support - NOMO Operations Team"
                  fill
                  unoptimized
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Tag / Number */}
              <div className="flex items-center gap-2.5 text-xs font-sans font-bold text-[#A8874E] tracking-wider mb-2">
                <span>03</span>
                <span className="w-8 h-[1.5px] bg-[#B59155] inline-block" />
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl sm:text-3xl text-[#172D50] font-normal leading-snug mb-3 group-hover:text-[#A8874E] transition-colors">
                24/7 On-Ground<br /> Support
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#555555] font-light leading-relaxed mb-6">
                A multilingual ground team in Saudi Arabia supported by NOMO Travel Solutions, coordinating bookings and operations around the clock.
              </p>
            </div>

            {/* Circular Arrow Button */}
            <div className="pt-2">
              <Link
                href="/about"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#C5A46D]/60 flex items-center justify-center text-[#172D50] group-hover:bg-[#C5A46D] group-hover:text-white group-hover:border-[#C5A46D] transition-all duration-300"
                aria-label="Learn about On-Ground Support"
              >
                <ArrowRight className="w-4 h-4 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
