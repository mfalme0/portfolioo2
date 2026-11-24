"use client";

import type { HTMLAttributes } from "react";

/**
 * Tag — acid type category label. Ink background, --bg text, 3px ink border.
 */
interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  className?: string;
  children: React.ReactNode;
}

export function Tag({ className, style, children, ...props }: TagProps) {
  return (
    <span
      className={["tag-acid", className].filter(Boolean).join(" ").trim()}
      style={style}
      {...props}
    >
      {children}
    </span>
  );
}

Tag.displayName = "Tag";
