"use client";

import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "../animations/ScrollReveal";
import Counter from "../animations/Counter";

export default function AboutPreview() {
  return (
    <section className="relative w-full h-screen min-h-[680px] max-h-[1080px] flex items-center overflow-hidden bg-[#FAF6F0]">
      {/* High-Resolution 2.5K Panoramic Makkah Clock Tower Photograph */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/makkah-clock-tower.jpg"
          alt="Makkah Clock Tower and Minarets in Morning Light"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-[85%_top] sm:object-[82%_top] lg:object-[86%_top] xl:object-right-top transition-transform duration-1000"
        />
        {/* Soft atmospheric gradient wash on mobile/tablet to ensure pristine contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF6F0]/95 via-[#FAF6F0]/80 to-transparent lg:from-transparent lg:via-transparent lg:to-transparent" />
      </div>

      {/* Content Container positioned over the open sky on the left */}
      <div className="relative z-10 max-w-content mx-auto px-6 sm:px-10 lg:px-16 w-full">
        <div className="max-w-xl lg:max-w-2xl xl:max-w-3xl space-y-5 sm:space-y-6 lg:space-y-7">
          {/* Top Label: Gold bar + COMPANY INTRODUCTION */}
          <ScrollReveal delay={0.1}>
            <div className="flex items-center gap-3">
              <span className="w-10 h-[2px] bg-[#B59155]" />
              <span className="text-[11px] sm:text-xs font-sans font-semibold tracking-[0.25em] uppercase text-[#A8874E]">
                COMPANY INTRODUCTION
              </span>
            </div>
          </ScrollReveal>

          {/* Headline:
              A Legacy of Trust.
              A Commitment to
              Every Journey. (italic gold serif)
          */}
          <ScrollReveal delay={0.18}>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal leading-[1.08] tracking-tight">
              <span className="block text-[#172D50]">A Legacy of Trust.</span>
              <span className="block italic text-[#B59155] font-light">
                A Commitment to
              </span>
              <span className="block italic text-[#B59155] font-light">
                Every Journey.
              </span>
            </h2>
          </ScrollReveal>

          {/* Body Paragraph */}
          <ScrollReveal delay={0.25}>
            <p className="text-sm sm:text-base lg:text-lg text-[#292929]/90 font-light leading-relaxed max-w-xl">
              Founded in 2011 and headquartered in Makkah al-Mukarramah, Mishkat International is a Saudi-based Destination Management Company (DMC) specialising in Hajj and Umrah ground handling for travel agencies around the world.
            </p>
          </ScrollReveal>

          {/* Gold Horizontal Separator Bar */}
          <ScrollReveal delay={0.3}>
            <div className="w-12 h-[2px] bg-[#C5A46D]" />
          </ScrollReveal>

          {/* Statistics Grid with Vertical Dividers */}
          <ScrollReveal delay={0.35}>
            <div className="flex flex-wrap items-center gap-5 sm:gap-7 lg:gap-9 pt-1">
              {/* Stat 1: 2011 ESTABLISHED */}
              <div className="space-y-1">
                <span className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#172D50] font-normal tracking-tight block">
                  <Counter value="2011" duration={1.6} />
                </span>
                <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.2em] text-[#292929]/75 font-medium block">
                  ESTABLISHED
                </span>
              </div>

              {/* Divider */}
              <div className="hidden sm:block w-[1px] h-11 bg-[#292929]/20" />

              {/* Stat 2: 15+ YEARS OF EXPERIENCE */}
              <div className="space-y-1">
                <span className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#172D50] font-normal tracking-tight block">
                  <Counter value="15+" duration={1.8} />
                </span>
                <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.2em] text-[#292929]/75 font-medium block leading-tight">
                  YEARS OF<br className="hidden sm:block" /> EXPERIENCE
                </span>
              </div>

              {/* Divider */}
              <div className="hidden sm:block w-[1px] h-11 bg-[#292929]/20" />

              {/* Stat 3: 24/7 GROUND SUPPORT */}
              <div className="space-y-1">
                <span className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#172D50] font-normal tracking-tight block">
                  24/7
                </span>
                <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.2em] text-[#292929]/75 font-medium block leading-tight">
                  GROUND<br className="hidden sm:block" /> SUPPORT
                </span>
              </div>

              {/* Divider */}
              <div className="hidden sm:block w-[1px] h-11 bg-[#292929]/20" />

              {/* Stat 4: 02 HOLY CITIES */}
              <div className="space-y-1">
                <span className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#172D50] font-normal tracking-tight block">
                  <Counter value="02" duration={1.6} />
                </span>
                <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.2em] text-[#292929]/75 font-medium block leading-tight">
                  HOLY<br className="hidden sm:block" /> CITIES
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* DISCOVER OUR STORY CTA with Underline */}
          <ScrollReveal delay={0.42}>
            <div className="pt-2 sm:pt-3">
              <Link
                href="/about"
                className="group inline-flex flex-col items-start"
              >
                <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans font-bold tracking-[0.22em] text-[#172D50] uppercase group-hover:text-[#B59155] transition-colors">
                  <span>DISCOVER OUR STORY</span>
                  <span className="text-base sm:text-lg transition-transform duration-300 group-hover:translate-x-1.5 font-normal">
                    →
                  </span>
                </span>
                <span className="w-full h-[2px] bg-[#B59155] mt-1.5 transition-all group-hover:h-[2.5px] group-hover:bg-[#A8874E]" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
