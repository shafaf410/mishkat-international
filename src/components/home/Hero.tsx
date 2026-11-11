"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { ChevronDown, Play, Pause, RotateCcw, FastForward } from "lucide-react";

const TOTAL_FRAMES = 120;

interface HeroProps {
  onComplete?: () => void;
  isUnlocked?: boolean;
}

export default function Hero({ onComplete, isUnlocked = false }: HeroProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(isUnlocked);

  const framesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const autoScrollRafRef = useRef<number | null>(null);
  const isAutoScrollingRef = useRef(false);
  const hasTriggeredCompleteRef = useRef(isUnlocked);
  const hasTriggeredFirstScrollRef = useRef(false);

  // High-performance canvas drawing with aspect ratio cover math & fallback
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let img = framesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) {
      // Gracefully fall back to nearest loaded frame so canvas never stays blank
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = framesRef.current[frameIndex - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
        const next = framesRef.current[frameIndex + offset];
        if (next && next.complete && next.naturalWidth > 0) {
          img = next;
          break;
        }
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    if (canvasWidth === 0 || canvasHeight === 0) return;

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = canvasWidth / canvasHeight;

    let renderW = canvasWidth;
    let renderH = canvasHeight;
    let renderX = 0;
    let renderY = 0;

    if (canvasRatio > imgRatio) {
      renderW = canvasWidth;
      renderH = canvasWidth / imgRatio;
      renderX = 0;
      renderY = (canvasHeight - renderH) / 2;
    } else {
      renderH = canvasHeight;
      renderW = canvasHeight * imgRatio;
      renderX = (canvasWidth - renderW) / 2;
      renderY = 0;
    }

    ctx.drawImage(img, renderX, renderY, renderW, renderH);
  }, []);

  // Preload all 120 frames of the Hospitality brand film with instant draw on load
  useEffect(() => {
    let isMounted = true;
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new window.Image();
      const numStr = String(i).padStart(3, "0");
      img.src = `/frames/frame_${numStr}.jpg`;

      img.onload = () => {
        if (!isMounted) return;
        loadedCount++;

        // If this is frame 1 (or current active frame), paint immediately!
        if (i === 1 || i - 1 === Math.floor(currentFrameRef.current)) {
          drawFrame(Math.floor(currentFrameRef.current));
        }

        // Also if frame 0 is already complete and hasn't been drawn, paint it
        if (images[0]?.complete && images[0]?.naturalWidth > 0) {
          drawFrame(Math.floor(currentFrameRef.current));
        }

        if (loadedCount >= 3) {
          setLoaded(true);
        }
      };

      img.onerror = () => {
        if (!isMounted) return;
        loadedCount++;
        if (loadedCount >= 3) {
          setLoaded(true);
        }
      };

      images.push(img);
    }
    framesRef.current = images;

    // Check if frame 0 was already cached in browser memory
    if (images[0]?.complete && images[0]?.naturalWidth > 0) {
      drawFrame(0);
      setLoaded(true);
    }

    return () => {
      isMounted = false;
      images.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, [drawFrame]);

  // Responsive canvas resizing with DPR
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;

      if (width === 0 || height === 0) return;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      drawFrame(Math.floor(currentFrameRef.current));
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawFrame]);

  // Handle completion trigger
  const triggerCompletion = useCallback(() => {
    if (!hasTriggeredCompleteRef.current) {
      hasTriggeredCompleteRef.current = true;
      setHasCompleted(true);
      if (onComplete) {
        onComplete();
      }
    }
  }, [onComplete]);

  // Scroll handler: scrubs through 120 frames strictly within the pinned track
  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrubDistance = window.innerHeight * 1.2;

      if (scrubDistance <= 0) return;

      // Distance scrolled into container
      const scrolled = -rect.top;
      const p = Math.min(1, Math.max(0, scrolled / scrubDistance));

      setScrollProgress(p);

      const targetFrame = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(p * (TOTAL_FRAMES - 1))
      );

      if (targetFrame !== currentFrameRef.current) {
        currentFrameRef.current = targetFrame;
        drawFrame(targetFrame);
      }

      // If scroll reaches 90% or more, unlock Section 02 so it glides up into place
      if (p >= 0.90) {
        triggerCompletion();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [drawFrame, triggerCompletion]);

  // Stop auto-scroll if running
  const stopAutoScroll = useCallback(() => {
    if (autoScrollRafRef.current) {
      cancelAnimationFrame(autoScrollRafRef.current);
      autoScrollRafRef.current = null;
    }
    isAutoScrollingRef.current = false;
    setIsAutoScrolling(false);

    const lenis = typeof window !== "undefined" ? (window as any).__lenis : null;
    if (lenis && typeof lenis.start === "function") {
      lenis.start();
    }
  }, []);

  // Programmatic smooth single-scroll glide through the entire 120-frame sequence
  const startAutoScroll = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    if (isAutoScrollingRef.current) return;
    isAutoScrollingRef.current = true;
    setIsAutoScrolling(true);
    hasTriggeredFirstScrollRef.current = true;

    // Temporarily pause Lenis so incoming wheel momentum during user's scroll doesn't abort the glide
    const lenis = typeof window !== "undefined" ? (window as any).__lenis : null;
    if (lenis && typeof lenis.stop === "function") {
      lenis.stop();
    }

    const startScroll = window.scrollY;
    // Glides through the film and stops exactly at the final brand logo frame
    const scrubDistance = window.innerHeight * 1.2;
    const targetScroll = container.offsetTop + scrubDistance;
    const distance = targetScroll - startScroll;

    if (distance <= 5) {
      triggerCompletion();
      isAutoScrollingRef.current = false;
      setIsAutoScrolling(false);
      currentFrameRef.current = TOTAL_FRAMES - 1;
      drawFrame(TOTAL_FRAMES - 1);
      if (lenis && typeof lenis.start === "function") {
        lenis.start();
      }
      return;
    }

    // Pacing: film scrubs gracefully, decelerating right on the final emblem frame (~3.2s total)
    const duration = 3200;
    const startTime = performance.now();

    const step = (now: number) => {
      if (!isAutoScrollingRef.current) return;

      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);

      // Cosine ease: starts gracefully, glides continuously, decelerates like silk
      const easeT = (1 - Math.cos(t * Math.PI)) / 2;
      const currentY = startScroll + distance * easeT;

      // Smoothly update actual window scroll
      window.scrollTo(0, currentY);

      // Keep Lenis synced with current position
      if (lenis && typeof lenis.scrollTo === "function") {
        lenis.scrollTo(currentY, { immediate: true, force: true });
      }

      // Calculate frame index based on film track travel (0 to 1 across distance)
      const filmProgress = Math.min(
        1,
        Math.max(0, (currentY - container.offsetTop) / (scrubDistance || 1))
      );
      setScrollProgress(filmProgress);

      const frameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(filmProgress * (TOTAL_FRAMES - 1))
      );
      currentFrameRef.current = frameIndex;
      drawFrame(frameIndex);

      // Unlock Section 02 as the film completes
      if (filmProgress >= 0.95 || t >= 0.88) {
        triggerCompletion();
      }

      if (t < 1) {
        autoScrollRafRef.current = requestAnimationFrame(step);
      } else {
        window.scrollTo(0, targetScroll);
        if (lenis) {
          if (typeof lenis.scrollTo === "function") {
            lenis.scrollTo(targetScroll, { immediate: true, force: true });
          }
          if (typeof lenis.start === "function") {
            lenis.start();
          }
        }
        currentFrameRef.current = TOTAL_FRAMES - 1;
        drawFrame(TOTAL_FRAMES - 1);
        setScrollProgress(1);
        isAutoScrollingRef.current = false;
        setIsAutoScrolling(false);
        triggerCompletion();
        autoScrollRafRef.current = null;
      }
    };

    autoScrollRafRef.current = requestAnimationFrame(step);
  }, [triggerCompletion, drawFrame]);

  // Clean up RAF on component unmount only
  useEffect(() => {
    return () => {
      if (autoScrollRafRef.current) {
        cancelAnimationFrame(autoScrollRafRef.current);
      }
      const lenis = typeof window !== "undefined" ? (window as any).__lenis : null;
      if (lenis && typeof lenis.start === "function") {
        lenis.start();
      }
    };
  }, []);

  // Ensure scroll starts from top on initial mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
  }, []);

  // =========================================================================
  // TRIGGER AUTO-SCROLL ON FIRST USER INTERACTION (WHEEL / SWIPE / SCROLL / KEYS):
  // =========================================================================
  useEffect(() => {
    if (hasCompleted || isUnlocked) return;

    if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const triggerOnFirstScroll = () => {
      if (
        !hasTriggeredFirstScrollRef.current &&
        !isAutoScrollingRef.current &&
        !hasCompleted
      ) {
        startAutoScroll();
      }
    };

    // 1. Wheel event (mouse wheel / trackpad scroll down)
    const onWheel = (e: WheelEvent) => {
      if (e.deltaY > 0 && !hasCompleted && !isUnlocked) {
        triggerOnFirstScroll();
      } else if (e.deltaY < -60 && isAutoScrollingRef.current) {
        stopAutoScroll();
      }
    };

    // 2. Touch swipe (mobile / tablet swipe down)
    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      const diff = touchStartY - e.touches[0].clientY;
      if (diff > 5 && !hasCompleted && !isUnlocked) {
        triggerOnFirstScroll();
      }
    };

    // 3. Keyboard arrow down / space / page down
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") &&
        !hasCompleted &&
        !isUnlocked
      ) {
        triggerOnFirstScroll();
      }
    };

    // 4. Fallback native page scroll
    const onScroll = () => {
      if (window.scrollY > 2 && !hasCompleted && !isUnlocked && !isAutoScrollingRef.current) {
        triggerOnFirstScroll();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKeyDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [hasCompleted, isUnlocked, startAutoScroll, stopAutoScroll]);

  // Fast forward / Skip directly to Section 02
  const handleSkip = () => {
    stopAutoScroll();
    const container = containerRef.current;
    if (!container) return;

    const scrubDistance = window.innerHeight * 1.2;
    const targetScroll = container.offsetTop + scrubDistance + window.innerHeight;
    const lenis = typeof window !== "undefined" ? (window as any).__lenis : null;
    if (lenis && typeof lenis.scrollTo === "function") {
      lenis.scrollTo(targetScroll, { duration: 1.2 });
    } else {
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
    triggerCompletion();
  };

  // Replay the film from start
  const handleReplay = () => {
    stopAutoScroll();
    hasTriggeredFirstScrollRef.current = false;
    hasTriggeredCompleteRef.current = false;
    setHasCompleted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      startAutoScroll();
    }, 600);
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[320vh] bg-black select-none z-0"
      aria-label="Cinematic Hospitality Film Hero"
    >
      {/* Pinned Sticky Viewport: Remains fixed in view while scrubbing through all 120 frames */}
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-black flex items-center justify-center">
        {/* Instant Native Poster: Renders frame 001 immediately so screen is NEVER blank */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/frames/frame_001.jpg"
          alt="Mishkat Hospitality Brand Film"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        <canvas
          ref={canvasRef}
          className="relative w-full h-full object-cover block cursor-default z-[1]"
        />

        {/* Minimal Initial Spinner */}
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-black z-20 transition-opacity duration-700">
            <div className="flex flex-col items-center gap-3">
              <div className="w-9 h-9 rounded-full border-2 border-[#C5A46D]/20 border-t-[#C5A46D] animate-spin" />
              <span className="text-[10px] uppercase font-sans tracking-[0.25em] text-[#C5A46D]/80">
                Loading Film
              </span>
            </div>
          </div>
        )}

        {/* Minimal Luxury Scrub & Status Bar (Fades out cleanly as Section 02 glides up) */}
        <div
          className={`absolute bottom-6 left-6 right-6 z-10 flex items-center justify-between pointer-events-none transition-opacity duration-500 ${
            scrollProgress >= 0.95 || hasCompleted ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          {/* Progress Indicator */}
          <div className="flex items-center gap-3 bg-black/60 backdrop-blur-md px-3.5 py-2 rounded-full border border-white/10 shadow-lg">
            <div className="w-24 sm:w-36 h-[2px] bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#C5A46D] to-[#E2CE9A] transition-all duration-75"
                style={{ width: `${Math.round(scrollProgress * 100)}%` }}
              />
            </div>
            <span className="text-[10px] font-mono text-[#D4AF37] tracking-wider min-w-[28px]">
              {Math.round(scrollProgress * 100)}%
            </span>
          </div>

          {/* Action Controls */}
          <div className="pointer-events-auto flex items-center gap-2">
            {!hasCompleted ? (
              <>
                {isAutoScrolling ? (
                  <button
                    onClick={stopAutoScroll}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 hover:bg-black/90 border border-[#C5A46D]/40 text-[10px] font-sans font-semibold tracking-widest text-[#D4AF37] uppercase backdrop-blur-md transition-all hover:scale-105 shadow-md"
                  >
                    <Pause className="w-2.5 h-2.5 fill-current" />
                    <span className="hidden sm:inline">PAUSE</span>
                  </button>
                ) : (
                  <button
                    onClick={startAutoScroll}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#C5A46D]/90 hover:bg-[#C5A46D] text-black text-[10px] font-sans font-bold tracking-widest uppercase backdrop-blur-md transition-all hover:scale-105 shadow-lg animate-pulse"
                  >
                    <Play className="w-2.5 h-2.5 fill-current" />
                    <span>AUTO PLAY FILM</span>
                  </button>
                )}

                <button
                  onClick={handleSkip}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-black/50 hover:bg-black/80 border border-white/15 text-[10px] font-sans tracking-widest text-cream/70 hover:text-white uppercase backdrop-blur-md transition-all"
                  title="Unlock and jump to content"
                >
                  <FastForward className="w-2.5 h-2.5" />
                  <span className="hidden sm:inline">SKIP</span>
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleReplay}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 hover:bg-black/90 border border-white/20 text-[10px] font-sans tracking-widest text-cream/80 hover:text-white uppercase backdrop-blur-md transition-all hover:scale-105"
                >
                  <RotateCcw className="w-2.5 h-2.5" />
                  <span>REPLAY FILM</span>
                </button>
                <div className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#C5A46D]/20 border border-[#C5A46D]/40 text-[10px] font-sans tracking-widest text-[#D4AF37] uppercase backdrop-blur-md">
                  <span>SCROLL DOWN</span>
                  <ChevronDown className="w-3 h-3 animate-bounce" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* First Scroll Hint: Visible before scroll; clickable to play */}
        {!isAutoScrolling && !hasCompleted && scrollProgress < 0.05 && (
          <button
            type="button"
            onClick={startAutoScroll}
            className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-auto cursor-pointer group text-center bg-transparent border-0 p-0 focus:outline-none"
            aria-label="Scroll or click to play film"
          >
            <span className="text-[11px] font-sans tracking-[0.25em] uppercase text-white/80 group-hover:text-[#C5A46D] font-medium drop-shadow-md transition-colors">
              Scroll Down to Play Film
            </span>
            <ChevronDown className="w-4 h-4 text-[#C5A46D] group-hover:translate-y-1 transition-transform animate-bounce" />
          </button>
        )}
      </div>
    </section>
  );
}
