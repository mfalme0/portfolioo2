"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactElement } from "react";

export type SectionRailItem = { id: string; label: string };

type SectionRailProps = {
  sections: readonly SectionRailItem[];
  label?: string;
};

function getActiveSectionId(
  sections: readonly SectionRailItem[],
  offsetRatio: number,
): string | null {
  if (sections.length === 0) {
    return null;
  }

  const anchorY = window.scrollY + window.innerHeight * offsetRatio;
  let activeId = sections[0].id;
  let closestDistance = Number.POSITIVE_INFINITY;

  for (const section of sections) {
    const element = document.getElementById(section.id);
    if (!element) {
      continue;
    }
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

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function SectionRail({
  sections,
  label = "Page sections",
}: SectionRailProps): ReactElement {
  const [activeId, setActiveId] = useState<string | null>(
    sections.length > 0 ? sections[0].id : null,
  );
  const frameRef = useRef<number | null>(null);
  const linkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());

  const syncActiveFromScroll = useCallback(() => {
    const nextActive = getActiveSectionId(sections, 0.25);
    if (nextActive) {
      setActiveId(nextActive);
    }
  }, [sections]);

  useEffect(() => {
    if (sections.length === 0) {
      return;
    }

    const handleScroll = () => {
      if (frameRef.current !== null) {
        return;
      }
      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = null;
        syncActiveFromScroll();
      });
    };

    const handleResize = () => {
      syncActiveFromScroll();
    };

    syncActiveFromScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, [sections, syncActiveFromScroll]);

  useEffect(() => {
    if (!activeId) {
      return;
    }
    const activeLink = linkRefs.current.get(activeId);
    if (!activeLink) {
      return;
    }

    const rail = activeLink.closest(".section-rail__track");
    if (!(rail instanceof HTMLElement)) {
      return;
    }

    const linkRect = activeLink.getBoundingClientRect();
    const railRect = rail.getBoundingClientRect();
    const fullyVisible =
      linkRect.left >= railRect.left &&
      linkRect.right <= railRect.right &&
      linkRect.top >= railRect.top &&
      linkRect.bottom <= railRect.bottom;

    if (fullyVisible) {
      return;
    }

    activeLink.scrollIntoView({
      block: "center",
      inline: "nearest",
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, [activeId]);

  const handleSelect = useCallback(
    (id: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      const target = document.getElementById(id);
      setActiveId(id);

      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
          block: "start",
        });
        if (typeof target.focus === "function") {
          target.focus({ preventScroll: true });
        }
      }

      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", `#${id}`);
      }
    },
    [],
  );

  return (
    <nav className="section-rail" aria-label={label}>
      <div className="section-rail__track">
        {sections.map((item) => {
          const isActive = item.id === activeId;
          return (
            <a
              key={item.id}
              ref={(node) => {
                if (node) {
                  linkRefs.current.set(item.id, node);
                } else {
                  linkRefs.current.delete(item.id);
                }
              }}
              href={`#${item.id}`}
              className={
                isActive
                  ? "section-rail__link section-rail__link--active"
                  : "section-rail__link"
              }
              aria-current={isActive ? "location" : undefined}
              onClick={handleSelect(item.id)}
            >
              <span className="section-rail__name">{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
