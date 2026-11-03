"use client";

import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

interface CounterProps {
  value: string;
  duration?: number;
  className?: string;
}

export default function Counter({
  value,
  duration = 2,
  className,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState<string>("0");

  useEffect(() => {
    if (!isInView) return;

    // Check if value has a purely numeric part
    // e.g. "2011" -> 2011, "15+" -> 15 with suffix "+", "24/7" -> 24/7, "02" -> 2 with prefix "0"
    const match = value.match(/^(\d+)(.*)$/);
    if (!match) {
      setDisplayValue(value);
      return;
    }

    const num = parseInt(match[1], 10);
    const suffix = match[2] || "";
    const isPadded = match[1].length > 1 && match[1].startsWith("0");

    let startTime: number | null = null;
    let animId: number;

    const startVal = num > 1900 ? num - 50 : 0; // For year 2011, count from 1961

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(startVal + (num - startVal) * easeProgress);

      const formatted = isPadded ? String(current).padStart(2, "0") : String(current);
      setDisplayValue(`${formatted}${suffix}`);

      if (progress < 1) {
        animId = requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className={className}>
      {displayValue}
    </span>
  );
}

