"use client";

/**
 * Section — wrapper with acid type padding.
 */
interface SectionProps {
  className?: string;
  children: React.ReactNode;
}

export function Section({ className, children }: SectionProps) {
  return <section className={["section-acid", className].filter(Boolean).join(" ").trim()}>{children}</section>;
}

Section.displayName = "Section";
