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

  // High-performance canvas drawing with aspect ratio cover math
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = framesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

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

  // Preload all 120 frames of the Hospitality brand film
  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new window.Image();
      const numStr = String(i).padStart(3, "0");
      img.src = `/frames/frame_${numStr}.jpg`;

      img.onload = () => {
        loadedCount++;
        if (loadedCount === 1) {
          drawFrame(0);
        }
        if (loadedCount >= 10 && !loaded) {
          setLoaded(true);
        }
      };
      images.push(img);
    }
    framesRef.current = images;

    return () => {
      images.forEach((img) => {
        img.onload = null;
      });
    };
  }, [drawFrame, loaded]);

  // Responsive canvas resizing with DPR
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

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
      const totalScrollable = container.offsetHeight - window.innerHeight;

      if (totalScrollable <= 0) return;

      // Distance scrolled into container
      const scrolled = -rect.top;
      const p = Math.min(1, Math.max(0, scrolled / totalScrollable));

      setScrollProgress(p);

      const targetFrame = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(p * (TOTAL_FRAMES - 1))
      );

      if (targetFrame !== currentFrameRef.current) {
        currentFrameRef.current = targetFrame;
        drawFrame(targetFrame);
      }

      // If scroll reaches 96% or more, unlock and begin gliding into next section
      if (p >= 0.96) {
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
  }, []);

  // Programmatic smooth single-scroll glide through the entire 120-frame sequence
  const startAutoScroll = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    stopAutoScroll();

    isAutoScrollingRef.current = true;
    setIsAutoScrolling(true);
    hasTriggeredFirstScrollRef.current = true;

    const startScroll = window.scrollY;
    const targetScroll =
      container.offsetTop + (container.offsetHeight - window.innerHeight);
    const distance = targetScroll - startScroll;

    // Natural, fluid single-scroll pace (~2.2s at default scroll speed)
    const remainingFraction = Math.max(0.2, 1 - scrollProgress);
    const duration = remainingFraction * 2200;
    const startTime = performance.now();

    const step = (now: number) => {
      if (!isAutoScrollingRef.current) return;

      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);

      // Cosine ease: starts gracefully, glides continuously, decelerates like silk
      const easeT = (1 - Math.cos(t * Math.PI)) / 2;

      // Directly draw frame synchronized with the ease curve
      const frameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(easeT * (TOTAL_FRAMES - 1))
      );
      if (frameIndex !== currentFrameRef.current) {
        currentFrameRef.current = frameIndex;
        drawFrame(frameIndex);
      }

      // Smooth window scroll
      window.scrollTo(0, startScroll + distance * easeT);

      // As animation nears completion (92%), smoothly reveal the next section
      if (t >= 0.92) {
        triggerCompletion();
      }

      if (t < 1) {
        autoScrollRafRef.current = requestAnimationFrame(step);
      } else {
        isAutoScrollingRef.current = false;
        setIsAutoScrolling(false);
        triggerCompletion();
      }
    };

    autoScrollRafRef.current = requestAnimationFrame(step);
  }, [scrollProgress, stopAutoScroll, triggerCompletion, drawFrame]);

  // =========================================================================
  // TRIGGER AUTO-SCROLL ON FIRST SCROLL:
  // Does NOT auto-scroll automatically on load.
  // The moment the user makes their FIRST scroll gesture, auto-scroll takes over!
  // =========================================================================
  useEffect(() => {
    if (hasCompleted || isUnlocked) return;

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
      if (e.deltaY > 1 && !hasCompleted && !isUnlocked) {
        e.preventDefault();
        triggerOnFirstScroll();
      } else if (e.deltaY < -15 && isAutoScrollingRef.current) {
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
        e.preventDefault();
        triggerOnFirstScroll();
      }
    };

    // 3. Keyboard / page scroll detection
    const onScroll = () => {
      if (window.scrollY > 4 && !hasCompleted && !isUnlocked) {
        triggerOnFirstScroll();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("scroll", onScroll);
      if (autoScrollRafRef.current) {
        cancelAnimationFrame(autoScrollRafRef.current);
      }
    };
  }, [hasCompleted, isUnlocked, startAutoScroll, stopAutoScroll]);

  // Fast forward / Skip directly to content
  const handleSkip = () => {
    stopAutoScroll();
    const container = containerRef.current;
    if (!container) return;

    const targetScroll =
      container.offsetTop + (container.offsetHeight - window.innerHeight);
    window.scrollTo({ top: targetScroll, behavior: "smooth" });
    triggerCompletion();
  };

  // Replay the film from start
  const handleReplay = () => {
    stopAutoScroll();
    hasTriggeredFirstScrollRef.current = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      startAutoScroll();
    }, 600);
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[260vh] bg-black select-none"
      aria-label="Cinematic Hospitality Film Hero"
    >
      {/* Pinned Sticky Viewport: Remains fixed in view while scrubbing through all 120 frames */}
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-black flex items-center justify-center">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover block cursor-default"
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

        {/* Minimal Luxury Scrub & Status Bar (No text blocking the video) */}
        <div className="absolute bottom-6 left-6 right-6 z-10 flex items-center justify-between pointer-events-none">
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

        {/* First Scroll Hint: Only visible before the user scrolls */}
        {!isAutoScrolling && !hasCompleted && scrollProgress < 0.05 && (
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none text-center">
            <span className="text-[11px] font-sans tracking-[0.25em] uppercase text-white/80 font-medium drop-shadow-md">
              Scroll Down to Play Film
            </span>
            <ChevronDown className="w-4 h-4 text-[#C5A46D] animate-bounce" />
          </div>
        )}
      </div>
    </section>
  );
}
