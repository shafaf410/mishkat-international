"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  delay?: number;
  mode?: "lines" | "words";
}

export default function TextReveal({
  text,
  className,
  as: Component = "h2",
  delay = 0,
  mode = "words",
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  if (mode === "lines") {
    const lines = text.split("\n");
    return (
      <div ref={ref} className="overflow-hidden">
        <Component className={cn("space-y-1", className)}>
          {lines.map((line, idx) => (
            <span key={idx} className="block overflow-hidden py-0.5">
              <motion.span
                className="block"
                initial={{ y: "115%", opacity: 0 }}
                animate={isInView ? { y: "0%", opacity: 1 } : { y: "115%", opacity: 0 }}
                transition={{
                  duration: 0.9,
                  delay: delay + idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </Component>
      </div>
    );
  }

  const words = text.split(" ");

  return (
    <div ref={ref} className="overflow-hidden">
      <Component className={cn("flex flex-wrap gap-x-[0.28em] gap-y-1.5", className)}>
        {words.map((word, index) => (
          <span key={index} className="inline-block overflow-hidden py-0.5">
            <motion.span
              className="inline-block"
              initial={{ y: "115%", opacity: 0 }}
              animate={isInView ? { y: "0%", opacity: 1 } : { y: "115%", opacity: 0 }}
              transition={{
                duration: 0.85,
                delay: delay + index * 0.035,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </Component>
    </div>
  );
}
