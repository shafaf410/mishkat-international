"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, ShieldCheck, ArrowRight } from "lucide-react";
import SpotlightCard from "../ui/SpotlightCard";

export default function AboutPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.25 });

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen flex items-center overflow-hidden bg-[#060C18] py-16 sm:py-24 lg:py-28"
    >
      {/* High-Resolution 2.5K Panoramic Makkah Clock Tower Photograph with 2026 luxury dark grading */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/makkah-clock-tower.jpg"
          alt="Makkah Clock Tower and Minarets in Morning Light"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-[85%_top] sm:object-[82%_top] lg:object-[86%_top] xl:object-right-top opacity-75"
        />
        {/* Modern 2026 Radial & Horizontal Dark Obsidian Fade */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#060C18] via-[#060C18]/90 to-transparent lg:w-3/4" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060C18] via-transparent to-[#060C18]/70" />
      </div>

      {/* Content Container positioned over the left side */}
      <div className="relative z-10 max-w-content mx-auto px-6 sm:px-10 lg:px-16 w-full">
        <div className="max-w-2xl lg:max-w-3xl">
          
          {/* React Bits Bento Spotlight Container */}
          <SpotlightCard
            className="p-8 sm:p-12 lg:p-14 bg-[#081224]/85 backdrop-blur-2xl border border-[#C5A46D]/35 rounded-[32px] sm:rounded-[40px] shadow-[0_25px_80px_rgba(0,0,0,0.7)]"
            spotlightColor="rgba(197, 164, 109, 0.16)"
            borderColor="rgba(197, 164, 109, 0.55)"
          >
            {/* Ambient Gold Particle Glow */}
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#C5A46D]/15 rounded-full blur-3xl pointer-events-none" />

            {/* Top Label: Glowing Badge Pill */}
            <div className="overflow-hidden mb-6">
              <motion.div
                initial={{ y: "120%", opacity: 0 }}
                animate={isInView ? { y: "0%", opacity: 1 } : { y: "120%", opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#C5A46D]/40 bg-[#060D1A]/80 shadow-inner"
              >
                <span className="w-2 h-2 rounded-full bg-[#C5A46D] animate-ping opacity-75" />
                <span className="text-[10px] sm:text-xs font-sans font-semibold tracking-[0.25em] uppercase text-[#DFCA9F]">
                  COMPANY INTRODUCTION
                </span>
              </motion.div>
            </div>

            {/* Headline Reveal:
                Line 1: A Legacy of Trust.
                Line 2: A Commitment to
                Line 3: Every Journey.
            */}
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal leading-[1.08] tracking-tight mb-6">
              <span className="block overflow-hidden py-0.5">
                <motion.span
                  className="block text-cream"
                  initial={{ y: "115%", opacity: 0 }}
                  animate={isInView ? { y: "0%", opacity: 1 } : { y: "115%", opacity: 0 }}
                  transition={{ duration: 0.95, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  A Legacy of Trust.
                </motion.span>
              </span>

              <span className="block overflow-hidden py-0.5">
                <motion.span
                  className="block italic text-[#DFCA9F] font-light"
                  initial={{ y: "115%", opacity: 0 }}
                  animate={isInView ? { y: "0%", opacity: 1 } : { y: "115%", opacity: 0 }}
                  transition={{ duration: 0.95, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
                >
                  A Commitment to
                </motion.span>
              </span>

              <span className="block overflow-hidden py-0.5">
                <motion.span
                  className="block italic text-[#C5A46D] font-light"
                  initial={{ y: "115%", opacity: 0 }}
                  animate={isInView ? { y: "0%", opacity: 1 } : { y: "115%", opacity: 0 }}
                  transition={{ duration: 0.95, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
                >
                  Every Journey.
                </motion.span>
              </span>
            </h2>

            {/* Body Paragraph: Exact Copy Preserved */}
            <div className="overflow-hidden mb-8">
              <motion.p
                initial={{ y: "100%", opacity: 0 }}
                animate={isInView ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
                transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm sm:text-base lg:text-lg text-cream/85 font-light leading-relaxed max-w-xl"
              >
                Founded in 2011 and headquartered in Makkah al-Mukarramah, Mishkat International is a Saudi-based Destination Management Company (DMC) specialising in Hajj and Umrah ground handling for travel agencies around the world.
              </motion.p>
            </div>

            {/* 2026 React Bits Micro-Proof Bento Tiles */}
            <div className="grid grid-cols-2 gap-4 mb-8 pt-4 border-t border-white/10">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-gold">
                  <Building2 className="w-4 h-4" />
                  <span className="text-[11px] font-sans uppercase tracking-wider font-semibold text-cream">
                    HQ Makkah
                  </span>
                </div>
                <p className="text-[11px] text-cream/60 font-light">
                  Direct Holy Cities Ground Desk
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-gold">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-[11px] font-sans uppercase tracking-wider font-semibold text-cream">
                    Est. 2011
                  </span>
                </div>
                <p className="text-[11px] text-cream/60 font-light">
                  15+ Years Frontline Integrity
                </p>
              </div>
            </div>

            {/* DISCOVER OUR STORY CTA with Magnetic Hover Effect */}
            <div className="overflow-hidden">
              <motion.div
                initial={{ y: "100%", opacity: 0 }}
                animate={isInView ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
                transition={{ duration: 0.85, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#C5A46D] to-[#DFCA9F] text-[#081224] font-sans font-bold text-xs uppercase tracking-[0.22em] shadow-lg shadow-[#C5A46D]/20 hover:shadow-xl hover:shadow-[#C5A46D]/35 hover:scale-[1.03] transition-all duration-300"
                >
                  <span>DISCOVER OUR STORY</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </div>

          </SpotlightCard>

        </div>
      </div>
    </section>
  );
}
