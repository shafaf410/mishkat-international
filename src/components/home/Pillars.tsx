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

  // Track scroll position within this 300vh runway
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollProgress(latest);
  });

  // ALL THREE CARDS GROW TOGETHER SLOWLY!
  // Single unified progression from 0.08 to 0.84 (broad, slow, luxurious scroll runway)
  const p = useTransform(scrollYProgress, [0.08, 0.84], [0, 1], { clamp: true });

  // Dimensions
  // When compact: 140px width x 140px height (shows ONLY the bespoke icons)
  // When expanded: 320px width x 505px height (Card 2: 335px x 525px with curvy lower sides)
  const compactW = isMobile ? "100%" : isTablet ? 120 : 140;
  const expandedW1 = isMobile ? "100%" : isTablet ? 225 : 320;
  const expandedW2 = isMobile ? "100%" : isTablet ? 235 : 335;
  const expandedW3 = isMobile ? "100%" : isTablet ? 225 : 320;

  const compactH = isMobile ? 110 : isTablet ? 120 : 140;
  const expandedH1 = isMobile ? 470 : isTablet ? 490 : 505;
  const expandedH2 = isMobile ? 490 : isTablet ? 510 : 525;
  const expandedH3 = isMobile ? 470 : isTablet ? 490 : 505;

  // ALL THREE GROW SIMULTANEOUSLY AND SLOWLY WITH SCROLL
  const width1 = useTransform(p, (v) =>
    isMobile ? "100%" : typeof compactW === "number" ? compactW + v * ((expandedW1 as number) - compactW) : 140
  );
  const height1 = useTransform(p, (v) => compactH + v * (expandedH1 - compactH));

  const width2 = useTransform(p, (v) =>
    isMobile ? "100%" : typeof compactW === "number" ? compactW + v * ((expandedW2 as number) - compactW) : 140
  );
  const height2 = useTransform(p, (v) => compactH + v * (expandedH2 - compactH));

  const width3 = useTransform(p, (v) =>
    isMobile ? "100%" : typeof compactW === "number" ? compactW + v * ((expandedW3 as number) - compactW) : 140
  );
  const height3 = useTransform(p, (v) => compactH + v * (expandedH3 - compactH));

  // Opacities & Content Transitions (Synchronized together!)
  // Compact icons fade smoothly out as the cards expand (0.0 -> 0.24)
  const compactOpacity = useTransform(p, [0, 0.24], [1, 0], { clamp: true });
  const compactScale = useTransform(p, [0, 0.24], [1, 0.88], { clamp: true });

  // Expanded box contents fade in and glide up together (0.18 -> 0.52)
  const expandedOpacity = useTransform(p, [0.18, 0.52], [0, 1], { clamp: true });
  const expandedY = useTransform(p, [0.18, 0.52], [20, 0], { clamp: true });

  // Scroll helper
  const scrollToProgress = (targetProg: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollableDistance = containerRef.current.offsetHeight - window.innerHeight;
    const targetTop = scrollTop + rect.top + Math.max(0, scrollableDistance * targetProg);

    const lenis = typeof window !== "undefined" ? (window as any).__lenis : null;
    if (lenis && typeof lenis.scrollTo === "function") {
      lenis.scrollTo(targetTop, { duration: 1.4 });
    } else {
      window.scrollTo({ top: targetTop, behavior: "smooth" });
    }
  };

  const allExpanded = scrollProgress > 0.82;

  const cardConfigs = [
    {
      item: PILLARS_DATA[0],
      width: width1,
      height: height1,
    },
    {
      item: PILLARS_DATA[1],
      width: width2,
      height: height2,
    },
    {
      item: PILLARS_DATA[2],
      width: width3,
      height: height3,
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[300vh] bg-transparent"
      id="pillars-section"
    >
      {/* Sticky Viewport Stage: Pinned in screen while user scrolls through the 300vh runway */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 pointer-events-auto">
        <div className="max-w-6xl w-full mx-auto flex flex-col items-center relative z-10">
          
          {/* Section Header & Interactive Scroll Indicator */}
          <div className="text-center mb-5 sm:mb-7 shrink-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 border border-[#D5BE97]/30 text-[11px] font-sans uppercase tracking-[0.22em] text-[#E0BC68] backdrop-blur-md mb-2.5 shadow-sm">
              <Sparkles className="w-3 h-3 text-[#D1933B]" />
              <span>Core Ground Infrastructure</span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white drop-shadow-md mb-2">
              Built from Frontline Excellence
            </h2>
            
            <p className="text-xs sm:text-sm text-cream/75 font-light max-w-xl mx-auto flex items-center justify-center gap-2">
              <span>Scroll to smoothly grow the operational pillars together into full capability</span>
            </p>

            {/* Quick Interactive Stage Pills */}
            <div className="mt-3 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => (allExpanded ? scrollToProgress(0.0) : scrollToProgress(0.92))}
                className="text-[10px] font-sans font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#B59155]/30 border border-white/15 text-cream hover:text-white transition-all backdrop-blur-sm shadow-sm cursor-pointer"
              >
                {allExpanded ? "COLLAPSE TO ICONS" : "EXPAND ALL PILLARS"}
              </button>
            </div>
          </div>

          {/* =========================================================================
              THE THREE INTERACTIVE PILLAR CARDS
              - Grow together slowly as you scroll
              - Curvy shape on the lower side of the box (rounded-b-[44px] to rounded-b-[54px])
              - Bottom-anchored (items-end)
             ========================================================================= */}
          <div className="flex flex-col md:flex-row items-center md:items-end justify-center gap-4 sm:gap-5 lg:gap-6 max-w-5xl mx-auto w-full">
            {cardConfigs.map((cfg, idx) => {
              const { item, width, height } = cfg;
              const { isHeroCard } = item;

              return (
                <motion.div
                  key={item.id}
                  style={{
                    width,
                    height,
                  }}
                  onClick={() => scrollToProgress(allExpanded ? 0.0 : 0.88)}
                  className={`group relative flex flex-col justify-between overflow-hidden cursor-pointer select-none transition-shadow duration-300 rounded-[30px] sm:rounded-[36px] lg:rounded-[40px] rounded-b-[42px] sm:rounded-b-[48px] lg:rounded-b-[54px] ${
                    isHeroCard
                      ? "bg-gradient-to-b from-[#11233B] via-[#0D1B2E] to-[#102035] border-2 border-[#D1933B] text-white shadow-2xl hover:border-[#F2C779]"
                      : "bg-gradient-to-b from-[#FAF4EB] via-[#F4E9D8] to-[#EFE2CE] border border-[#D5BE97] text-[#172D50] shadow-xl hover:shadow-2xl"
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
                      2. EXPANDED STATE: Grows together with curvy lower shape
                      Full architectural card with arched HD photo & typography
                      ------------------------------------------------------------- */}
                  <motion.div
                    style={{
                      opacity: expandedOpacity,
                      y: expandedY,
                    }}
                    className="w-full h-full flex flex-col justify-between p-4 sm:p-5 pb-5 sm:pb-6 overflow-hidden relative z-20"
                  >
                    <div>
                      {/* Arched Top Image */}
                      <div
                        className={`relative aspect-[16/10] w-full rounded-t-[80px] sm:rounded-t-[100px] overflow-hidden mb-3 shadow-inner ${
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
                      <div className="flex items-center justify-between mb-1.5">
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
                        className={`font-serif text-lg sm:text-[19px] font-normal leading-snug mb-1.5 transition-colors ${
                          isHeroCard
                            ? "text-white group-hover:text-[#E0BC68]"
                            : "text-[#172D50] group-hover:text-[#9E7734]"
                        }`}
                      >
                        {item.fullTitle}
                      </h3>

                      {/* Editorial Description */}
                      <p
                        className={`text-xs sm:text-[12.5px] font-light leading-relaxed mb-3 line-clamp-3 ${
                          isHeroCard ? "text-[#F4E9D8]/85" : "text-[#4D4233]"
                        }`}
                      >
                        {item.desc}
                      </p>
                    </div>

                    {/* Arrow Action Circle & Lower Curvy Accents */}
                    <div className="pt-1 flex items-center justify-between shrink-0">
                      <Link
                        href={item.href}
                        onClick={(e) => e.stopPropagation()}
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-all duration-300 shadow-sm ${
                          isHeroCard
                            ? "border-[#D1933B]/70 text-[#E0BC68] hover:bg-[#D1933B] hover:text-[#0D1B2E]"
                            : "border-[#B59155] text-[#172D50] hover:bg-[#B59155] hover:text-white hover:border-[#B59155]"
                        }`}
                        aria-label={item.linkText}
                      >
                        <ArrowRight className="w-4 h-4 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5" />
                      </Link>

                      <span
                        className={`text-[10px] font-sans font-medium tracking-widest uppercase opacity-70 ${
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
