"use client";

import Button from "../ui/Button";
import ScrollReveal from "../animations/ScrollReveal";
import { SITE_CONFIG } from "@/lib/constants";
import { Phone, Mail, MapPin } from "lucide-react";

interface FinalCTAProps {
  headline?: string;
  subheadline?: string;
}

export default function FinalCTA({
  headline = "BECOME A MISHKAT PARTNER.",
  subheadline = "Let's build your next pilgrimage together. Direct B2B contracts, guaranteed room blocks, and owned transport across the Kingdom.",
}: FinalCTAProps) {
  return (
    <section className="py-24 sm:py-32 bg-navy-950 text-cream relative overflow-hidden border-t border-gold/25">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto space-y-6">
            <span className="text-[11px] font-sans font-semibold tracking-[0.25em] uppercase text-gold">
              Destination Management Collaboration
            </span>

            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-cream font-light tracking-tight">
              {headline}
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-cream/75 font-light leading-relaxed">
              {subheadline}
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <Button href="/contact" variant="gold" size="lg" showArrow>
                Start a Partnership Enquiry
              </Button>
              <Button href="/services" variant="outline" size="lg">
                View All Services
              </Button>
            </div>

            {/* Quick Contact Line */}
            <div className="pt-10 border-t border-cream/10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-cream/70 font-light">
              <span className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-gold" />
                <span>Head Office: Makkah al-Mukarramah</span>
              </span>
              <span className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-gold" />
                <span className="font-mono">{SITE_CONFIG.contact.phone}</span>
              </span>
              <span className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-gold" />
                <span>{SITE_CONFIG.contact.email}</span>
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

