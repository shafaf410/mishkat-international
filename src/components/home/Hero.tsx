"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { Volume2, VolumeX, ArrowRight } from "lucide-react";

/* ============================================================================
 * 1. ASSETS & CONFIG — Edit video, captions, timing & colors here
 * ========================================================================== */
const VIDEO_DESKTOP = "/videos/full-hero.mp4?v=audio3";
const VIDEO_MOBILE = "/videos/full-hero-mobile.mp4?v=audio3";
const POSTER_FALLBACK = "/videos/full-hero-poster.jpg";
const HOLD_AFTER_VIDEO_MS = 900;

const COLORS = {
  bg: "#0B0B0B",
  gold: "#C8A24A",
  offWhite: "#F5F1E8",
};

interface ChapterConfig {
  id: string;
  label: string;
  headline: string;
  body: string;
}

const CHAPTERS: ChapterConfig[] = [
  {
    id: "01",
    label: "01 · FLIGHT",
    headline: "Your journey begins in the air",
    body: "From the moment your flight leaves the ground, Mishkat is with you, planning every step to Makkah.",
  },
  {
    id: "02",
    label: "02 · TRANSPORTATION",
    headline: "Seamless transportation",
    body: "Comfortable coaches and private taxis, meeting you at arrivals and carrying you to the Holy City.",
  },
  {
    id: "03",
    label: "03 · HOSPITALITY",
    headline: "Hospitality and hotels",
    body: "Warm reception, assisted check-in and rooms with a view of the Kaaba.",
  },
];

type HeroState = "idle" | "playing" | "ended" | "locked";

interface HeroProps {
  onComplete?: () => void;
  isUnlocked?: boolean;
}

