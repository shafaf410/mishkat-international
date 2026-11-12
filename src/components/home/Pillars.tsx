"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";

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
  iconWidth: number;
  iconHeight: number;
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
    iconWidth: 224,
    iconHeight: 170,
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
    iconWidth: 255,
    iconHeight: 169,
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
    iconWidth: 195,
    iconHeight: 190,
  },
];

export default function Pillars() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Manual override toggle state for each card: [card1, card2, card3]
  const [manualOverride, setManualOverride] = useState<boolean[] | null>(null);
  const [scrollStage, setScrollStage] = useState(0);

  // Scroll tracking to trigger staged expansion smoothly
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "center 35%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // If user has manually clicked cards, manual state holds until reset or major scroll change
    if (manualOverride !== null) return;

    if (latest < 0.2) {
      setScrollStage(0); // Stage 0: Show ONLY icons side by side
    } else if (latest < 0.48) {
      setScrollStage(1); // Stage 1: Card 1 expands; Cards 2 & 3 show only icons
    } else if (latest < 0.78) {
      setScrollStage(2); // Stage 2: Cards 1 & 2 expand; Card 3 shows only icon
    } else {
      setScrollStage(3); // Stage 3: All 3 cards fully visible
    }
  });

  // Calculate whether card at index i is currently expanded
  const isCardExpanded = (index: number) => {
    if (manualOverride !== null) {
      return manualOverride[index];
    }
    return scrollStage > index;
  };

  // Toggle card on click
  const handleCardClick = (index: number) => {
    setManualOverride((prev) => {
      const current =
        prev !== null
          ? [...prev]
          : [scrollStage > 0, scrollStage > 1, scrollStage > 2];
      current[index] = !current[index];
      return current;
    });
  };

  // Expand all cards helper
  const handleExpandAll = () => {
    setManualOverride([true, true, true]);
  };

  // Reset to compact helper (show only icons)
  const handleReset = () => {
    setManualOverride([false, false, false]);
    setScrollStage(0);
  };

  const allExpanded = isCardExpanded(0) && isCardExpanded(1) && isCardExpanded(2);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[110vh] py-24 sm:py-32 lg:py-40 flex flex-col items-center justify-center bg-transparent"
      id="pillars-section"
    >
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header & Interactive Scroll Indicator */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 border border-[#D5BE97]/30 text-[11px] font-sans uppercase tracking-[0.22em] text-[#E0BC68] backdrop-blur-md mb-4 shadow-sm">
            <Sparkles className="w-3 h-3 text-[#D1933B]" />
            <span>Core Ground Infrastructure</span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white drop-shadow-md mb-3">
            Built from Frontline Excellence
          </h2>
          
          <p className="text-xs sm:text-sm text-cream/70 font-light max-w-xl mx-auto flex items-center justify-center gap-2">
            <span>Scroll to expand each operational pillar from foundation into full capability</span>
          </p>

          {/* Quick Interactive Stage Pills */}
          <div className="mt-4 flex items-center justify-center gap-2">
            <button
              onClick={() => (allExpanded ? handleReset() : handleExpandAll())}
              className="text-[10px] font-sans font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#B59155]/30 border border-white/15 text-cream hover:text-white transition-all backdrop-blur-sm shadow-sm"
            >
              {allExpanded ? "COLLAPSE TO ICONS" : "EXPAND ALL PILLARS"}
            </button>
          </div>
        </div>

        {/* =========================================================================
            THE THREE INTERACTIVE PILLAR CARDS (Shows ONLY Icons First -> Scroll Expands Boxes & Texts)
            Matches the reference video animation with spring layout physics
           ========================================================================= */}
        <div className="flex flex-wrap md:flex-nowrap items-end justify-center gap-5 sm:gap-6 lg:gap-7 max-w-5xl mx-auto w-full transition-all duration-500">
          {PILLARS_DATA.map((pillar, idx) => {
            const expanded = isCardExpanded(idx);
            const { isHeroCard } = pillar;

            return (
              <motion.div
                key={pillar.id}
                layout
                transition={{
                  layout: { type: "spring", stiffness: 220, damping: 26 },
                }}
                onClick={() => (!expanded ? handleCardClick(idx) : undefined)}
                className={`group relative flex flex-col justify-between overflow-hidden cursor-pointer select-none transition-all duration-500 ${
                  expanded
                    ? `w-full md:flex-1 md:min-w-[280px] md:max-w-[360px] min-h-[530px] sm:min-h-[550px] p-5 sm:p-6 lg:p-7 shadow-2xl rounded-[26px] sm:rounded-[30px] ${
                        isHeroCard
                          ? "bg-gradient-to-b from-[#11233B] via-[#0D1B2E] to-[#102035] border-2 border-[#D1933B]/80 text-white md:-translate-y-4"
                          : "bg-gradient-to-b from-[#FAF4EB] via-[#F4E9D8] to-[#EFE2CE] border border-[#D5BE97] text-[#172D50]"
                      }`
                    : `w-[130px] h-[130px] sm:w-[150px] sm:h-[150px] lg:w-[160px] lg:h-[160px] shrink-0 p-3 sm:p-4 rounded-[26px] sm:rounded-[30px] shadow-xl hover:shadow-2xl hover:scale-105 ${
                        isHeroCard
                          ? "bg-gradient-to-b from-[#FAF4EB] via-[#F4E9D8] to-[#EFE2CE] border-2 border-[#D1933B] shadow-[#D1933B]/20"
                          : "bg-gradient-to-b from-[#FAF4EB] via-[#F4E9D8] to-[#EFE2CE] border border-[#D5BE97]/90"
                      }`
                }`}
              >
                <AnimatePresence mode="wait">
                  {!expanded ? (
                    /* -------------------------------------------------------------
                       COMPACT STATE: SHOWS ONLY THE BESPOKE ICON
                       Clean, uncluttered, luxury presentation with zero distracting text
                       ------------------------------------------------------------- */
                    <motion.div
                      key="compact-icon"
                      initial={{ opacity: 0, scale: 0.88 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.88 }}
                      transition={{ duration: 0.28, ease: "easeInOut" }}
                      className="w-full h-full flex items-center justify-center relative"
                    >
                      <div className="relative w-full h-full flex items-center justify-center p-2 group-hover:scale-110 transition-transform duration-300">
                        <Image
                          src={pillar.iconSrc}
                          alt={pillar.iconAlt}
                          width={idx === 1 ? 110 : idx === 0 ? 95 : 85}
                          height={idx === 1 ? 75 : idx === 0 ? 75 : 85}
                          className="object-contain filter drop-shadow-sm select-none pointer-events-none"
                          priority
                        />
                      </div>
                    </motion.div>
                  ) : (
                    /* -------------------------------------------------------------
                       EXPANDED STATE: Full architectural box with HD photography & texts
                       ------------------------------------------------------------- */
                    <motion.div
                      key="expanded-box"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                      className="w-full h-full flex flex-col justify-between"
                    >
                      <div>
                        {/* Arched Top Image (Razor-Sharp HD Commercial Photography) */}
                        <div
                          className={`relative aspect-[16/11] w-full rounded-t-[100px] sm:rounded-t-[120px] overflow-hidden mb-5 sm:mb-6 shadow-inner ${
                            isHeroCard ? "bg-[#0E1D33]" : "bg-[#0E1D33]/5"
                          }`}
                        >
                          <Image
                            src={pillar.image}
                            alt={pillar.alt}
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
                            <span>{pillar.num}</span>
                            <span
                              className={`w-7 h-[1.5px] inline-block ${
                                isHeroCard ? "bg-[#D1933B]" : "bg-[#B59155]"
                              }`}
                            />
                            <span className="text-[10px] tracking-widest uppercase opacity-75">
                              {pillar.tag}
                            </span>
                          </div>

                          {/* Bespoke Icon Watermark in Expanded View */}
                          <div className="w-8 h-8 relative opacity-85 shrink-0">
                            <Image
                              src={pillar.iconSrc}
                              alt=""
                              fill
                              className="object-contain"
                            />
                          </div>
                        </div>

                        {/* Full Serif Title */}
                        <h3
                          className={`font-serif text-xl sm:text-2xl font-normal leading-snug mb-2.5 transition-colors ${
                            isHeroCard
                              ? "text-white group-hover:text-[#E0BC68]"
                              : "text-[#172D50] group-hover:text-[#9E7734]"
                          }`}
                        >
                          {pillar.fullTitle}
                        </h3>

                        {/* Editorial Description */}
                        <p
                          className={`text-xs sm:text-sm font-light leading-relaxed mb-6 ${
                            isHeroCard ? "text-[#F4E9D8]/85" : "text-[#4D4233]"
                          }`}
                        >
                          {pillar.desc}
                        </p>
                      </div>

                      {/* Arrow Action Circle & Collapse toggle */}
                      <div className="pt-1 flex items-center justify-between">
                        <Link
                          href={pillar.href}
                          onClick={(e) => e.stopPropagation()}
                          className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center transition-all duration-300 ${
                            isHeroCard
                              ? "border-[#D1933B]/70 text-[#E0BC68] hover:bg-[#D1933B] hover:text-[#0D1B2E]"
                              : "border-[#B59155] text-[#172D50] hover:bg-[#B59155] hover:text-white hover:border-[#B59155]"
                          }`}
                          aria-label={pillar.linkText}
                        >
                          <ArrowRight className="w-4 h-4 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5" />
                        </Link>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCardClick(idx);
                          }}
                          className={`text-[10px] font-sans tracking-widest uppercase opacity-60 hover:opacity-100 transition-opacity ${
                            isHeroCard ? "text-[#E0BC68]" : "text-[#9E7734]"
                          }`}
                        >
                          Collapse
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
