"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function AboutPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen flex items-center overflow-hidden bg-transparent py-16 sm:py-20 lg:py-24"
    >
      {/* Content Container positioned over the sky on the left */}
      <div className="relative z-10 max-w-content mx-auto px-6 sm:px-10 lg:px-16 w-full">
        <div className="max-w-xl lg:max-w-2xl xl:max-w-3xl space-y-4 sm:space-y-5 lg:space-y-6">
          
          {/* Top Label: Gold bar + COMPANY INTRODUCTION (Revealing Animation) */}
          <div className="overflow-hidden">
            <motion.div
              initial={{ y: "120%", opacity: 0 }}
              animate={isInView ? { y: "0%", opacity: 1 } : { y: "120%", opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                style={{ originX: 0 }}
                className="w-8 sm:w-10 h-[2px] bg-[#D4AF37] inline-block"
              />
              <span className="text-[10px] sm:text-xs font-sans font-semibold tracking-[0.25em] uppercase text-[#D4AF37]">
                COMPANY INTRODUCTION
              </span>
            </motion.div>
          </div>

          {/* Masked Line-by-Line Headline Reveal:
              Line 1: A Legacy of Trust.
              Line 2: A Commitment to
              Line 3: Every Journey. (italic gold)
          */}
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal leading-[1.06] tracking-tight">
            {/* Line 1 */}
            <span className="block overflow-hidden py-0.5">
              <motion.span
                className="block text-white drop-shadow-md"
                initial={{ y: "115%", opacity: 0 }}
                animate={isInView ? { y: "0%", opacity: 1 } : { y: "115%", opacity: 0 }}
                transition={{ duration: 0.95, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                A Legacy of Trust.
              </motion.span>
            </span>

            {/* Line 2 */}
            <span className="block overflow-hidden py-0.5">
              <motion.span
                className="block italic text-[#E2CE9A] font-light drop-shadow-md"
                initial={{ y: "115%", opacity: 0 }}
                animate={isInView ? { y: "0%", opacity: 1 } : { y: "115%", opacity: 0 }}
                transition={{ duration: 0.95, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              >
                A Commitment to
              </motion.span>
            </span>

            {/* Line 3 */}
            <span className="block overflow-hidden py-0.5">
              <motion.span
                className="block italic text-[#E2CE9A] font-light drop-shadow-md"
                initial={{ y: "115%", opacity: 0 }}
                animate={isInView ? { y: "0%", opacity: 1 } : { y: "115%", opacity: 0 }}
                transition={{ duration: 0.95, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
              >
                Every Journey.
              </motion.span>
            </span>
          </h2>

          {/* Body Paragraph: Masked Fade-Up Reveal */}
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "100%", opacity: 0 }}
              animate={isInView ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
              transition={{ duration: 0.9, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-base lg:text-lg text-white/90 font-light leading-relaxed max-w-lg lg:max-w-xl drop-shadow-sm"
            >
              Founded in 2011 and headquartered in Makkah al-Mukarramah, Mishkat International is a Saudi-based Destination Management Company (DMC) specialising in Hajj and Umrah ground handling for travel agencies around the world.
            </motion.p>
          </div>

          {/* Gold Horizontal Separator Bar (Extending animation) */}
          <div className="overflow-hidden py-0.5">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.8, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
              style={{ originX: 0 }}
              className="w-12 sm:w-16 h-[2px] bg-[#D4AF37]"
            />
          </div>

          {/* DISCOVER OUR STORY CTA with Animated Underline Reveal */}
          <div className="overflow-hidden pt-1 sm:pt-2">
            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={isInView ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
              transition={{ duration: 0.85, delay: 0.76, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href="/about"
                className="group inline-flex flex-col items-start"
              >
                <span className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-sans font-bold tracking-[0.22em] text-[#D4AF37] uppercase group-hover:text-white transition-colors">
                  <span>DISCOVER OUR STORY</span>
                  <span className="text-base sm:text-lg transition-transform duration-300 group-hover:translate-x-2 font-normal text-white">
                    →
                  </span>
                </span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  style={{ originX: 0 }}
                  className="w-full h-[2px] bg-[#D4AF37] mt-1 transition-all group-hover:h-[2.5px] group-hover:bg-white"
                />
              </Link>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
