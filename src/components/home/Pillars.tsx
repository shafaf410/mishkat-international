"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useMotionValue, useTransform } from "framer-motion";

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

  const scrollProgressMotion = useMotionValue(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      if (scrollableDistance <= 0) return;

      const current = -rect.top;
      const raw = Math.min(1, Math.max(0, current / scrollableDistance));
      scrollProgressMotion.set(raw);
      setScrollProgress(raw);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();

    const lenis = typeof window !== "undefined" ? (window as any).__lenis : null;
    if (lenis && typeof lenis.on === "function") {
      lenis.on("scroll", handleScroll);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (lenis && typeof lenis.off === "function") {
        lenis.off("scroll", handleScroll);
      }
    };
  }, [scrollProgressMotion]);

  // ALL THREE CARDS GROW TOGETHER SLOWLY
  const p = useTransform(scrollProgressMotion, [0.08, 0.84], [0, 1], { clamp: true });

  // Dimensions: Calibrated so full curvy lower shape and action button are 100% visible on any viewport
  const compactW = isMobile ? "100%" : isTablet ? 120 : 140;
  const expandedW1 = isMobile ? "100%" : isTablet ? 230 : 320;
  const expandedW2 = isMobile ? "100%" : isTablet ? 240 : 335;
  const expandedW3 = isMobile ? "100%" : isTablet ? 230 : 320;

  const compactH = isMobile ? 110 : isTablet ? 120 : 140;
  const expandedH1 = isMobile ? 435 : isTablet ? 445 : 465;
  const expandedH2 = isMobile ? 455 : isTablet ? 465 : 485;
  const expandedH3 = isMobile ? 435 : isTablet ? 445 : 465;

  // Real-time continuous width & height driven directly by scroll
  const width1 = useTransform(p, (v) =>
    isMobile ? "100%" : typeof compactW === "number" ? compactW + v * ((expandedW1 as number) - compactW) : 135
  );
  const height1 = useTransform(p, (v) => compactH + v * (expandedH1 - compactH));

  const width2 = useTransform(p, (v) =>
    isMobile ? "100%" : typeof compactW === "number" ? compactW + v * ((expandedW2 as number) - compactW) : 135
  );
  const height2 = useTransform(p, (v) => compactH + v * (expandedH2 - compactH));

  const width3 = useTransform(p, (v) =>
    isMobile ? "100%" : typeof compactW === "number" ? compactW + v * ((expandedW3 as number) - compactW) : 135
  );
  const height3 = useTransform(p, (v) => compactH + v * (expandedH3 - compactH));

  // Opacities & Content Transitions
  const compactOpacity = useTransform(p, [0, 0.24], [1, 0], { clamp: true });
  const compactScale = useTransform(p, [0, 0.24], [1, 0.88], { clamp: true });

  const expandedOpacity = useTransform(p, [0.18, 0.52], [0, 1], { clamp: true });
  const expandedY = useTransform(p, [0.18, 0.52], [16, 0], { clamp: true });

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

  // On mobile (< 768px), render all 3 Pillar cards fully expanded without the scroll-expansion transition
  if (isMobile) {
    return (
      <section
        className="relative w-full py-16 px-4 bg-transparent"
        id="pillars-section"
      >
        <div className="max-w-md mx-auto flex flex-col gap-6">
          {PILLARS_DATA.map((item) => {
            const { isHeroCard } = item;
            return (
              <Link
                key={item.id}
                href={item.href}
                style={{
                  borderTopLeftRadius: 28,
                  borderTopRightRadius: 28,
                  borderBottomLeftRadius: 48,
                  borderBottomRightRadius: 48,
                }}
                className={`group relative flex flex-col justify-between p-5 pb-6 overflow-hidden transition-shadow duration-300 ${
                  isHeroCard
                    ? "bg-gradient-to-b from-[#11233B] via-[#0D1B2E] to-[#102035] border-2 border-[#D1933B] text-white shadow-2xl"
                    : "bg-gradient-to-b from-[#FAF4EB] via-[#F4E9D8] to-[#EFE2CE] border border-[#D5BE97] text-[#172D50] shadow-xl"
                }`}
              >
                <div>
                  <div
                    className={`relative aspect-[16/10] w-full rounded-t-[75px] overflow-hidden mb-3 shadow-inner ${
                      isHeroCard ? "bg-[#0E1D33]" : "bg-[#0E1D33]/5"
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      priority
                      sizes="100vw"
                      className="object-cover object-center"
                    />
                  </div>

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
                    </div>

                    <div className="w-5 h-5 relative opacity-70 shrink-0">
                      <Image
                        src={item.iconSrc}
                        alt=""
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>

                  <h3
                    className={`font-serif text-lg font-normal leading-snug mb-1.5 ${
                      isHeroCard ? "text-white" : "text-[#172D50]"
                    }`}
                  >
                    {item.fullTitle}
                  </h3>

                  <p
                    className={`text-xs font-light leading-relaxed mb-4 ${
                      isHeroCard ? "text-[#F4E9D8]/85" : "text-[#4D4233]"
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>

                <div className="flex items-center justify-start">
                  <span
                    className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm ${
                      isHeroCard
                        ? "bg-[#D1933B] text-[#0D1B2E]"
                        : "border border-[#B59155]/60 bg-white/40 text-[#172D50]"
                    }`}
                    aria-label={item.linkText}
                  >
                    <ArrowRight className="w-4 h-4 stroke-[2]" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    );
  }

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
      className="relative w-full h-[280vh] bg-transparent"
      id="pillars-section"
    >
      {/* Sticky Viewport Stage: Centered in screen with no header texts */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pointer-events-auto">
        <div className="max-w-5xl w-full mx-auto flex flex-col items-center justify-center relative z-10">
          
          {/* =========================================================================
              THE THREE INTERACTIVE PILLAR CARDS
              - Initially display purely as bespoke icons
              - Grow together slowly into full capability as you scroll
              - Curvy shape on the lower side of the box
              - Anchored at bottom
             ========================================================================= */}
          <div className="flex flex-col md:flex-row items-center md:items-end justify-center gap-4 sm:gap-6 lg:gap-8 max-w-5xl mx-auto w-full">
            {cardConfigs.map((cfg, idx) => {
              const { item, width, height } = cfg;
              const { isHeroCard } = item;

              return (
                <motion.div
                  key={item.id}
                  style={{
                    width,
                    height,
                    borderTopLeftRadius: isMobile ? 28 : 34,
                    borderTopRightRadius: isMobile ? 28 : 34,
                    borderBottomLeftRadius: isMobile ? 48 : 56,
                    borderBottomRightRadius: isMobile ? 48 : 56,
                  }}
                  onClick={() => scrollToProgress(allExpanded ? 0.0 : 0.88)}
                  className={`group relative flex flex-col justify-between cursor-pointer select-none transition-shadow duration-300 overflow-hidden ${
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
                        width={idx === 1 ? 95 : idx === 0 ? 80 : 75}
                        height={idx === 1 ? 65 : idx === 0 ? 65 : 75}
                        className="object-contain filter drop-shadow-sm select-none"
                        priority
                      />
                    </div>
                  </motion.div>

                  {/* -------------------------------------------------------------
                      2. EXPANDED STATE: Revealed with deep curvy lower shape
                      Full architectural card with arched HD photo & typography matching reference
                      ------------------------------------------------------------- */}
                  <motion.div
                    style={{
                      opacity: expandedOpacity,
                      y: expandedY,
                    }}
                    className="w-full h-full flex flex-col justify-between p-4 sm:p-5 pb-5 sm:pb-6 relative z-20"
                  >
                    <div>
                      {/* Arched Top Image */}
                      <div
                        className={`relative aspect-[16/10] w-full rounded-t-[75px] sm:rounded-t-[85px] overflow-hidden mb-2 shadow-inner ${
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

                      {/* Number & Divider */}
                      <div className="flex items-center justify-between mb-1">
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
                        </div>

                        {/* Bespoke Icon Watermark in Expanded View */}
                        <div className="w-5 h-5 relative opacity-70 shrink-0">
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
                        className={`font-serif text-base sm:text-lg font-normal leading-snug mb-1 transition-colors ${
                          isHeroCard
                            ? "text-white group-hover:text-[#E0BC68]"
                            : "text-[#172D50] group-hover:text-[#9E7734]"
                        }`}
                      >
                        {item.fullTitle}
                      </h3>

                      {/* Editorial Description */}
                      <p
                        className={`text-[11.5px] sm:text-xs font-light leading-relaxed line-clamp-3 ${
                          isHeroCard ? "text-[#F4E9D8]/85" : "text-[#4D4233]"
                        }`}
                      >
                        {item.desc}
                      </p>
                    </div>

                    {/* Arrow Action Circle - prominent & curved lower area (matching user reference image) */}
                    <div className="pt-2 flex items-center justify-start shrink-0">
                      <Link
                        href={item.href}
                        onClick={(e) => e.stopPropagation()}
                        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm ${
                          isHeroCard
                            ? "bg-[#D1933B] text-[#0D1B2E] hover:bg-[#F2C779]"
                            : "border border-[#B59155]/60 bg-white/40 text-[#172D50] hover:bg-[#B59155] hover:text-white hover:border-[#B59155]"
                        }`}
                        aria-label={item.linkText}
                      >
                        <ArrowRight className="w-4 h-4 stroke-[2] transition-transform duration-300 group-hover:translate-x-0.5" />
                      </Link>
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
