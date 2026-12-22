"use client";

import "./motion.css";


type ProjectSignalProps = {
  label?: string;
  tone?: "mint" | "yellow";
};

export function ProjectSignal({ label = "SIGNAL", tone = "mint" }: ProjectSignalProps) {
  return (
    <div
      className={`signal-scope signal-scope-${tone}`}
      aria-hidden="true"
      role="presentation"
    >
      <svg
        className="signal-svg"
        viewBox="0 0 160 160"
        width="160"
        height="160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={`signal-glow-${tone}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--signal-color)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--signal-color)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* background glow */}
        <circle cx="80" cy="80" r="74" fill={`url(#signal-glow-${tone})`} />

        {/* grid crosshair */}
        <line x1="80" y1="8" x2="80" y2="152" className="signal-grid-line" />
        <line x1="8" y1="80" x2="152" y2="80" className="signal-grid-line" />
        <circle cx="80" cy="80" r="2.5" className="signal-core-dot" />

        {/* rings */}
        <circle cx="80" cy="80" r="68" className="signal-ring signal-ring-outer" />
        <circle cx="80" cy="80" r="48" className="signal-ring signal-ring-mid" />
        <circle cx="80" cy="80" r="28" className="signal-ring signal-ring-inner" />

        {/* sweep */}
        <g className="signal-sweep">
          <path
            d="M80 80 L80 12 A68 68 0 0 1 139.4 46 Z"
            className="signal-sweep-wedge"
          />
          <line x1="80" y1="80" x2="80" y2="12" className="signal-sweep-line" />
        </g>

        {/* core pulse */}
        <circle cx="80" cy="80" r="10" className="signal-core" />
        <circle cx="80" cy="80" r="10" className="signal-core signal-core-ping" />

        {/* blips */}
        <g className="signal-blips">
          <circle cx="112" cy="52" r="2.8" className="signal-blip" />
          <circle cx="54" cy="104" r="2.2" className="signal-blip signal-blip-b" />
          <circle cx="126" cy="96" r="1.8" className="signal-blip signal-blip-c" />
        </g>

        {/* ticks */}
        <g className="signal-ticks">
          <line x1="80" y1="10" x2="80" y2="18" />
          <line x1="80" y1="142" x2="80" y2="150" />
          <line x1="10" y1="80" x2="18" y2="80" />
          <line x1="142" y1="80" x2="150" y2="80" />
        </g>
      </svg>
      {label ? <span className="signal-label">{label}</span> : null}
    </div>
  );
}
