"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "../theme/ThemeProvider";

type Phase = "idle" | "cover" | "reveal";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isInternalNavigableLink(anchor: HTMLAnchorElement): boolean {
  if (anchor.target && anchor.target !== "_self") return false;
  if (anchor.hasAttribute("download")) return false;
  const href = anchor.getAttribute("href");
  if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return false;
  const url = new URL(href, window.location.href);
  if (url.origin !== window.location.origin) return false;
  const current = new URL(window.location.href);
  if (url.pathname === current.pathname && url.search === current.search && url.hash) return false;
  if (url.pathname === current.pathname && url.search === current.search) return false;
  return true;
}

export function RouteTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, loaderTheme } = useTheme();
  const [phase, setPhase] = useState<Phase>("idle");
  const [enabled, setEnabled] = useState(false);
  const pendingHrefRef = useRef<string | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const lastPathRef = useRef(pathname);

  useEffect(() => {
    setEnabled(!prefersReducedMotion());
  }, []);

  useEffect(() => {
    if (!enabled || theme !== "dark") return;

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (!isInternalNavigableLink(anchor)) return;

      const url = new URL(anchor.href, window.location.href);
      const href = url.pathname + url.search + url.hash;
      event.preventDefault();
      if (phase === "cover") return;
      pendingHrefRef.current = href;
      setPhase("cover");
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => {
        const next = pendingHrefRef.current;
        pendingHrefRef.current = null;
        if (next) router.push(next);
      }, 360);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [enabled, phase, router, theme]);

  useEffect(() => {
    if (lastPathRef.current === pathname) return;
    lastPathRef.current = pathname;
    if (!enabled || theme !== "dark") {
      setPhase("idle");
      return;
    }
    setPhase("reveal");
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setPhase("idle"), 760);
  }, [enabled, pathname, theme]);

  useEffect(() => () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
  }, []);

  if (!enabled || theme !== "dark" || loaderTheme) return null;
  if (phase === "idle") return null;

  return (
    <div className={`route-vault route-vault--${phase}`} aria-hidden="true">
      <div className="route-vault__slat route-vault__slat--1" />
      <div className="route-vault__slat route-vault__slat--2" />
      <div className="route-vault__slat route-vault__slat--3" />
      <div className="route-vault__slat route-vault__slat--4" />
    </div>
  );
}
