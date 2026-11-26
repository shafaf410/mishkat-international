"use client";

import ScrollReveal from "../animations/ScrollReveal";
import SpotlightCard from "../ui/SpotlightCard";

export default function BrandPromise() {
  return (
    <section className="relative py-28 sm:py-36 lg:py-44 bg-[#050A14] text-cream overflow-hidden">
      {/* Background Video looping in the dark obsidian overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center scale-105 opacity-60"
        >
          <source src="/videos/continuous-hospitality.mp4" type="video/mp4" />
        </video>

        {/* 2026 Obsidian Glass Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050A14] via-[#050A14]/75 to-[#050A14]" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#050A14]/50 to-[#050A14]/90" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          {/* React Bits 2026 Glass Statement Container */}
          <SpotlightCard
            className="p-10 sm:p-14 lg:p-16 bg-[#081224]/80 backdrop-blur-2xl border border-[#C5A46D]/35 rounded-[36px] shadow-[0_25px_80px_rgba(0,0,0,0.8)] relative"
            spotlightColor="rgba(197, 164, 109, 0.18)"
            borderColor="rgba(197, 164, 109, 0.65)"
          >
            {/* Ambient gold glow */}
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#C5A46D]/15 rounded-full blur-3xl pointer-events-none" />

            <span className="inline-block text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.3em] uppercase text-[#DFCA9F] mb-6">
              SOVEREIGN FRONTLINE COMMITMENT
            </span>

            <h3 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-5xl font-light text-cream leading-[1.32] tracking-tight max-w-4xl mx-auto drop-shadow-md">
              &ldquo;FROM THE GATE AT JEDDAH AIRPORT TO THE GATE AT THE HARAM &mdash; EVERY STEP, EVERY DAY, EVERY SEASON.&rdquo;
            </h3>

            <div className="mt-8 flex items-center justify-center gap-3">
              <span className="w-8 h-[1px] bg-[#C5A46D]/50" />
              <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-[#DFCA9F]">
                MISHKAT INTERNATIONAL
              </span>
              <span className="w-8 h-[1px] bg-[#C5A46D]/50" />
            </div>
          </SpotlightCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
