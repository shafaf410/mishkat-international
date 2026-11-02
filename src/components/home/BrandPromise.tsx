"use client";

import Image from "next/image";
import ScrollReveal from "../animations/ScrollReveal";

export default function BrandPromise() {
  return (
    <section className="relative py-28 sm:py-36 bg-navy-950 text-cream overflow-hidden">
      {/* Background Image of Masjid al-Haram at Night */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2000&auto=format&fit=crop"
          alt="Masjid al-Haram at Night illuminated"
          fill
          sizes="100vw"
          className="object-cover brightness-50 contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/80" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-gold/40 bg-navy-950/80 backdrop-blur-sm mb-4">
            <span className="text-[10px] font-sans tracking-[0.25em] uppercase text-gold font-medium">
              The Mishkat Promise
            </span>
          </div>

          <h3 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-cream leading-[1.2] tracking-tight">
            &ldquo;FROM THE GATE AT JEDDAH AIRPORT TO THE GATE AT THE HARAM — EVERY STEP, EVERY DAY, EVERY SEASON.&rdquo;
          </h3>

          <p className="text-xs sm:text-sm font-sans uppercase tracking-[0.25em] text-gold/80 pt-4 font-light">
            — The Mishkat Commitment to Its Travel-Agent Partners Worldwide
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}

