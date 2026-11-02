"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "../animations/ScrollReveal";
import ClipRevealImage from "../animations/ClipRevealImage";
import SectionHeading from "../ui/SectionHeading";

export default function DestinationsPreview() {
  const destinations = [
    {
      name: "MAKKAH AL-MUKARRAMAH",
      arabic: "مكة المكرمة",
      role: "SANCTUARY OF THE HOLY KAABA · HEADQUARTERS",
      description:
        "Our Makkah operations focus on convenient accommodation and coordinated ground services, with inventory across different hotel zones and categories — from Haram-adjacent luxury towers to high-capacity value properties in Aziziyah and Misfalah.",
      link: "/destinations/makkah",
      cta: "EXPLORE MAKKAH",
      image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=1600&auto=format&fit=crop",
      badge: "Mishkat Global Head Office",
      dir: "left-to-right" as const,
    },
    {
      name: "MADINAH AL-MUNAWWARAH",
      arabic: "المدينة المنورة",
      role: "CITY OF THE PROPHET ﷺ · MARKAZIYAH RING",
      description:
        "With pre-blocked accommodation in the Markaziyah area surrounding Masjid an-Nabawi, Mishkat coordinates stays, arrivals, Ziyarat programs and onward transfers — all handled by our local team with deep knowledge of the city.",
      link: "/destinations/madinah",
      cta: "EXPLORE MADINAH",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1600&auto=format&fit=crop",
      badge: "Pre-Blocked Markaziyah Allocations",
      dir: "right-to-left" as const,
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-navy-950 text-cream relative overflow-hidden">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            label="Sacred Footprint"
            title="TWO HOLY CITIES. ONE TRUSTED PARTNER."
            subtitle="Curated accommodation and comprehensive operational logistics managed locally in both spiritual centers."
            theme="dark"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {destinations.map((dest, idx) => (
            <ScrollReveal key={dest.name} delay={idx * 0.2}>
              <div className="group relative flex flex-col h-full bg-navy-900 border border-gold/25 overflow-hidden transition-all duration-500 hover:border-gold shadow-2xl">
                {/* Large Panoramic Destination Photo with Clipping Mask */}
                <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-navy-950">
                  <ClipRevealImage
                    src={dest.image}
                    alt={dest.name}
                    aspectRatio="aspect-[16/10] sm:aspect-[16/9]"
                    direction={dest.dir}
                    delay={idx * 0.15}
                    imageClassName="group-hover:scale-108 transition-transform duration-700 brightness-90"
                  />

                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-navy-950/90 border border-gold/40 text-[10px] uppercase font-sans tracking-widest text-gold z-10">
                    {dest.badge}
                  </div>

                  {/* Arabic Calligraphic Watermark */}
                  <div className="absolute top-4 right-4 text-cream/20 font-serif text-2xl sm:text-3xl select-none z-10">
                    {dest.arabic}
                  </div>
                </div>

                {/* Editorial Content */}
                <div className="p-8 sm:p-10 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-gold font-semibold">
                      {dest.role}
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl text-cream font-light tracking-wide group-hover:text-gold transition-colors">
                      {dest.name}
                    </h3>
                    <p className="text-sm text-cream/75 font-light leading-relaxed pt-1">
                      {dest.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-cream/10">
                    <Link
                      href={dest.link}
                      className="inline-flex items-center gap-2 text-xs uppercase font-sans font-semibold tracking-widest text-gold hover:text-gold-light transition-colors group/link"
                    >
                      <span>{dest.cta}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
