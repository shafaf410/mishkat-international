"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";

export default function Pillars() {
  const outerTrackRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: false, amount: 0.2 });

  const [textAppeared, setTextAppeared] = useState(false);
  const [boxesVisible, setBoxesVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const isAutoScrollingRef = useRef(false);
  const autoScrollRafRef = useRef<number | null>(null);
  const hasAutoScrolledRef = useRef(false);

  // Smooth programmatic auto-scroll triggered on a single scroll
  const runAutoScroll = useCallback(() => {
    const track = outerTrackRef.current;
    if (!track || isAutoScrollingRef.current) return;

    isAutoScrollingRef.current = true;
    hasAutoScrolledRef.current = true;

    // Phase 1: Text appears first immediately
    setTextAppeared(true);

    const startScroll = window.scrollY;
    const targetScroll =
      track.offsetTop + (track.offsetHeight - window.innerHeight);
    const distance = targetScroll - startScroll;
    const duration = 1800; // 1.8s smooth single-scroll transition
    const startTime = performance.now();

    // Phase 2: After 450ms, boxes smoothly emerge in the space
    const boxTimer = setTimeout(() => {
      setBoxesVisible(true);
    }, 450);

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Quintic smooth ease-in-out
      const easeT =
        t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;

      window.scrollTo(0, startScroll + distance * easeT);

      if (t < 1) {
        autoScrollRafRef.current = requestAnimationFrame(step);
      } else {
        isAutoScrollingRef.current = false;
        setBoxesVisible(true);
      }
    };

    autoScrollRafRef.current = requestAnimationFrame(step);

    return () => clearTimeout(boxTimer);
  }, []);

  // Single-scroll detection:
  // A single scroll wheel or touch swipe down triggers the smooth auto-scroll through the entire stage
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const track = outerTrackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      // Only capture when Pillars section is active in the viewport
      if (rect.top <= 120 && rect.bottom >= window.innerHeight - 120) {
        if (e.deltaY > 12 && !isAutoScrollingRef.current && !hasAutoScrolledRef.current) {
          e.preventDefault();
          runAutoScroll();
        }
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const track = outerTrackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      if (rect.top <= 120 && rect.bottom >= window.innerHeight - 120) {
        const touchCurrentY = e.touches[0].clientY;
        const diff = touchStartY - touchCurrentY;
        if (diff > 20 && !isAutoScrollingRef.current && !hasAutoScrolledRef.current) {
          e.preventDefault();
          runAutoScroll();
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      if (autoScrollRafRef.current) {
        cancelAnimationFrame(autoScrollRafRef.current);
      }
    };
  }, [runAutoScroll]);

  // Track standard scroll progression if user scrolls naturally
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

      if (p >= 0.05) {
        setTextAppeared(true);
      }
      if (p >= 0.25) {
        setBoxesVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // When section enters the viewport:
  // Step 1: Text appears first
  // Step 2: Boxes become visible in the space below
  useEffect(() => {
    if (isInView) {
      setTextAppeared(true);

      const timer = setTimeout(() => {
        setBoxesVisible(true);
      }, 800);

      return () => clearTimeout(timer);
    }
  }, [isInView]);

  return (
    <div
      ref={outerTrackRef}
      className="relative w-full h-[160vh] bg-[#F7F2E9]"
      id="pillars-section"
    >
      {/* Sticky Fullscreen Stage: Everything fits within 100vh in a single scroll */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-center items-center py-4 sm:py-6 lg:py-8 px-4 sm:px-6 lg:px-8">
        
        {/* Subtle decorative background watermark arch */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] flex items-center justify-center">
          <div className="w-[850px] h-[850px] rounded-full border-[50px] border-[#172D50]" />
        </div>

        <div
          ref={contentRef}
          className="max-w-6xl w-full mx-auto flex flex-col items-center justify-between h-full max-h-[780px] relative z-10"
        >
          {/* =========================================================================
              PHASE 1: THE TEXT APPEARS FIRST IN THE SPACE
             ========================================================================= */}
          <div className="text-center max-w-2xl mx-auto pt-1 sm:pt-2">
            {/* Tag / Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={textAppeared ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center gap-2.5 mb-1.5 sm:mb-2"
            >
              <span className="w-6 sm:w-8 h-[1.5px] bg-[#B59155]" />
              <span className="text-[10px] sm:text-xs font-sans font-semibold tracking-[0.25em] uppercase text-[#A8874E]">
                OPERATIONAL FOUNDATION
              </span>
              <span className="w-6 sm:w-8 h-[1.5px] bg-[#B59155]" />
            </motion.div>

            {/* Main Headline */}
            <div className="overflow-hidden py-0.5">
              <motion.h2
                initial={{ y: "110%", opacity: 0 }}
                animate={textAppeared ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }}
                transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-2xl sm:text-4xl lg:text-[44px] font-normal leading-[1.15] tracking-tight text-[#172D50]"
              >
                Built on What Truly Matters.
              </motion.h2>
            </div>

            {/* Subtitle Description */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={textAppeared ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs sm:text-sm text-[#555555] font-light leading-relaxed max-w-lg mx-auto pt-1"
            >
              Three structural cornerstones providing international travel agencies with operational certainty and great peace of mind.
            </motion.p>
          </div>

          {/* =========================================================================
              PHASE 2: THEN ONLY THE BOXES & GRAND ARCH BECOME VISIBLE IN THE SPACE
             ========================================================================= */}
          <div className="relative w-full flex flex-col items-center justify-end flex-1 pb-1 sm:pb-3">
            
            {/* Architectural Semicircular Grand Arch (Emerges behind the boxes) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={
                boxesVisible
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.9, y: 40 }
              }
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[400px] sm:max-w-[540px] lg:max-w-[680px] h-[120px] sm:h-[160px] lg:h-[190px] rounded-t-full overflow-hidden -mb-14 sm:-mb-20 lg:-mb-24 border-t-2 border-x-2 border-[#C5A46D]/50 shadow-xl bg-[#0E1D33] z-0"
            >
              <Image
                src="/images/pillar-haram-arch.jpg"
                alt="Masjid al-Haram and Holy Kaaba Colonnade Arch"
                fill
                priority
                unoptimized
                className="object-cover object-top brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none" />
            </motion.div>

            {/* The Three Foreground Feature Boxes */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 lg:gap-5 max-w-5xl mx-auto w-full relative z-10">
              
              {/* CARD 01: Pre-Purchased Hotel Inventory */}
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={
                  boxesVisible
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 50, scale: 0.95 }
                }
                transition={{
                  duration: 0.7,
                  delay: 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-[20px] sm:rounded-[24px] bg-white border border-[#E8DFC8] shadow-md hover:shadow-xl p-3.5 sm:p-4 lg:p-5 transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  {/* Arched Top Image */}
                  <div className="relative aspect-[16/9] w-full rounded-t-full overflow-hidden bg-white mb-2.5 sm:mb-3">
                    <Image
                      src="/images/pillar-card-1.png"
                      alt="Pre-Purchased Hotel Inventory"
                      fill
                      unoptimized
                      className="object-contain object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Number & Divider */}
                  <div className="flex items-center gap-2 text-[10px] font-sans font-bold text-[#A8874E] tracking-wider mb-1">
                    <span>01</span>
                    <span className="w-5 h-[1.5px] bg-[#B59155] inline-block" />
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-base sm:text-lg lg:text-xl text-[#172D50] font-normal leading-snug mb-1.5 group-hover:text-[#A8874E] transition-colors">
                    Pre-Purchased<br /> Hotel Inventory
                  </h3>

                  {/* Description */}
                  <p className="text-[11px] sm:text-xs text-[#555555] font-light leading-relaxed line-clamp-2 mb-2">
                    Pre-secured room blocks in Makkah and Madinah across Haram-adjacent, mid-tier and value categories.
                  </p>
                </div>

                {/* Arrow Circle */}
                <div className="pt-0.5 flex justify-start">
                  <Link
                    href="/services/hotel-bookings"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#C5A46D]/60 flex items-center justify-center text-[#172D50] group-hover:bg-[#C5A46D] group-hover:text-white group-hover:border-[#C5A46D] transition-all duration-300"
                    aria-label="Explore Pre-Purchased Hotel Inventory"
                  >
                    <ArrowRight className="w-3 h-3 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </motion.div>

              {/* CARD 02: Owned & Operated Transport Fleet (Elevated Hero Card) */}
              <motion.div
                initial={{ opacity: 0, y: 60, scale: 0.95 }}
                animate={
                  boxesVisible
                    ? { opacity: 1, y: -8, scale: 1 }
                    : { opacity: 0, y: 60, scale: 0.95 }
                }
                transition={{
                  duration: 0.7,
                  delay: 0.22,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-[20px] sm:rounded-[24px] bg-[#122744] border border-[#C5A46D]/60 shadow-xl p-3.5 sm:p-4 lg:p-5 text-white hover:shadow-2xl transition-all duration-300 hover:-translate-y-2.5"
              >
                <div>
                  {/* Arched Top Image */}
                  <div className="relative aspect-[16/9] w-full rounded-t-full overflow-hidden bg-[#122744] mb-2.5 sm:mb-3">
                    <Image
                      src="/images/pillar-card-2.png"
                      alt="Owned & Operated Transport Fleet"
                      fill
                      unoptimized
                      className="object-contain object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Number & Divider */}
                  <div className="flex items-center gap-2 text-[10px] font-sans font-bold text-[#C5A46D] tracking-wider mb-1">
                    <span>02</span>
                    <span className="w-5 h-[1.5px] bg-[#C5A46D] inline-block" />
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-base sm:text-lg lg:text-xl text-white font-normal leading-snug mb-1.5 group-hover:text-[#C5A46D] transition-colors">
                    Owned & Operated<br /> Transport Fleet
                  </h3>

                  {/* Description */}
                  <p className="text-[11px] sm:text-xs text-cream/80 font-light leading-relaxed line-clamp-2 mb-2">
                    Through our group transport company Basma al Mustaqbal, we coordinate airport transfers and Ziyarat coaches.
                  </p>
                </div>

                {/* Arrow Circle */}
                <div className="pt-0.5 flex justify-start">
                  <Link
                    href="/services/transportation"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#C5A46D]/70 flex items-center justify-center text-[#C5A46D] group-hover:bg-[#C5A46D] group-hover:text-[#122744] transition-all duration-300"
                    aria-label="Explore Ground Transportation Fleet"
                  >
                    <ArrowRight className="w-3 h-3 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </motion.div>

              {/* CARD 03: 24/7 On-Ground Support */}
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={
                  boxesVisible
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 50, scale: 0.95 }
                }
                transition={{
                  duration: 0.7,
                  delay: 0.35,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-[20px] sm:rounded-[24px] bg-white border border-[#E8DFC8] shadow-md hover:shadow-xl p-3.5 sm:p-4 lg:p-5 transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  {/* Arched Top Image */}
                  <div className="relative aspect-[16/9] w-full rounded-t-full overflow-hidden bg-white mb-2.5 sm:mb-3">
                    <Image
                      src="/images/pillar-card-3.png"
                      alt="24/7 On-Ground Support"
                      fill
                      unoptimized
                      className="object-contain object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Number & Divider */}
                  <div className="flex items-center gap-2 text-[10px] font-sans font-bold text-[#A8874E] tracking-wider mb-1">
                    <span>03</span>
                    <span className="w-5 h-[1.5px] bg-[#B59155] inline-block" />
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-base sm:text-lg lg:text-xl text-[#172D50] font-normal leading-snug mb-1.5 group-hover:text-[#A8874E] transition-colors">
                    24/7 On-Ground<br /> Support
                  </h3>

                  {/* Description */}
                  <p className="text-[11px] sm:text-xs text-[#555555] font-light leading-relaxed line-clamp-2 mb-2">
                    A multilingual ground team in Saudi Arabia supported by NOMO Travel Solutions, coordinating bookings around the clock.
                  </p>
                </div>

                {/* Arrow Circle */}
                <div className="pt-0.5 flex justify-start">
                  <Link
                    href="/about"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#C5A46D]/60 flex items-center justify-center text-[#172D50] group-hover:bg-[#C5A46D] group-hover:text-white group-hover:border-[#C5A46D] transition-all duration-300"
                    aria-label="Learn about On-Ground Support"
                  >
                    <ArrowRight className="w-3 h-3 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5" />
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