export default function Hero({ onComplete, isUnlocked = false }: HeroProps) {
  const [loaderVisible, setLoaderVisible] = useState(true);
  const [loaderFading, setLoaderFading] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [heroState, setHeroState] = useState<HeroState>("locked");
  const [soundOn, setSoundOn] = useState(true);
  const [browserMuted, setBrowserMuted] = useState(false);
  const [posterFallback, setPosterFallback] = useState(false);
  const [exiting, setExiting] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const captionBoxRef = useRef<HTMLDivElement | null>(null);
  const captionRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef<HeroState>("locked");
  const indexRef = useRef(0);
  const soundRef = useRef(true);
  const userExplicitlyMutedRef = useRef(false);
  const blobUrlRef = useRef<string | null>(null);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wasPlayingBeforeHideRef = useRef(false);

  useEffect(() => {
    soundRef.current = soundOn;
    if (videoRef.current) {
      videoRef.current.muted = !soundOn;
      videoRef.current.volume = 1;
    }
  }, [soundOn]);

  const setMachineState = useCallback((next: HeroState) => {
    stateRef.current = next;
    setHeroState(next);
  }, []);

  // Lock vertical page scroll permanently on the fullscreen Hero
  const lockPageScroll = useCallback((shouldLock: boolean) => {
    const lenis = typeof window !== "undefined" ? (window as any).__lenis : null;
    if (shouldLock) {
      document.documentElement.style.overflow = "hidden";
      document.documentElement.style.height = "100dvh";
      document.documentElement.style.overscrollBehavior = "none";
      document.body.style.overflow = "hidden";
      document.body.style.height = "100dvh";
      document.body.style.overscrollBehavior = "none";
      if (lenis && typeof lenis.stop === "function") lenis.stop();
    } else {
      document.documentElement.style.overflow = "";
      document.documentElement.style.height = "";
      document.documentElement.style.overscrollBehavior = "";
      document.body.style.overflow = "";
      document.body.style.height = "";
      document.body.style.overscrollBehavior = "";
      if (lenis && typeof lenis.start === "function") lenis.start();
    }
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    lockPageScroll(true);
    return () => lockPageScroll(false);
  }, [lockPageScroll]);

  // Seek video to frame 1 cleanly
  const seekFrameOne = useCallback((video: HTMLVideoElement | null) => {
    if (!video) return;
    video.pause();
    const applySeek = () => {
      try {
        video.currentTime = 0;
      } catch {
        // Ignore if metadata not yet loaded
      }
      const vAny = video as any;
      if (typeof vAny.requestVideoFrameCallback === "function") {
        vAny.requestVideoFrameCallback(() => {});
      }
    };
    if (video.readyState >= 1) {
      applySeek();
    } else {
      video.addEventListener("loadedmetadata", applySeek, { once: true });
    }
  }, []);

  // Streamed video loader with single retry & poster fallback
  useEffect(() => {
    let cancelled = false;
    const isMobile = window.innerWidth < 768;
    const sourceUrl = isMobile ? VIDEO_MOBILE : VIDEO_DESKTOP;

    const fetchWithRetry = async (attempt = 1): Promise<string | null> => {
      try {
        const res = await fetch(sourceUrl);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const contentLengthHeader = res.headers.get("Content-Length");
        const totalBytes = contentLengthHeader ? parseInt(contentLengthHeader, 10) : 0;

        if (!res.body) {
          const blob = await res.blob();
          return URL.createObjectURL(blob);
        }

        const reader = res.body.getReader();
        const chunks: BlobPart[] = [];
        let receivedBytes = 0;

        while (true) {
          const { done, value } = await reader.read();
          if (cancelled) return null;
          if (done) break;
          if (value) {
            chunks.push(value);
            receivedBytes += value.byteLength;
            if (totalBytes > 0) {
              setLoadProgress(Math.min(99, Math.round((receivedBytes / totalBytes) * 100)));
            } else {
              setLoadProgress((prev) => Math.min(95, prev + 2));
            }
          }
        }

        const blob = new Blob(chunks, { type: "video/mp4" });
        return URL.createObjectURL(blob);
      } catch {
        if (attempt === 1 && !cancelled) {
          return fetchWithRetry(2);
        }
        return null;
      }
    };

    const loadVideo = async () => {
      const blobUrl = await fetchWithRetry();
      if (cancelled) return;

      if (blobUrl) {
        blobUrlRef.current = blobUrl;
        const vid = videoRef.current;
        if (vid) {
          vid.src = blobUrl;
          vid.load();
          seekFrameOne(vid);
        }
      } else {
        setPosterFallback(true);
      }

      setLoadProgress(100);
      setLoaderFading(true);

      setTimeout(() => {
        if (cancelled) return;
        setLoaderVisible(false);
        setMachineState("idle");

        if (captionRef.current) {
          gsap.fromTo(
            captionRef.current,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
          );
        }
      }, 600);
    };

    loadVideo();

    return () => {
      cancelled = true;
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
      }
    };
  }, [seekFrameOne, setMachineState]);

  // Animate caption & translucent box evidently when chapter index changes
  const updateChapterIndex = useCallback((nextIdx: number) => {
    if (indexRef.current === nextIdx) return;
    indexRef.current = nextIdx;
    setCurrentIndex(nextIdx);

    if (captionBoxRef.current) {
      gsap.fromTo(
        captionBoxRef.current,
        { borderColor: "rgba(200, 162, 74, 0.85)", boxShadow: "0 0 32px rgba(200, 162, 74, 0.25)" },
        {
          borderColor: "rgba(200, 162, 74, 0.25)",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.45)",
          duration: 0.9,
          ease: "power2.out",
        }
      );
    }

    if (captionRef.current) {
      gsap.fromTo(
        captionRef.current,
        { opacity: 0, y: 28, filter: "blur(4px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.65, ease: "power3.out" }
      );
    }
  }, []);

  // Sync chapter title/caption to video playback progress
  const handleTimeUpdate = useCallback(() => {
    const vid = videoRef.current;
    if (!vid || !vid.duration || Number.isNaN(vid.duration)) return;

    const progress = vid.currentTime / vid.duration;
    const chapterIdx = Math.min(
      CHAPTERS.length - 1,
      Math.floor(progress * CHAPTERS.length)
    );
    updateChapterIndex(chapterIdx);
  }, [updateChapterIndex]);

  // Automatically transition to AboutPreview (#mishkat-content) after video finishes or when skipped
  const goToAboutSection = useCallback(() => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    const vid = videoRef.current;
    if (vid && !vid.paused) vid.pause();
    setExiting(true);
    setTimeout(() => {
      lockPageScroll(false);
      window.scrollTo(0, 0);
      window.dispatchEvent(new CustomEvent("mishkat:hero-unlocked"));
      onComplete?.();
    }, 550);
  }, [lockPageScroll, onComplete]);

  // Play the single continuous video from start with sound (fallback to muted if browser blocks)
  const playVideo = useCallback(() => {
    const vid = videoRef.current;
    if (posterFallback || !vid) {
      updateChapterIndex(CHAPTERS.length - 1);
      setMachineState("ended");
      return;
    }

    setMachineState("playing");
    vid.currentTime = 0;
    vid.volume = 1;
    vid.muted = !soundRef.current;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Browser blocked unmuted playback on wheel; fall back to muted and prompt tap to unmute
        vid.muted = true;
        setSoundOn(false);
        setBrowserMuted(true);
        vid.play().catch(() => {
          setMachineState("idle");
        });
      });
    }
  }, [posterFallback, setMachineState, updateChapterIndex]);

  const handleVideoEnded = useCallback(() => {
    updateChapterIndex(CHAPTERS.length - 1);
    setMachineState("ended");
    holdTimerRef.current = setTimeout(() => {
      goToAboutSection();
    }, HOLD_AFTER_VIDEO_MS);
  }, [goToAboutSection, setMachineState, updateChapterIndex]);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current) {
        clearTimeout(holdTimerRef.current);
      }
    };
  }, []);

  // Unified gesture handler
  const handleGesture = useCallback(
    (direction: "forward" | "backward") => {
      const state = stateRef.current;
      if (state === "playing" || state === "locked") return;

      if (direction === "forward") {
        if (state === "idle") {
          playVideo();
        }
        // When ended, do NOT scroll down — stay on final frame
      } else if (direction === "backward" && state === "ended") {
        // Re-watch from start on backward gesture from ended state
        updateChapterIndex(0);
        seekFrameOne(videoRef.current);
        setMachineState("idle");
      }
    },
    [playVideo, seekFrameOne, setMachineState, updateChapterIndex]
  );

  // Wheel, Touch (40px threshold), and Keyboard listeners
  useEffect(() => {
    let touchStartX = 0;
    let touchStartY = 0;
    let lastWheelTime = 0;

    const isHeroAtTop = () => window.scrollY <= 10;

    const onWheel = (e: WheelEvent) => {
      if (!isHeroAtTop()) return;
      if (stateRef.current === "locked") return;

      if (!(stateRef.current === "ended" && e.deltaY > 0)) {
        e.preventDefault();
      }

      if (stateRef.current === "playing") return;

      const now = Date.now();
      if (now - lastWheelTime < 350) return;
      if (Math.abs(e.deltaY) < 8 && Math.abs(e.deltaX) < 8) return;

      lastWheelTime = now;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      handleGesture(delta > 0 ? "forward" : "backward");
    };

    const onTouchStart = (e: TouchEvent) => {
      if (!isHeroAtTop()) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!isHeroAtTop()) return;
      if (stateRef.current === "playing" || stateRef.current === "locked") return;

      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      const dx = touchStartX - touchEndX;
      const dy = touchStartY - touchEndY;

      if (Math.abs(dx) < 40 && Math.abs(dy) < 40) return;

      const primaryDelta = Math.abs(dy) >= Math.abs(dx) ? dy : dx;
      handleGesture(primaryDelta > 0 ? "forward" : "backward");
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!isHeroAtTop()) return;
      if (stateRef.current === "locked") return;

      if (
        e.key === "ArrowDown" ||
        e.key === "ArrowRight" ||
        e.key === "PageDown" ||
        e.key === " "
      ) {
        e.preventDefault();
        handleGesture("forward");
      } else if (
        e.key === "ArrowUp" ||
        e.key === "ArrowLeft" ||
        e.key === "PageUp"
      ) {
        e.preventDefault();
        handleGesture("backward");
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [handleGesture]);

  // Pause video & GSAP animations when tab is hidden, resume when visible
  useEffect(() => {
    const onVisibilityChange = () => {
      const vid = videoRef.current;
      if (document.hidden) {
        wasPlayingBeforeHideRef.current = stateRef.current === "playing";
        if (vid && !vid.paused) vid.pause();
        gsap.globalTimeline.pause();
      } else {
        gsap.globalTimeline.resume();
        if (wasPlayingBeforeHideRef.current && vid && stateRef.current === "playing") {
          vid.play().catch(() => {});
        }
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  // Auto-unmute on first valid user activation (click/tap/key) if browser forced mute on wheel
  useEffect(() => {
    if (!browserMuted) return;
    const unlockAudio = () => {
      if (userExplicitlyMutedRef.current) return;
      const vid = videoRef.current;
      if (vid) {
        vid.muted = false;
        vid.volume = 1;
      }
      setSoundOn(true);
      setBrowserMuted(false);
    };
    window.addEventListener("pointerdown", unlockAudio, { once: true });
    window.addEventListener("keydown", unlockAudio, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
    };
  }, [browserMuted]);

  // Toggle video audio mute/unmute
  const toggleSound = useCallback(() => {
    setBrowserMuted(false);
    setSoundOn((prev) => {
      const next = !prev;
      userExplicitlyMutedRef.current = !next;
      if (videoRef.current) {
        videoRef.current.muted = !next;
        videoRef.current.volume = 1;
      }
      return next;
    });
  }, []);

  const activeChapter = CHAPTERS[currentIndex];

  return (
    <section
      className={`fixed inset-0 z-40 w-screen h-[100dvh] overflow-hidden select-none transition-opacity duration-[550ms] ease-out ${
        exiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ backgroundColor: COLORS.bg, overscrollBehavior: "none" }}
      aria-label="Mishkat International Umrah Journey"
    >
      {/* Minimal Loading Screen */}
      {loaderVisible && (
        <div
          className={`fixed inset-0 z-[60] flex flex-col items-center justify-center transition-opacity duration-[600ms] ease-out ${
            loaderFading ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
          style={{ backgroundColor: COLORS.bg }}
          aria-live="polite"
        >
          <div className="flex flex-col items-center gap-6 px-6 text-center">
            <span
              className="font-serif text-2xl sm:text-3xl tracking-[0.28em] uppercase font-normal"
              style={{ color: COLORS.gold }}
            >
              Mishkat International
            </span>

            <div className="w-48 sm:w-64 h-[1px] bg-white/15 overflow-hidden relative">
              <div
                className="h-full transition-all duration-150 ease-out"
                style={{
                  width: `${loadProgress}%`,
                  backgroundColor: COLORS.gold,
                }}
              />
            </div>

            <span
              className="text-[11px] font-sans tracking-[0.22em] tabular-nums"
              style={{ color: COLORS.gold }}
            >
              {loadProgress}%
            </span>
          </div>
        </div>
      )}

      {/* Full-bleed Continuous Video (No Transitions) */}
      <div className="relative w-full h-full">
        {posterFallback ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={POSTER_FALLBACK}
            alt={activeChapter.headline}
            className="absolute inset-0 w-full h-full object-cover object-[30%_center] md:object-center"
          />
        ) : (
          <video
            ref={videoRef}
            poster={POSTER_FALLBACK}
            playsInline
            preload="auto"
            onClick={() => {
              if (stateRef.current === "idle") {
                playVideo();
              }
            }}
            onTimeUpdate={handleTimeUpdate}
            onEnded={handleVideoEnded}
            className="absolute inset-0 w-full h-full object-cover object-[30%_center] md:object-center cursor-pointer"
            style={{ willChange: "transform" }}
          />
        )}

        {/* Subtle bottom-right gradient for caption readability */}
        <div
          className="
            absolute inset-0 pointer-events-none
            bg-[linear-gradient(to_top,rgba(11,11,11,0.88)_0%,rgba(11,11,11,0.45)_32%,transparent_60%)]
            md:bg-[radial-gradient(ellipse_at_bottom_right,rgba(11,11,11,0.72)_0%,rgba(11,11,11,0.28)_42%,transparent_72%)]
          "
        />

        {/* Caption Block inside Light Translucent Box (Tucked in Bottom-Right Corner) */}
        <div
          ref={captionBoxRef}
          className="
            absolute z-20 text-left pointer-events-none
            left-4 right-4 bottom-[10vh]
            md:left-auto md:right-5 md:bottom-5 md:w-[390px]
            bg-[#0B0B0B]/28 backdrop-blur-sm border border-[#C8A24A]/25 rounded-xl
            p-4 sm:p-5 shadow-[0_12px_32px_rgba(0,0,0,0.28)]
          "
          style={{ opacity: !loaderVisible ? 1 : 0 }}
        >
          <div ref={captionRef}>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-4 h-[1px]" style={{ backgroundColor: COLORS.gold }} />
              <p
                className="text-[10px] font-sans uppercase tracking-[0.24em] font-semibold"
                style={{ color: COLORS.gold }}
              >
                {activeChapter.label}
              </p>
            </div>
            <h2
              className="font-serif text-2xl sm:text-3xl md:text-[2rem] leading-[1.12] font-normal mb-2"
              style={{ color: COLORS.offWhite }}
            >
              {activeChapter.headline}
            </h2>
            <p
              className="font-sans text-xs sm:text-[14px] leading-relaxed font-light opacity-95"
              style={{ color: COLORS.offWhite }}
            >
              {activeChapter.body}
            </p>
          </div>

          {heroState === "ended" && (
            <div className="mt-6 pointer-events-auto">
              <button
                type="button"
                onClick={goToAboutSection}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-xs font-sans uppercase tracking-[0.22em] font-semibold transition-all duration-300 hover:brightness-110 active:scale-[0.98]"
                style={{
                  backgroundColor: COLORS.gold,
                  color: COLORS.bg,
                }}
              >
                <span>Discover Mishkat</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Minimal Top Bar (Logo wordmark left, Skip + Sound + 01 / 02 / 03 right — no Navbar) */}
      <div className="absolute top-6 left-[24px] right-[24px] md:left-[5vw] md:right-[5vw] z-30 flex items-center justify-between pointer-events-none">
        <span
          className="font-serif text-sm sm:text-base tracking-[0.26em] uppercase font-normal"
          style={{ color: COLORS.gold }}
        >
          Mishkat International
        </span>

        <div className="flex items-center gap-3 sm:gap-4 pointer-events-auto">
          <button
            type="button"
            onClick={goToAboutSection}
            aria-label="Skip intro video"
            className="px-3.5 py-1.5 text-[10px] font-sans uppercase tracking-[0.22em] bg-black/45 backdrop-blur-sm border border-white/25 hover:border-[#C8A24A] hover:text-[#C8A24A] transition-colors"
            style={{ color: COLORS.offWhite }}
          >
            Skip
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? "Mute video sound" : "Unmute video sound"}
            aria-pressed={soundOn}
            className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-black/45 backdrop-blur-sm border border-white/20 hover:border-[#C8A24A]/60 transition-colors"
            style={{ color: soundOn ? COLORS.gold : COLORS.offWhite }}
          >
            {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            {browserMuted && (
              <span className="text-[10px] font-sans uppercase tracking-[0.16em]" style={{ color: COLORS.gold }}>
                Tap for sound
              </span>
            )}
          </button>

          <div
            className="text-xs font-sans tracking-[0.24em] tabular-nums"
            style={{ color: COLORS.offWhite }}
            aria-live="polite"
          >
            <span style={{ color: COLORS.gold }}>{activeChapter.id}</span>
            <span className="opacity-40 mx-1">/</span>
            <span className="opacity-60">0{CHAPTERS.length}</span>
          </div>
        </div>
      </div>

      {/* Bottom-Left Chapter Progress Numbers */}
      <nav
        aria-label="Chapter progress"
        className="absolute left-[24px] md:left-[5vw] bottom-[4vh] md:bottom-[8vh] z-30 flex items-center gap-4"
      >
        {CHAPTERS.map((chapter, idx) => {
          const active = idx === currentIndex;
          return (
            <div key={chapter.id} className="flex items-center gap-2">
              <span
                className={`text-[11px] font-sans tracking-[0.2em] transition-colors duration-300 ${
                  active ? "font-medium" : "opacity-45"
                }`}
                style={{ color: active ? COLORS.gold : COLORS.offWhite }}
              >
                {chapter.id}
              </span>
              <span
                className={`h-[1px] transition-all duration-300 ${
                  active ? "w-6" : "w-2 opacity-30"
                }`}
                style={{ backgroundColor: active ? COLORS.gold : COLORS.offWhite }}
              />
            </div>
          );
        })}
      </nav>

      {/* Bottom-Center Scroll Hint (Idle state only) */}
      {!loaderVisible && heroState === "idle" && (
        <div
          className="absolute bottom-[4vh] md:bottom-[6vh] left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2.5 pointer-events-none"
          aria-hidden="true"
        >
          <span
            className="text-[10px] font-sans uppercase tracking-[0.26em] opacity-80 whitespace-nowrap"
            style={{ color: COLORS.offWhite }}
          >
            Scroll to begin
          </span>
          <div
            className="w-[1px] h-5 animate-bounce"
            style={{ backgroundColor: COLORS.gold }}
          />
        </div>
      )}
    </section>
  );
}
