"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";

interface PillarItem {
  id: number;
  num: string;
  tag: string;
  fullTitle: string;
  desc: string;
  image: string;
  alt: string;
  href: string;
  linkText: string;
  isHeroCard?: boolean;
  iconSrc: string;
  iconAlt: string;
}

const PILLARS_DATA: PillarItem[] = [
  {
    id: 1,
    num: "01",
    tag: "DIRECT CONTRACTS",
    fullTitle: "Pre-Purchased Hotel Inventory",
    desc: "Pre-secured room blocks in Makkah and Madinah across Haram-adjacent, mid-tier and value categories.",
    image: "/images/pillar-card-1-hd.jpg",
    alt: "Pre-Purchased Hotel Inventory - Masjid an-Nabawi, Madinah",
    href: "/services/hotel-bookings",
    linkText: "Explore Pre-Purchased Hotel Inventory",
    isHeroCard: false,
    iconSrc: "/images/pillar-icon-hotel.png",
    iconAlt: "Pre-Purchased Hotel Inventory Palace Icon",
  },
  {
    id: 2,
    num: "02",
    tag: "OWNED MOBILITY",
    fullTitle: "Owned & Operated Transport Fleet",
    desc: "Through our group transport company Basma al Mustaqbal, we coordinate airport transfers and Ziyarat coaches.",
    image: "/images/pillar-card-2-hd.jpg",
    alt: "Owned & Operated Transport Fleet - Basma al Mustaqbal",
    href: "/services/transportation",
    linkText: "Explore Ground Transportation Fleet",
    isHeroCard: true,
    iconSrc: "/images/pillar-icon-bus.png",
    iconAlt: "Owned Transport Fleet Bus Icon",
  },
  {
    id: 3,
    num: "03",
    tag: "OPERATIONAL COMMAND",
    fullTitle: "24/7 On-Ground Support",
    desc: "A multilingual ground team in Saudi Arabia supported by NOMO Travel Solutions, coordinating bookings around the clock.",
    image: "/images/pillar-card-3-hd.jpg",
    alt: "24/7 On-Ground Support - NOMO Operations Team",
    href: "/about",
    linkText: "Learn about On-Ground Support",
    isHeroCard: false,
    iconSrc: "/images/pillar-icon-support.png",
    iconAlt: "24/7 On-Ground Support Operations Headset Icon",
  },
];

