"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

export default function Pillars() {
  const outerTrackRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: false, amount: 0.25 });

  const [textAppeared, setTextAppeared] = useState(false);
  const [boxesVisible, setBoxesVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Scroll listener inside the pinned section
  useEffect(() => {
    const handleScroll = () => {
      const track = outerTrackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const scrollable = track.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const scrolled = -rect.top;
      const p = Math.min(1, Math.max(0, scrolled / scrollable));
      setScrollProgress(p);

      // Scroll thresholds:
      // When scrolled into view, text appears first.
      // After reaching 20% scroll, boxes become visible.
      if (p >= 0.05) {
        setTextAppeared(true);
      }
      if (p >= 0.2) {
        setBoxesVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // When section enters the viewport, trigger the sequenced animation:
  // 1. Text appears first
  // 2. Then boxes become visible in the space below
  useEffect(() => {
    if (isInView) {
      setTextAppeared(true);

      // Sequence: after text has made its grand entrance (~900ms), reveal the boxes
      const timer = setTimeout(() => {
        setBoxesVisible(true);
      }, 950);

      return () => clearTimeout(timer);
    }
  }, [isInView]);

  return (
    <div
      ref={outerTrackRef}
      className="relative w-full h-[180vh] bg-[#F7F2E9]"
      id="pillars-section"
    >
      {/* Sticky Fullscreen Stage: Keeps the section pinned so the animation unfolds in a single unified space */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-center items-center py-6 sm:py-8 lg:py-10 px-4 sm:px-6 lg:px-8">
        
        {/* Subtle decorative background watermark arch */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.035] flex items-center justify-center">
          <div className="w-[800px] h-[800px] rounded-full border-[40px] border-[#172D50]" />
        </div>

        <div
          ref={contentRef}
          className="max-w-6xl w-full mx-auto flex flex-col items-center justify-between h-full max-h-[820px] relative z-10"
        >
          {/* =========================================================================
              PHASE 1: THE TEXT APPEARS FIRST IN THE SPACE
             ========================================================================= */}
          <div className="text-center max-w-2xl mx-auto pt-2 sm:pt-4 transition-all duration-700">
            {/* Tag / Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: -18 }}
              animate={textAppeared ? { opacity: 1, y: 0 } : { opacity: 0, y: -18 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center gap-3 mb-2 sm:mb-2.5"
            >
              <span className="w-7 sm:w-9 h-[1.5px] bg-[#B59155]" />
              <span className="text-[10px] sm:text-xs font-sans font-semibold tracking-[0.25em] uppercase text-[#A8874E]">
                OPERATIONAL FOUNDATION
              </span>
              <span className="w-7 sm:w-9 h-[1.5px] bg-[#B59155]" />
            </motion.div>

            {/* Main Headline */}
            <div className="overflow-hidden py-0.5">
              <motion.h2
                initial={{ y: "110%", opacity: 0 }}
                animate={textAppeared ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-2xl sm:text-4xl lg:text-5xl font-normal leading-[1.15] tracking-tight text-[#172D50]"
              >
                Built on What Truly Matters.
              </motion.h2>
            </div>

            {/* Subtitle Description */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={textAppeared ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs sm:text-sm text-[#555555] font-light leading-relaxed max-w-lg mx-auto pt-1 sm:pt-2"
            >
              Three structural cornerstones providing international travel agencies with operational certainty and great peace of mind.
            </motion.p>
          </div>

          {/* =========================================================================
              PHASE 2: THEN ONLY THE BOXES & GRAND ARCH BECOME VISIBLE IN THE SPACE
             ========================================================================= */}
          <div className="relative w-full flex flex-col items-center justify-end flex-1 pb-2 sm:pb-4">
            
            {/* Architectural Semicircular Grand Arch (Emerges behind the boxes) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 50 }}
              animate={
                boxesVisible
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.88, y: 50 }
              }
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[420px] sm:max-w-[560px] lg:max-w-[720px] h-[130px] sm:h-[180px] lg:h-[220px] rounded-t-full overflow-hidden -mb-16 sm:-mb-24 lg:-mb-28 border-t-2 border-x-2 border-[#C5A46D]/50 shadow-xl bg-[#0E1D33] z-0"
            >
              <Image
                src="/images/pillar-haram-arch.jpg"
                alt="Masjid al-Haram and Holy Kaaba Colonnade Arch"
                fill
                priority
                unoptimized
                className="object-cover object-top brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
            </motion.div>

            {/* The Three Foreground Feature Boxes */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 max-w-5xl mx-auto w-full relative z-10">
              
              {/* CARD 01: Pre-Purchased Hotel Inventory */}
              <motion.div
                initial={{ opacity: 0, y: 60, scale: 0.94 }}
                animate={
                  boxesVisible
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 60, scale: 0.94 }
                }
                transition={{
                  duration: 0.75,
                  delay: 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-[22px] sm:rounded-[26px] lg:rounded-[28px] bg-white border border-[#E8DFC8] shadow-md hover:shadow-xl p-4 sm:p-5 lg:p-6 transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  {/* Arched Top Image */}
                  <div className="relative aspect-[16/10] w-full rounded-t-full overflow-hidden bg-white mb-3 sm:mb-4">
                    <Image
                      src="/images/pillar-card-1.png"
                      alt="Pre-Purchased Hotel Inventory"
                      fill
                      unoptimized
                      className="object-contain object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Number & Divider */}
                  <div className="flex items-center gap-2 text-[11px] font-sans font-bold text-[#A8874E] tracking-wider mb-1">
                    <span>01</span>
                    <span className="w-6 h-[1.5px] bg-[#B59155] inline-block" />
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-lg sm:text-xl lg:text-2xl text-[#172D50] font-normal leading-snug mb-2 group-hover:text-[#A8874E] transition-colors">
                    Pre-Purchased<br /> Hotel Inventory
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-[#555555] font-light leading-relaxed line-clamp-3 mb-3">
                    Pre-secured room blocks in Makkah and Madinah across Haram-adjacent, mid-tier and value categories.
                  </p>
                </div>

                {/* Arrow Circle */}
                <div className="pt-1 flex justify-start">
                  <Link
                    href="/services/hotel-bookings"
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#C5A46D]/60 flex items-center justify-center text-[#172D50] group-hover:bg-[#C5A46D] group-hover:text-white group-hover:border-[#C5A46D] transition-all duration-300"
                    aria-label="Explore Pre-Purchased Hotel Inventory"
                  >
                    <ArrowRight className="w-3.5 h-3.5 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </motion.div>

              {/* CARD 02: Owned & Operated Transport Fleet (Elevated Hero Card) */}
              <motion.div
                initial={{ opacity: 0, y: 70, scale: 0.94 }}
                animate={
                  boxesVisible
                    ? { opacity: 1, y: -10, scale: 1 }
                    : { opacity: 0, y: 70, scale: 0.94 }
                }
                transition={{
                  duration: 0.75,
                  delay: 0.3,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-[22px] sm:rounded-[26px] lg:rounded-[28px] bg-[#122744] border border-[#C5A46D]/60 shadow-xl p-4 sm:p-5 lg:p-6 text-white hover:shadow-2xl transition-all duration-300 hover:-translate-y-3"
              >
                <div>
                  {/* Arched Top Image */}
                  <div className="relative aspect-[16/10] w-full rounded-t-full overflow-hidden bg-[#122744] mb-3 sm:mb-4">
                    <Image
                      src="/images/pillar-card-2.png"
                      alt="Owned & Operated Transport Fleet"
                      fill
                      unoptimized
                      className="object-contain object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Number & Divider */}
                  <div className="flex items-center gap-2 text-[11px] font-sans font-bold text-[#C5A46D] tracking-wider mb-1">
                    <span>02</span>
                    <span className="w-6 h-[1.5px] bg-[#C5A46D] inline-block" />
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-lg sm:text-xl lg:text-2xl text-white font-normal leading-snug mb-2 group-hover:text-[#C5A46D] transition-colors">
                    Owned & Operated<br /> Transport Fleet
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-cream/80 font-light leading-relaxed line-clamp-3 mb-3">
                    Through our group transport company Basma al Mustaqbal, we coordinate airport transfers and Ziyarat coaches.
                  </p>
                </div>

                {/* Arrow Circle */}
                <div className="pt-1 flex justify-start">
                  <Link
                    href="/services/transportation"
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#C5A46D]/70 flex items-center justify-center text-[#C5A46D] group-hover:bg-[#C5A46D] group-hover:text-[#122744] transition-all duration-300"
                    aria-label="Explore Ground Transportation Fleet"
                  >
                    <ArrowRight className="w-3.5 h-3.5 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </motion.div>

              {/* CARD 03: 24/7 On-Ground Support */}
              <motion.div
                initial={{ opacity: 0, y: 60, scale: 0.94 }}
                animate={
                  boxesVisible
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 60, scale: 0.94 }
                }
                transition={{
                  duration: 0.75,
                  delay: 0.45,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-[22px] sm:rounded-[26px] lg:rounded-[28px] bg-white border border-[#E8DFC8] shadow-md hover:shadow-xl p-4 sm:p-5 lg:p-6 transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  {/* Arched Top Image */}
                  <div className="relative aspect-[16/10] w-full rounded-t-full overflow-hidden bg-white mb-3 sm:mb-4">
                    <Image
                      src="/images/pillar-card-3.png"
                      alt="24/7 On-Ground Support"
                      fill
                      unoptimized
                      className="object-contain object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Number & Divider */}
                  <div className="flex items-center gap-2 text-[11px] font-sans font-bold text-[#A8874E] tracking-wider mb-1">
                    <span>03</span>
                    <span className="w-6 h-[1.5px] bg-[#B59155] inline-block" />
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-lg sm:text-xl lg:text-2xl text-[#172D50] font-normal leading-snug mb-2 group-hover:text-[#A8874E] transition-colors">
                    24/7 On-Ground<br /> Support
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-[#555555] font-light leading-relaxed line-clamp-3 mb-3">
                    A multilingual ground team in Saudi Arabia supported by NOMO Travel Solutions, coordinating bookings around the clock.
                  </p>
                </div>

                {/* Arrow Circle */}
                <div className="pt-1 flex justify-start">
                  <Link
                    href="/about"
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#C5A46D]/60 flex items-center justify-center text-[#172D50] group-hover:bg-[#C5A46D] group-hover:text-white group-hover:border-[#C5A46D] transition-all duration-300"
                    aria-label="Learn about On-Ground Support"
                  >
                    <ArrowRight className="w-3.5 h-3.5 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </motion.div>

            </div>
          </div>

          {/* Subtle bottom indicator */}
          <div className="w-full flex items-center justify-center pt-1 text-[10px] font-sans uppercase tracking-[0.2em] text-[#A8874E]/60">
            <span>Structural Pillars of Mishkat Ground Operations</span>
          </div>

        </div>
      </div>
    </div>
  );
}
