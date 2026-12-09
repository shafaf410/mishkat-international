"use client";

import Button from "../ui/Button";
import ScrollReveal from "../animations/ScrollReveal";
import { SITE_CONFIG } from "@/lib/constants";
import { Phone, Mail, MapPin, Sparkles } from "lucide-react";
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
    <section className="py-24 sm:py-32 lg:py-40 bg-[#F7F1E6] text-[#172D50] relative overflow-hidden border-t border-[#C5A46D]/25">
      {/* Ambient Aurora Glow in Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#C5A46D]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <SpotlightCard
            className="max-w-5xl mx-auto p-10 sm:p-14 lg:p-18 bg-white/95 backdrop-blur-2xl border border-[#C5A46D]/35 rounded-[36px] sm:rounded-[44px] shadow-[0_20px_60px_rgba(23,45,80,0.1)] text-center relative overflow-hidden"
            spotlightColor="rgba(197, 164, 109, 0.14)"
            borderColor="rgba(197, 164, 109, 0.65)"
          >
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F7F1E6] border border-[#C5A46D]/30 text-[10.5px] sm:text-xs font-sans font-semibold tracking-[0.25em] uppercase text-[#9A7B3E] mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A46D]" />
              <span>Destination Management Collaboration</span>
            </div>

            {/* Headline */}
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#172D50] font-light tracking-tight mb-5 leading-[1.12]">
              {headline}
            </h2>

            {/* Subheadline */}
            <p className="text-sm sm:text-base md:text-lg text-[#435066] font-normal leading-relaxed max-w-2xl mx-auto mb-10">
              {subheadline}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-12">
              <Button href="/contact" variant="gold" size="lg" showArrow>
                Start a Partnership Enquiry
              </Button>
              <Button href="/services" variant="outline" size="lg">
                View All Services
              </Button>
            </div>

            {/* Quick Contact Coordinates in Frosted Pills */}
            <div className="pt-8 border-t border-[#172D50]/10 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-[#435066] font-normal">
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F1E6] border border-[#C5A46D]/25">
                <MapPin className="w-3.5 h-3.5 text-[#9A7B3E]" />
                <span>Head Office: Makkah al-Mukarramah</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F1E6] border border-[#C5A46D]/25">
                <Phone className="w-3.5 h-3.5 text-[#9A7B3E]" />
                <span className="font-mono">{SITE_CONFIG.contact.phone}</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F1E6] border border-[#C5A46D]/25">
                <Mail className="w-3.5 h-3.5 text-[#9A7B3E]" />
                <span>{SITE_CONFIG.contact.email}</span>
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
