"use client";

import { PARTNERSHIP_STEPS } from "@/lib/constants";
import ScrollReveal from "../animations/ScrollReveal";
import SectionHeading from "../ui/SectionHeading";

export default function PartnershipTimeline() {
  return (
    <section className="py-24 sm:py-32 bg-cream text-navy relative border-t border-navy/5">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            label="How It Works"
            title="A SIMPLE PROCESS. A RELIABLE PARTNERSHIP."
            subtitle="Four clear milestones from initial group briefing to arrival and smooth departure."
            theme="light"
            align="center"
          />
        </ScrollReveal>

        {/* Timeline Container */}
        <div className="relative mt-16 sm:mt-20">
          {/* Subtle Horizontal Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-16 right-16 h-[1px] bg-navy/15 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {PARTNERSHIP_STEPS.map((step, idx) => (
              <ScrollReveal key={step.step} delay={idx * 0.15}>
                <div className="flex flex-col h-full bg-white border border-navy/10 p-6 sm:p-7 shadow-sm hover:border-gold hover:shadow-md transition-all duration-300">
                  {/* Step Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 bg-navy text-gold font-mono text-sm font-semibold flex items-center justify-center border border-gold/40 shadow-sm">
                      {step.step}
                    </div>
                    <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-gold-dark font-semibold">
                      Phase {idx + 1}
                    </span>
                  </div>

                  {/* Step Body */}
                  <div className="space-y-2">
                    <h4 className="font-serif text-2xl text-navy font-normal uppercase tracking-wide">
                      {step.name}
                    </h4>
                    <p className="text-xs font-sans font-medium text-charcoal/70 uppercase tracking-wider">
                      {step.title}
                    </p>
                    <p className="text-xs sm:text-sm text-charcoal/80 font-light leading-relaxed pt-2">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
