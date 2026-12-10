"use client";

import Image from "next/image";
import { ShieldCheck, Building2, Bus } from "lucide-react";
import ScrollReveal from "../animations/ScrollReveal";
import SpotlightCard from "../ui/SpotlightCard";

export default function BrandPromise() {
  return (
    <section className="relative py-24 sm:py-32 lg:py-40 bg-[#FAF7F2] text-[#172D50] overflow-hidden">
      {/* Crisp looping hospitality film clearly visible behind the frosted architectural card */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center scale-105 opacity-75"
        >
          <source src="/videos/continuous-hospitality.mp4" type="video/mp4" />
        </video>

        {/* Soft top & bottom feather into surrounding light sections */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF7F2] via-[#FAF7F2]/35 to-[#FAF7F2]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <SpotlightCard
            className="p-8 sm:p-12 lg:p-16 bg-[#FAF7F2]/88 backdrop-blur-xl border border-[#C5A46D]/50 rounded-[36px] shadow-[0_24px_70px_rgba(23,45,80,0.18)] relative"
            spotlightColor="rgba(197, 164, 109, 0.16)"
            borderColor="rgba(197, 164, 109, 0.75)"
          >
            {/* Top Arch Emblem */}
            <div className="relative w-10 h-10 mx-auto mb-4">
              <Image
                src="/images/mishkat-arch-emblem.png"
                alt=""
                fill
                unoptimized
                className="object-contain"
              />
            </div>

            <span className="inline-block text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.3em] uppercase text-[#9A7B3E] mb-5">
              SOVEREIGN FRONTLINE COMMITMENT
            </span>

            <h3 className="font-serif text-2xl sm:text-4xl md:text-5xl font-light text-[#172D50] leading-[1.3] tracking-tight max-w-4xl mx-auto">
              &ldquo;FROM THE GATE AT JEDDAH AIRPORT TO THE GATE AT THE HARAM &mdash;{" "}
              <span className="italic text-[#9A7B3E]">EVERY STEP, EVERY DAY, EVERY SEASON.</span>&rdquo;
            </h3>

            {/* Three Signature Operational Pillars */}
            <div className="mt-10 pt-8 border-t border-[#172D50]/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/80 border border-[#C5A46D]/25">
                <div className="w-9 h-9 rounded-xl bg-[#F7F1E6] flex items-center justify-center text-[#9A7B3E] shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#172D50]">Terminal Meet &amp; Assist</p>
                  <p className="text-[11px] text-[#435066]">Jeddah (JED) &amp; Madinah (MED)</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/80 border border-[#C5A46D]/25">
                <div className="w-9 h-9 rounded-xl bg-[#F7F1E6] flex items-center justify-center text-[#9A7B3E] shrink-0">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#172D50]">Haram &amp; Markaziyah</p>
                  <p className="text-[11px] text-[#435066]">Pre-secured B2B room blocks</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/80 border border-[#C5A46D]/25">
                <div className="w-9 h-9 rounded-xl bg-[#F7F1E6] flex items-center justify-center text-[#9A7B3E] shrink-0">
                  <Bus className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#172D50]">Basma Owned Fleet</p>
                  <p className="text-[11px] text-[#435066]">Luxury coaches &amp; VIP SUVs</p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
