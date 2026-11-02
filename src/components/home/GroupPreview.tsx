"use client";

import Link from "next/link";
import { ArrowUpRight, Bus, Laptop, Building2 } from "lucide-react";
import ScrollReveal from "../animations/ScrollReveal";
import ClipRevealImage from "../animations/ClipRevealImage";
import SectionHeading from "../ui/SectionHeading";

export default function GroupPreview() {
  const companies = [
    {
      id: "mishkat",
      name: "Mishkat International",
      entity: "SAUDI ARABIA · HEADQUARTERS",
      role: "The Destination Management Company (DMC)",
      icon: Building2,
      desc: "Hajj & Umrah ground handling for travel agents worldwide. Headquartered in Makkah al-Mukarramah, managing verified hotel blocks, VIP delegations, and Kingdom-wide coordination.",
      image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=1000&auto=format&fit=crop",
      isCenter: true,
      dir: "bottom-to-top" as const,
    },
    {
      id: "basma",
      name: "Basma al Mustaqbal",
      entity: "TRANSPORTATION FLEET",
      role: "Owned & Operated Transport Logistics",
      icon: Bus,
      desc: "Our owned and operated transport fleet. Airport transfers, intercity routes, ziyarat coaches, and VIP vehicles across the Kingdom, guaranteeing punctuality and cleanliness.",
      image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1000&auto=format&fit=crop",
      isCenter: false,
      dir: "left-to-right" as const,
    },
    {
      id: "nomo",
      name: "NOMO Travel Solutions",
      entity: "TECHNOLOGY · INDIA HUB",
      role: "Technology & 24/7 Back-Office Hub",
      icon: Laptop,
      desc: "Our technology-backed back-office hub in India. Bookings, operations, and 24/7 agent coordination powered by modern travel-tech systems and dispatch tracking.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop",
      isCenter: false,
      dir: "right-to-left" as const,
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-navy-950 text-cream relative overflow-hidden">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <SectionHeading
              label="Integrated Ecosystem"
              title="ONE VISION. THREE COMPANIES."
              subtitle="An integrated corporate structure combining local Saudi presence, fleet ownership, and advanced technology operations."
              theme="dark"
              className="mb-0"
            />
            <Link
              href="/group"
              className="inline-flex items-center gap-2 text-xs uppercase font-sans font-semibold tracking-widest text-gold hover:text-gold-light transition-colors pb-1 border-b border-gold/30 shrink-0 self-start md:self-end group"
            >
              <span>Discover Our Group Structure</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Ecosystem Cards with Subtle Connection Lines */}
        <div className="relative">
          {/* Subtle Connection Line on Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-10 right-10 h-[1px] bg-gradient-to-r from-gold/10 via-gold/50 to-gold/10 -translate-y-12 z-0 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
            {companies.map((comp, idx) => {
              const Icon = comp.icon;
              return (
                <ScrollReveal key={comp.id} delay={idx * 0.18}>
                  <div
                    className={`flex flex-col h-full bg-navy-900 border transition-all duration-500 hover:border-gold shadow-2xl relative ${
                      comp.isCenter
                        ? "border-gold/60 lg:-translate-y-3"
                        : "border-gold/25"
                    }`}
                  >
                    {/* Visual with Clipping Mask */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy-950">
                      <ClipRevealImage
                        src={comp.image}
                        alt={comp.name}
                        aspectRatio="aspect-[16/9]"
                        direction={comp.dir}
                        delay={idx * 0.12}
                        imageClassName="brightness-90 hover:scale-108 transition-transform duration-700"
                      />

                      <div className="absolute top-4 left-4 w-9 h-9 bg-navy-950/90 border border-gold/40 flex items-center justify-center text-gold z-10">
                        <Icon className="w-4 h-4" />
                      </div>

                      <div className="absolute bottom-3 left-4 right-4 z-10">
                        <span className="text-[10px] uppercase tracking-widest text-gold font-sans font-medium bg-navy-950/80 px-2 py-0.5 border border-gold/25">
                          {comp.entity}
                        </span>
                      </div>
                    </div>

                    {/* Information */}
                    <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <h3 className="font-serif text-2xl text-cream font-light">
                          {comp.name}
                        </h3>
                        <p className="text-xs font-sans uppercase tracking-wider text-gold/80 font-medium">
                          {comp.role}
                        </p>
                        <p className="text-xs sm:text-sm text-cream/75 font-light leading-relaxed pt-2">
                          {comp.desc}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-cream/10">
                        <Link
                          href="/group"
                          className="inline-flex items-center gap-1.5 text-xs uppercase font-sans font-semibold tracking-wider text-gold hover:text-gold-light transition-colors group/item"
                        >
                          <span>Explore Group Capability</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
