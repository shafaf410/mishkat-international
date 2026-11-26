"use client";

import { useRef, useState, useCallback, ReactNode, MouseEvent } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  borderColor?: string;
  onClick?: () => void;
}

/**
 * React Bits Inspired SpotlightCard Component
 * Displays a subtle, luxurious mouse-following radial glow on hover
 */
export default function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(197, 164, 109, 0.14)",
  borderColor = "rgba(197, 164, 109, 0.35)",
  onClick,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  const handleMouseEnter = useCallback(() => {
    setOpacity(1);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setOpacity(0);
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={cn(
        "relative overflow-hidden rounded-3xl transition-all duration-300",
        className
      )}
    >
      {/* Mouse-tracking Spotlight Radial Gradient */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-10"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 40%)`,
        }}
      />
      {/* Hover Border Highlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl border transition-opacity duration-300 z-20"
        style={{
          opacity,
          borderColor,
        }}
      />
      {children}
    </div>
  );
}
