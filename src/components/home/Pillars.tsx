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

  const [cardsAnimated, setCardsAnimated] = useState(false);
  const isAutoScrollingRef = useRef(false);
  const autoScrollRafRef = useRef<number | null>(null);
  const hasAutoScrolledRef = useRef(false);

  // Smooth programmatic auto-scroll on a single scroll
  const runAutoScroll = useCallback(() => {
    const track = outerTrackRef.current;
    if (!track || isAutoScrollingRef.current) return;

    isAutoScrollingRef.current = true;
    hasAutoScrolledRef.current = true;

    // Trigger cards/icons animation into the space
    setCardsAnimated(true);

    const startScroll = window.scrollY;
    const targetScroll =
      track.offsetTop + (track.offsetHeight - window.innerHeight);
    const distance = targetScroll - startScroll;
    const duration = 1600;
    const startTime = performance.now();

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
        setCardsAnimated(true);
      }
    };

    autoScrollRafRef.current = requestAnimationFrame(step);
  }, []);

  // Single-scroll trigger
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const track = outerTrackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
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
        const diff = touchStartY - e.touches[0].clientY;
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

  // When section enters the viewport, animate the cards/icons into the open space
  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        setCardsAnimated(true);
      }, 250);

      return () => clearTimeout(timer);
    }
  }, [isInView]);

  return (
    <div
      ref={outerTrackRef}
      className="relative w-full h-[140vh] bg-[#F7F2E9]"
      id="pillars-section"
    >
      {/* Sticky Viewport Stage: Spacious, un-cramped single-screen composition */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-center items-center py-6 sm:py-8 lg:py-10 px-4 sm:px-6 lg:px-8">
        
        {/* Subtle decorative background watermark arch */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.035] flex items-center justify-center">
          <div className="w-[850px] h-[850px] rounded-full border-[50px] border-[#172D50]" />
        </div>

        <div
          ref={contentRef}
          className="max-w-6xl w-full mx-auto flex flex-col items-center justify-center h-full max-h-[820px] relative z-10"
        >
          {/* =========================================================================
              MAJESTIC KAABA ARCH: Centered, Proudly & Accurately Visible
             ========================================================================= */}
          <div className="relative w-full flex flex-col items-center justify-center">
            
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={
                cardsAnimated
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0.4, scale: 0.95, y: 20 }
              }
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[480px] sm:max-w-[640px] lg:max-w-[780px] h-[200px] sm:h-[260px] lg:h-[310px] rounded-t-full overflow-hidden -mb-20 sm:-mb-28 lg:-mb-32 border-t-2 border-x-2 border-[#C5A46D]/70 shadow-2xl bg-[#0a1526] z-0"
            >
              <Image
                src="/images/dest-makkah-kaaba.jpg"
                alt="Holy Kaaba at Masjid al-Haram, Makkah al-Mukarramah"
                fill
                priority
                unoptimized
                className="object-cover object-[center_38%] brightness-100"
              />
              {/* Subtle luxury vignette to anchor the bottom edge */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none" />
              
              {/* Soft gold border glow */}
              <div className="absolute inset-0 rounded-t-full ring-1 ring-inset ring-[#C5A46D]/30 pointer-events-none" />
            </motion.div>

            {/* =========================================================================
                THE THREE ICON/FEATURE BOXES ANIMATING INTO THE SPACE
               ========================================================================= */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 max-w-5xl mx-auto w-full relative z-10 pt-2">
              
              {/* CARD 01: Pre-Purchased Hotel Inventory */}
              <motion.div
                initial={{ opacity: 0, y: 60, scale: 0.92 }}
                animate={
                  cardsAnimated
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 60, scale: 0.92 }
                }
                transition={{
                  duration: 0.8,
                  delay: 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-[22px] sm:rounded-[26px] bg-white border border-[#E8DFC8] shadow-lg hover:shadow-2xl p-4 sm:p-5 lg:p-6 transition-all duration-300 hover:-translate-y-1.5"
              >
                <div>
                  {/* Arched Top Image Icon */}
                  <div className="relative aspect-[16/10] w-full rounded-t-full overflow-hidden bg-white mb-3 sm:mb-4 border border-[#F0E8D8]">
                    <Image
                      src="/images/pillar-card-1.png"
                      alt="Pre-Purchased Hotel Inventory - Masjid an-Nabawi"
                      fill
                      unoptimized
                      className="object-contain object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Number & Divider */}
                  <div className="flex items-center gap-2 text-xs font-sans font-bold text-[#A8874E] tracking-wider mb-1.5">
                    <span>01</span>
                    <span className="w-6 h-[1.5px] bg-[#B59155] inline-block" />
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-lg sm:text-xl lg:text-2xl text-[#172D50] font-normal leading-snug mb-2 group-hover:text-[#A8874E] transition-colors">
                    Pre-Purchased<br /> Hotel Inventory
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-[#555555] font-light leading-relaxed line-clamp-3 mb-4">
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
                initial={{ opacity: 0, y: 70, scale: 0.92 }}
                animate={
                  cardsAnimated
                    ? { opacity: 1, y: -12, scale: 1 }
                    : { opacity: 0, y: 70, scale: 0.92 }
                }
                transition={{
                  duration: 0.8,
                  delay: 0.28,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-[22px] sm:rounded-[26px] bg-[#122744] border border-[#C5A46D]/60 shadow-2xl p-4 sm:p-5 lg:p-6 text-white hover:shadow-2xl transition-all duration-300 hover:-translate-y-4"
              >
                <div>
                  {/* Arched Top Image Icon */}
                  <div className="relative aspect-[16/10] w-full rounded-t-full overflow-hidden bg-[#122744] mb-3 sm:mb-4 border border-[#C5A46D]/30">
                    <Image
                      src="/images/pillar-card-2.png"
                      alt="Owned & Operated Transport Fleet - Basma al Mustaqbal"
                      fill
                      unoptimized
                      className="object-contain object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Number & Divider */}
                  <div className="flex items-center gap-2 text-xs font-sans font-bold text-[#C5A46D] tracking-wider mb-1.5">
                    <span>02</span>
                    <span className="w-6 h-[1.5px] bg-[#C5A46D] inline-block" />
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-lg sm:text-xl lg:text-2xl text-white font-normal leading-snug mb-2 group-hover:text-[#C5A46D] transition-colors">
                    Owned & Operated<br /> Transport Fleet
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-cream/80 font-light leading-relaxed line-clamp-3 mb-4">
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
                initial={{ opacity: 0, y: 60, scale: 0.92 }}
                animate={
                  cardsAnimated
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 60, scale: 0.92 }
                }
                transition={{
                  duration: 0.8,
                  delay: 0.42,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-[22px] sm:rounded-[26px] bg-white border border-[#E8DFC8] shadow-lg hover:shadow-2xl p-4 sm:p-5 lg:p-6 transition-all duration-300 hover:-translate-y-1.5"
              >
                <div>
                  {/* Arched Top Image Icon */}
                  <div className="relative aspect-[16/10] w-full rounded-t-full overflow-hidden bg-white mb-3 sm:mb-4 border border-[#F0E8D8]">
                    <Image
                      src="/images/pillar-card-3.png"
                      alt="24/7 On-Ground Support - NOMO Operations Team"
                      fill
                      unoptimized
                      className="object-contain object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Number & Divider */}
                  <div className="flex items-center gap-2 text-xs font-sans font-bold text-[#A8874E] tracking-wider mb-1.5">
                    <span>03</span>
                    <span className="w-6 h-[1.5px] bg-[#B59155] inline-block" />
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-lg sm:text-xl lg:text-2xl text-[#172D50] font-normal leading-snug mb-2 group-hover:text-[#A8874E] transition-colors">
                    24/7 On-Ground<br /> Support
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-[#555555] font-light leading-relaxed line-clamp-3 mb-4">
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

        </div>
      </div>
    </div>
  );
}
