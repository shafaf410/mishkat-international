"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import Button from "../ui/Button";
import { ChevronDown, ArrowRight } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const targetTimeRef = useRef(0);

  // Track scroll through the 260vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth video playback synchronized with scroll
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onLoadedMetadata = () => {
      setIsVideoReady(true);
      // Pre-render first frame
      video.currentTime = 0.01;
    };

    video.addEventListener("loadedmetadata", onLoadedMetadata);
    if (video.readyState >= 1) {
      setIsVideoReady(true);
    }

    let rafId: number;
    const smoothScrub = () => {
      if (video && video.duration) {
        const duration = video.duration;
        const target = Math.min(Math.max(targetTimeRef.current * duration, 0), duration - 0.05);
        const current = video.currentTime;
        const delta = target - current;

        // Smooth lerp interpolation for buttery video playback
        if (Math.abs(delta) > 0.02) {
          video.currentTime += delta * 0.18;
        }
      }
      rafId = requestAnimationFrame(smoothScrub);
    };

    rafId = requestAnimationFrame(smoothScrub);

    return () => {
      cancelAnimationFrame(rafId);
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
    };
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    targetTimeRef.current = latest;
  });

  // Editorial Phase 1: The Sanctuary & B2B DMC Statement (0% to 28%)
  const phase1Opacity = useTransform(scrollYProgress, [0, 0.22, 0.32], [1, 1, 0]);
  const phase1Y = useTransform(scrollYProgress, [0, 0.32], [0, -35]);
  const phase1Pointer = useTransform(scrollYProgress, (v) => (v < 0.3 ? "auto" : "none"));

  // Editorial Phase 2: Creating Continuous Hospitality (34% to 65%)
  const phase2Opacity = useTransform(scrollYProgress, [0.32, 0.42, 0.60, 0.70], [0, 1, 1, 0]);
  const phase2Y = useTransform(scrollYProgress, [0.32, 0.42, 0.60, 0.70], [35, 0, 0, -35]);
  const phase2Pointer = useTransform(scrollYProgress, (v) => (v >= 0.35 && v < 0.68 ? "auto" : "none"));

  // Editorial Phase 3: Every Step, Every Season + Actions (70% to 100%)
  const phase3Opacity = useTransform(scrollYProgress, [0.70, 0.80, 1], [0, 1, 1]);
  const phase3Y = useTransform(scrollYProgress, [0.70, 0.80, 1], [35, 0, 0]);
  const phase3Pointer = useTransform(scrollYProgress, (v) => (v >= 0.72 ? "auto" : "none"));

  // Progress Bar for chapter tracking
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="relative w-full h-[260vh] bg-[#0A1424]">
      {/* Sticky Fullscreen Video Canvas */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* Background Video Scrubbed by Scroll */}
        <video
          ref={videoRef}
          src="/videos/hero-scroll.mp4"
          playsInline
          muted
          loop={false}
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover object-center brightness-[0.72] contrast-[1.08] transition-opacity duration-1000"
          style={{ opacity: isVideoReady ? 1 : 0.8 }}
        />

        {/* Luxury Vignette & Deep Navy Atmosphere Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1424] via-[#0A1424]/40 to-[#0A1424]/75 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(10,20,36,0.7)_100%)] pointer-events-none" />

        {/* PHASE 1: Main Introduction (Scroll 0% - 30%) */}
        <motion.div
          style={{ opacity: phase1Opacity, y: phase1Y, pointerEvents: phase1Pointer as unknown as React.CSSProperties["pointerEvents"] }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center"
        >
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            {/* Top Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#C5A46D]/40 bg-[#0A1424]/80 backdrop-blur-md mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A46D] animate-pulse" />
              <span className="text-[10px] sm:text-[11px] font-sans tracking-[0.25em] uppercase text-[#C5A46D] font-medium">
                Saudi-Based Hajj & Umrah DMC · Est. 2011 · Makkah
              </span>
            </div>

            {/* Display Headline */}
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-cream tracking-tight leading-[1.06] mb-5">
              YOUR GROUND PARTNER IN THE TWO HOLY CITIES.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-xl text-cream/80 font-light max-w-2xl mx-auto leading-relaxed mb-10">
              Connecting travel agencies worldwide with reliable Hajj and Umrah ground handling in Saudi Arabia.
            </p>

            {/* Scroll Indicator */}
            <div className="flex flex-col items-center gap-2 text-[#C5A46D]/80">
              <span className="text-[9px] uppercase tracking-[0.3em] font-sans">
                Scroll to Experience the Journey
              </span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown className="w-4 h-4 text-[#C5A46D]" />
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* PHASE 2: Creating Continuous Hospitality (Scroll 35% - 68%) */}
        <motion.div
          style={{ opacity: phase2Opacity, y: phase2Y, pointerEvents: phase2Pointer as unknown as React.CSSProperties["pointerEvents"] }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center"
        >
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#C5A46D]/50 bg-[#0A1424]/85 backdrop-blur-md mb-6">
              <span className="text-[10px] sm:text-[11px] font-sans tracking-[0.25em] uppercase text-[#D4AF37] font-semibold">
                CHAPTER 02 · CONTINUOUS HOSPITALITY
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-cream tracking-tight leading-[1.08] mb-5">
              CREATING CONTINUOUS HOSPITALITY.
            </h2>

            <p className="text-base sm:text-xl text-cream/85 font-light max-w-2xl mx-auto leading-relaxed">
              From Haram-adjacent luxury suites overlooking the Holy Kaaba to presidential VIP reception, every pilgrim touchpoint is curated with dignity and care.
            </p>
          </div>
        </motion.div>

        {/* PHASE 3: Every Step, Every Season + Actions (Scroll 70% - 100%) */}
        <motion.div
          style={{ opacity: phase3Opacity, y: phase3Y, pointerEvents: phase3Pointer as unknown as React.CSSProperties["pointerEvents"] }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center"
        >
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#C5A46D]/50 bg-[#0A1424]/85 backdrop-blur-md mb-6">
              <span className="text-[10px] sm:text-[11px] font-sans tracking-[0.25em] uppercase text-[#D4AF37] font-semibold">
                CHAPTER 03 · VERIFIED GROUND DELIVERY
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-cream tracking-tight leading-[1.12] mb-5">
              EVERY STEP, EVERY DAY, EVERY SEASON.
            </h2>

            <p className="text-base sm:text-lg text-cream/80 font-light max-w-2xl mx-auto leading-relaxed mb-8">
              Directly owned Basma al Mustaqbal coach fleet, 24/7 NOMO travel-tech dispatch, and multilingual ground personnel stationed right outside the Haram plazas.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              <Button href="/services" variant="gold" size="lg" showArrow>
                Explore Our Services
              </Button>

              <Button href="/contact" variant="outline" size="lg">
                Become a Partner Agency
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Floating Minimal Progress Bar */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4 text-[10px] font-sans uppercase tracking-[0.2em] text-[#C5A46D]/70 pointer-events-none">
          <span className="hidden sm:inline">01 SANCTUARY</span>
          <div className="w-24 sm:w-36 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <motion.div style={{ width: progressWidth }} className="h-full bg-[#C5A46D]" />
          </div>
          <span className="hidden sm:inline">03 FRONTLINE</span>
        </div>

      </div>
    </section>
  );
}
