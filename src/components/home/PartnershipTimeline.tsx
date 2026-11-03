"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { PARTNERSHIP_STEPS } from "@/lib/constants";
import SectionHeading from "../ui/SectionHeading";

export default function PartnershipTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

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
      className="py-24 sm:py-32 bg-transparent text-white relative overflow-hidden"
    >
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Seamless Workflow"
          title="A SIMPLE PROCESS. A RELIABLE PARTNERSHIP."
          subtitle="Four clear milestones from initial group briefing to arrival and smooth departure."
          theme="dark"
          align="center"
        />

        {/* Timeline Container */}
        <div className="relative mt-16 sm:mt-24">
          {/* Desktop Horizontal Line Background & Animated Gold Fill */}
          <div className="hidden lg:block absolute top-10 left-16 right-16 h-[2px] bg-white/25 z-0">
            <motion.div
              style={{ width: progressWidth }}
              className="h-full bg-gradient-to-r from-gold via-gold-light to-gold shadow-[0_0_8px_rgba(197,164,109,0.5)] origin-left"
            />
          </div>

          {/* Mobile Vertical Line Background & Animated Gold Fill */}
          <div className="lg:hidden absolute top-8 bottom-8 left-6 w-[2px] bg-white/25 z-0">
            <motion.div
              style={{ height: progressHeight }}
              className="w-full bg-gradient-to-b from-gold via-gold-light to-gold shadow-[0_0_8px_rgba(197,164,109,0.5)] origin-top"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-8 relative z-10">
            {PARTNERSHIP_STEPS.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{
                  duration: 0.85,
                  delay: 0.2 + idx * 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col h-full bg-white/95 backdrop-blur-md rounded-2xl border border-white/30 p-6 sm:p-7 shadow-lg hover:border-gold hover:shadow-2xl transition-all duration-500 relative pl-16 lg:pl-6"
              >
                {/* Step Badge with Subtle Scale on View */}
                <div className="flex items-center justify-between mb-6">
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={isInView ? { scale: 1 } : { scale: 0.8 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.3 + idx * 0.18,
                      type: "spring",
                      stiffness: 240,
                    }}
                    className="absolute lg:relative left-2 lg:left-auto top-6 lg:top-auto w-12 h-12 rounded-lg bg-[#0E1E36] text-gold font-mono text-sm font-semibold flex items-center justify-center border border-gold/40 shadow-md group-hover:scale-105 group-hover:border-gold transition-all"
                  >
                    {step.step}
                  </motion.div>

                  <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-gold-dark font-semibold">
                    Stage 0{idx + 1}
                  </span>
                </div>

                {/* Step Body */}
                <div className="space-y-2">
                  <h4 className="font-serif text-2xl text-navy font-normal uppercase tracking-wide group-hover:text-gold-dark transition-colors">
                    {step.name}
                  </h4>
                  <p className="text-xs font-sans font-medium text-charcoal/70 uppercase tracking-wider">
                    {step.title}
                  </p>
                  <p className="text-xs sm:text-sm text-charcoal/80 font-light leading-relaxed pt-2">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
