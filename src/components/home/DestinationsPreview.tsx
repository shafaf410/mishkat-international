"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import ScrollReveal from "../animations/ScrollReveal";

export default function DestinationsPreview() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });

  return (
    <section
      ref={sectionRef}
      className="relative w-full lg:h-screen min-h-[640px] max-h-[1080px] flex flex-col justify-center items-center py-10 sm:py-12 lg:py-0 overflow-hidden bg-[#FAF6F0] text-[#172D50]"
    >
      {/* Background Architectural Islamic Arch Contours */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-30">
        <svg
          className="w-full h-full max-w-6xl text-[#B59155]"
          viewBox="0 0 1000 600"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          {/* Outer Arch */}
          <path d="M 50 600 C 50 200, 300 50, 500 50 C 700 50, 950 200, 950 600" />
          {/* Middle Arch */}
          <path d="M 120 600 C 120 250, 320 110, 500 110 C 680 110, 880 250, 880 600" />
          {/* Inner Arch */}
          <path d="M 190 600 C 190 300, 340 170, 500 170 C 660 170, 810 300, 810 600" />
        </svg>
      </div>

      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center relative z-10">
        
        {/* Centered Top Heading (Compact to fit single screen) */}
        <div className="text-center max-w-xl mx-auto mb-4 sm:mb-6 lg:mb-7 space-y-1 sm:space-y-2">
          <ScrollReveal delay={0.1}>
            <div className="flex items-center justify-center gap-3">
              <span className="w-7 h-[1.5px] bg-[#B59155]" />
              <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.25em] uppercase text-[#A8874E]">
                SACRED FOOTPRINT
              </span>
              <span className="w-7 h-[1.5px] bg-[#B59155]" />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.18}>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-normal leading-[1.08] tracking-tight text-[#172D50]">
              <span>Two Holy Cities. One</span>
              <br className="hidden sm:block" />{" "}
              <span className="italic text-[#B59155] font-light">
                Trusted Partner.
              </span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.25}>
            <p className="text-xs sm:text-sm text-[#555555] font-light leading-relaxed max-w-md mx-auto">
              Curated accommodation and comprehensive operational logistics managed locally in both spiritual centers.
            </p>
          </ScrollReveal>
        </div>

        {/* The Two Rounded Warm White Destination Cards (Single-Screen Fit) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 max-w-5xl mx-auto w-full px-2 sm:px-4">
          
          {/* Card 1: Makkah Al-Mukarramah (Appropriate Kaaba & Masjid al-Haram Image) */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col justify-between rounded-[22px] sm:rounded-[28px] lg:rounded-[32px] bg-white border border-[#E8DFC8] shadow-xl p-4 sm:p-5 lg:p-6 relative overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
          >
            <div>
              {/* Arched Top Image (Holy Kaaba & Colonnades) */}
              <div className="relative aspect-[16/9] max-h-[140px] sm:max-h-[160px] lg:max-h-[175px] w-full rounded-t-[18px] sm:rounded-t-[22px] rounded-b-[8px] overflow-hidden bg-navy-950 mb-3 sm:mb-4">
                <Image
                  src="/images/dest-makkah-kaaba.jpg"
                  alt="Holy Kaaba at Masjid al-Haram Makkah"
                  fill
                  unoptimized
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />

                {/* Dark Pill Badge: 📍 MAKKAH OPERATIONS */}
                <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-md px-3 py-1 rounded-full text-[9px] sm:text-[10px] uppercase font-sans tracking-wider text-[#DFCA9F] font-semibold flex items-center gap-1.5 border border-white/10 z-10">
                  <MapPin className="w-3 h-3 text-[#DFCA9F]" />
                  <span>MAKKAH OPERATIONS</span>
                </div>
              </div>

              {/* Subtitle Tag */}
              <span className="text-[10px] sm:text-[11px] font-sans font-bold tracking-[0.2em] uppercase text-[#A8874E] block mb-1">
                SANCTUARY OF THE HOLY KAABA
              </span>

              {/* Card Title */}
              <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl text-[#172D50] font-normal leading-snug mb-2 group-hover:text-[#A8874E] transition-colors">
                Makkah Al-Mukarramah
              </h3>

              {/* Description */}
              <p className="text-[11px] sm:text-xs text-[#555555] font-light leading-relaxed mb-3 sm:mb-4 max-w-md">
                Our Makkah operations focus on convenient accommodation and coordinated ground services, with inventory across different hotel zones and categories — from Haram-adjacent luxury towers to high-capacity value properties in Aziziyah and Misfalah.
              </p>
            </div>

            {/* Bottom Row: Pill Button + Kaaba Line Art Watermark */}
            <div className="flex items-end justify-between pt-1">
              <Link
                href="/destinations/makkah"
                className="border border-[#B59155]/60 px-5 py-2 rounded-full text-[11px] sm:text-xs font-sans font-bold text-[#A8874E] uppercase tracking-wider hover:bg-[#B59155] hover:text-white transition-all duration-300 inline-flex items-center gap-2 group/btn z-10"
              >
                <span>EXPLORE MAKKAH</span>
                <span className="text-sm transition-transform duration-300 group-hover/btn:translate-x-1 font-normal">
                  →
                </span>
              </Link>

              {/* Kaaba Delicate Line Art Watermark */}
              <div className="w-16 h-12 sm:w-20 sm:h-16 text-[#B59155]/25 opacity-70 pointer-events-none -mr-1 -mb-1">
                <svg viewBox="0 0 100 80" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <polygon points="50,15 80,30 50,45 20,30" stroke="currentColor" />
                  <polygon points="20,30 50,45 50,75 20,60" stroke="currentColor" />
                  <polygon points="80,30 50,45 50,75 80,60" stroke="currentColor" />
                  <line x1="20" y1="36" x2="50" y2="51" stroke="currentColor" strokeWidth="1" />
                  <line x1="80" y1="36" x2="50" y2="51" stroke="currentColor" strokeWidth="1" />
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Madinah Al-Munawwarah (Appropriate Green Dome & Masjid an-Nabawi Image) */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
            transition={{ duration: 0.85, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col justify-between rounded-[22px] sm:rounded-[28px] lg:rounded-[32px] bg-white border border-[#E8DFC8] shadow-xl p-4 sm:p-5 lg:p-6 relative overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
          >
            <div>
              {/* Arched Top Image (Masjid an-Nabawi with Green Dome & Minarets) */}
              <div className="relative aspect-[16/9] max-h-[140px] sm:max-h-[160px] lg:max-h-[175px] w-full rounded-t-[18px] sm:rounded-t-[22px] rounded-b-[8px] overflow-hidden bg-navy-950 mb-3 sm:mb-4">
                <Image
                  src="/images/dest-madinah-nabawi.jpg"
                  alt="Masjid an-Nabawi with Green Dome and Minarets in Madinah"
                  fill
                  unoptimized
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />

                {/* Dark Pill Badge: 📍 MADINAH OPERATIONS */}
                <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-md px-3 py-1 rounded-full text-[9px] sm:text-[10px] uppercase font-sans tracking-wider text-[#DFCA9F] font-semibold flex items-center gap-1.5 border border-white/10 z-10">
                  <MapPin className="w-3 h-3 text-[#DFCA9F]" />
                  <span>MADINAH OPERATIONS</span>
                </div>
              </div>

              {/* Subtitle Tag */}
              <span className="text-[10px] sm:text-[11px] font-sans font-bold tracking-[0.2em] uppercase text-[#A8874E] block mb-1">
                CITY OF THE PROPHET ﷺ
              </span>

              {/* Card Title */}
              <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl text-[#172D50] font-normal leading-snug mb-2 group-hover:text-[#A8874E] transition-colors">
                Madinah Al-Munawwarah
              </h3>

              {/* Description */}
              <p className="text-[11px] sm:text-xs text-[#555555] font-light leading-relaxed mb-3 sm:mb-4 max-w-md">
                With pre-blocked accommodation in the Markaziyah area surrounding Masjid an-Nabawi, Mishkat coordinates stays, arrivals, Ziyarat programs and onward transfers — all handled by our local team with deep knowledge of the city.
              </p>
            </div>

            {/* Bottom Row: Pill Button + Prophet Mosque Dome Line Art Watermark */}
            <div className="flex items-end justify-between pt-1">
              <Link
                href="/destinations/madinah"
                className="border border-[#B59155]/60 px-5 py-2 rounded-full text-[11px] sm:text-xs font-sans font-bold text-[#A8874E] uppercase tracking-wider hover:bg-[#B59155] hover:text-white transition-all duration-300 inline-flex items-center gap-2 group/btn z-10"
              >
                <span>EXPLORE MADINAH</span>
                <span className="text-sm transition-transform duration-300 group-hover/btn:translate-x-1 font-normal">
                  →
                </span>
              </Link>

              {/* Prophet's Mosque Green Dome & Minaret Line Art Watermark */}
              <div className="w-18 h-12 sm:w-22 sm:h-16 text-[#B59155]/25 opacity-70 pointer-events-none -mr-1 -mb-1">
                <svg viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <line x1="25" y1="10" x2="25" y2="75" stroke="currentColor" strokeWidth="1.2" />
                  <polygon points="25,5 28,12 22,12" stroke="currentColor" />
                  <path d="M 45 75 C 45 45, 60 30, 75 30 C 90 30, 105 45, 105 75" stroke="currentColor" />
                  <line x1="75" y1="20" x2="75" y2="30" stroke="currentColor" />
                  <circle cx="75" cy="20" r="1.5" fill="currentColor" />
                  <line x1="115" y1="18" x2="115" y2="75" stroke="currentColor" strokeWidth="1.2" />
                  <polygon points="115,12 118,19 112,19" stroke="currentColor" />
                </svg>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
