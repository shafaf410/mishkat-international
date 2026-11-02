"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ClipRevealImageProps {
  src: string;
  alt: string;
  aspectRatio?: string;
  className?: string;
  imageClassName?: string;
  direction?: "bottom-to-top" | "top-to-bottom" | "left-to-right" | "right-to-left";
  duration?: number;
  delay?: number;
  priority?: boolean;
}

export default function ClipRevealImage({
  src,
  alt,
  aspectRatio = "aspect-[16/10]",
  className,
  imageClassName,
  direction = "bottom-to-top",
  duration = 1.3,
  delay = 0.1,
  priority = false,
}: ClipRevealImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const getInitialClip = () => {
    switch (direction) {
      case "bottom-to-top":
        return "inset(100% 0% 0% 0%)";
      case "top-to-bottom":
        return "inset(0% 0% 100% 0%)";
      case "left-to-right":
        return "inset(0% 100% 0% 0%)";
      case "right-to-left":
        return "inset(0% 0% 0% 100%)";
    }
  };

  return (
    <div
      ref={ref}
      className={cn("relative overflow-hidden bg-navy-950", aspectRatio, className)}
    >
      <motion.div
        className="w-full h-full relative"
        initial={{
          clipPath: getInitialClip(),
        }}
        animate={
          isInView
            ? {
                clipPath: "inset(0% 0% 0% 0%)",
              }
            : {
                clipPath: getInitialClip(),
              }
        }
        transition={{
          duration,
          delay,
          ease: [0.25, 1, 0.5, 1], // cinematic smooth ease
        }}
      >
        <motion.div
          className="w-full h-full relative"
          initial={{ scale: 1.1 }}
          animate={isInView ? { scale: 1 } : { scale: 1.1 }}
          transition={{
            duration: duration + 0.4,
            delay,
            ease: [0.25, 1, 0.5, 1],
          }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 50vw"
            className={cn("object-cover transition-transform duration-700 hover:scale-105", imageClassName)}
          />
          {/* Subtle gradient vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent pointer-events-none" />
        </motion.div>
      </motion.div>
    </div>
  );
}

