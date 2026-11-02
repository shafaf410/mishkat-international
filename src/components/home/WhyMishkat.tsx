"use client";

import { Check } from "lucide-react";
import { WHY_MISHKAT_POINTS } from "@/lib/constants";
import ScrollReveal from "../animations/ScrollReveal";
import SectionHeading from "../ui/SectionHeading";

export default function WhyMishkat() {
  return (
    <section className="py-24 sm:py-32 bg-navy-900 text-cream relative overflow-hidden border-t border-gold/20">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            label="The Mishkat Advantage"
            title="YOUR PARTNER ON THE GROUND."
            subtitle="Built from 15+ years of operational frontline experience serving travel agencies worldwide."
            theme="dark"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 lg:gap-x-16">
          {WHY_MISHKAT_POINTS.map((item, idx) => (
            <ScrollReveal key={item.title} delay={idx * 0.08}>
              <div className="flex items-start gap-4 pb-6 border-b border-gold/20 group">
                <div className="w-7 h-7 rounded-none bg-gold/10 border border-gold/40 flex items-center justify-center shrink-0 mt-1 text-gold group-hover:bg-gold group-hover:text-navy-950 transition-colors">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-lg sm:text-xl text-cream font-normal group-hover:text-gold transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-cream/70 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
