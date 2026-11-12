"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";

interface ServiceItem {
  slug: string;
  num: string;
  title: string;
  subtitle: string;
  desc: string;
  tags: string[];
  isDark: boolean;
}

// 6 Complete DMC Services in Alternating Palette (Row 1: Cream, Navy, Cream | Row 2: Navy, Cream, Navy)
const SERVICES_DATA: ServiceItem[] = [
  {
    slug: "umrah-packages",
    num: "01",
    title: "Umrah Packages",
    subtitle: "TURNKEY & TAILORED B2B ITINERARIES",
    desc: "Custom-built itineraries across economy, standard, and VIP tiers — inclusive of visa, accommodation, transport, meals, and ziyarat.",
    tags: ["Economy to VIP", "Full Ground Logistics", "Custom Itineraries"],
    isDark: false,
  },
  {
    slug: "visa-processing",
    num: "02",
    title: "Visa Processing",
    subtitle: "OFFICIAL MINISTRY COORDINATION",
    desc: "Fast, reliable visa coordination through approved channels with full documentation support and proactive status monitoring for your agency.",
    tags: ["Ministry Liaison", "Pre-Audit Check", "Real-Time Tracking"],
    isDark: true,
  },
  {
    slug: "hotel-bookings",
    num: "03",
    title: "Hotel Bookings",
    subtitle: "MAKKAH & MADINAH INVENTORY",
    desc: "Pre-blocked inventory across categories — from Haram-adjacent luxury towers to value-tier properties in Aziziyah, Misfalah, and Markaziyah.",
    tags: ["Pre-Purchased Blocks", "Haram Proximity", "B2B Price Lock"],
    isDark: false,
  },
  {
    slug: "transportation",
    num: "04",
    title: "Ground Transportation",
    subtitle: "BASMA AL MUSTAQBAL FLEET",
    desc: "Owned modern bus fleet and private VIP vehicles coordinating airport transfers, intercity shuttles, and scheduled Ziyarat journeys.",
    tags: ["Dedicated Fleet", "Intercity Shuttles", "Licensed Chauffeurs"],
    isDark: true,
  },
  {
    slug: "ziyarat",
    num: "05",
    title: "Ziyarat & Guided Tours",
    subtitle: "SPIRITUAL & HISTORIC SITES",
    desc: "Knowledgeable, multilingual spiritual guides conducting organized visits to sacred and historical sites in Makkah and Madinah.",
    tags: ["Multilingual Guides", "AC Luxury Coaches", "Sacred Sites"],
    isDark: false,
  },
  {
    slug: "group-vip",
    num: "06",
    title: "VIP & Delegations Handling",
    subtitle: "BESPOKE ROYAL & DIPLOMATIC CARE",
    desc: "High-discretion executive services including private airport lounge reception, luxury sedan transfers, and dedicated protocol leads.",
    tags: ["Private Terminals", "Executive Sedans", "Dedicated Protocol"],
    isDark: true,
  },
];

