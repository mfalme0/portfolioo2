"use client";

import { useEffect, useState } from "react";

/**
 * StatRing — SVG circle, 170px, 14px stroke. Animates once on first view.
 * role="img" with aria-label for accessibility.
 */
interface StatRingProps {
  label: string;
  value: number;
  unit: string;
  max?: number;
  className?: string;
}

export function StatRing({ label, value, unit, max = 100, className }: StatRingProps) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setAnimated(true);
        observer.disconnect();
      },
      { threshold: 0.1 }
    );
    const el = document.querySelector(`[data-stat-ring="${label}"]`);
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [label]);

  const radius = 85; // (170 - 14 stroke) / 2
  const circumference = 2 * Math.PI * radius;
  const pct = Math.min(Math.max(value / max, 0), 1);
  const offset = circumference * (1 - pct);
  const percentValue = Math.round(pct * 100);

  // Respect prefers-reduced-motion
  const prefersReduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const strokeDashOffset = prefersReduced || animated ? offset : circumference;

  const ariaLabel = `${label}: ${value}${unit}`;

  return (
    <div
      className={["stat-ring", className].filter(Boolean).join(" ").trim()}
      data-stat-ring={label}
      role="img"
      aria-label={ariaLabel}
    >
      <svg width="170" height="170" viewBox="0 0 170 170" aria-hidden="true">
        <circle
          className="stat-ring__bg"
          cx="85"
          cy="85"
          r={radius}
          stroke="var(--color-border)"
          strokeWidth="14"
        />
        <circle
          className="stat-ring__progress"
          cx="85"
          cy="85"
          r={radius}
          stroke="var(--color-accent)"
          strokeWidth="14"
          style={{ strokeDasharray: circumference, strokeDashoffset: strokeDashOffset }}
        />
      </svg>
      <div className="mt-6">
        <span className="text-hero">{percentValue}%</span>
        <span className="text-label block mt-1">{label}</span>
      </div>
    </div>
  );
}

StatRing.displayName = "StatRing";