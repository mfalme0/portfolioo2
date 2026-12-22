"use client";

import { useEffect, useState } from "react";
import { useTheme } from "../theme/ThemeProvider";

const DURATION = 800;
const EXIT_MS = 350;

type CloudSpec = {
  className: string;
  variant: 1 | 2 | 3;
  depth: "back" | "mid" | "front";
};

const clouds: CloudSpec[] = [
  { className: "cloud-1", variant: 1, depth: "back" },
  { className: "cloud-2", variant: 2, depth: "mid" },
  { className: "cloud-3", variant: 3, depth: "back" },
  { className: "cloud-4", variant: 1, depth: "mid" },
  { className: "cloud-5", variant: 2, depth: "front" },
  { className: "cloud-6", variant: 3, depth: "front" },
  { className: "cloud-7", variant: 1, depth: "mid" },
  { className: "cloud-8", variant: 2, depth: "back" },
];

function Cloud({ className, variant, depth }: CloudSpec) {
  return (
    <div className={`cloud ${className} cloud--${depth}`} aria-hidden="true">
      <svg className="cloud-shape" viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg" role="presentation" focusable="false">
        <defs>
          <linearGradient id={`cloud-fill-${variant}-${depth}-${className}`} x1="0" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stopColor="var(--cloud-highlight)" />
            <stop offset="55%" stopColor="var(--cloud-fill)" />
            <stop offset="100%" stopColor="var(--cloud-shadow)" />
          </linearGradient>
          <linearGradient id={`cloud-rim-${variant}-${depth}-${className}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>
        {variant === 1 ? (
          <g>
            <ellipse cx="118" cy="76" rx="72" ry="24" fill="rgba(120,170,210,0.18)" />
            <path d="M34 78c2-15 15-24 29-22 6-18 28-30 49-24 10-18 36-25 55-13 21 2 34 18 34 38 12 2 18 10 18 20 0 12-10 20-24 20H50c-13 0-22-8-18-19z" fill={`url(#cloud-fill-${variant}-${depth}-${className})`} stroke="var(--light-loader-ink)" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M62 58c5-14 22-22 39-18 7-14 28-20 45-10 15 1 25 10 29 23" fill="none" stroke={`url(#cloud-rim-${variant}-${depth}-${className})`} strokeWidth="4" strokeLinecap="round" />
            <path d="M52 79c10 8 28 10 45 5 14 8 36 9 58 2 16 6 34 4 45-4" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="86" cy="62" rx="16" ry="10" fill="rgba(255,255,255,0.55)" />
            <ellipse cx="132" cy="56" rx="18" ry="11" fill="rgba(255,255,255,0.45)" />
          </g>
        ) : null}
        {variant === 2 ? (
          <g>
            <ellipse cx="108" cy="79" rx="66" ry="22" fill="rgba(120,170,210,0.16)" />
            <path d="M28 80c0-14 12-24 28-24 4-16 22-28 42-24 10-14 30-18 45-9 19 0 32 12 35 30 11 1 18 9 18 19 0 12-10 21-24 21H46c-12 0-18-6-18-13z" fill={`url(#cloud-fill-${variant}-${depth}-${className})`} stroke="var(--light-loader-ink)" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M58 60c4-12 18-20 34-17 8-12 24-16 38-8 13 1 23 8 27 19" fill="none" stroke={`url(#cloud-rim-${variant}-${depth}-${className})`} strokeWidth="4" strokeLinecap="round" />
            <path d="M46 82c12 7 28 8 44 3 13 7 32 8 52 1 12 5 28 4 38-3" fill="none" stroke="rgba(255,255,255,0.62)" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="82" cy="63" rx="15" ry="9" fill="rgba(255,255,255,0.52)" />
            <ellipse cx="124" cy="58" rx="16" ry="10" fill="rgba(255,255,255,0.42)" />
          </g>
        ) : null}
        {variant === 3 ? (
          <g>
            <ellipse cx="112" cy="78" rx="70" ry="23" fill="rgba(120,170,210,0.17)" />
            <path d="M30 79c1-15 14-25 30-23 5-18 25-30 47-24 10-16 34-22 52-10 20 1 33 16 33 36 12 2 20 10 20 20 0 13-10 21-24 21H50c-13 0-22-8-20-20z" fill={`url(#cloud-fill-${variant}-${depth}-${className})`} stroke="var(--light-loader-ink)" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M60 60c5-13 20-21 37-17 8-13 27-18 43-9 14 1 24 9 28 22" fill="none" stroke={`url(#cloud-rim-${variant}-${depth}-${className})`} strokeWidth="4" strokeLinecap="round" />
            <path d="M48 81c11 7 29 9 46 4 14 7 35 8 56 1 14 5 31 4 41-4" fill="none" stroke="rgba(255,255,255,0.62)" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="84" cy="63" rx="16" ry="10" fill="rgba(255,255,255,0.54)" />
            <ellipse cx="128" cy="57" rx="17" ry="10" fill="rgba(255,255,255,0.44)" />
          </g>
        ) : null}
      </svg>
    </div>
  );
}

export function LightLoader() {
  const { completeLoader } = useTheme();
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setExiting(true), DURATION);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!exiting) return;
    const timer = window.setTimeout(completeLoader, EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [completeLoader, exiting]);

  const dismiss = () => {
    if (exiting) {
      completeLoader();
      return;
    }
    setExiting(true);
  };

  return (
    <button type="button" className={`page-loader light-loader${exiting ? " is-exiting" : ""}`} onClick={dismiss} aria-label="Loading screen. Activate to dismiss.">
      <div className="sky-layer" aria-hidden="true">
        <div className="sky-sun" />
        <div className="sky-haze sky-haze--a" />
        <div className="sky-haze sky-haze--b" />
      </div>
      <div className="cloud-field" aria-hidden="true">
        {clouds.map((cloud) => (
          <Cloud key={cloud.className} {...cloud} />
        ))}
      </div>
      <span className="light-loader-caption" aria-hidden="true">SKY CLEAR - READY FOR TAKEOFF</span>
      <span className="sr-only" aria-live="polite">Loading</span>
    </button>
  );
}
