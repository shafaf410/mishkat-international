"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "../animations/ScrollReveal";
import SectionHeading from "../ui/SectionHeading";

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
        <ScrollReveal>
          <SectionHeading
            label="Company Introduction"
            title="A LEGACY OF TRUST. A COMMITMENT TO EVERY JOURNEY."
            theme="light"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Large Editorial Photography */}
          <div className="lg:col-span-6">
            <ScrollReveal direction="left" delay={0.2}>
              <div className="relative aspect-[4/3] w-full overflow-hidden shadow-2xl border border-navy/10 group">
                <Image
                  src="https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?q=80&w=1400&auto=format&fit=crop"
                  alt="Holy Kaaba circumambulation in Makkah"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent pointer-events-none" />

                {/* Subtitle badge */}
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-navy-950/90 backdrop-blur-md border border-gold/30 text-cream">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-gold font-sans font-medium">
                    Operational Sanctuary · Makkah al-Mukarramah
                  </p>
                  <p className="text-xs text-cream/80 mt-1 font-light">
                    Direct ground presence within minutes of Masjid al-Haram.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Editorial Narrative & Statistics */}
          <div className="lg:col-span-6 space-y-8">
            <ScrollReveal delay={0.3}>
              <div className="space-y-5 text-charcoal/90 text-base sm:text-lg leading-relaxed font-light">
                <p>
                  Founded in 2011 and headquartered in Makkah al-Mukarramah, Mishkat International is a Saudi-based Destination Management Company (DMC) specialising exclusively in Hajj and Umrah ground handling for travel agencies around the world.
                </p>
                <p>
                  Our experienced leadership and frontline operations teams coordinate essential services throughout the pilgrimage journey — from arrival in the Kingdom to final departure — ensuring your agency delivers a flawless pilgrimage without depending on multiple fragmented vendors.
                </p>
                <div className="p-4 bg-white border-l-2 border-gold text-sm text-navy shadow-sm">
                  <strong className="block text-xs uppercase tracking-widest text-gold-dark mb-1 font-medium">
                    The Mishkat Principle
                  </strong>
                  &ldquo;We don&apos;t sell to pilgrims directly. We exist to make your agency look great.&rdquo;
                </div>
              </div>
            </ScrollReveal>

            {/* Animated Statistics Grid */}
            <ScrollReveal delay={0.4}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 border-t border-navy/10">
                {stats.map((stat) => (
                  <div key={stat.label} className="space-y-1">
                    <span className="font-serif text-3xl sm:text-4xl text-navy font-normal">
                      {stat.value}
                    </span>
                    <span className="block text-[10px] uppercase tracking-wider text-gold-dark font-sans font-semibold">
                      {stat.label}
                    </span>
                    <span className="block text-[11px] text-charcoal/60 font-light">
                      {stat.desc}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Link to /about */}
            <ScrollReveal delay={0.5}>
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
