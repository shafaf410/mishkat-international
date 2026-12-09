"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { PARTNERSHIP_STEPS } from "@/lib/constants";
import SectionHeading from "../ui/SectionHeading";
import SpotlightCard from "../ui/SpotlightCard";

export default function PartnershipTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 75%"],
  });

  // Animated progress width for desktop horizontal timeline
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  // Animated progress height for mobile vertical timeline
  const progressHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={containerRef}
      className="py-24 sm:py-32 lg:py-40 bg-transparent text-[#172D50] relative overflow-hidden"
    >
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Seamless Workflow"
          title="A SIMPLE PROCESS. A RELIABLE PARTNERSHIP."
          theme="light"
          align="center"
        />

        {/* 2026 Chrono Rail Container */}
        <div className="relative mt-16 sm:mt-24">
          {/* Desktop Horizontal Illuminated Power Rail */}
          <div className="hidden lg:block absolute top-12 left-12 right-12 h-[2px] bg-[#172D50]/10 z-0">
            <motion.div
              style={{ width: progressWidth }}
              className="h-full bg-gradient-to-r from-[#C5A46D] via-[#DFCA9F] to-[#C5A46D] shadow-[0_0_12px_rgba(197,164,109,0.6)] origin-left"
            />
          </div>

          {/* Mobile Vertical Illuminated Power Rail */}
          <div className="lg:hidden absolute top-8 bottom-8 left-6 w-[2px] bg-[#172D50]/10 z-0">
            <motion.div
              style={{ height: progressHeight }}
              className="w-full bg-gradient-to-b from-[#C5A46D] via-[#DFCA9F] to-[#C5A46D] shadow-[0_0_12px_rgba(197,164,109,0.6)] origin-top"
            />
          </div>

          {/* 4 Step Cards in Bento Architecture */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-8 relative z-10">
            {PARTNERSHIP_STEPS.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 35 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
                transition={{
                  duration: 0.8,
                  delay: 0.15 + idx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-full pl-12 lg:pl-0"
              >
                <SpotlightCard
                  className="h-full p-7 sm:p-8 bg-white/95 backdrop-blur-xl border border-[#C5A46D]/25 rounded-[28px] shadow-[0_12px_36px_rgba(23,45,80,0.08)] hover:shadow-[0_20px_50px_rgba(23,45,80,0.14)] flex flex-col justify-between group transition-all duration-300"
                  spotlightColor="rgba(197, 164, 109, 0.14)"
                  borderColor="rgba(197, 164, 109, 0.65)"
                >
                  <div>
                    {/* Step Badge & Stage Indicator */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-[#F7F1E6] text-[#9A7B3E] font-mono text-base font-bold flex items-center justify-center border border-[#C5A46D]/40 shadow-sm group-hover:scale-105 group-hover:border-[#C5A46D] transition-all duration-300">
                        {step.step}
                      </div>

                      <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#9A7B3E] font-semibold px-3 py-1 rounded-full bg-[#F7F1E6] border border-[#C5A46D]/25">
                        Stage 0{idx + 1}
                      </span>
                    </div>

                    {/* Step Title & Subtitle */}
                    <div className="space-y-2 mb-4">
                      <h4 className="font-serif text-2xl text-[#172D50] font-normal uppercase tracking-wide group-hover:text-[#9A7B3E] transition-colors">
                        {step.name}
                      </h4>
                      <p className="text-[11px] font-sans font-medium text-[#9A7B3E] uppercase tracking-wider leading-snug">
                        {step.title}
                      </p>
                    </div>

                    {/* Step Description */}
                    <p className="text-xs sm:text-[13px] text-[#435066] font-normal leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  {/* Micro Indicator Footprint */}
                  <div className="pt-6 mt-6 border-t border-[#172D50]/10 flex items-center justify-between">
                    <span className="text-[9px] uppercase font-mono tracking-widest text-[#172D50]/50">
                      MILESTONE {step.step}/04
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A46D]/40 group-hover:bg-[#C5A46D] transition-colors" />
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
