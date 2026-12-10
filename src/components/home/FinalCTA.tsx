"use client";

import Image from "next/image";
import Button from "../ui/Button";
import ScrollReveal from "../animations/ScrollReveal";
import { SITE_CONFIG } from "@/lib/constants";
import { Phone, Mail, MapPin, Sparkles, CheckCircle2 } from "lucide-react";
import SpotlightCard from "../ui/SpotlightCard";

interface FinalCTAProps {
  headline?: string;
  subheadline?: string;
}

export default function FinalCTA({
  headline = "BECOME A MISHKAT PARTNER.",
  subheadline = "Let's build your next pilgrimage together. Direct B2B contracts, guaranteed room blocks, and owned transport across the Kingdom.",
}: FinalCTAProps) {
  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-[#F7F1E6] text-[#172D50] relative overflow-hidden border-t border-[#C5A46D]/25">
      {/* Subtle Architectural Pattern */}
      <div className="absolute inset-0 bg-pattern-arch opacity-35 pointer-events-none" />

      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <SpotlightCard
            className="max-w-6xl mx-auto p-6 sm:p-10 lg:p-12 bg-white/95 backdrop-blur-xl border border-[#C5A46D]/35 rounded-[32px] sm:rounded-[40px] shadow-[0_24px_70px_rgba(23,45,80,0.12)] relative overflow-hidden"
            spotlightColor="rgba(197, 164, 109, 0.14)"
            borderColor="rgba(197, 164, 109, 0.65)"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Editorial CTA & Contact Cards */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F7F1E6] border border-[#C5A46D]/35 text-[10.5px] font-sans font-semibold tracking-[0.24em] uppercase text-[#9A7B3E]">
                  <Sparkles className="w-3.5 h-3.5 text-[#C5A46D]" />
                  <span>Destination Management Collaboration</span>
                </div>

                <h2 className="font-serif text-3xl sm:text-5xl text-[#172D50] font-light tracking-tight leading-[1.1]">
                  {headline}
                </h2>

                <p className="text-sm sm:text-base text-[#435066] font-normal leading-relaxed max-w-xl">
                  {subheadline}
                </p>

                {/* Key B2B Guarantees */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {[
                    "24-Hour B2B Proposal Turnaround",
                    "Pre-Purchased Haram & Markaziyah Blocks",
                    "Owned Basma al Mustaqbal Coach Fleet",
                    "100% Protected Agency Brand",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-[#172D50]/85">
                      <CheckCircle2 className="w-4 h-4 text-[#9A7B3E] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                  <Button href="/contact" variant="gold" size="lg" showArrow>
                    Start a Partnership Enquiry
                  </Button>
                  <Button href="/services" variant="outline" size="lg">
                    View All Services
                  </Button>
                </div>

                {/* Contact Coordinates */}
                <div className="pt-6 border-t border-[#172D50]/10 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#435066]">
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FAF7F2] border border-[#C5A46D]/25">
                    <MapPin className="w-3.5 h-3.5 text-[#9A7B3E] shrink-0" />
                    <span className="truncate">Makkah al-Mukarramah</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FAF7F2] border border-[#C5A46D]/25">
                    <Phone className="w-3.5 h-3.5 text-[#9A7B3E] shrink-0" />
                    <span className="font-mono truncate">{SITE_CONFIG.contact.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FAF7F2] border border-[#C5A46D]/25">
                    <Mail className="w-3.5 h-3.5 text-[#9A7B3E] shrink-0" />
                    <span className="truncate">{SITE_CONFIG.contact.email}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Arched Sanctuary Visual Card */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-t-[140px] rounded-b-[28px] overflow-hidden border-2 border-[#C5A46D]/45 shadow-xl bg-[#172D50]">
                  <Image
                    src="/images/makkah-twilight-kaaba.jpg"
                    alt="The Holy Kaaba and Masjid al-Haram at Twilight"
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#172D50]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-[#FAF7F2]/95 backdrop-blur-md border border-[#C5A46D]/45 shadow-lg">
                    <p className="text-[10px] font-sans uppercase tracking-[0.24em] text-[#9A7B3E] font-semibold">
                      Est. 2011 · Headquartered in Makkah
                    </p>
                    <p className="font-serif text-lg text-[#172D50] mt-0.5">
                      Your Ground Partner in the Two Holy Cities
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
