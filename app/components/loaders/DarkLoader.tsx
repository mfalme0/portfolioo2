"use client";

import { useEffect } from "react";
import { useTheme } from "../theme/ThemeProvider";

const DURATION = 800;

export function DarkLoader() {
  const { completeLoader } = useTheme();

  useEffect(() => {
    const timer = window.setTimeout(completeLoader, DURATION);
    return () => window.clearTimeout(timer);
  }, [completeLoader]);

  return (
    <button
      type="button"
      className="page-loader dark-loader"
      onClick={completeLoader}
      aria-label="Loading screen. Activate to dismiss."
    >
      <div className="vault" aria-hidden="true">
        <div className="vault-slat vault-slat--1"><span className="vault-slat__sheen" /></div>
        <div className="vault-slat vault-slat--2"><span className="vault-slat__sheen" /></div>
        <div className="vault-slat vault-slat--3"><span className="vault-slat__sheen" /></div>
        <div className="vault-slat vault-slat--4"><span className="vault-slat__sheen" /></div>
      </div>

      <div className="scanner" aria-hidden="true">
        <div className="scanner-eye">
          <div className="scanner-ring" />
          <div className="scanner-ring-inner" />
          <div className="scanner-beam" />
          <div className="scanner-pupil" />
        </div>
        <p className="scanner-caption">SECURE SYSTEMS ONLINE</p>
      </div>

      <span className="sr-only" aria-live="polite">Loading</span>
    </button>
  );
}
