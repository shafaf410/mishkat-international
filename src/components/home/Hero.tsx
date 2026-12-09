"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { Volume2, VolumeX, ArrowRight, ChevronsUp } from "lucide-react";

/* ============================================================================
 * 1. ASSETS & CONFIG — Edit videos, captions, timing & colors here
 * ========================================================================== */
const VIDEOS_DESKTOP = [
  "/videos/ch1.mp4?v=hd1",
  "/videos/ch2.mp4?v=hd1",
  "/videos/ch3.mp4?v=hd1",
];

const VIDEOS_MOBILE = [
  "/videos/mobile-all-in-one.mp4?v=1",
];

const POSTER_FALLBACKS_DESKTOP = [
  "/videos/ch1-poster.jpg",
  "/videos/ch2-poster.jpg",
  "/videos/ch3-poster.jpg",
];

const POSTER_FALLBACKS_MOBILE = [
  "/videos/mobile-all-in-one-poster.jpg",
];

const AUTO_GLIDE_AFTER_VIDEO = true;
const HOLD_AFTER_VIDEO_MS = 0;
const GLIDE_DURATION = 0.85; // seconds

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

type HeroState = "idle" | "playing" | "gliding" | "locked";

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
  const [autoGlide, setAutoGlide] = useState(AUTO_GLIDE_AFTER_VIDEO);
  const [isMobileView, setIsMobileView] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [audioPromptOpen, setAudioPromptOpen] = useState(false);
  const [sectionEnded, setSectionEnded] = useState<boolean[]>([false, false, false]);
  const [posterFallbacks, setPosterFallbacks] = useState<boolean[]>([false, false, false]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [exiting, setExiting] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const captionBoxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const captionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sweepLineRef = useRef<HTMLDivElement | null>(null);

  const stateRef = useRef<HeroState>("locked");
  const indexRef = useRef(0);
  const autoGlideRef = useRef(AUTO_GLIDE_AFTER_VIDEO);
  const soundRef = useRef(false);
  const sectionEndedRef = useRef<boolean[]>([false, false, false]);
  const blobUrlsRef = useRef<(string | null)[]>([null, null, null]);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wasPlayingBeforeHideRef = useRef(false);
  const playVideoRef = useRef<() => void>(() => {});

  useEffect(() => {
    autoGlideRef.current = autoGlide;
  }, [autoGlide]);

  useEffect(() => {
    soundRef.current = soundOn;
    videoRefs.current.forEach((v) => {
      if (v) {
        v.muted = !soundOn;
        v.volume = 1;
      }
    });
  }, [soundOn]);

  const setMachineState = useCallback((next: HeroState) => {
    stateRef.current = next;
    setHeroState(next);
  }, []);

  // Detect prefers-reduced-motion & mobile viewport
  useEffect(() => {
    const mobile = window.innerWidth < 768;
    setIsMobileView(mobile);
    setAudioPromptOpen(true);

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Lock vertical page scroll while fullscreen Hero is active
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
    if (!isUnlocked) {
      window.scrollTo(0, 0);
      lockPageScroll(true);
    } else {
      lockPageScroll(false);
    }
    return () => lockPageScroll(false);
  }, [isUnlocked, lockPageScroll]);

  // Seek a video to frame 1 (0) or last frame cleanly
  const seekVideoFrame = useCallback((video: HTMLVideoElement | null, toEnd: boolean) => {
    if (!video) return;
    video.pause();
    const targetTime =
      toEnd && video.duration && !Number.isNaN(video.duration)
        ? Math.max(0, video.duration - 0.04)
        : 0;

    const applySeek = () => {
      try {
        video.currentTime = targetTime;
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

  // Sequential one-by-one video loader with streamed progress & single retry
  useEffect(() => {
    let cancelled = false;
    const isMobile = window.innerWidth < 768;
    const sources = isMobile ? VIDEOS_MOBILE : VIDEOS_DESKTOP;
    const totalCount = sources.length;

    const fetchWithRetry = async (
      url: string,
      index: number,
      attempt = 1
    ): Promise<string | null> => {
      try {
        const res = await fetch(url);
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
            const fileFraction = totalBytes > 0 ? Math.min(1, receivedBytes / totalBytes) : 0.5;
            const overall = ((index + fileFraction) / totalCount) * 100;
            setLoadProgress(Math.min(99, Math.round(overall)));
          }
        }

        const blob = new Blob(chunks, { type: "video/mp4" });
        return URL.createObjectURL(blob);
      } catch {
        if (attempt === 1 && !cancelled) {
          return fetchWithRetry(url, index, 2);
        }
        return null;
      }
    };

    const loadAllSequentially = async () => {
      for (let i = 0; i < totalCount; i++) {
        if (cancelled) return;
        const blobUrl = await fetchWithRetry(sources[i], i);
        if (cancelled) return;

        if (blobUrl) {
          blobUrlsRef.current[i] = blobUrl;
          const vid = videoRefs.current[i];
          if (vid) {
            vid.src = blobUrl;
            vid.load();
            if (i === 0) {
              seekVideoFrame(vid, false);
            }
          }
        } else {
          setPosterFallbacks((prev) => {
            const copy = [...prev];
            copy[i] = true;
            return copy;
          });
        }

        setLoadProgress(Math.round(((i + 1) / totalCount) * 100));
      }

      if (cancelled) return;
      setLoadProgress(100);
      setLoaderFading(true);

      setTimeout(() => {
        if (cancelled) return;
        setLoaderVisible(false);
        setMachineState("idle");

        const firstBox = captionBoxRefs.current[0];
        if (firstBox) {
          gsap.fromTo(
            firstBox,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
          );
        }
      }, 600);
    };

    loadAllSequentially();

    return () => {
      cancelled = true;
      blobUrlsRef.current.forEach((u) => {
        if (u) URL.revokeObjectURL(u);
      });
    };
  }, [seekVideoFrame, setMachineState]);

  // Transition cleanly to AboutPreview (#mishkat-content) when skipped or after final video
  const goToAboutSection = useCallback(() => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    videoRefs.current.forEach((v) => {
      if (v && !v.paused) v.pause();
    });
    setExiting(true);
    setTimeout(() => {
      lockPageScroll(false);
      window.scrollTo(0, 0);
      window.dispatchEvent(new CustomEvent("mishkat:hero-unlocked"));
      onComplete?.();
    }, 550);
  }, [lockPageScroll, onComplete]);

  // Cinematic clip-path curtain reveal between chapters (auto-plays next when autoPlayAfter is true)
  const glideToSection = useCallback(
    (targetIdx: number, direction: "forward" | "backward", autoPlayAfter = false) => {
      if (targetIdx < 0 || targetIdx >= CHAPTERS.length) return;
      if (stateRef.current === "gliding") return;

      if (holdTimerRef.current) {
        clearTimeout(holdTimerRef.current);
        holdTimerRef.current = null;
      }

      const prevIdx = indexRef.current;
      if (prevIdx === targetIdx) return;

      setMachineState("gliding");
      indexRef.current = targetIdx;
      setCurrentIndex(targetIdx);

      const track = trackRef.current;
      const outSection = sectionRefs.current[prevIdx];
      const inSection = sectionRefs.current[targetIdx];
      const outVideo = videoRefs.current[prevIdx];
      const inVideo = videoRefs.current[targetIdx];
      const outBox = captionBoxRefs.current[prevIdx];
      const inBox = captionBoxRefs.current[targetIdx];
      const inCaption = captionRefs.current[targetIdx];
      const sweepLine = sweepLineRef.current;

      if (outVideo) outVideo.pause();
      if (inVideo) {
        seekVideoFrame(inVideo, direction === "backward");
      }

      if (prefersReducedMotion) {
        sectionRefs.current.forEach((sec, i) => {
          if (!sec) return;
          gsap.set(sec, {
            opacity: i === targetIdx ? 1 : 0,
            zIndex: i === targetIdx ? 10 : 1,
            clipPath: "inset(0% 0% 0% 0%)",
            pointerEvents: i === targetIdx ? "auto" : "none",
          });
        });
        if (outBox) gsap.to(outBox, { opacity: 0, duration: 0.2 });
        if (inBox) gsap.fromTo(inBox, { opacity: 0 }, { opacity: 1, duration: 0.35 });
        setTimeout(() => {
          if (autoPlayAfter) {
            playVideoRef.current();
          } else {
            setMachineState("idle");
          }
        }, 350);
        return;
      }

      const duration = isMobileView ? 0.75 : GLIDE_DURATION;

      // Seamless cross-dissolve: start incoming video immediately if autoPlayAfter is true
      if (outSection) {
        gsap.set(outSection, { zIndex: 5, pointerEvents: "none" });
      }
      if (inSection) {
        gsap.set(inSection, {
          zIndex: 10,
          opacity: 0,
          clipPath: "none",
          pointerEvents: "auto",
        });
      }

      if (autoPlayAfter && inVideo) {
        inVideo.currentTime = 0;
        inVideo.volume = 1;
        inVideo.muted = !soundRef.current;
        inVideo.play().catch(() => {
          inVideo.muted = true;
          inVideo.play().catch(() => {});
        });
      }

      const tl = gsap.timeline({
        onComplete: () => {
          if (outVideo) outVideo.pause();
          sectionRefs.current.forEach((sec, i) => {
            if (!sec) return;
            gsap.set(sec, {
              opacity: i === targetIdx ? 1 : 0,
              zIndex: i === targetIdx ? 10 : 1,
              clipPath: "none",
              pointerEvents: i === targetIdx ? "auto" : "none",
              clearProps: "scale,filter",
            });
          });
          if (outVideo) gsap.set(outVideo, { clearProps: "y,scale" });
          if (inVideo) gsap.set(inVideo, { clearProps: "scale" });
          setMachineState(autoPlayAfter ? "playing" : "idle");
        },
      });

      // Outgoing caption box fades out smoothly (no blur on mobile for 60fps)
      if (outBox) {
        tl.to(
          outBox,
          {
            opacity: 0,
            y: isMobileView ? -8 : -12,
            duration: isMobileView ? 0.28 : 0.35,
            ease: "power2.inOut",
          },
          0
        );
      }

      // Pure seamless GPU cross-dissolve
      if (inSection) {
        tl.to(
          inSection,
          {
            opacity: 1,
            duration,
            ease: "power2.inOut",
          },
          0
        );
      }

      // Incoming translucent box + evident text animation (mobile-optimized)
      if (inBox) {
        tl.fromTo(
          inBox,
          {
            opacity: 0,
            y: isMobileView ? 14 : 22,
            borderColor: "rgba(200, 162, 74, 0.85)",
          },
          {
            opacity: 1,
            y: 0,
            borderColor: "rgba(200, 162, 74, 0.25)",
            duration: isMobileView ? 0.5 : 0.65,
            ease: "power3.out",
          },
          duration * 0.3
        );
      }
      if (inCaption) {
        tl.fromTo(
          inCaption,
          { opacity: 0, y: isMobileView ? 10 : 14 },
          { opacity: 1, y: 0, duration: isMobileView ? 0.4 : 0.5, ease: "power3.out" },
          duration * 0.35
        );
      }
    },
    [isMobileView, prefersReducedMotion, seekVideoFrame, setMachineState]
  );

  // Play current active video from start with audio
  const playCurrentVideo = useCallback(() => {
    setAudioPromptOpen(false);
    const idx = indexRef.current;
    const video = videoRefs.current[idx];
    const isPosterOnly = posterFallbacks[idx];

    if (isPosterOnly || !video) {
      setMachineState("playing");
      holdTimerRef.current = setTimeout(() => {
        setSectionEnded((prev) => {
          const next = [...prev];
          next[idx] = true;
          sectionEndedRef.current = next;
          return next;
        });
        if (idx < CHAPTERS.length - 1 && autoGlideRef.current) {
          glideToSection(idx + 1, "forward", true);
        } else if (idx === CHAPTERS.length - 1) {
          goToAboutSection();
        } else {
          setMachineState("idle");
        }
      }, 1500);
      return;
    }

    videoRefs.current.forEach((v, i) => {
      if (v && i !== idx) v.pause();
    });

    setMachineState("playing");
    video.currentTime = 0;
    video.volume = 1;
    video.muted = !soundRef.current;

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Fallback to muted playback if mobile browser blocks unmuted async play
        video.muted = true;
        video.play().catch(() => {
          setMachineState("idle");
        });
      });
    }
  }, [glideToSection, goToAboutSection, posterFallbacks, setMachineState]);

  useEffect(() => {
    playVideoRef.current = playCurrentVideo;
  }, [playCurrentVideo]);

  // Sync chapter caption during single-video mobile playback
  const handleMobileTimeUpdate = useCallback(
    (idx: number) => {
      if (!isMobileView || idx !== 0) return;
      const vid = videoRefs.current[0];
      if (!vid || !vid.duration || Number.isNaN(vid.duration)) return;

      const progress = vid.currentTime / vid.duration;
      const nextChapter = Math.min(
        CHAPTERS.length - 1,
        Math.floor(progress * CHAPTERS.length)
      );
      if (indexRef.current !== nextChapter) {
        indexRef.current = nextChapter;
        setCurrentIndex(nextChapter);
        const box = captionBoxRefs.current[0];
        const cap = captionRefs.current[0];
        if (box) {
          gsap.fromTo(
            box,
            { borderColor: "rgba(200, 162, 74, 0.85)" },
            { borderColor: "rgba(200, 162, 74, 0.25)", duration: 0.7, ease: "power2.out" }
          );
        }
        if (cap) {
          gsap.fromTo(
            cap,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }
          );
        }
      }
    },
    [isMobileView]
  );

  // Handle video 'ended' event
  const handleVideoEnded = useCallback(
    (idx: number) => {
      if (isMobileView) {
        // Single all-in-one mobile video finished -> transition to About section
        indexRef.current = CHAPTERS.length - 1;
        setCurrentIndex(CHAPTERS.length - 1);
        setSectionEnded([true, true, true]);
        sectionEndedRef.current = [true, true, true];
        setMachineState("idle");
        goToAboutSection();
        return;
      }

      if (indexRef.current !== idx) return;

      setSectionEnded((prev) => {
        const next = [...prev];
        next[idx] = true;
        sectionEndedRef.current = next;
        return next;
      });

      if (idx === CHAPTERS.length - 1) {
        // Final chapter finished -> hold briefly then scroll/transition into About section
        setMachineState("idle");
        holdTimerRef.current = setTimeout(() => {
          if (indexRef.current === idx) {
            goToAboutSection();
          }
        }, HOLD_AFTER_VIDEO_MS);
        return;
      }

      holdTimerRef.current = setTimeout(() => {
        if (indexRef.current !== idx) return;
        if (autoGlideRef.current) {
          glideToSection(idx + 1, "forward", true);
        } else {
          setMachineState("idle");
        }
      }, HOLD_AFTER_VIDEO_MS);
    },
    [glideToSection, goToAboutSection, isMobileView, setMachineState]
  );

  // Unified gesture handler
  const handleGesture = useCallback(
    (direction: "forward" | "backward") => {
      const state = stateRef.current;
      if (state === "playing" || state === "gliding" || state === "locked") return;

      const idx = indexRef.current;

      if (direction === "forward") {
        if (sectionEndedRef.current[idx]) {
          if (idx < CHAPTERS.length - 1) {
            glideToSection(idx + 1, "forward");
          } else {
            goToAboutSection();
          }
          return;
        }
        playCurrentVideo();
      } else {
        if (idx > 0) {
          glideToSection(idx - 1, "backward");
        }
      }
    },
    [glideToSection, goToAboutSection, playCurrentVideo]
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

      e.preventDefault();

      if (stateRef.current === "playing" || stateRef.current === "gliding") return;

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
      if (
        stateRef.current === "playing" ||
        stateRef.current === "gliding" ||
        stateRef.current === "locked"
      ) {
        return;
      }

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
      const activeVideo = videoRefs.current[indexRef.current];
      if (document.hidden) {
        wasPlayingBeforeHideRef.current = stateRef.current === "playing";
        if (activeVideo && !activeVideo.paused) activeVideo.pause();
        gsap.globalTimeline.pause();
      } else {
        gsap.globalTimeline.resume();
        if (wasPlayingBeforeHideRef.current && activeVideo && stateRef.current === "playing") {
          activeVideo.play().catch(() => {});
        }
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current) {
        clearTimeout(holdTimerRef.current);
      }
    };
  }, []);

  // Toggle video audio mute/unmute
  const toggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      soundRef.current = next;
      videoRefs.current.forEach((v) => {
        if (v) {
          v.muted = !next;
          v.volume = 1;
        }
      });
      return next;
    });
  }, []);

  // Prime all chapter videos inside the user gesture so mobile browsers allow auto-playing ch2 & ch3
  const primeVideosOnGesture = useCallback((allowAudio: boolean) => {
    [1, 2].forEach((i) => {
      const v = videoRefs.current[i];
      if (!v) return;
      v.muted = !allowAudio;
      v.volume = 1;
      const p = v.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          v.pause();
          try {
            v.currentTime = 0;
          } catch {}
        }).catch(() => {});
      }
    });
  }, []);

  // Grant or decline audio permission and immediately begin the 3-video journey in a single tap
  const handleAudioPermission = useCallback(
    (allow: boolean) => {
      setAudioPromptOpen(false);
      soundRef.current = allow;
      setSoundOn(allow);
      videoRefs.current.forEach((v) => {
        if (v) {
          v.muted = !allow;
          v.volume = 1;
        }
      });
      primeVideosOnGesture(allow);
      playCurrentVideo();
    },
    [playCurrentVideo, primeVideosOnGesture]
  );

  const isLastEnded =
    currentIndex === CHAPTERS.length - 1 && sectionEnded[CHAPTERS.length - 1];

  return (
    <section
      className={`fixed inset-0 z-40 w-screen h-[100dvh] overflow-hidden select-none transition-opacity duration-[550ms] ease-out ${
        exiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ backgroundColor: COLORS.bg, overscrollBehavior: "none" }}
      aria-label="Mishkat International Umrah Journey"
    >
      {/* Branded Animated Loading Screen (Using Exact Mishkat Logo) */}
      {loaderVisible && (
        <div
          className={`fixed inset-0 z-[60] flex flex-col items-center justify-center transition-opacity duration-[600ms] ease-out ${
            loaderFading ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
          style={{ backgroundColor: "#022156" }}
          aria-live="polite"
        >
          {/* Subtle Ambient Gold Halo */}
          <div
            className="absolute w-72 h-72 rounded-full blur-3xl opacity-20 pointer-events-none animate-pulse"
            style={{ backgroundColor: COLORS.gold }}
          />

          <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center">
            {/* Exact Uploaded Logo with Smooth Scale & Breath Animation */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 animate-[logoReveal_1.2s_ease-out_forwards]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/mishkat-loader-logo.jpg"
                alt="Mishkat International Logo"
                className="w-full h-full object-contain animate-[logoFloat_3.2s_ease-in-out_infinite]"
              />
            </div>

            {/* Thin gold progress line */}
            <div className="w-48 sm:w-64 h-[1.5px] bg-white/15 overflow-hidden relative rounded-full">
              <div
                className="h-full transition-all duration-150 ease-out"
                style={{
                  width: `${loadProgress}%`,
                  backgroundColor: "#E0BF74",
                }}
              />
            </div>

            <span
              className="text-[11px] font-sans tracking-[0.24em] tabular-nums opacity-90"
              style={{ color: "#E0BF74" }}
            >
              {loadProgress}%
            </span>
          </div>

          <style jsx>{`
            @keyframes logoReveal {
              0% {
                opacity: 0;
                transform: scale(0.92);
              }
              100% {
                opacity: 1;
                transform: scale(1);
              }
            }
            @keyframes logoFloat {
              0%, 100% {
                transform: translateY(0px) scale(1);
              }
              50% {
                transform: translateY(-4px) scale(1.015);
              }
            }
          `}</style>
        </div>
      )}

      {/* Layered Fullscreen Stage (Cinematic Clip-Path Curtain + Depth Dissolve) */}
      <div
        ref={trackRef}
        className="relative w-screen h-[100dvh] overflow-hidden"
        style={{ backgroundColor: COLORS.bg }}
      >
        {CHAPTERS.map((chapter, idx) => {
          const isActive = isMobileView ? idx === 0 : idx === currentIndex;
          return (
            <div
              key={chapter.id}
              ref={(el) => {
                sectionRefs.current[idx] = el;
              }}
              className="absolute inset-0 w-screen h-[100dvh] overflow-hidden"
              style={{
                backgroundColor: COLORS.bg,
                opacity: idx === 0 ? 1 : 0,
                zIndex: idx === 0 ? 10 : 1,
                pointerEvents: idx === 0 ? "auto" : "none",
                willChange: "transform, clip-path, filter, opacity",
              }}
            >
              {posterFallbacks[idx] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={(isMobileView ? POSTER_FALLBACKS_MOBILE : POSTER_FALLBACKS_DESKTOP)[idx]}
                  alt={chapter.headline}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              ) : (
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  poster={(isMobileView ? POSTER_FALLBACKS_MOBILE : POSTER_FALLBACKS_DESKTOP)[idx]}
                  muted={!soundOn}
                  playsInline
                  preload="auto"
                  onClick={() => {
                    if (isActive && stateRef.current === "idle") {
                      playCurrentVideo();
                    }
                  }}
                  onTimeUpdate={() => handleMobileTimeUpdate(idx)}
                  onEnded={() => handleVideoEnded(idx)}
                  className="absolute inset-0 w-full h-full object-cover object-center cursor-pointer"
                  style={{ willChange: isActive ? "transform" : "auto" }}
                />
              )}

              {/* Subtle bottom-right gradient for readability */}
              <div
                className="
                  absolute inset-0 pointer-events-none
                  bg-[linear-gradient(to_top,rgba(11,11,11,0.72)_0%,rgba(11,11,11,0.28)_30%,transparent_58%)]
                  md:bg-[radial-gradient(ellipse_at_bottom_right,rgba(11,11,11,0.5)_0%,rgba(11,11,11,0.16)_42%,transparent_72%)]
                "
              />

              {/* Subtle top-center page pill so each video visually feels like its own page */}
              <div className="hidden md:flex absolute top-6 left-1/2 -translate-x-1/2 z-20 items-center gap-2 px-3.5 py-1 rounded-full bg-black/30 backdrop-blur-sm border border-white/10 pointer-events-none">
                <span className="text-[10px] font-sans uppercase tracking-[0.26em]" style={{ color: COLORS.gold }}>
                  Page {chapter.id}
                </span>
                <span className="w-1 h-1 rounded-full bg-white/30" />
                <span className="text-[10px] font-sans uppercase tracking-[0.22em] opacity-80" style={{ color: COLORS.offWhite }}>
                  {chapter.label.split("·")[1]?.trim()}
                </span>
              </div>

              {/* Caption Block inside Light Translucent Box (Bottom-right corner / safe-area bottom on mobile) */}
              <div
                ref={(el) => {
                  captionBoxRefs.current[idx] = el;
                }}
                className="
                  absolute z-20 text-left pointer-events-none
                  left-3.5 right-3.5 bottom-[max(16px,env(safe-area-inset-bottom))]
                  md:left-auto md:right-5 md:bottom-5 md:w-[390px]
                  bg-[#0B0B0B]/28 backdrop-blur-sm border border-[#C8A24A]/25 rounded-xl
                  p-3.5 sm:p-5 shadow-[0_12px_32px_rgba(0,0,0,0.28)]
                "
                style={{ opacity: idx === 0 && !loaderVisible ? 1 : 0 }}
              >
                <div
                  ref={(el) => {
                    captionRefs.current[idx] = el;
                  }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-4 h-[1px]" style={{ backgroundColor: COLORS.gold }} />
                    <p
                      className="text-[10px] font-sans uppercase tracking-[0.24em] font-semibold"
                      style={{ color: COLORS.gold }}
                    >
                      {(isMobileView ? CHAPTERS[currentIndex] : chapter).label}
                    </p>
                  </div>
                  <h2
                    className="font-serif text-xl sm:text-3xl md:text-[2rem] leading-[1.15] font-normal mb-1.5"
                    style={{ color: COLORS.offWhite }}
                  >
                    {(isMobileView ? CHAPTERS[currentIndex] : chapter).headline}
                  </h2>
                  <p
                    className="font-sans text-[13px] sm:text-[14px] leading-relaxed font-light opacity-95"
                    style={{ color: COLORS.offWhite }}
                  >
                    {(isMobileView ? CHAPTERS[currentIndex] : chapter).body}
                  </p>
                </div>

                {idx === CHAPTERS.length - 1 && isLastEnded && (
                  <div className="mt-4 pointer-events-auto">
                    <button
                      type="button"
                      onClick={goToAboutSection}
                      className="inline-flex items-center gap-2.5 px-5 py-2.5 text-xs font-sans uppercase tracking-[0.22em] font-semibold transition-all duration-300 hover:brightness-110 active:scale-[0.98]"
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
          );
        })}
      </div>

      {/* Minimal Top Bar (Wordmark left, Skip + Auto + Sound + 01 / 03 right) */}
      <div className="absolute top-4 left-4 right-4 md:top-6 md:left-[5vw] md:right-[5vw] z-30 flex items-center justify-between gap-2 pointer-events-none">
        <span
          className="font-serif text-xs sm:text-base tracking-[0.18em] sm:tracking-[0.26em] uppercase font-normal whitespace-nowrap drop-shadow-sm"
          style={{ color: COLORS.gold }}
        >
          Mishkat International
        </span>

        <div className="flex items-center gap-2 sm:gap-4 pointer-events-auto shrink-0">
          <button
            type="button"
            onClick={goToAboutSection}
            aria-label="Skip intro videos"
            className="px-3.5 py-1.5 text-[10px] font-sans uppercase tracking-[0.22em] bg-black/45 backdrop-blur-sm border border-white/25 hover:border-[#C8A24A] hover:text-[#C8A24A] transition-colors"
            style={{ color: COLORS.offWhite }}
          >
            Skip
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={autoGlide}
            aria-label="Toggle auto-scroll to next video"
            onClick={() => setAutoGlide((prev) => !prev)}
            className="hidden sm:flex items-center gap-2 text-[10px] font-sans uppercase tracking-[0.2em] bg-black/45 backdrop-blur-sm px-2.5 py-1.5 rounded-full border border-white/15 transition-opacity hover:opacity-100 opacity-90"
            style={{ color: COLORS.offWhite }}
          >
            <span>Auto</span>
            <span
              className="w-6 h-3 rounded-full relative transition-colors duration-200 border border-white/20"
              style={{
                backgroundColor: autoGlide
                  ? "rgba(200, 162, 74, 0.35)"
                  : "rgba(255,255,255,0.08)",
              }}
            >
              <span
                className={`absolute top-0.5 w-1.5 h-1.5 rounded-full transition-transform duration-200 ${
                  autoGlide ? "translate-x-3" : "translate-x-0.5"
                }`}
                style={{ backgroundColor: autoGlide ? COLORS.gold : COLORS.offWhite }}
              />
            </span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? "Mute video sound" : "Unmute video sound"}
            aria-pressed={soundOn}
            className="p-1.5 rounded-full bg-black/45 backdrop-blur-sm border border-white/20 hover:border-[#C8A24A]/60 transition-colors"
            style={{ color: soundOn ? COLORS.gold : COLORS.offWhite }}
          >
            {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>

          <div
            className="text-xs font-sans tracking-[0.24em] tabular-nums"
            style={{ color: COLORS.offWhite }}
            aria-live="polite"
          >
            <span style={{ color: COLORS.gold }}>{CHAPTERS[currentIndex].id}</span>
            <span className="opacity-40 mx-1">/</span>
            <span className="opacity-60">0{CHAPTERS.length}</span>
          </div>
        </div>
      </div>

      {/* Initial Audio Permission Prompt (Shown after loader, before initial scroll) */}
      {!loaderVisible && audioPromptOpen && heroState === "idle" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] px-4">
          <div className="w-full max-w-sm bg-[#0B0B0B]/85 backdrop-blur-md border border-[#C8A24A]/40 rounded-xl p-6 text-center shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
            <div className="w-9 h-9 mx-auto mb-3 rounded-full border border-[#C8A24A]/50 flex items-center justify-center">
              <Volume2 className="w-4 h-4" style={{ color: COLORS.gold }} />
            </div>
            <p
              className="text-[10px] font-sans uppercase tracking-[0.26em] mb-1.5"
              style={{ color: COLORS.gold }}
            >
              Audio Permission
            </p>
            <h3
              className="font-serif text-2xl font-normal mb-2"
              style={{ color: COLORS.offWhite }}
            >
              Experience with Sound
            </h3>
            <p
              className="font-sans text-xs leading-relaxed opacity-80 mb-5"
              style={{ color: COLORS.offWhite }}
            >
              Allow audio so every chapter plays with sound from your first scroll.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => handleAudioPermission(true)}
                className="px-5 py-2.5 text-[11px] font-sans uppercase tracking-[0.2em] font-semibold transition-all hover:brightness-110 active:scale-[0.98]"
                style={{ backgroundColor: COLORS.gold, color: COLORS.bg }}
              >
                Allow Audio
              </button>
              <button
                type="button"
                onClick={() => handleAudioPermission(false)}
                className="px-4 py-2.5 text-[11px] font-sans uppercase tracking-[0.2em] border border-white/20 hover:border-white/40 transition-colors"
                style={{ color: COLORS.offWhite }}
              >
                Mute
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom-Center Swipe-Like Pill Button to Go to Next (Idle state) */}
      {!loaderVisible && heroState === "idle" && !isLastEnded && (
        <button
          type="button"
          onClick={() => {
            primeVideosOnGesture(soundRef.current);
            handleGesture("forward");
          }}
          aria-label={
            sectionEnded[currentIndex]
              ? "Swipe or tap to go to next video"
              : currentIndex === 0
              ? "Swipe or tap to begin"
              : "Swipe or tap to continue"
          }
          className="
            group absolute bottom-[176px] sm:bottom-[190px] md:bottom-6 left-1/2 -translate-x-1/2 z-30
            inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full
            bg-[#0B0B0B]/60 backdrop-blur-md border border-[#C8A24A]/45
            hover:border-[#C8A24A] active:scale-95 transition-all duration-300
            shadow-[0_10px_30px_rgba(0,0,0,0.45)]
          "
        >
          <span className="w-6 h-6 rounded-full bg-[#C8A24A]/20 border border-[#C8A24A]/50 flex items-center justify-center">
            <ChevronsUp className="w-3.5 h-3.5 animate-bounce" style={{ color: COLORS.gold }} />
          </span>
          <span
            className="text-[10px] font-sans uppercase tracking-[0.24em] whitespace-nowrap font-medium"
            style={{ color: COLORS.offWhite }}
          >
            {sectionEnded[currentIndex]
              ? "Swipe for next"
              : currentIndex === 0
              ? "Swipe to begin"
              : "Swipe to continue"}
          </span>
        </button>
      )}

      {/* Bottom Sweeping Gold Line (During glide transition) */}
      <div
        ref={sweepLineRef}
        className="absolute bottom-0 left-0 right-0 h-[2px] z-30 pointer-events-none opacity-0"
        style={{ backgroundColor: COLORS.gold }}
      />
    </section>
  );
}
