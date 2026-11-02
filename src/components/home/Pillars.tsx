"use client";

import { THREE_PILLARS } from "@/lib/constants";
import ScrollReveal from "../animations/ScrollReveal";
import ClipRevealImage from "../animations/ClipRevealImage";
import SectionHeading from "../ui/SectionHeading";

export default function Pillars() {
  return (
    <section className="py-24 sm:py-32 bg-white text-navy relative border-t border-navy/5">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            label="Operational Foundation"
            title="BUILT ON WHAT TRULY MATTERS."
            subtitle="Three structural cornerstones providing international travel agencies with operational certainty and guest peace of mind."
            theme="light"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          {THREE_PILLARS.map((pillar, idx) => (
            <ScrollReveal key={pillar.id} delay={idx * 0.15}>
              <div className="group flex flex-col h-full border border-navy/10 bg-cream/30 hover:border-gold/60 transition-all duration-500 shadow-sm hover:shadow-xl">
                {/* Image Container with Clipping Mask & Zoom */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-950">
                  <ClipRevealImage
                    src={pillar.image}
                    alt={pillar.title}
                    aspectRatio="aspect-[16/10]"
                    direction={idx === 1 ? "bottom-to-top" : idx === 0 ? "left-to-right" : "right-to-left"}
                    delay={idx * 0.12}
                    imageClassName="group-hover:scale-108 transition-transform duration-700"
                  />

                  {/* Minimal Gold Number Badge */}
                  <div className="absolute top-4 left-4 w-9 h-9 bg-navy-950/90 border border-gold/40 flex items-center justify-center z-10">
                    <span className="font-mono text-xs font-semibold text-gold">
                      {pillar.id}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-4 right-4 z-10">
                    <span className="text-[10px] uppercase tracking-widest text-gold font-sans font-medium bg-navy-950/80 px-2 py-0.5 border border-gold/25">
                      {pillar.subtitle}
                    </span>
                  </div>
                </div>

                {/* Text Content */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <h3 className="font-serif text-xl sm:text-2xl text-navy font-normal leading-snug group-hover:text-gold-dark transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal/80 font-light leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Bullet features */}
                  <ul className="pt-4 border-t border-navy/10 space-y-2 text-xs text-charcoal/70 font-light">
                    {pillar.features.slice(0, 2).map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <span className="text-gold font-bold">•</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
