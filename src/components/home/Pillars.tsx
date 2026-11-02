"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import ScrollReveal from "../animations/ScrollReveal";

export default function Pillars() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.25 });

  return (
    <section
      ref={containerRef}
      className="relative w-full lg:h-screen min-h-[640px] max-h-[1080px] flex flex-col justify-center items-center py-10 sm:py-12 lg:py-0 overflow-hidden bg-[#F7F2E9] text-[#172D50]"
    >
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center">
        
        {/* Centered Top Heading (Compact to fit single screen) */}
        <div className="text-center max-w-xl mx-auto mb-4 sm:mb-6 lg:mb-7 space-y-1 sm:space-y-2">
          <ScrollReveal delay={0.1}>
            <div className="flex items-center justify-center gap-3">
              <span className="w-7 h-[1.5px] bg-[#B59155]" />
              <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.25em] uppercase text-[#A8874E]">
                OPERATIONAL FOUNDATION
              </span>
              <span className="w-7 h-[1.5px] bg-[#B59155]" />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.18}>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-normal leading-[1.08] tracking-tight text-[#172D50]">
              Built on What Truly<br className="hidden sm:block" /> Matters.
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.25}>
            <p className="text-xs sm:text-sm text-[#555555] font-light leading-relaxed max-w-md mx-auto">
              Three structural cornerstones providing international travel agencies with operational certainty and great peace of mind.
            </p>
          </ScrollReveal>
        </div>

        {/* The Architectural Semicircular Grand Arch (Kaaba & Colonnade) */}
        <div className="relative w-full max-w-[420px] sm:max-w-[580px] lg:max-w-[720px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full aspect-[2/1] sm:aspect-[2.2/1] rounded-t-full overflow-hidden -mb-20 sm:-mb-28 lg:-mb-36 border-t-2 border-x-2 border-[#C5A46D]/50 shadow-2xl bg-[#0E1D33]"
          >
            <Image
              src="/images/pillar-haram-arch.jpg"
              alt="Masjid al-Haram and Holy Kaaba Colonnade Arch"
              fill
              priority
              unoptimized
              className="object-cover object-center brightness-95"
            />
            {/* Soft sunset glow overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
          </motion.div>
        </div>

        {/* The Three Arched Foreground Feature Cards (Compact Screen-Fit) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 max-w-5xl mx-auto w-full relative z-10 px-2 sm:px-4">
          
          {/* Card 01: Pre-Purchased Hotel Inventory (White Card) */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col justify-between rounded-[22px] sm:rounded-[28px] lg:rounded-[32px] bg-white border border-[#E8DFC8] shadow-xl p-4 sm:p-5 lg:p-6 hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
          >
            <div>
              {/* Arched Top Image */}
              <div className="relative aspect-[16/10] max-h-[120px] sm:max-h-[140px] lg:max-h-[155px] w-full rounded-t-[18px] sm:rounded-t-[22px] rounded-b-[8px] overflow-hidden bg-navy-950 mb-3 sm:mb-4">
                <Image
                  src="/images/pillar-card-1.jpg"
                  alt="Pre-Purchased Hotel Inventory - Masjid an-Nabawi"
                  fill
                  unoptimized
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Tag / Number */}
              <div className="flex items-center gap-2 text-[11px] sm:text-xs font-sans font-bold text-[#A8874E] tracking-wider mb-1">
                <span>01</span>
                <span className="w-7 h-[1.5px] bg-[#B59155] inline-block" />
              </div>

              {/* Title */}
              <h3 className="font-serif text-xl sm:text-2xl text-[#172D50] font-normal leading-snug mb-2 group-hover:text-[#A8874E] transition-colors">
                Pre-Purchased<br className="hidden sm:block" /> Hotel Inventory
              </h3>

              {/* Description */}
              <p className="text-[11px] sm:text-xs text-[#555555] font-light leading-relaxed mb-3 sm:mb-4">
                Pre-secured room blocks in Makkah and Madinah across Haram-adjacent, mid-tier and value categories.
              </p>
            </div>

            {/* Circular Arrow Button */}
            <div>
              <Link
                href="/services/hotel-bookings"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#C5A46D]/60 flex items-center justify-center text-[#172D50] group-hover:bg-[#C5A46D] group-hover:text-white transition-all duration-300"
                aria-label="Explore Pre-Purchased Hotel Inventory"
              >
                <ArrowRight className="w-3.5 h-3.5 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>

          {/* Card 02: Owned & Operated Transport Fleet (Deep Navy Hero Card) */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
            transition={{ duration: 0.85, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col justify-between rounded-[22px] sm:rounded-[28px] lg:rounded-[32px] bg-[#122744] border border-[#C5A46D]/50 shadow-2xl p-4 sm:p-5 lg:p-6 text-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 md:-translate-y-2.5"
          >
            <div>
              {/* Arched Top Image */}
              <div className="relative aspect-[16/10] max-h-[120px] sm:max-h-[140px] lg:max-h-[155px] w-full rounded-t-[18px] sm:rounded-t-[22px] rounded-b-[8px] overflow-hidden bg-navy-950 mb-3 sm:mb-4">
                <Image
                  src="/images/pillar-card-2.jpg"
                  alt="Owned & Operated Transport Fleet - Basma al Mustaqbal"
                  fill
                  unoptimized
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Tag / Number */}
              <div className="flex items-center gap-2 text-[11px] sm:text-xs font-sans font-bold text-[#C5A46D] tracking-wider mb-1">
                <span>02</span>
                <span className="w-7 h-[1.5px] bg-[#C5A46D] inline-block" />
              </div>

              {/* Title */}
              <h3 className="font-serif text-xl sm:text-2xl text-white font-normal leading-snug mb-2 group-hover:text-[#C5A46D] transition-colors">
                Owned & Operated<br className="hidden sm:block" /> Transport Fleet
              </h3>

              {/* Description */}
              <p className="text-[11px] sm:text-xs text-cream/80 font-light leading-relaxed mb-3 sm:mb-4">
                Through our group transport company Basma al Mustaqbal, we coordinate airport transfers, intercity journeys and Ziyarat coach programs.
              </p>
            </div>

            {/* Circular Arrow Button */}
            <div>
              <Link
                href="/services/transportation"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#C5A46D]/70 flex items-center justify-center text-[#C5A46D] group-hover:bg-[#C5A46D] group-hover:text-[#122744] transition-all duration-300"
                aria-label="Explore Ground Transportation Fleet"
              >
                <ArrowRight className="w-3.5 h-3.5 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>

          {/* Card 03: 24/7 On-Ground Support (White Card) */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
            transition={{ duration: 0.85, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col justify-between rounded-[22px] sm:rounded-[28px] lg:rounded-[32px] bg-white border border-[#E8DFC8] shadow-xl p-4 sm:p-5 lg:p-6 hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
          >
            <div>
              {/* Arched Top Image */}
              <div className="relative aspect-[16/10] max-h-[120px] sm:max-h-[140px] lg:max-h-[155px] w-full rounded-t-[18px] sm:rounded-t-[22px] rounded-b-[8px] overflow-hidden bg-navy-950 mb-3 sm:mb-4">
                <Image
                  src="/images/pillar-card-3.jpg"
                  alt="24/7 On-Ground Support - NOMO Operations Team"
                  fill
                  unoptimized
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Tag / Number */}
              <div className="flex items-center gap-2 text-[11px] sm:text-xs font-sans font-bold text-[#A8874E] tracking-wider mb-1">
                <span>03</span>
                <span className="w-7 h-[1.5px] bg-[#B59155] inline-block" />
              </div>

              {/* Title */}
              <h3 className="font-serif text-xl sm:text-2xl text-[#172D50] font-normal leading-snug mb-2 group-hover:text-[#A8874E] transition-colors">
                24/7 On-Ground<br className="hidden sm:block" /> Support
              </h3>

              {/* Description */}
              <p className="text-[11px] sm:text-xs text-[#555555] font-light leading-relaxed mb-3 sm:mb-4">
                A multilingual ground team in Saudi Arabia supported by NOMO Travel Solutions, coordinating bookings and operations around the clock.
              </p>
            </div>

            {/* Circular Arrow Button */}
            <div>
              <Link
                href="/about"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#C5A46D]/60 flex items-center justify-center text-[#172D50] group-hover:bg-[#C5A46D] group-hover:text-white transition-all duration-300"
                aria-label="Learn about On-Ground Support"
              >
                <ArrowRight className="w-3.5 h-3.5 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
