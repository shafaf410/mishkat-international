"use client";

import { useEffect, useRef, useState } from "react";

const TOTAL_FRAMES = 120;

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const requestRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const isUserScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Preload all 120 video frames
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
          // Immediately render first frame
          drawFrame(0);
        }
        if (loadedCount >= 15) {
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
  }, []);

  // High-performance canvas drawing with object-fit: cover math
  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = framesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    // Aspect ratio calculation to cover entire screen cleanly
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
  };

  // Handle responsive canvas sizing with device pixel ratio
  useEffect(() => {
    const updateSize = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = container.getBoundingClientRect();

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      drawFrame(Math.floor(currentFrameRef.current));
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Continuous smooth 24fps video playback loop
  useEffect(() => {
    const targetFps = 24;
    const frameInterval = 1000 / targetFps;

    const animateLoop = (timestamp: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const elapsed = timestamp - lastTimeRef.current;

      if (!isUserScrollingRef.current && elapsed >= frameInterval) {
        lastTimeRef.current = timestamp - (elapsed % frameInterval);
        currentFrameRef.current = (currentFrameRef.current + 1) % TOTAL_FRAMES;
        drawFrame(Math.floor(currentFrameRef.current));
      }

      requestRef.current = requestAnimationFrame(animateLoop);
    };

    requestRef.current = requestAnimationFrame(animateLoop);

    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, []);

  // Smooth scroll scrubbing: scrubbing frames proportionally as user scrolls
  useEffect(() => {
    const handleScroll = () => {
      isUserScrollingRef.current = true;
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);

      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight;

      if (scrollY <= heroHeight) {
        const progress = Math.min(1, Math.max(0, scrollY / heroHeight));
        const targetFrame = Math.min(
          TOTAL_FRAMES - 1,
          Math.floor(progress * (TOTAL_FRAMES - 1))
        );
        currentFrameRef.current = targetFrame;
        drawFrame(targetFrame);
      }

      scrollTimeoutRef.current = setTimeout(() => {
        isUserScrollingRef.current = false;
      }, 250);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center"
      aria-label="Cinematic Hospitality Video"
    >
      {/* 120-Frame Canvas Player - No Text in Front */}
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover block cursor-default"
      />

      {/* Minimal Graceful Initial Loading State */}
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-black z-20 transition-opacity duration-700">
          <div className="w-8 h-8 rounded-full border-2 border-gold/30 border-t-gold animate-spin" />
        </div>
      )}
    </section>
  );
}