export default function Pillars() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [windowWidth, setWindowWidth] = useState(1200);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;

  // Track scroll position within this 280vh runway
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollProgress(latest);
  });

  // Smooth continuous scroll progression for each card
  // Card 1 grows smoothly from 0.06 to 0.34
  const p1 = useTransform(scrollYProgress, [0.06, 0.34], [0, 1], { clamp: true });
  // Card 2 grows smoothly from 0.36 to 0.64
  const p2 = useTransform(scrollYProgress, [0.36, 0.64], [0, 1], { clamp: true });
  // Card 3 grows smoothly from 0.66 to 0.94
  const p3 = useTransform(scrollYProgress, [0.66, 0.94], [0, 1], { clamp: true });

  // Desktop Target Dimensions
  // When compact: 135px width x 135px height (shows ONLY the icon)
  // When expanded: 320px width x 540px height (Card 2: 330px x 560px)
  const compactW = isMobile ? "100%" : isTablet ? 120 : 135;
  const expandedW1 = isMobile ? "100%" : isTablet ? 220 : 320;
  const expandedW2 = isMobile ? "100%" : isTablet ? 230 : 335;
  const expandedW3 = isMobile ? "100%" : isTablet ? 220 : 320;

  const compactH = isMobile ? 100 : isTablet ? 120 : 135;
  const expandedH1 = isMobile ? 480 : isTablet ? 500 : 540;
  const expandedH2 = isMobile ? 500 : isTablet ? 520 : 565;
  const expandedH3 = isMobile ? 480 : isTablet ? 500 : 540;

  // Real-time continuous width & height driven directly by scroll (like the reference video!)
  const width1 = useTransform(p1, (v) =>
    isMobile ? "100%" : typeof compactW === "number" ? compactW + v * ((expandedW1 as number) - compactW) : 135
  );
  const height1 = useTransform(p1, (v) => compactH + v * (expandedH1 - compactH));

  const width2 = useTransform(p2, (v) =>
    isMobile ? "100%" : typeof compactW === "number" ? compactW + v * ((expandedW2 as number) - compactW) : 135
  );
  const height2 = useTransform(p2, (v) => compactH + v * (expandedH2 - compactH));

  const width3 = useTransform(p3, (v) =>
    isMobile ? "100%" : typeof compactW === "number" ? compactW + v * ((expandedW3 as number) - compactW) : 135
  );
  const height3 = useTransform(p3, (v) => compactH + v * (expandedH3 - compactH));

  // Opacities & Content Transitions
  // Compact icon fades out as growth begins (0 -> 0.25)
  const compactOpacity1 = useTransform(p1, [0, 0.22], [1, 0], { clamp: true });
  const compactScale1 = useTransform(p1, [0, 0.22], [1, 0.85], { clamp: true });

  const compactOpacity2 = useTransform(p2, [0, 0.22], [1, 0], { clamp: true });
  const compactScale2 = useTransform(p2, [0, 0.22], [1, 0.85], { clamp: true });

  const compactOpacity3 = useTransform(p3, [0, 0.22], [1, 0], { clamp: true });
  const compactScale3 = useTransform(p3, [0, 0.22], [1, 0.85], { clamp: true });

  // Expanded box content smoothly fades in and glides up as the box grows (0.15 -> 0.45)
  const expandedOpacity1 = useTransform(p1, [0.15, 0.45], [0, 1], { clamp: true });
  const expandedY1 = useTransform(p1, [0.15, 0.45], [20, 0], { clamp: true });

  const expandedOpacity2 = useTransform(p2, [0.15, 0.45], [0, 1], { clamp: true });
  const expandedY2 = useTransform(p2, [0.15, 0.45], [20, 0], { clamp: true });

  const expandedOpacity3 = useTransform(p3, [0.15, 0.45], [0, 1], { clamp: true });
  const expandedY3 = useTransform(p3, [0.15, 0.45], [20, 0], { clamp: true });

  // Scroll to exact stage helper
  const scrollToStage = (stageProgress: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollableDistance = containerRef.current.offsetHeight - window.innerHeight;
    const targetTop = scrollTop + rect.top + Math.max(0, scrollableDistance * stageProgress);

    const lenis = typeof window !== "undefined" ? (window as any).__lenis : null;
    if (lenis && typeof lenis.scrollTo === "function") {
      lenis.scrollTo(targetTop, { duration: 1.3 });
    } else {
      window.scrollTo({ top: targetTop, behavior: "smooth" });
    }
  };

  const allExpanded = scrollProgress > 0.85;

  const cardConfigs = [
    {
      item: PILLARS_DATA[0],
      width: width1,
      height: height1,
      compactOpacity: compactOpacity1,
      compactScale: compactScale1,
      expandedOpacity: expandedOpacity1,
      expandedY: expandedY1,
      targetProgress: 0.34,
    },
    {
      item: PILLARS_DATA[1],
      width: width2,
      height: height2,
      compactOpacity: compactOpacity2,
      compactScale: compactScale2,
      expandedOpacity: expandedOpacity2,
      expandedY: expandedY2,
      targetProgress: 0.64,
    },
    {
      item: PILLARS_DATA[2],
      width: width3,
      height: height3,
      compactOpacity: compactOpacity3,
      compactScale: compactScale3,
      expandedOpacity: expandedOpacity3,
      expandedY: expandedY3,
      targetProgress: 0.94,
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[280vh] bg-transparent"
      id="pillars-section"
    >
      {/* Sticky Viewport Stage: stays pinned while user scrolls through the 280vh runway */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 pointer-events-auto">
        <div className="max-w-6xl w-full mx-auto flex flex-col items-center relative z-10">
          
          {/* Section Header & Interactive Scroll Indicator */}
          <div className="text-center mb-6 sm:mb-8 shrink-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 border border-[#D5BE97]/30 text-[11px] font-sans uppercase tracking-[0.22em] text-[#E0BC68] backdrop-blur-md mb-3 shadow-sm">
              <Sparkles className="w-3 h-3 text-[#D1933B]" />
              <span>Core Ground Infrastructure</span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white drop-shadow-md mb-2">
              Built from Frontline Excellence
            </h2>
            
            <p className="text-xs sm:text-sm text-cream/75 font-light max-w-xl mx-auto flex items-center justify-center gap-2">
              <span>Scroll to smoothly grow each operational pillar into full capability</span>
            </p>

            {/* Quick Interactive Stage Pills */}
            <div className="mt-3.5 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => (allExpanded ? scrollToStage(0.0) : scrollToStage(0.96))}
                className="text-[10px] font-sans font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#B59155]/30 border border-white/15 text-cream hover:text-white transition-all backdrop-blur-sm shadow-sm cursor-pointer"
              >
                {allExpanded ? "COLLAPSE TO ICONS" : "EXPAND ALL PILLARS"}
              </button>
            </div>
          </div>

          {/* =========================================================================
              THE THREE INTERACTIVE PILLAR CARDS (Continuous Scroll Growth like the Video)
              Bottom-anchored (items-end): Small icon tiles smoothly grow upwards with scroll!
             ========================================================================= */}
          <div className="flex flex-col md:flex-row items-center md:items-end justify-center gap-4 sm:gap-5 lg:gap-6 max-w-5xl mx-auto w-full">
            {cardConfigs.map((cfg, idx) => {
              const { item, width, height, compactOpacity, compactScale, expandedOpacity, expandedY, targetProgress } = cfg;
              const { isHeroCard } = item;

              return (
                <motion.div
                  key={item.id}
                  style={{
                    width,
                    height,
                  }}
                  onClick={() => scrollToStage(targetProgress)}
                  className={`group relative flex flex-col justify-between overflow-hidden cursor-pointer select-none transition-shadow duration-300 ${
                    isHeroCard
                      ? "rounded-[26px] sm:rounded-[30px] bg-gradient-to-b from-[#11233B] via-[#0D1B2E] to-[#102035] border-2 border-[#D1933B] text-white shadow-2xl hover:border-[#F2C779]"
                      : "rounded-[26px] sm:rounded-[30px] bg-gradient-to-b from-[#FAF4EB] via-[#F4E9D8] to-[#EFE2CE] border border-[#D5BE97] text-[#172D50] shadow-xl hover:shadow-2xl"
                  }`}
                >
                  {/* -------------------------------------------------------------
                      1. COMPACT STATE: SHOWS ONLY THE BESPOKE ICON
                      Centered, clean, uncluttered with zero text
                      ------------------------------------------------------------- */}
                  <motion.div
                    style={{
                      opacity: compactOpacity,
                      scale: compactScale,
                    }}
                    className="absolute inset-0 flex items-center justify-center p-3 pointer-events-none z-10"
                  >
                    <div className="relative w-full h-full flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                      <Image
                        src={item.iconSrc}
                        alt={item.iconAlt}
                        width={idx === 1 ? 100 : idx === 0 ? 85 : 75}
                        height={idx === 1 ? 70 : idx === 0 ? 70 : 75}
                        className="object-contain filter drop-shadow-sm select-none"
                        priority
                      />
                    </div>
                  </motion.div>

                  {/* -------------------------------------------------------------
                      2. EXPANDED STATE: Revealed smoothly as the box grows with scroll
                      Full architectural card with arched HD photo & typography
                      ------------------------------------------------------------- */}
                  <motion.div
                    style={{
                      opacity: expandedOpacity,
                      y: expandedY,
                    }}
                    className="w-full h-full flex flex-col justify-between p-4 sm:p-5 lg:p-6 overflow-hidden relative z-20"
                  >
                    <div>
                      {/* Arched Top Image (Razor-Sharp HD Commercial Photography) */}
                      <div
                        className={`relative aspect-[16/11] w-full rounded-t-[90px] sm:rounded-t-[110px] overflow-hidden mb-3.5 sm:mb-4 shadow-inner ${
                          isHeroCard ? "bg-[#0E1D33]" : "bg-[#0E1D33]/5"
                        }`}
                      >
                        <Image
                          src={item.image}
                          alt={item.alt}
                          fill
                          priority
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 360px"
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>

                      {/* Number & Divider & Bespoke Icon Badge */}
                      <div className="flex items-center justify-between mb-2">
                        <div
                          className={`flex items-center gap-2 text-xs font-sans font-bold tracking-wider ${
                            isHeroCard ? "text-[#E0BC68]" : "text-[#9E7734]"
                          }`}
                        >
                          <span>{item.num}</span>
                          <span
                            className={`w-6 h-[1.5px] inline-block ${
                              isHeroCard ? "bg-[#D1933B]" : "bg-[#B59155]"
                            }`}
                          />
                          <span className="text-[10px] tracking-widest uppercase opacity-75">
                            {item.tag}
                          </span>
                        </div>

                        {/* Bespoke Icon Watermark in Expanded View */}
                        <div className="w-7 h-7 relative opacity-85 shrink-0">
                          <Image
                            src={item.iconSrc}
                            alt=""
                            fill
                            className="object-contain"
                          />
                        </div>
                      </div>

                      {/* Full Serif Title */}
                      <h3
                        className={`font-serif text-lg sm:text-xl font-normal leading-snug mb-2 transition-colors ${
                          isHeroCard
                            ? "text-white group-hover:text-[#E0BC68]"
                            : "text-[#172D50] group-hover:text-[#9E7734]"
                        }`}
                      >
                        {item.fullTitle}
                      </h3>

                      {/* Editorial Description */}
                      <p
                        className={`text-xs sm:text-[13px] font-light leading-relaxed mb-4 line-clamp-3 sm:line-clamp-none ${
                          isHeroCard ? "text-[#F4E9D8]/85" : "text-[#4D4233]"
                        }`}
                      >
                        {item.desc}
                      </p>
                    </div>

                    {/* Arrow Action Circle */}
                    <div className="pt-1 flex items-center justify-between shrink-0">
                      <Link
                        href={item.href}
                        onClick={(e) => e.stopPropagation()}
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                          isHeroCard
                            ? "border-[#D1933B]/70 text-[#E0BC68] hover:bg-[#D1933B] hover:text-[#0D1B2E]"
                            : "border-[#B59155] text-[#172D50] hover:bg-[#B59155] hover:text-white hover:border-[#B59155]"
                        }`}
                        aria-label={item.linkText}
                      >
                        <ArrowRight className="w-4 h-4 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5" />
                      </Link>

                      <span
                        className={`text-[10px] font-sans tracking-widest uppercase opacity-60 ${
                          isHeroCard ? "text-[#E0BC68]" : "text-[#9E7734]"
                        }`}
                      >
                        {isHeroCard
                          ? "Basma Fleet"
                          : idx === 0
                          ? "Makkah Inventory"
                          : "24/7 Operations"}
                      </span>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
