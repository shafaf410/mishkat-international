"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Pillars() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });

  return (
    <section
      ref={containerRef}
      className="relative w-full py-16 sm:py-20 lg:py-28 bg-[#F7F2E9]"
      id="pillars-section"
    >
      {/* Subtle decorative background watermark arch */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] flex items-center justify-center">
        <div className="w-[850px] h-[850px] rounded-full border-[50px] border-[#172D50]" />
      </div>

      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* =========================================================================
            THE THREE FEATURE BOXES (Razor-Sharp Commercial HD Photography)
            Clean, un-cramped architectural cards with perfect edge-to-edge arches
           ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 lg:gap-8 max-w-5xl mx-auto w-full">
          
          {/* CARD 01: Pre-Purchased Hotel Inventory */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{
              duration: 0.8,
              delay: 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="group flex flex-col justify-between rounded-[26px] sm:rounded-[30px] bg-white border border-[#E8DFC8] shadow-lg hover:shadow-2xl p-5 sm:p-6 lg:p-7 transition-all duration-500 hover:-translate-y-2"
          >
            <div>
              {/* Arched Top Image (Razor-Sharp HD Architectural Photography of Masjid an-Nabawi) */}
              <div className="relative aspect-[16/11] w-full rounded-t-[100px] sm:rounded-t-[120px] overflow-hidden mb-5 sm:mb-6 bg-[#0E1D33]/5 shadow-inner">
                <Image
                  src="/images/pillar-card-1-hd.jpg"
                  alt="Pre-Purchased Hotel Inventory - Masjid an-Nabawi, Madinah"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 360px"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Number & Divider */}
              <div className="flex items-center gap-2 text-xs font-sans font-bold text-[#A8874E] tracking-wider mb-2">
                <span>01</span>
                <span className="w-7 h-[1.5px] bg-[#B59155] inline-block" />
              </div>

              {/* Title */}
              <h3 className="font-serif text-xl sm:text-2xl text-[#172D50] font-normal leading-snug mb-2.5 group-hover:text-[#A8874E] transition-colors">
                Pre-Purchased<br /> Hotel Inventory
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#555555] font-light leading-relaxed line-clamp-3 mb-6">
                Pre-secured room blocks in Makkah and Madinah across Haram-adjacent, mid-tier and value categories.
              </p>
            </div>

            {/* Arrow Circle */}
            <div className="pt-1 flex justify-start">
              <Link
                href="/services/hotel-bookings"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#C5A46D]/60 flex items-center justify-center text-[#172D50] group-hover:bg-[#C5A46D] group-hover:text-white group-hover:border-[#C5A46D] transition-all duration-300"
                aria-label="Explore Pre-Purchased Hotel Inventory"
              >
                <ArrowRight className="w-4 h-4 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>

          {/* CARD 02: Owned & Operated Transport Fleet (Elevated Hero Card) */}
          <motion.div
            initial={{ opacity: 0, y: 55 }}
            animate={isInView ? { opacity: 1, y: -10 } : { opacity: 0, y: 55 }}
            transition={{
              duration: 0.8,
              delay: 0.22,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="group flex flex-col justify-between rounded-[26px] sm:rounded-[30px] bg-[#122744] border border-[#C5A46D]/60 shadow-2xl p-5 sm:p-6 lg:p-7 text-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-4"
          >
            <div>
              {/* Arched Top Image (Razor-Sharp HD Commercial Transport Coach Photography) */}
              <div className="relative aspect-[16/11] w-full rounded-t-[100px] sm:rounded-t-[120px] overflow-hidden mb-5 sm:mb-6 bg-[#0E1D33] shadow-inner">
                <Image
                  src="/images/pillar-card-2-hd.jpg"
                  alt="Owned & Operated Transport Fleet - Basma al Mustaqbal"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 360px"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Number & Divider */}
              <div className="flex items-center gap-2 text-xs font-sans font-bold text-[#C5A46D] tracking-wider mb-2">
                <span>02</span>
                <span className="w-7 h-[1.5px] bg-[#C5A46D] inline-block" />
              </div>

              {/* Title */}
              <h3 className="font-serif text-xl sm:text-2xl text-white font-normal leading-snug mb-2.5 group-hover:text-[#C5A46D] transition-colors">
                Owned & Operated<br /> Transport Fleet
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-cream/80 font-light leading-relaxed line-clamp-3 mb-6">
                Through our group transport company Basma al Mustaqbal, we coordinate airport transfers and Ziyarat coaches.
              </p>
            </div>

            {/* Arrow Circle */}
            <div className="pt-1 flex justify-start">
              <Link
                href="/services/transportation"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#C5A46D]/70 flex items-center justify-center text-[#C5A46D] group-hover:bg-[#C5A46D] group-hover:text-[#122744] transition-all duration-300"
                aria-label="Explore Ground Transportation Fleet"
              >
                <ArrowRight className="w-4 h-4 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>

          {/* CARD 03: 24/7 On-Ground Support */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{
              duration: 0.8,
              delay: 0.35,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="group flex flex-col justify-between rounded-[26px] sm:rounded-[30px] bg-white border border-[#E8DFC8] shadow-lg hover:shadow-2xl p-5 sm:p-6 lg:p-7 transition-all duration-500 hover:-translate-y-2"
          >
            <div>
              {/* Arched Top Image (Razor-Sharp HD Saudi Operations Command Center Photography) */}
              <div className="relative aspect-[16/11] w-full rounded-t-[100px] sm:rounded-t-[120px] overflow-hidden mb-5 sm:mb-6 bg-[#0E1D33]/5 shadow-inner">
                <Image
                  src="/images/pillar-card-3-hd.jpg"
                  alt="24/7 On-Ground Support - NOMO Operations Team"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 360px"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Number & Divider */}
              <div className="flex items-center gap-2 text-xs font-sans font-bold text-[#A8874E] tracking-wider mb-2">
                <span>03</span>
                <span className="w-7 h-[1.5px] bg-[#B59155] inline-block" />
              </div>

              {/* Title */}
              <h3 className="font-serif text-xl sm:text-2xl text-[#172D50] font-normal leading-snug mb-2.5 group-hover:text-[#A8874E] transition-colors">
                24/7 On-Ground<br /> Support
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#555555] font-light leading-relaxed line-clamp-3 mb-6">
                A multilingual ground team in Saudi Arabia supported by NOMO Travel Solutions, coordinating bookings around the clock.
              </p>
            </div>

            {/* Arrow Circle */}
            <div className="pt-1 flex justify-start">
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
