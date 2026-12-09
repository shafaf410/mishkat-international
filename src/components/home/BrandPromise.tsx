"use client";

import ScrollReveal from "../animations/ScrollReveal";
import SpotlightCard from "../ui/SpotlightCard";

export default function BrandPromise() {
  return (
    <section className="relative py-28 sm:py-36 lg:py-44 bg-[#FAF7F2] text-[#172D50] overflow-hidden">
      {/* Subtle background video softened in warm ivory */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center scale-105 opacity-25"
        >
          <source src="/videos/continuous-hospitality.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7F2] via-[#FAF7F2]/80 to-[#FAF7F2]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <SpotlightCard
            className="p-10 sm:p-14 lg:p-16 bg-white/92 backdrop-blur-2xl border border-[#C5A46D]/35 rounded-[36px] shadow-[0_20px_60px_rgba(23,45,80,0.1)] relative"
            spotlightColor="rgba(197, 164, 109, 0.14)"
            borderColor="rgba(197, 164, 109, 0.65)"
          >
            {/* Ambient gold glow */}
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#C5A46D]/12 rounded-full blur-3xl pointer-events-none" />

            <span className="inline-block text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.3em] uppercase text-[#9A7B3E] mb-6">
              SOVEREIGN FRONTLINE COMMITMENT
            </span>

            <h3 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-5xl font-light text-[#172D50] leading-[1.32] tracking-tight max-w-4xl mx-auto">
              &ldquo;FROM THE GATE AT JEDDAH AIRPORT TO THE GATE AT THE HARAM &mdash; EVERY STEP, EVERY DAY, EVERY SEASON.&rdquo;
            </h3>

            <div className="mt-8 flex items-center justify-center gap-3">
              <span className="w-8 h-[1px] bg-[#C5A46D]/60" />
              <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-[#9A7B3E]">
                MISHKAT INTERNATIONAL
              </span>
              <span className="w-8 h-[1px] bg-[#C5A46D]/60" />
            </div>
          </SpotlightCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
