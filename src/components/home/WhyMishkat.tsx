"use client";

import { useRef } from "react";
import { Check } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { WHY_MISHKAT_POINTS } from "@/lib/constants";
import TextReveal from "../animations/TextReveal";

export default function WhyMishkat() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  return (
    <section
      ref={containerRef}
      className="py-24 sm:py-32 bg-navy-900 text-cream relative overflow-hidden border-t border-gold/20"
    >
      {/* Background Architectural Accent with subtle gentle motion */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-navy-800/40 via-navy-950/70 to-navy-950 pointer-events-none" />

      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-14 md:mb-16 max-w-3xl">
          <div className="flex items-center gap-3 text-[11px] font-sans font-semibold tracking-widest uppercase text-gold mb-3">
            <span className="w-6 h-[1px] bg-gold" />
            <span>The Mishkat Advantage</span>
          </div>

          <TextReveal
            text={"YOUR PARTNER ON THE GROUND.\nBUILT FROM 15+ YEARS OF FRONTLINE EXCELLENCE."}
            mode="lines"
            as="h2"
            className="font-serif text-3xl sm:text-5xl lg:text-6xl text-cream font-light tracking-tight leading-[1.12]"
          />

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm sm:text-base md:text-lg font-light leading-relaxed text-cream/70 pt-4"
          >
            A dedicated Saudi ground management structure built from over a decade and a half of verified frontline leadership serving international travel agencies.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 lg:gap-x-16">
          {WHY_MISHKAT_POINTS.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  x: isEven ? -25 : 25,
                }}
                animate={
                  isInView
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: isEven ? -25 : 25 }
                }
                transition={{
                  duration: 0.75,
                  delay: 0.2 + idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col justify-between"
              >
                <div className="flex items-start gap-4 pb-4">
                  {/* Sequential Gold Checkmark */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.3 + idx * 0.08,
                      type: "spring",
                      stiffness: 260,
                      damping: 20,
                    }}
                    className="w-7 h-7 bg-gold/10 border border-gold/40 flex items-center justify-center shrink-0 mt-1 text-gold group-hover:bg-gold group-hover:text-navy-950 transition-colors"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </motion.div>

                  <div className="space-y-1">
                    <h4 className="font-serif text-lg sm:text-xl text-cream font-normal group-hover:text-gold transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-cream/70 font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* Thin Gold Divider extending horizontally */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.35 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ originX: isEven ? 0 : 1 }}
                  className="h-[1px] bg-gradient-to-r from-gold/30 via-gold/15 to-transparent w-full"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
