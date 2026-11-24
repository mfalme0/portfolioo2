"use client";

import { useEffect, useState } from "react";

/**
 * StatBar — CSS width fill bar. Animates once on first view.
 * role="img" with aria-label for accessibility.
 */
interface StatBarProps {
  label: string;
  value: number;
  unit: string;
  max?: number;
  className?: string;
}

export function StatBar({ label, value, unit, max = 100, className }: StatBarProps) {
  const [animated, setAnimated] = useState(false);
  const prefersReducedMotion =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setAnimated(true);
        observer.disconnect();
      },
      { threshold: 0.1 }
    );
    const el = document.querySelector(`[data-stat-bar="${label}"]`);
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [label]);

  const pct = Math.min(Math.max(value / max, 0), 1);
  const width = prefersReducedMotion || animated ? pct * 100 : 0;
  const percentValue = Math.round(pct * 100);

  const ariaLabel = `${label}: ${percentValue} percent`;

  return (
    <div
      className={["flex flex-col gap-2", className].filter(Boolean).join(" ").trim()}
      data-stat-bar={label}
      role="img"
      aria-label={ariaLabel}
    >
      <div className="flex items-center justify-between text-label">
        <span>{label}</span>
        <span>{percentValue}{unit}</span>
      </div>
      <div className="stat-bar relative h-[12px] rounded-lg bg-color-border overflow-hidden">
        <div
          className="stat-bar__fill h-full bg-color-accent rounded-lg absolute left-0 top-0"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

StatBar.displayName = "StatBar";