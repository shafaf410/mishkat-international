"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Bus, Headset, Maximize2, Sparkles } from "lucide-react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";

// Custom authentic Islamic Mosque Dome & Minarets Architectural Silhouette SVG
function MosqueIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor">
      {/* Central Spire Crescent */}
      <path d="M12 2v2.5M12 2a1.2 1.2 0 0 1 1.2 1.2M12 4.5c-2.8 1.8-4.2 4.6-4.2 7h8.4c0-2.4-1.4-5.2-4.2-7z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Main Sanctuary Arched Gateway */}
      <path d="M4 11.5h16V21H4z" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M9.5 21v-4.5a2.5 2.5 0 0 1 5 0V21" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Left and Right Flanking Minarets with Spires */}
      <path d="M2.5 9l1.5-3 1.5 3v12H2.5zM18.5 9l1.5-3 1.5 3v12h-3z" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

interface PillarItem {
  id: number;
  num: string;
  tag: string;
  compactTitle: string;
  compactSub: string;
  fullTitle: string;
  desc: string;
  image: string;
  alt: string;
  href: string;
  linkText: string;
  isHeroCard?: boolean;
  IconComponent: any;
}

const PILLARS_DATA: PillarItem[] = [
  {
    id: 1,
    num: "01",
    tag: "DIRECT CONTRACTS",
    compactTitle: "HOTEL INVENTORY",
    compactSub: "Makkah & Madinah",
    fullTitle: "Pre-Purchased Hotel Inventory",
    desc: "Pre-secured room blocks in Makkah and Madinah across Haram-adjacent, mid-tier and value categories.",
    image: "/images/pillar-card-1-hd.jpg",
    alt: "Pre-Purchased Hotel Inventory - Masjid an-Nabawi, Madinah",
    href: "/services/hotel-bookings",
    linkText: "Explore Pre-Purchased Hotel Inventory",
    isHeroCard: false,
    IconComponent: MosqueIcon,
  },
  {
    id: 2,
    num: "02",
    tag: "OWNED MOBILITY",
    compactTitle: "TRANSPORT FLEET",
    compactSub: "Basma al Mustaqbal",
    fullTitle: "Owned & Operated Transport Fleet",
    desc: "Through our group transport company Basma al Mustaqbal, we coordinate airport transfers and Ziyarat coaches.",
    image: "/images/pillar-card-2-hd.jpg",
    alt: "Owned & Operated Transport Fleet - Basma al Mustaqbal",
    href: "/services/transportation",
    linkText: "Explore Ground Transportation Fleet",
    isHeroCard: true,
    IconComponent: Bus,
  },
  {
    id: 3,
    num: "03",
    tag: "OPERATIONAL COMMAND",
    compactTitle: "24/7 GROUND SUPPORT",
    compactSub: "NOMO Operations",
    fullTitle: "24/7 On-Ground Support",
    desc: "A multilingual ground team in Saudi Arabia supported by NOMO Travel Solutions, coordinating bookings around the clock.",
    image: "/images/pillar-card-3-hd.jpg",
    alt: "24/7 On-Ground Support - NOMO Operations Team",
    href: "/about",
    linkText: "Learn about On-Ground Support",
    isHeroCard: false,
    IconComponent: Headset,
  },
];