// Reusable Service Card Component with Smooth Subtle Hover Interaction
function ServiceCard({ service, indexInRow }: { service: ServiceItem; indexInRow: number }) {
  const { isDark } = service;

  return (
    <Link
      href={`/services/${service.slug}`}
      className={`group relative flex flex-col justify-between h-full p-6 sm:p-7 lg:p-8 rounded-[28px] sm:rounded-[34px] lg:rounded-[38px] rounded-b-[38px] sm:rounded-b-[44px] lg:rounded-b-[50px] transition-all duration-500 ease-out hover:-translate-y-2 select-none overflow-hidden min-h-[380px] sm:min-h-[400px] lg:min-h-[420px] will-change-transform ${
        isDark
          ? "bg-gradient-to-b from-[#11233B] via-[#0D1B2E] to-[#102035] border border-[#D1933B]/45 text-white shadow-xl hover:border-[#D1933B] hover:shadow-2xl hover:shadow-[#D1933B]/15"
          : "bg-gradient-to-b from-[#FAF4EB] via-[#F4E9D8] to-[#EFE2CE] border border-[#D5BE97] text-[#172D50] shadow-lg hover:border-[#B59155] hover:shadow-2xl hover:shadow-black/10"
      }`}
    >
      {/* Top Bar: Number on Left, Morphing Arrow on Right */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <span
            className={`font-mono text-sm font-bold tracking-wider ${
              isDark ? "text-[#E0BC68]" : "text-[#9E7734]"
            }`}
          >
            {service.num}
          </span>

          {/* Interactive Arrow Button: Default elegant border, turns into filled gold circle on hover */}
          <div className="relative w-8 h-8 shrink-0">
            {/* Default State */}
            <div
              className={`absolute inset-0 rounded-xl border flex items-center justify-center transition-all duration-300 group-hover:opacity-0 group-hover:scale-75 ${
                isDark
                  ? "border-white/20 bg-white/5 text-white"
                  : "border-black/10 bg-black/5 text-[#172D50]"
              }`}
            >
              <ArrowUpRight className="w-4 h-4 stroke-[2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>

            {/* Hover State: Filled Gold Circle with Right Arrow (matching the video) */}
            <div className="absolute inset-0 rounded-full bg-[#D1933B] text-[#0D1B2E] flex items-center justify-center transition-all duration-300 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 shadow-md shadow-[#D1933B]/30">
              <ArrowRight className="w-4 h-4 stroke-[2.4] transition-transform duration-300 group-hover:translate-x-0.5" />
            </div>
          </div>
        </div>

        {/* Subtitle / Category Kicker */}
        <p
          className={`text-[10.5px] sm:text-[11px] font-sans font-semibold tracking-[0.22em] uppercase mb-2 ${
            isDark ? "text-[#E0BC68]" : "text-[#9E7734]"
          }`}
        >
          {service.subtitle}
        </p>

        {/* Prominent Serif Title */}
        <h3
          className={`font-serif text-2xl sm:text-[26px] font-normal leading-snug mb-3 transition-colors duration-300 ${
            isDark
              ? "text-white group-hover:text-[#E0BC68]"
              : "text-[#172D50] group-hover:text-[#9E7734]"
          }`}
        >
          {service.title}
        </h3>

        {/* Editorial Description */}
        <p
          className={`text-xs sm:text-[13px] font-light leading-relaxed mb-6 transition-colors duration-300 ${
            isDark ? "text-[#F4E9D8]/85" : "text-[#4D4233]/90"
          }`}
        >
          {service.desc}
        </p>
      </div>

      {/* Bottom Feature Pill Tags (Matching Reference Video) */}
      <div className="flex flex-wrap gap-2 pt-3 border-t border-current/10 shrink-0">
        {service.tags.map((tag) => (
          <span
            key={tag}
            className={`px-3 py-1.5 rounded-xl text-[11px] font-sans font-medium transition-all duration-300 ${
              isDark
                ? "bg-white/10 text-[#F4E9D8] border border-white/10 group-hover:border-[#D1933B]/40 group-hover:bg-white/15"
                : "bg-[#E6D7C0]/70 text-[#4D4233] border border-[#D5BE97]/60 group-hover:border-[#B59155]/70 group-hover:bg-[#E6D7C0]/90"
            }`}
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}

// Row Wrapper with Scroll-Triggered Staggered Animation
function ServiceRow({
  services,
  rowIndex,
}: {
  services: ServiceItem[];
  rowIndex: number;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(rowRef, { once: true, amount: 0.2 });

  return (
    <div
      ref={rowRef}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8 w-full"
    >
      {services.map((service, idx) => (
        <motion.div
          key={service.slug}
          initial={{ opacity: 0, y: 35 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
          transition={{
            duration: 0.75,
            delay: idx * 0.14,
            ease: [0.16, 1, 0.3, 1], // Natural cinematic cubic-bezier with zero bounce
          }}
          className="h-full"
        >
          <ServiceCard service={service} indexInRow={idx} />
        </motion.div>
      ))}
    </div>
  );
}

export default function ServicesPreview() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.3 });

  const row1 = SERVICES_DATA.slice(0, 3);
  const row2 = SERVICES_DATA.slice(3, 6);

  return (
    <section
      className="py-24 sm:py-32 lg:py-36 bg-transparent text-white relative"
      id="services-preview-section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading: Subtle fade-in and upward movement on scroll */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 border border-[#D5BE97]/30 text-[11px] font-sans uppercase tracking-[0.22em] text-[#E0BC68] backdrop-blur-md mb-3 shadow-sm">
              <Sparkles className="w-3 h-3 text-[#D1933B]" />
              <span>Comprehensive Offerings</span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white drop-shadow-md mb-3">
              Complete Ground Handling. One Reliable Partner.
            </h2>
            
            <p className="text-xs sm:text-sm text-cream/75 font-light max-w-xl">
              End-to-end DMC capabilities eliminating intermediate brokers and multi-vendor operational strain.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs uppercase font-sans font-semibold tracking-widest text-[#E0BC68] hover:text-white transition-colors pb-1 border-b border-[#D1933B]/40 shrink-0 self-start md:self-end group"
          >
            <span>View All Services Overview</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        {/* Feature Cards Grid: Staggered entrance row by row as you scroll */}
        <div className="flex flex-col gap-6 sm:gap-7 lg:gap-8 w-full">
          {/* Row 1: Cards 01 (Cream), 02 (Navy), 03 (Cream) */}
          <ServiceRow services={row1} rowIndex={0} />

          {/* Row 2: Cards 04 (Navy), 05 (Cream), 06 (Navy) - Reveals smoothly as user scrolls down */}
          <ServiceRow services={row2} rowIndex={1} />
        </div>

      </div>
    </section>
  );
}
