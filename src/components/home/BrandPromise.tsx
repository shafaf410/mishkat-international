"use client";

import Image from "next/image";
import ScrollReveal from "../animations/ScrollReveal";

export default function BrandPromise() {
  return (
    <section className="relative py-28 sm:py-36 lg:py-44 bg-navy-950 text-cream overflow-hidden">
      {/* Background Image of Masjid al-Haram at Night */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/brand-promise-bg.jpg"
          alt="Holy Kaaba at Masjid al-Haram at Night"
          fill
          priority
          sizes="100vw"
          className="object-cover brightness-[0.4] contrast-125"
        />
        {/* Luxury Vignette & Deep Navy Atmosphere */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/50 to-navy-950" />
        <div className="absolute inset-0 bg-navy-950/30 backdrop-blur-[1px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <h3 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-cream leading-[1.25] tracking-tight max-w-5xl mx-auto">
            &ldquo;FROM THE GATE AT JEDDAH AIRPORT TO THE GATE AT THE HARAM &mdash; EVERY STEP, EVERY DAY, EVERY SEASON.&rdquo;
          </h3>
        </ScrollReveal>
      </div>
    </section>
  );
}


