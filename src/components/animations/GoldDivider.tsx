"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface GoldDividerProps {
  className?: string;
  delay?: number;
  duration?: number;
}

export default function GoldDivider({
  className,
  delay = 0.2,
  duration = 0.8,
}: GoldDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div ref={ref} className={cn("overflow-hidden w-full py-2", className)}>
      <motion.div
        className="h-[1px] bg-gradient-to-r from-gold/5 via-gold/60 to-gold/5"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={isInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
        transition={{
          duration,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ originX: 0.5 }}
      />
    </div>
  );
}

