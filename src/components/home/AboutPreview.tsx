"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "../animations/ScrollReveal";
import TextReveal from "../animations/TextReveal";
import Counter from "../animations/Counter";
import ClipRevealImage from "../animations/ClipRevealImage";
import GoldDivider from "../animations/GoldDivider";

export default function AboutPreview() {
  const stats = [
    { value: "2011", label: "ESTABLISHED", desc: "Headquartered in Makkah" },
    { value: "15+", label: "YEARS EXPERIENCE", desc: "Frontline ground leadership" },
    { value: "24/7", label: "GROUND SUPPORT", desc: "Multilingual team in Kingdom" },
    { value: "02", label: "HOLY CITIES", desc: "Makkah & Madinah coverage" },
  ];

  return (
    <section className="py-24 sm:py-32 bg-cream text-navy relative overflow-hidden">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-3xl">
          <div className="flex items-center gap-3 text-[11px] font-sans font-semibold tracking-widest uppercase text-gold-dark mb-2">
            <span className="w-6 h-[1px] bg-gold-dark" />
            <span>Company Introduction</span>
          </div>
          <TextReveal
            text={"A LEGACY OF TRUST.\nA COMMITMENT TO EVERY JOURNEY."}
            mode="lines"
            as="h2"
            className="font-serif text-3xl sm:text-5xl lg:text-6xl text-navy font-light tracking-tight leading-[1.12]"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Rectangular Clipping Mask Photo */}
          <div className="lg:col-span-6">
            <div className="relative w-full shadow-2xl border border-navy/10 group">
              <ClipRevealImage
                src="https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?q=80&w=1400&auto=format&fit=crop"
                alt="Holy Kaaba circumambulation in Makkah"
                aspectRatio="aspect-[4/3]"
                direction="bottom-to-top"
                imageClassName="group-hover:scale-108 transition-transform duration-700"
              />

              {/* Subtitle badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-navy-950/90 backdrop-blur-md border border-gold/30 text-cream z-10">
                <p className="text-[10px] uppercase tracking-[0.25em] text-gold font-sans font-medium">
                  Operational Sanctuary · Makkah al-Mukarramah
                </p>
                <p className="text-xs text-cream/80 mt-1 font-light">
                  Direct ground presence within minutes of Masjid al-Haram.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Narrative & Statistics */}
          <div className="lg:col-span-6 space-y-8">
            <ScrollReveal delay={0.2}>
              <div className="space-y-4 text-charcoal/85 text-base sm:text-lg leading-relaxed font-light">
                <p>
                  Founded in 2011 and headquartered in Makkah al-Mukarramah, Mishkat International is a Saudi-based Destination Management Company (DMC) specialising exclusively in Hajj and Umrah ground handling for travel agencies around the world.
                </p>
                <p>
                  Our experienced leadership and operations teams coordinate essential services throughout the pilgrimage journey, from arrival in the Kingdom to departure.
                </p>
              </div>
            </ScrollReveal>

            <GoldDivider delay={0.25} />

            <ScrollReveal delay={0.3}>
              <div className="p-4 bg-white border-l-2 border-gold text-sm text-navy shadow-sm">
                <strong className="block text-xs uppercase tracking-widest text-gold-dark mb-1 font-medium">
                  The Mishkat Principle
                </strong>
                &ldquo;We don&apos;t sell to pilgrims directly. We exist to make your agency look great.&rdquo;
              </div>
            </ScrollReveal>

            {/* Animated Statistics Grid with Count-Up */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-2">
              {stats.map((stat, sIdx) => (
                <ScrollReveal key={stat.label} delay={0.2 + sIdx * 0.08}>
                  <div className="space-y-1">
                    <span className="font-serif text-3xl sm:text-4xl text-navy font-normal block">
                      <Counter value={stat.value} duration={1.6} />
                    </span>
                    <span className="block text-[10px] uppercase tracking-wider text-gold-dark font-sans font-semibold">
                      {stat.label}
                    </span>
                    <span className="block text-[11px] text-charcoal/60 font-light">
                      {stat.desc}
                    </span>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Link to /about */}
            <ScrollReveal delay={0.45}>
              <div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs uppercase font-sans font-semibold tracking-widest text-navy hover:text-gold-dark transition-colors pb-1 border-b border-navy/30 hover:border-gold group"
                >
                  <span>Discover Our Story</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
