"use client";

import ScrollReveal from "../animations/ScrollReveal";

export default function BrandPromise() {
  return (
    <section className="relative py-28 sm:py-36 lg:py-44 bg-[#071120] text-cream overflow-hidden">
      {/* Background Video looping in the dark blue overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center scale-105"
        >
          <source src="/videos/continuous-hospitality.mp4" type="video/mp4" />
        </video>

        {/* Deep dark blue atmospheric overlay */}
        <div className="absolute inset-0 bg-[#071120]/75 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071120] via-transparent to-[#071120]" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#071120]/40 to-[#071120]/90" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <h3 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-cream leading-[1.3] tracking-tight max-w-5xl mx-auto drop-shadow-md">
            &ldquo;FROM THE GATE AT JEDDAH AIRPORT TO THE GATE AT THE HARAM &mdash; EVERY STEP, EVERY DAY, EVERY SEASON.&rdquo;
          </h3>
        </ScrollReveal>
      </div>
    </section>
  );
}
