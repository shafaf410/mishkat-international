"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";

interface ServiceItem {
  slug: string;
  num: string;
  title: string;
  subtitle: string;
  desc: string;
  tags: string[];
  isDark: boolean;
  arrowType: "circle-right" | "square-up-right";
}

// SET 1: 01, 02, 03
const SET_1_SERVICES: ServiceItem[] = [
  {
    slug: "umrah-packages",
    num: "01",
    title: "Umrah Packages",
    subtitle: "TURNKEY & TAILORED B2B ITINERARIES",
    desc: "Custom-built itineraries across economy, standard, and VIP tiers — inclusive of visa, accommodation, transport, meals, and ziyarat.",
    tags: ["Economy to VIP", "Full Ground Logistics", "Custom Itineraries"],
    isDark: false,
    arrowType: "square-up-right",
  },
  {
    slug: "visa-processing",
    num: "02",
    title: "Visa Processing",
    subtitle: "OFFICIAL MINISTRY COORDINATION",
    desc: "Fast, reliable visa coordination through approved channels with full documentation support and proactive status monitoring for your agency.",
    tags: ["Ministry Liaison", "Pre-Audit Check", "Real-Time Tracking"],
    isDark: true,
    arrowType: "circle-right",
  },
  {
    slug: "hotel-bookings",
    num: "03",
    title: "Hotel Bookings",
    subtitle: "MAKKAH & MADINAH INVENTORY",
    desc: "Pre-blocked inventory across categories — from Haram-adjacent luxury towers to value-tier properties in Aziziyah, Misfalah, and Markaziyah.",
    tags: ["Pre-Purchased Blocks", "Haram Proximity", "B2B Price Lock"],
    isDark: false,
    arrowType: "square-up-right",
  },
];

// SET 2: 04, 05, 06 (Interchanges colors & cards: Dark, Light, Dark)
const SET_2_SERVICES: ServiceItem[] = [
  {
    slug: "transportation",
    num: "04",
    title: "Ground Transportation",
    subtitle: "BASMA AL MUSTAQBAL FLEET",
    desc: "Owned modern bus fleet and private VIP vehicles coordinating airport transfers, intercity shuttles, and scheduled Ziyarat journeys.",
    tags: ["Dedicated Fleet", "Intercity Shuttles", "Licensed Chauffeurs"],
    isDark: true,
    arrowType: "circle-right",
  },
  {
    slug: "ziyarat",
    num: "05",
    title: "Ziyarat & Guided Tours",
    subtitle: "SPIRITUAL & HISTORIC SITES",
    desc: "Knowledgeable, multilingual spiritual guides conducting organized visits to sacred and historical sites in Makkah and Madinah.",
    tags: ["Multilingual Guides", "AC Luxury Coaches", "Sacred Sites"],
    isDark: false,
    arrowType: "square-up-right",
  },
  {
    slug: "group-vip",
    num: "06",
    title: "VIP & Delegations Handling",
    subtitle: "BESPOKE ROYAL & DIPLOMATIC CARE",
    desc: "High-discretion executive services including private airport lounge reception, luxury sedan transfers, and dedicated protocol leads.",
    tags: ["Private Terminals", "Executive Sedans", "Dedicated Protocol"],
    isDark: true,
    arrowType: "circle-right",
  },
];

