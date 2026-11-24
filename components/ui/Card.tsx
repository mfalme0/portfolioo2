"use client";

import type { AnchorHTMLAttributes } from "react";

/**
 * Card — acid type card primitive.
 * 3px ink border, hard offset shadow in --mag, no radius, no soft shadows.
 */
interface CardProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  className?: string;
  asChild?: boolean;
  href?: string;
  children: React.ReactNode;
}

export function Card({ className, asChild, href, children, ...rest }: CardProps) {
  const Tag: React.ElementType = asChild || href ? "a" : "div";
  const props: Record<string, unknown> = { ...rest };
  if (href) props.href = href;

  return (
    <Tag
      className={["card-acid", className].filter(Boolean).join(" ").trim()}
      {...props}
    >
      {children}
    </Tag>
  );
}

Card.displayName = "Card";
