"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactElement } from "react";

type SectionMeta = {
  id: string;
  label: string;
};

type ThumbStyle = {
  top: number;
  height: number;
};

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function collectSections(): SectionMeta[] {
  const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-section-label][id]"));
  return nodes
    .map((node) => {
      const id = node.id.trim();
      const label = (node.dataset.sectionLabel ?? "").trim();
      if (!id || !label) return null;
      return { id, label };
    })
    .filter((item): item is SectionMeta => item !== null);
}

function getActiveSectionId(sections: SectionMeta[], offsetRatio: number): string | null {
  if (sections.length === 0) return null;
  const anchorY = window.scrollY + window.innerHeight * offsetRatio;
  let activeId = sections[0].id;
  let closestDistance = Number.POSITIVE_INFINITY;

  for (const section of sections) {
    const element = document.getElementById(section.id);
    if (!element) continue;
    const rect = element.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const distance = Math.abs(top - anchorY);
    if (distance < closestDistance) {
      closestDistance = distance;
      activeId = section.id;
    }
  }
  return activeId;
}

export function SectionScrollThumb(): ReactElement | null {
  const [sections, setSections] = useState<SectionMeta[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [thumb, setThumb] = useState<ThumbStyle>({ top: 0, height: 36 });
  const frameRef = useRef<number | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());

  const sync = useCallback(() => {
    const nextSections = collectSections();
    setSections((prev) => {
      const same =
        prev.length === nextSections.length &&
        prev.every((item, index) => item.id === nextSections[index]?.id && item.label === nextSections[index]?.label);
      return same ? prev : nextSections;
    });

    const nextActive = getActiveSectionId(nextSections, 0.28);
    if (nextActive) setActiveId(nextActive);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1180px) and (pointer: fine)");
    const updateDesktop = () => setIsDesktop(media.matches);
    updateDesktop();
    sync();

    const onScroll = () => {
      if (frameRef.current !== null) return;
      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = null;
        sync();
      });
    };

    const onResize = () => sync();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    media.addEventListener("change", updateDesktop);

    const observer = new MutationObserver(() => sync());
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-section-label", "id"] });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      media.removeEventListener("change", updateDesktop);
      observer.disconnect();
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [sync]);

  useEffect(() => {
    if (!isDesktop || sections.length === 0) return;
    const currentId = activeId ?? sections[0]?.id;
    if (!currentId) return;
    const link = linkRefs.current.get(currentId);
    const track = trackRef.current;
    if (!link || !track) return;

    const updateThumb = () => {
      const trackRect = track.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();
      const top = clamp(linkRect.top - trackRect.top, 0, Math.max(trackRect.height - linkRect.height, 0));
      setThumb({ top, height: linkRect.height });
    };

    updateThumb();
    const raf = window.requestAnimationFrame(updateThumb);
    window.addEventListener("resize", updateThumb);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateThumb);
    };
  }, [activeId, isDesktop, sections]);

  const handleSelect = useCallback((id: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById(id);
    setActiveId(id);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
      if (typeof target.focus === "function") {
        target.focus({ preventScroll: true });
      }
    }
    window.history.replaceState(null, "", `#${id}`);
  }, []);

  if (!isDesktop || sections.length === 0) return null;

  const activeIndex = Math.max(0, sections.findIndex((section) => section.id === (activeId ?? sections[0]?.id)));
  const denominator = Math.max(sections.length - 1, 1);
  const thumbProgress = clamp(activeIndex / denominator, 0, 1);

  return (
    <nav className="section-scroll-indicator" aria-label="Page sections">
      <div className="section-scroll-indicator__track" ref={trackRef}>
        <span className="section-scroll-indicator__progress" style={{ transform: `scaleY(${thumbProgress})` }} />
        <span
          className="section-scroll-indicator__thumb"
          style={{ top: `${thumb.top}px`, height: `${thumb.height}px` }}
          aria-hidden="true"
        />
        <ul className="section-scroll-indicator__list">
          {sections.map((section) => {
            const isActive = section.id === (activeId ?? sections[0]?.id);
            return (
              <li key={section.id} className="section-scroll-indicator__item">
                <a
                  ref={(node) => {
                    if (node) linkRefs.current.set(section.id, node);
                    else linkRefs.current.delete(section.id);
                  }}
                  href={`#${section.id}`}
                  className={
                    isActive
                      ? "section-scroll-indicator__link section-scroll-indicator__link--active"
                      : "section-scroll-indicator__link"
                  }
                  aria-current={isActive ? "location" : undefined}
                  onClick={handleSelect(section.id)}
                >
                  <span className="section-scroll-indicator__name">{section.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
