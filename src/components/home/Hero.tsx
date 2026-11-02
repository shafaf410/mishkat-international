"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Button from "../ui/Button";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-navy-950 text-cream">
      {/* Background Image with Cinematic Slow Zoom */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 7, ease: "easeOut" }}
      >
        <Image
          src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=2000&auto=format&fit=crop"
          alt="Masjid al-Haram and Kaaba Makkah during Golden Hour"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.72] contrast-[1.08]"
        />
        {/* Luxury Vignette & Contrast Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-navy-950/70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(11,21,38,0.75)_100%)]" />
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 sm:pt-28 pb-20 flex flex-col items-center">
        {/* Subtle Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 border border-gold/40 bg-navy-950/70 backdrop-blur-md mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          <span className="text-[10px] sm:text-[11px] font-sans tracking-[0.25em] uppercase text-gold font-medium">
            Saudi-Based Hajj & Umrah DMC · Est. 2011 · Makkah
          </span>
        </motion.div>

        {/* Cinematic Main Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.215, 0.61, 0.355, 1] }}
          className="max-w-4xl mx-auto space-y-4"
        >
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-cream tracking-tight leading-[1.06]">
            YOUR GROUND PARTNER IN THE TWO HOLY CITIES.
          </h1>

          <p className="text-base sm:text-xl text-cream/80 font-light max-w-2xl mx-auto leading-relaxed pt-2">
            Connecting travel agencies worldwide with reliable Hajj and Umrah ground handling in Saudi Arabia.
          </p>
        </motion.div>

        {/* CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mt-10"
        >
          <Button href="/services" variant="gold" size="lg" showArrow>
            Explore Our Services
          </Button>

          <Button href="/contact" variant="outline" size="lg">
            Become a Partner
          </Button>
        </motion.div>

        {/* Minimal Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-16 sm:mt-24 flex flex-col items-center gap-2 text-gold/70"
        >
          <span className="text-[9px] uppercase tracking-[0.3em] font-sans">
            Scroll to Discover
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-4 h-4 text-gold" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

