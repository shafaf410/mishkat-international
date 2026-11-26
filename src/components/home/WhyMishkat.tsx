"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, Clock, Users } from "lucide-react";
import ScrollReveal from "../animations/ScrollReveal";
import SpotlightCard from "../ui/SpotlightCard";

export default function WhyMishkat() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={containerRef}
      className="relative py-24 sm:py-32 lg:py-40 bg-transparent text-cream overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-20">
          <ScrollReveal delay={0.1}>
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#C5A46D]/40 bg-[#081224]/80 backdrop-blur-md mb-6 shadow-md">
              <span className="w-2 h-2 rounded-full bg-[#C5A46D] animate-ping opacity-75" />
              <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.25em] uppercase text-[#DFCA9F]">
                THE MISHKAT ADVANTAGE · GROUND LEADERSHIP
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.18}>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal leading-[1.14] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] mb-6">
              YOUR PARTNER ON THE GROUND.
              <span className="block font-serif text-[#DFCA9F] italic font-light mt-2 sm:mt-3 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                BUILT FROM 15+ YEARS OF FRONTLINE EXCELLENCE.
              </span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.25}>
            <p className="text-sm sm:text-base md:text-lg font-light leading-relaxed text-cream/80 drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)] max-w-3xl mx-auto">
              A dedicated Saudi ground management structure built from over a decade and a half of verified frontline leadership serving international travel agencies.
            </p>
          </ScrollReveal>
        </div>

        {/* 2026 React Bits Executive Authority Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-10 max-w-6xl mx-auto">
          {/* Bento Metric 1 */}
          <ScrollReveal delay={0.3}>
            <SpotlightCard className="h-full p-8 bg-[#091426]/85 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#DFCA9F]">
                  <Clock className="w-6 h-6 stroke-[1.8]" />
                </div>
                <span className="text-2xl sm:text-3xl font-mono font-bold text-[#DFCA9F]">
                  15+
                </span>
              </div>
              <h4 className="font-serif text-xl text-cream font-medium">
                Frontline Heritage
              </h4>
              <p className="text-xs text-cream/70 font-light leading-relaxed">
                Over fifteen continuous pilgrimage seasons managing ground logistics, high-volume hotel allocations, and terminal dispatches.
              </p>
            </SpotlightCard>
          </ScrollReveal>

          {/* Bento Metric 2 */}
          <ScrollReveal delay={0.38}>
            <SpotlightCard className="h-full p-8 bg-[#091426]/85 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#DFCA9F]">
                  <ShieldCheck className="w-6 h-6 stroke-[1.8]" />
                </div>
                <span className="text-2xl sm:text-3xl font-mono font-bold text-[#DFCA9F]">
                  100%
                </span>
              </div>
              <h4 className="font-serif text-xl text-cream font-medium">
                Protected B2B Model
              </h4>
              <p className="text-xs text-cream/70 font-light leading-relaxed">
                Zero retail direct sales. We operate as an invisible white-label execution arm so your agency owns the complete pilgrim relationship.
              </p>
            </SpotlightCard>
          </ScrollReveal>

          {/* Bento Metric 3 */}
          <ScrollReveal delay={0.46}>
            <SpotlightCard className="h-full p-8 bg-[#091426]/85 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#DFCA9F]">
                  <Users className="w-6 h-6 stroke-[1.8]" />
                </div>
                <span className="text-2xl sm:text-3xl font-mono font-bold text-[#DFCA9F]">
                  24/7
                </span>
              </div>
              <h4 className="font-serif text-xl text-cream font-medium">
                On-Site Command
              </h4>
              <p className="text-xs text-cream/70 font-light leading-relaxed">
                Direct physical coordination teams stationed at Jeddah Airport, Madinah Terminal, and Makkah Central Haram hotels.
              </p>
            </SpotlightCard>
          </ScrollReveal>
        </div>

        {/* Executive B2B Trust Callout & Partnership Action */}
        <ScrollReveal delay={0.52}>
          <SpotlightCard
            className="max-w-6xl mx-auto rounded-[32px] sm:rounded-[40px] p-8 sm:p-12 lg:p-14 bg-[#081224]/95 backdrop-blur-2xl border border-[#C5A46D]/50 shadow-2xl relative overflow-hidden"
            spotlightColor="rgba(197, 164, 109, 0.2)"
            borderColor="rgba(197, 164, 109, 0.7)"
          >
            {/* Ambient gold glow */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-[#C5A46D]/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
              <div className="space-y-4 max-w-2xl text-center lg:text-left">
                <div className="inline-flex items-center gap-2 text-xs font-sans tracking-[0.24em] uppercase text-[#DFCA9F] font-semibold">
                  <Sparkles className="w-4 h-4 text-[#C5A46D]" />
                  <span>STRICTLY B2B · YOUR BRAND IS PROTECTED</span>
                </div>
                
                <h4 className="font-serif text-2xl sm:text-4xl text-cream font-light leading-snug">
                  We Never Compete With Your Retail Brand.
                </h4>
                
                <p className="text-xs sm:text-sm text-cream/75 font-light leading-relaxed">
                  Every vehicle, room block, and airport coordinator represents your agency in front of your pilgrims. We remain invisible on the frontline so your agency retains 100% guest loyalty.
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#C5A46D] to-[#DFCA9F] text-[#081224] font-sans font-bold text-xs tracking-[0.22em] uppercase hover:scale-[1.03] transition-all duration-300 shadow-xl shadow-[#C5A46D]/25"
                >
                  <span>BECOME A PARTNER AGENCY</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>

      </div>
    </section>
  );
}