export default function Pillars() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Manual override toggle state for each card: [card1, card2, card3]
  const [manualOverride, setManualOverride] = useState<boolean[] | null>(null);
  const [scrollStage, setScrollStage] = useState(0);

  // Scroll tracking to trigger staged expansion
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "center 45%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // If user has not manually clicked cards, scroll naturally drives the expansion stages
    if (manualOverride !== null) return;

    if (latest < 0.2) {
      setScrollStage(0); // All 3 compact: Mosque, Bus, IT
    } else if (latest < 0.5) {
      setScrollStage(1); // Card 1 expands; Cards 2 & 3 compact
    } else if (latest < 0.8) {
      setScrollStage(2); // Cards 1 & 2 expand; Card 3 compact
    } else {
      setScrollStage(3); // All 3 fully expanded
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
      const current = prev !== null ? [...prev] : [scrollStage > 0, scrollStage > 1, scrollStage > 2];
      current[index] = !current[index];
      return current;
    });
  };

  // Expand all cards helper
  const handleExpandAll = () => {
    setManualOverride([true, true, true]);
  };

  // Reset to compact helper
  const handleReset = () => {
    setManualOverride([false, false, false]);
    setScrollStage(0);
  };

  const allExpanded = isCardExpanded(0) && isCardExpanded(1) && isCardExpanded(2);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen py-24 sm:py-32 lg:py-40 flex flex-col items-center justify-center bg-transparent"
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
              className="text-[10px] font-sans font-semibold tracking-widest uppercase px-3 py-1 rounded-full bg-white/10 hover:bg-[#B59155]/30 border border-white/15 text-cream hover:text-white transition-all backdrop-blur-sm"
            >
              {allExpanded ? "COLLAPSE TO ICONS" : "EXPAND ALL PILLARS"}
            </button>
          </div>
        </div>

        {/* =========================================================================
            THE THREE INTERACTIVE PILLAR CARDS (Compact Icon -> Expanded Architecture)
            Matches the animated layout from the user video with spring expansion physics
           ========================================================================= */}
        <div className="flex flex-wrap md:flex-nowrap items-end justify-center gap-5 sm:gap-6 lg:gap-7 max-w-5xl mx-auto w-full">
          {PILLARS_DATA.map((pillar, idx) => {
            const expanded = isCardExpanded(idx);
            const { isHeroCard, IconComponent } = pillar;

            return (
              <motion.div
                key={pillar.id}
                layout
                transition={{
                  layout: { type: "spring", stiffness: 220, damping: 26 },
                }}
                onClick={() => (!expanded ? handleCardClick(idx) : undefined)}
                className={`group relative flex flex-col justify-between overflow-hidden cursor-pointer select-none transition-shadow duration-500 ${
                  expanded
                    ? "w-full md:flex-1 md:min-w-[280px] md:max-w-[360px] min-h-[530px] sm:min-h-[550px] p-5 sm:p-6 lg:p-7 shadow-2xl"
                    : "w-full sm:w-[220px] md:w-[200px] lg:w-[220px] h-[210px] sm:h-[220px] shrink-0 p-5 shadow-lg hover:shadow-2xl"
                } ${
                  isHeroCard
                    ? `rounded-[26px] sm:rounded-[30px] bg-gradient-to-b from-[#11233B] via-[#0D1B2E] to-[#102035] border-2 border-[#D1933B]/80 text-white ${
                        expanded ? "md:-translate-y-4" : ""
                      }`
                    : "rounded-[26px] sm:rounded-[30px] bg-gradient-to-b from-[#FAF4EB] via-[#F4E9D8] to-[#EFE2CE] border border-[#D5BE97] text-[#172D50]"
                }`}
              >
                <AnimatePresence mode="wait">
                  {!expanded ? (
                    /* -------------------------------------------------------------
                       COMPACT ICON STATE: Initially shows Mosque, Bus, IT with small words
                       ------------------------------------------------------------- */
                    <motion.div
                      key="compact"
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      transition={{ duration: 0.28, ease: "easeInOut" }}
                      className="w-full h-full flex flex-col items-center justify-between text-center"
                    >
                      {/* Top Numeral Tag */}
                      <div className="w-full flex items-center justify-between">
                        <span
                          className={`text-[10px] font-sans font-bold tracking-widest ${
                            isHeroCard ? "text-[#E0BC68]" : "text-[#9E7734]"
                          }`}
                        >
                          PILLAR {pillar.num}
                        </span>
                        <div
                          className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                            isHeroCard
                              ? "border-[#D1933B]/40 text-[#E0BC68]"
                              : "border-[#B59155]/40 text-[#9E7734]"
                          }`}
                          title="Click to expand"
                        >
                          <Maximize2 className="w-2.5 h-2.5" />
                        </div>
                      </div>

                      {/* Prominent Architectural Icon */}
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center my-auto transition-transform duration-300 group-hover:scale-110 shadow-sm ${
                          isHeroCard
                            ? "bg-[#D1933B]/15 text-[#E0BC68] border border-[#D1933B]/30"
                            : "bg-[#B59155]/15 text-[#9E7734] border border-[#B59155]/30"
                        }`}
                      >
                        <IconComponent className="w-7 h-7" />
                      </div>

                      {/* Small Words & Title */}
                      <div className="w-full">
                        <h4
                          className={`font-serif text-sm font-semibold tracking-wide leading-tight ${
                            isHeroCard ? "text-white" : "text-[#172D50]"
                          }`}
                        >
                          {pillar.compactTitle}
                        </h4>
                        <p
                          className={`text-[10px] font-sans tracking-wider uppercase mt-1 truncate ${
                            isHeroCard ? "text-[#E0BC68]/80" : "text-[#4D4233]/70"
                          }`}
                        >
                          {pillar.compactSub}
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    /* -------------------------------------------------------------
                       EXPANDED STATE: Full architectural card with razor-sharp HD photography
                       ------------------------------------------------------------- */
                    <motion.div
                      key="expanded"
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

                        {/* Number & Divider */}
                        <div
                          className={`flex items-center gap-2 text-xs font-sans font-bold tracking-wider mb-2 ${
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