export default function ServicesPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSet, setActiveSet] = useState<1 | 2>(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Track scroll position within this 240vh runway
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.5) {
      setActiveSet(1);
    } else {
      setActiveSet(2);
    }
  });

  // =========================================================================
  // INTERCHANGING ANIMATION PHYSICS:
  // As user scrolls through the midpoint (0.35 -> 0.65):
  // - Set 1 slides up and out (-100% y, opacity 1 -> 0)
  // - Set 2 slides up from below into position (100% y -> 0, opacity 0 -> 1)
  // - Slot 1 interchanges: Cream (01) -> Navy (04)
  // - Slot 2 interchanges: Navy (02) -> Cream (05)
  // - Slot 3 interchanges: Cream (03) -> Navy (06)
  // =========================================================================

  // Set 1 Motion Transforms
  const set1Y = useTransform(scrollYProgress, [0.35, 0.58], ["0%", "-115%"], { clamp: true });
  const set1Opacity = useTransform(scrollYProgress, [0.35, 0.52], [1, 0], { clamp: true });
  const set1Scale = useTransform(scrollYProgress, [0.35, 0.58], [1, 0.94], { clamp: true });

  // Set 2 Motion Transforms
  const set2Y = useTransform(scrollYProgress, [0.42, 0.65], ["115%", "0%"], { clamp: true });
  const set2Opacity = useTransform(scrollYProgress, [0.48, 0.65], [0, 1], { clamp: true });
  const set2Scale = useTransform(scrollYProgress, [0.42, 0.65], [0.94, 1], { clamp: true });

  // Scroll to stage helper
  const scrollToSet = (setNumber: 1 | 2) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollableDistance = containerRef.current.offsetHeight - window.innerHeight;
    const targetProg = setNumber === 1 ? 0.15 : 0.78;
    const targetTop = scrollTop + rect.top + Math.max(0, scrollableDistance * targetProg);

    const lenis = typeof window !== "undefined" ? (window as any).__lenis : null;
    if (lenis && typeof lenis.scrollTo === "function") {
      lenis.scrollTo(targetTop, { duration: 1.2 });
    } else {
      window.scrollTo({ top: targetTop, behavior: "smooth" });
    }
  };

  const renderCard = (service: ServiceItem) => {
    const { isDark, arrowType } = service;

    return (
      <Link
        key={service.slug}
        href={`/services/${service.slug}`}
        className={`group relative flex flex-col justify-between h-full p-6 sm:p-7 lg:p-8 rounded-[28px] sm:rounded-[34px] lg:rounded-[38px] rounded-b-[38px] sm:rounded-b-[44px] lg:rounded-b-[50px] transition-all duration-400 ease-out hover:-translate-y-2 select-none overflow-hidden min-h-[380px] sm:min-h-[410px] lg:min-h-[430px] ${
          isDark
            ? "bg-gradient-to-b from-[#11233B] via-[#0D1B2E] to-[#102035] border border-[#D1933B]/50 text-white shadow-2xl hover:border-[#F2C779] hover:shadow-[#D1933B]/20"
            : "bg-gradient-to-b from-[#FAF4EB] via-[#F4E9D8] to-[#EFE2CE] border border-[#D5BE97] text-[#172D50] shadow-xl hover:border-[#B59155] hover:shadow-2xl"
        }`}
      >
        {/* Top Row: Number on Left, Custom Arrow Button on Right */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <span
              className={`font-mono text-sm font-bold tracking-wider ${
                isDark ? "text-[#E0BC68]" : "text-[#9E7734]"
              }`}
            >
              {service.num}
            </span>

            {arrowType === "circle-right" ? (
              <div className="w-8 h-8 rounded-full bg-[#D1933B] text-[#0D1B2E] flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-[#F2C779] shadow-md">
                <ArrowRight className="w-4 h-4 stroke-[2.2] transition-transform duration-300 group-hover:translate-x-0.5" />
              </div>
            ) : (
              <div
                className={`w-8 h-8 rounded-xl border flex items-center justify-center transition-all duration-300 group-hover:scale-105 ${
                  isDark
                    ? "border-white/20 bg-white/5 text-white group-hover:bg-[#D1933B] group-hover:text-[#0D1B2E] group-hover:border-[#D1933B]"
                    : "border-black/10 bg-black/5 text-[#172D50] group-hover:bg-[#172D50] group-hover:text-white group-hover:border-[#172D50]"
                }`}
              >
                <ArrowUpRight className="w-4 h-4 stroke-[2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            )}
          </div>

          {/* Subtitle / Category Kicker */}
          <p
            className={`text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.22em] uppercase mb-2 ${
              isDark ? "text-[#E0BC68]" : "text-[#9E7734]"
            }`}
          >
            {service.subtitle}
          </p>

          {/* Prominent Serif Title */}
          <h3
            className={`font-serif text-2xl sm:text-[27px] font-normal leading-snug mb-3 transition-colors ${
              isDark
                ? "text-white group-hover:text-[#E0BC68]"
                : "text-[#172D50] group-hover:text-[#9E7734]"
            }`}
          >
            {service.title}
          </h3>

          {/* Description */}
          <p
            className={`text-xs sm:text-[13px] font-light leading-relaxed mb-6 ${
              isDark ? "text-[#F4E9D8]/85" : "text-[#4D4233]/90"
            }`}
          >
            {service.desc}
          </p>
        </div>

        {/* Bottom Pill Tags (Matching Reference Video) */}
        <div className="flex flex-wrap gap-2 pt-3 border-t border-current/10 shrink-0">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-sans font-medium transition-colors ${
                isDark
                  ? "bg-white/10 text-[#F4E9D8] border border-white/10 group-hover:border-[#D1933B]/40"
                  : "bg-[#E6D7C0]/70 text-[#4D4233] border border-[#D5BE97]/60 group-hover:border-[#B59155]/70"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </Link>
    );
  };

  return (
    <section
      ref={containerRef}
      className={`relative w-full ${isMobile ? "py-24" : "h-[240vh]"} bg-transparent text-white`}
      id="services-preview-section"
    >
      {/* Pinned Viewport Container for desktop */}
      <div className={`${isMobile ? "relative" : "sticky top-0 h-screen"} w-full flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 pointer-events-auto`}>
        <div className="max-w-6xl w-full mx-auto flex flex-col items-center relative z-10">
          
          {/* Section Header */}
          <div className="text-center mb-6 sm:mb-8 shrink-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 border border-[#D5BE97]/30 text-[11px] font-sans uppercase tracking-[0.22em] text-[#E0BC68] backdrop-blur-md mb-2.5 shadow-sm">
              <Sparkles className="w-3 h-3 text-[#D1933B]" />
              <span>Comprehensive Offerings</span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white drop-shadow-md mb-2">
              Complete Ground Handling. One Reliable Partner.
            </h2>
            
            <p className="text-xs sm:text-sm text-cream/75 font-light max-w-xl mx-auto flex items-center justify-center gap-2">
              <span>Scroll to smoothly interchange between core and specialized capabilities</span>
            </p>

            {/* Interactive Interchange Buttons & Indicators */}
            <div className="mt-3.5 flex items-center justify-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => scrollToSet(1)}
                className={`text-[10px] font-sans font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full border transition-all cursor-pointer ${
                  activeSet === 1
                    ? "bg-[#D1933B] text-[#0D1B2E] border-[#D1933B] shadow-md shadow-[#D1933B]/25"
                    : "bg-white/10 hover:bg-white/20 border-white/15 text-cream hover:text-white"
                }`}
              >
                01 — 03 CORE SERVICES
              </button>

              <button
                type="button"
                onClick={() => scrollToSet(2)}
                className={`text-[10px] font-sans font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full border transition-all cursor-pointer ${
                  activeSet === 2
                    ? "bg-[#D1933B] text-[#0D1B2E] border-[#D1933B] shadow-md shadow-[#D1933B]/25"
                    : "bg-white/10 hover:bg-white/20 border-white/15 text-cream hover:text-white"
                }`}
              >
                04 — 06 SPECIALIZED SERVICES
              </button>

              <Link
                href="/services"
                className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-sans font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full bg-black/30 hover:bg-black/50 border border-[#D1933B]/40 text-[#E0BC68] hover:text-white transition-all backdrop-blur-sm ml-1"
              >
                <span>All Services</span>
                <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* =========================================================================
              THE INTERCHANGING CARDS STAGE:
              Set 1 and Set 2 occupy the EXACT SAME 3 POSITIONS!
              As the user scrolls, Set 1 glides up, and Set 2 slides up to take its place.
              Alternating colors interchange:
                Slot 1: Cream (01)  -> Navy (04)
                Slot 2: Navy (02)   -> Cream (05)
                Slot 3: Cream (03)  -> Navy (06)
             ========================================================================= */}
          {!isMobile ? (
            <div className="relative w-full max-w-5xl h-[440px] sm:h-[460px] flex items-center justify-center">
              
              {/* SET 1 (Cards 01, 02, 03) */}
              <motion.div
                style={{
                  y: set1Y,
                  opacity: set1Opacity,
                  scale: set1Scale,
                  pointerEvents: activeSet === 1 ? "auto" : "none",
                }}
                className="absolute inset-0 grid grid-cols-3 gap-5 lg:gap-6 w-full"
              >
                {SET_1_SERVICES.map(renderCard)}
              </motion.div>

              {/* SET 2 (Cards 04, 05, 06 - Slides in from below to interchange!) */}
              <motion.div
                style={{
                  y: set2Y,
                  opacity: set2Opacity,
                  scale: set2Scale,
                  pointerEvents: activeSet === 2 ? "auto" : "none",
                }}
                className="absolute inset-0 grid grid-cols-3 gap-5 lg:gap-6 w-full"
              >
                {SET_2_SERVICES.map(renderCard)}
              </motion.div>

            </div>
          ) : (
            /* Mobile View: Clean responsive stack of all 6 cards */
            <div className="grid grid-cols-1 gap-5 w-full">
              {[...SET_1_SERVICES, ...SET_2_SERVICES].map(renderCard)}
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
