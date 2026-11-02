"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  aspectRatio?: string;
  priority?: boolean;
}

export default function ImageReveal({
  src,
  alt,
  className,
  imageClassName,
  aspectRatio = "aspect-[16/10]",
  priority = false,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden bg-navy-950",
        aspectRatio,
        className
      )}
    >
      <motion.div
        className="relative w-full h-full"
        initial={{ scale: 1.15, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : { scale: 1.15, opacity: 0 }}
        transition={{
          duration: 1.2,
          ease: [0.25, 0.1, 0.25, 1],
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
        {/* Subtle Luxury Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent pointer-events-none" />
      </motion.div>
    </div>
  );
}

