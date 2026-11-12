"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";

interface ServicePreviewItem {
  slug: string;
  num: string;
  title: string;
  subtitle: string;
  desc: string;
  tags: string[];
  isDark: boolean;
  arrowType: "circle-right" | "square-up-right";
}

const SERVICE_ITEMS: ServicePreviewItem[] = [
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
  const [windowWidth, setWindowWidth] = useState(1200);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = windowWidth < 768;

  // Track scroll position across the 250vh runway
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollProgress(latest);
  });

  // ALL 6 SERVICE BOXES GROW TOGETHER SLOWLY AS YOU SCROLL!
  // Single smooth progression from 0.08 to 0.82
  const p = useTransform(scrollYProgress, [0.08, 0.82], [0, 1], { clamp: true });

  // Height morphs smoothly from compact (115px) to expanded (265px)
  const compactHeight = isMobile ? 120 : 115;
  const expandedHeight = isMobile ? 320 : 265;
  const cardHeight = useTransform(p, (v) => compactHeight + v * (expandedHeight - compactHeight));

  // Opacities for the expanded content: description & bottom tags glide in together
  const descOpacity = useTransform(p, [0.18, 0.52], [0, 1], { clamp: true });
  const descY = useTransform(p, [0.18, 0.52], [14, 0], { clamp: true });

  const tagsOpacity = useTransform(p, [0.38, 0.72], [0, 1], { clamp: true });
  const tagsY = useTransform(p, [0.38, 0.72], [10, 0], { clamp: true });

  // Scroll to stage helper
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

  const allExpanded = scrollProgress > 0.80;

  return (
    <section
      ref={containerRef}
      className={`relative w-full ${isMobile ? "py-24" : "h-[250vh]"} bg-transparent text-white`}
      id="services-preview-section"
    >
      {/* Sticky Viewport Stage: Pinned in screen while user scrolls through the runway */}
      <div className={`${isMobile ? "relative" : "sticky top-0 h-screen"} w-full flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 pointer-events-auto`}>
        <div className="max-w-6xl w-full mx-auto flex flex-col items-center relative z-10">
          
          {/* Section Header */}
          <div className="text-center mb-5 sm:mb-6 shrink-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 border border-[#D5BE97]/30 text-[11px] font-sans uppercase tracking-[0.22em] text-[#E0BC68] backdrop-blur-md mb-2 shadow-sm">
              <Sparkles className="w-3 h-3 text-[#D1933B]" />
              <span>Comprehensive Offerings</span>
            </div>
            
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-white drop-shadow-md mb-2">
              Complete Ground Handling. One Reliable Partner.
            </h2>
            
            <p className="text-xs sm:text-sm text-cream/75 font-light max-w-xl mx-auto flex items-center justify-center gap-2">
              <span>Scroll to smoothly expand all service capabilities together</span>
            </p>

            {/* Quick Interactive Stage Pills */}
            <div className="mt-2.5 flex items-center justify-center gap-3">
              {!isMobile && (
                <button
                  type="button"
                  onClick={() => (allExpanded ? scrollToProgress(0.0) : scrollToProgress(0.90))}
                  className="text-[10px] font-sans font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#B59155]/30 border border-white/15 text-cream hover:text-white transition-all backdrop-blur-sm shadow-sm cursor-pointer"
                >
                  {allExpanded ? "COLLAPSE TO COMPACT" : "EXPAND ALL SERVICES"}
                </button>
              )}

              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-[10px] font-sans font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-black/30 hover:bg-black/50 border border-[#D1933B]/40 text-[#E0BC68] hover:text-white transition-all backdrop-blur-sm"
              >
                <span>All Services</span>
                <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* =========================================================================
              THE SIX INTERACTIVE SERVICE BOXES (Grows Together Slowly with Scroll!)
              - Alternating Luxury Cream & Deep Midnight Navy
              - Curvy lower shape (rounded-b-[36px] to rounded-b-[40px])
              - Tags and description smoothly reveal as height grows
             ========================================================================= */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 w-full">
            {SERVICE_ITEMS.map((service) => {
              const { isDark, arrowType } = service;

              return (
                <motion.div
                  key={service.slug}
                  style={!isMobile ? { height: cardHeight } : {}}
                  className="w-full"
                >
                  <Link
                    href={`/services/${service.slug}`}
                    className={`group relative flex flex-col justify-between h-full p-4 sm:p-5 lg:p-5.5 rounded-[24px] sm:rounded-[28px] lg:rounded-[32px] rounded-b-[34px] sm:rounded-b-[38px] lg:rounded-b-[42px] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-2xl select-none overflow-hidden ${
                      isDark
                        ? "bg-gradient-to-b from-[#11233B] via-[#0D1B2E] to-[#102035] border border-[#D1933B]/45 text-white shadow-xl hover:border-[#D1933B] hover:shadow-[#D1933B]/10"
                        : "bg-gradient-to-b from-[#FAF4EB] via-[#F4E9D8] to-[#EFE2CE] border border-[#D5BE97] text-[#172D50] shadow-xl hover:border-[#B59155] hover:shadow-2xl"
                    }`}
                  >
                    {/* Top Row: Number on Left, Custom Arrow Button on Right */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className={`font-mono text-xs font-bold tracking-wider ${
                            isDark ? "text-[#E0BC68]" : "text-[#9E7734]"
                          }`}
                        >
                          {service.num}
                        </span>

                        {arrowType === "circle-right" ? (
                          <div className="w-7 h-7 rounded-full bg-[#D1933B] text-[#0D1B2E] flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-[#F2C779] shadow-md">
                            <ArrowRight className="w-3.5 h-3.5 stroke-[2.2] transition-transform duration-300 group-hover:translate-x-0.5" />
                          </div>
                        ) : (
                          <div
                            className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-all duration-300 group-hover:scale-105 ${
                              isDark
                                ? "border-white/20 bg-white/5 text-white group-hover:bg-[#D1933B] group-hover:text-[#0D1B2E] group-hover:border-[#D1933B]"
                                : "border-black/10 bg-black/5 text-[#172D50] group-hover:bg-[#172D50] group-hover:text-white group-hover:border-[#172D50]"
                            }`}
                          >
                            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </div>
                        )}
                      </div>

                      {/* Subtitle / Category Kicker */}
                      <p
                        className={`text-[9.5px] font-sans font-semibold tracking-[0.2em] uppercase mb-1 ${
                          isDark ? "text-[#E0BC68]" : "text-[#9E7734]"
                        }`}
                      >
                        {service.subtitle}
                      </p>

                      {/* Prominent Serif Title */}
                      <h3
                        className={`font-serif text-lg sm:text-xl font-normal leading-snug mb-1.5 transition-colors ${
                          isDark
                            ? "text-white group-hover:text-[#E0BC68]"
                            : "text-[#172D50] group-hover:text-[#9E7734]"
                        }`}
                      >
                        {service.title}
                      </h3>

                      {/* Editorial Description: Smoothly reveals as box grows */}
                      <motion.p
                        style={!isMobile ? { opacity: descOpacity, y: descY } : {}}
                        className={`text-[11.5px] sm:text-xs font-light leading-relaxed line-clamp-2 ${
                          isDark ? "text-[#F4E9D8]/80" : "text-[#4D4233]/85"
                        }`}
                      >
                        {service.desc}
                      </motion.p>
                    </div>

                    {/* Bottom Pill Tags: Smoothly glides into view as height expands */}
                    <motion.div
                      style={!isMobile ? { opacity: tagsOpacity, y: tagsY } : {}}
                      className="flex flex-wrap gap-1.5 pt-2 border-t border-current/10 shrink-0"
                    >
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-sans font-medium transition-colors ${
                            isDark
                              ? "bg-white/10 text-[#F4E9D8] border border-white/10 group-hover:border-[#D1933B]/40"
                              : "bg-[#E6D7C0]/65 text-[#4D4233] border border-[#D5BE97]/50 group-hover:border-[#B59155]/60"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </motion.div>
                  </Link>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
