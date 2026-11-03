"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import ScrollReveal from "../animations/ScrollReveal";

export default function WhyMishkat() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={containerRef}
      className="relative py-20 sm:py-28 bg-[#0A1424] text-cream overflow-hidden border-t border-[#C5A46D]/20"
    >
      {/* Background Architectural Atmosphere & Radial Gold Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_0%,rgba(197,164,109,0.12),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_35%_at_50%_100%,rgba(197,164,109,0.06),transparent_70%)] pointer-events-none" />
      
      {/* Subtle Geometric Lattice Watermark */}
      <div 
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #C5A46D 1px, transparent 0)`,
          backgroundSize: "36px 36px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-14 sm:mb-18">
          <ScrollReveal delay={0.1}>
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#C5A46D]/30 bg-[#C5A46D]/5 backdrop-blur-md mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A46D] animate-pulse" />
              <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.25em] uppercase text-[#D4AF37]">
                THE MISHKAT ADVANTAGE · GROUND LEADERSHIP
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.18}>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal leading-[1.14] tracking-tight text-cream mb-6">
              YOUR PARTNER ON THE GROUND.
              <span className="block font-serif text-[#C5A46D] italic font-light mt-2 sm:mt-3">
                BUILT FROM 15+ YEARS OF FRONTLINE EXCELLENCE.
              </span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.25}>
            <p className="text-sm sm:text-base md:text-lg font-light leading-relaxed text-cream/75 max-w-3xl mx-auto">
              A dedicated Saudi ground management structure built from over a decade and a half of verified frontline leadership serving international travel agencies.
            </p>
          </ScrollReveal>

          {/* Quick Authority Badges Strip */}
          <ScrollReveal delay={0.32}>
            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
              {[
                { label: "FOUNDED IN MAKKAH", value: "EST. 2011" },
                { label: "PEAK HAJJ & RAMADAN", value: "15+ YEARS" },
                { label: "DIRECT TRANSPORT FLEET", value: "100% OWNED" },
                { label: "DISPATCH COMMAND", value: "24/7 SUPPORT" },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="px-4 py-3 rounded-xl bg-white/[0.03] border border-[#C5A46D]/20 backdrop-blur-sm text-center"
                >
                  <span className="block font-serif text-lg sm:text-xl text-[#D4AF37] font-semibold tracking-wide">
                    {stat.value}
                  </span>
                  <span className="block text-[9px] sm:text-[10px] font-sans tracking-[0.18em] uppercase text-cream/60 mt-0.5">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Executive B2B Trust Callout & Partnership Action */}
        <ScrollReveal delay={0.4}>
          <div className="max-w-5xl mx-auto rounded-[28px] p-8 sm:p-10 lg:p-12 bg-gradient-to-r from-[#11233E] via-[#0E1E36] to-[#11233E] border border-[#C5A46D]/40 shadow-2xl relative overflow-hidden">
            {/* Ambient gold glow */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-[#C5A46D]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl text-center lg:text-left">
                <div className="inline-flex items-center gap-2 text-xs font-sans tracking-[0.22em] uppercase text-[#D4AF37] font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>STRICTLY B2B · YOUR BRAND IS PROTECTED</span>
                </div>
                <h4 className="font-serif text-2xl sm:text-3xl text-cream font-light">
                  We Never Compete With Your Retail Brand.
                </h4>
                <p className="text-xs sm:text-sm text-cream/70 font-light leading-relaxed">
                  Every vehicle, room block, and airport coordinator represents your agency in front of your pilgrims. We remain invisible on the frontline so your agency retains 100% guest loyalty.
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#C5A46D] text-[#0A1424] font-sans font-semibold text-xs tracking-[0.2em] uppercase hover:bg-white hover:text-[#0A1424] transition-all shadow-xl hover:shadow-[#C5A46D]/20 hover:scale-[1.02]"
                >
                  <span>BECOME A PARTNER AGENCY</span>
                  <ArrowRight className="w-4 h-4 stroke-[2]" />
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
