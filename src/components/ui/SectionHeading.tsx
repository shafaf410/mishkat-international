import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  theme?: "dark" | "light";
  className?: string;
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  align = "left",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "space-y-3 mb-12 md:mb-16",
        align === "center" && "text-center mx-auto max-w-3xl",
        align === "right" && "text-right ml-auto max-w-3xl",
        align === "left" && "max-w-3xl",
        className
      )}
    >
      {label && (
        <div
          className={cn(
            "flex items-center gap-3 text-[11px] font-sans font-semibold tracking-widest uppercase",
            align === "center" && "justify-center",
            align === "right" && "justify-end",
            isDark ? "text-gold" : "text-gold-dark"
          )}
        >
          <span className="w-6 h-[1px] bg-gold" />
          <span>{label}</span>
          {align === "center" && <span className="w-6 h-[1px] bg-gold" />}
        </div>
      )}

      <h2
        className={cn(
          "font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.12]",
          isDark ? "text-cream drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]" : "text-navy"
        )}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={cn(
            "text-sm sm:text-base md:text-lg font-light leading-relaxed pt-2",
            isDark ? "text-cream/80 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]" : "text-charcoal/80"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

