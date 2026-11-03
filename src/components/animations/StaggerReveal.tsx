"use client";

import { motion, useInView } from "framer-motion";
import { useRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StaggerRevealProps {
  children: ReactNode[];
  className?: string;
  itemClassName?: string;
  staggerDelay?: number;
  direction?: "up" | "left" | "right" | "none";
  threshold?: number;
}

export default function StaggerReveal({
  children,
  className,
  itemClassName,
  staggerDelay = 0.12,
  direction = "up",
  threshold = 0.15,
}: StaggerRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: threshold });

  const getInitial = () => {
    switch (direction) {
      case "up":
        return { opacity: 0, y: 30 };
      case "left":
        return { opacity: 0, x: -30 };
      case "right":
        return { opacity: 0, x: 30 };
      case "none":
        return { opacity: 0 };
    }
  };

  const initial = getInitial();

  return (
    <div ref={ref} className={cn(className)}>
      {children.map((child, idx) => (
        <motion.div
          key={idx}
          className={cn(itemClassName)}
          initial={initial}
          animate={isInView ? { opacity: 1, x: 0, y: 0 } : initial}
          transition={{
            duration: 0.85,
            delay: idx * staggerDelay,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}

