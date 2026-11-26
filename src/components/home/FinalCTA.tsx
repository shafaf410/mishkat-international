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
    <section className="py-24 sm:py-32 lg:py-40 bg-[#060B14] text-cream relative overflow-hidden border-t border-white/[0.08]">
      {/* Ambient Aurora Glow in Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#C5A46D]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <SpotlightCard
            className="max-w-5xl mx-auto p-10 sm:p-14 lg:p-18 bg-[#091426]/90 backdrop-blur-2xl border border-[#C5A46D]/40 rounded-[36px] sm:rounded-[44px] shadow-[0_25px_80px_rgba(0,0,0,0.8)] text-center relative overflow-hidden"
            spotlightColor="rgba(197, 164, 109, 0.18)"
            borderColor="rgba(197, 164, 109, 0.65)"
          >
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[10.5px] sm:text-xs font-sans font-semibold tracking-[0.25em] uppercase text-[#DFCA9F] mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A46D]" />
              <span>Destination Management Collaboration</span>
            </div>

            {/* Headline */}
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-cream font-light tracking-tight mb-5 leading-[1.12]">
              {headline}
            </h2>

            {/* Subheadline */}
            <p className="text-sm sm:text-base md:text-lg text-cream/75 font-light leading-relaxed max-w-2xl mx-auto mb-10">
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

            {/* Quick Contact Coordinates in 2026 Frosted Pills */}
            <div className="pt-8 border-t border-white/[0.08] flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-cream/70 font-light">
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/5">
                <MapPin className="w-3.5 h-3.5 text-[#DFCA9F]" />
                <span>Head Office: Makkah al-Mukarramah</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/5">
                <Phone className="w-3.5 h-3.5 text-[#DFCA9F]" />
                <span className="font-mono">{SITE_CONFIG.contact.phone}</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/5">
                <Mail className="w-3.5 h-3.5 text-[#DFCA9F]" />
                <span>{SITE_CONFIG.contact.email}</span>
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
