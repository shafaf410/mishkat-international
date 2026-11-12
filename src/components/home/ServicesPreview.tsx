"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import ScrollReveal from "../animations/ScrollReveal";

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
  const isInView = useInView(containerRef, { once: true, amount: 0.12 });

  return (
    <section ref={containerRef} className="py-24 sm:py-32 bg-transparent text-white relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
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
          </div>
        </ScrollReveal>

        {/* 6 Interactive Service Boxes (Alternating Luxury Cream & Midnight Navy with Tag Pills) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {SERVICE_ITEMS.map((service, idx) => {
            const { isDark, arrowType } = service;

            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 35 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
                transition={{
                  duration: 0.65,
                  delay: 0.08 + (idx % 3) * 0.1 + Math.floor(idx / 3) * 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-full"
              >
                <Link
                  href={`/services/${service.slug}`}
                  className={`group relative flex flex-col justify-between h-full p-6 sm:p-7 lg:p-8 rounded-[28px] sm:rounded-[32px] lg:rounded-[36px] transition-all duration-400 ease-out hover:-translate-y-2 hover:shadow-2xl select-none min-h-[380px] sm:min-h-[400px] ${
                    isDark
                      ? "bg-gradient-to-b from-[#11233B] via-[#0D1B2E] to-[#102035] border border-[#D1933B]/45 text-white shadow-xl hover:border-[#D1933B] hover:shadow-[#D1933B]/10"
                      : "bg-gradient-to-b from-[#FAF4EB] via-[#F4E9D8] to-[#EFE2CE] border border-[#D5BE97] text-[#172D50] shadow-xl hover:border-[#B59155] hover:shadow-2xl"
                  }`}
                >
                  {/* Top Bar: Number on Left, Custom Arrow Button on Right */}
                  <div>
                    <div className="flex items-center justify-between mb-5">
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
                      className={`font-serif text-2xl sm:text-[26px] font-normal leading-snug mb-3 transition-colors ${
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
                        isDark ? "text-[#F4E9D8]/80" : "text-[#4D4233]/85"
                      }`}
                    >
                      {service.desc}
                    </p>
                  </div>

                  {/* Bottom Pill Tags (Feature badges matching reference video) */}
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-current/10">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-3 py-1.5 rounded-xl text-[11px] font-sans font-medium transition-colors ${
                          isDark
                            ? "bg-white/10 text-[#F4E9D8] border border-white/10 group-hover:border-[#D1933B]/40"
                            : "bg-[#E6D7C0]/65 text-[#4D4233] border border-[#D5BE97]/50 group-hover:border-[#B59155]/60"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
