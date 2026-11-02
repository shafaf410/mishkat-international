"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, MapPin, Building, Bus, ShieldCheck } from "lucide-react";
import { DestinationDetail } from "@/lib/destinations";
import ScrollReveal from "../animations/ScrollReveal";
import Button from "../ui/Button";

interface DestinationDetailLayoutProps {
  destination: DestinationDetail;
}

export default function DestinationDetailLayout({
  destination,
}: DestinationDetailLayoutProps) {
  return (
    <div className="bg-cream min-h-screen text-navy pt-24 sm:pt-28">
      {/* Hero Section */}
      <section className="relative py-24 sm:py-32 bg-navy-950 text-cream overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={destination.gallery[0].url}
            alt={destination.name}
            fill
            priority
            sizes="100vw"
            className="object-cover brightness-50 contrast-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/80" />
        </div>

        <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 text-xs uppercase font-sans tracking-widest text-gold hover:text-gold-light mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Destinations Overview</span>
            </Link>

            <div className="max-w-4xl space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-gold font-semibold">
                  {destination.tagline}
                </span>
                <span className="text-cream/40 font-serif text-lg">
                  {destination.arabicName}
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-cream font-light leading-[1.08]">
                {destination.heroHeadline}
              </h1>

              <p className="text-base sm:text-xl text-cream/80 font-light leading-relaxed max-w-2xl pt-2">
                {destination.heroSubheadline}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Quick Statistics Banner */}
      <div className="bg-navy-900 border-y border-gold/25 py-6 text-cream">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {destination.stats.map((s) => (
              <div key={s.label} className="space-y-1">
                <span className="text-[10px] font-sans uppercase tracking-widest text-gold font-semibold block">
                  {s.label}
                </span>
                <span className="font-serif text-lg sm:text-xl text-cream font-light">
                  {s.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Overview & Operations Narrative */}
      <section className="py-20 sm:py-28 max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-6">
            <ScrollReveal>
              <span className="text-[10px] font-sans uppercase tracking-widest text-gold-dark font-semibold">
                Destination Presence
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-navy font-light">
                On-Ground Coordination in the Holy City
              </h2>
              <div className="space-y-4 text-charcoal/85 text-base sm:text-lg leading-relaxed font-light pt-4">
                {destination.overview.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </ScrollReveal>

            {/* Ground Operations List */}
            <ScrollReveal delay={0.2}>
              <div className="pt-8 border-t border-navy/10 space-y-6">
                <h3 className="font-serif text-2xl text-navy font-normal">
                  Local Operational Capabilities
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {destination.groundOperations.map((op) => (
                    <div
                      key={op.title}
                      className="p-5 bg-white border border-navy/10 shadow-sm space-y-2"
                    >
                      <h4 className="font-serif text-lg text-navy font-medium flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gold-dark shrink-0" />
                        <span>{op.title}</span>
                      </h4>
                      <p className="text-xs sm:text-sm text-charcoal/75 font-light leading-relaxed">
                        {op.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: In-City Hospitality Zones */}
          <div className="lg:col-span-5 space-y-6">
            <ScrollReveal delay={0.2}>
              <div className="bg-white border border-navy/10 p-6 sm:p-8 shadow-md space-y-6">
                <div>
                  <span className="text-[10px] font-sans uppercase tracking-widest text-gold-dark font-semibold">
                    Curated Inventory
                  </span>
                  <h3 className="font-serif text-2xl text-navy font-normal mt-1">
                    Accommodation Zones
                  </h3>
                  <p className="text-xs text-charcoal/70 font-light mt-1">
                    Pre-blocked hotel room inventory distributed across strategic hospitality sectors.
                  </p>
                </div>

                <div className="space-y-6 border-t border-navy/10 pt-4">
                  {destination.zones.map((zone) => (
                    <div key={zone.name} className="space-y-2 pb-4 border-b border-navy/5 last:border-0 last:pb-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-serif text-lg text-navy font-medium">
                          {zone.name}
                        </h4>
                        <span className="text-[10px] uppercase font-sans tracking-wider text-gold-dark font-medium bg-gold/10 px-2 py-0.5">
                          {zone.category}
                        </span>
                      </div>
                      <p className="text-xs text-charcoal/75 font-light leading-relaxed">
                        {zone.description}
                      </p>
                      <ul className="space-y-1 pt-1">
                        {zone.highlights.map((hl, hIdx) => (
                          <li key={hIdx} className="text-[11px] text-charcoal/65 flex items-center gap-1.5">
                            <span className="text-gold font-bold">•</span>
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-navy/10">
                  <Button
                    href="/contact"
                    variant="gold"
                    size="md"
                    showArrow
                    className="w-full"
                  >
                    Request {destination.name} Allocations
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Photography Gallery */}
      <section className="py-20 bg-white border-t border-navy/10">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="space-y-2 mb-10 text-center">
              <span className="text-[10px] font-sans uppercase tracking-widest text-gold-dark font-semibold">
                Visual Sanctuary
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-navy font-light">
                {destination.name} in Focus
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {destination.gallery.map((item, idx) => (
                <div
                  key={idx}
                  className="group relative aspect-[4/3] w-full overflow-hidden bg-navy-950 border border-navy/10 shadow-sm"
                >
                  <Image
                    src={item.url}
                    alt={item.caption}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 right-3 text-cream">
                    <p className="text-[11px] font-sans font-light leading-snug">
                      {item.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
