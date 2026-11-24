import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import Link from "next/link";
import React from "react";

/**
 * Global MDX component map.
 *
 * `@next/mdx` requires this file at the project root for the App Router. Every
 * element produced from markdown is styled here against the MFALME·0 tokens so
 * that posts read identically to the block-rendered guides in
 * `app/Components/site/guide-article.tsx`.
 *
 * Heading ids come from the `rehype-slug` plugin configured in
 * `next.config.ts`; `lib/blog.ts` reproduces the same slug algorithm to build
 * the table of contents.
 */
const components: MDXComponents = {
  h1: ({ children }) => (
    <h1
      className="font-display text-2xl font-semibold tracking-tight mt-10 mb-4"
      style={{ color: "var(--text-primary)" }}
    >
      {children}
    </h1>
  ),

  h2: ({ children, id }) => (
    <h2
      id={id}
      className="font-display text-xl md:text-2xl font-semibold tracking-tight mt-10 mb-3 scroll-mt-28"
      style={{ color: "var(--text-primary)" }}
    >
      {children}
    </h2>
  ),

  h3: ({ children, id }) => (
    <h3
      id={id}
      className="font-display text-lg font-semibold tracking-tight mt-7 mb-2 scroll-mt-28"
      style={{ color: "var(--text-primary)" }}
    >
      {children}
    </h3>
  ),

  h4: ({ children, id }) => (
    <h4
      id={id}
      className="font-display text-base font-semibold tracking-tight mt-6 mb-2 scroll-mt-28"
      style={{ color: "var(--text-primary)" }}
    >
      {children}
    </h4>
  ),

  p: ({ children }) => (
    <p className="text-[15px] leading-[1.8]" style={{ color: "var(--text-primary)" }}>
      {children}
    </p>
  ),

  a: ({ children, href, ...props }) => {
    const target = typeof href === "string" ? href : "";
    const isInternal = target.startsWith("/") && !target.startsWith("//");

    if (isInternal) {
      return (
        <Link
          href={target}
          className="font-medium underline underline-offset-[3px] decoration-(--color-accent)/50 transition-colors hover:decoration-(--color-accent)"
          style={{ color: "var(--accent)" }}
        >
          {children}
        </Link>
      );
    }

    return (
      <a
        href={target}
        {...props}
        className="font-medium underline underline-offset-[3px] decoration-(--color-accent)/50 transition-colors hover:decoration-(--color-accent)"
        style={{ color: "var(--accent)" }}
      >
        {children}
      </a>
    );
  },

  // Native list markers rather than injected pseudo-elements: MDX does not put
  // a `value` prop on <li>, so ordered and unordered items cannot be told apart
  // inside a shared `li` override. The marker colour is applied via ::marker.
  ul: ({ children }) => (
    <ul className="space-y-2.5 list-disc pl-5 marker:text-(--color-accent)" style={{ color: "var(--text-primary)" }}>
      {children}
    </ul>
  ),

  ol: ({ children }) => (
    <ol
      className="space-y-2.5 list-decimal pl-5 marker:font-mono marker:text-xs marker:text-(--color-accent)"
      style={{ color: "var(--text-primary)" }}
    >
      {children}
    </ol>
  ),

  li: ({ children }) => (
    <li className="text-[15px] leading-[1.75] pl-1" style={{ color: "var(--text-primary)" }}>
      {children}
    </li>
  ),

  blockquote: ({ children }) => (
    <aside
      className="rounded-[var(--radius-sm)] p-5"
      style={{
        borderLeft: "3px solid var(--accent)",
        backgroundColor: "var(--surface-elevated)",
      }}
    >
      {children}
    </aside>
  ),

  hr: () => <hr className="hairline my-8" />,

  table: ({ children }) => (
    <div
      className="overflow-x-auto rounded-[var(--radius-sm)] border"
      style={{ borderColor: "var(--border)" }}
    >
      <table className="spec-table">{children}</table>
    </div>
  ),

  thead: ({ children }) => (
    <thead style={{ backgroundColor: "var(--surface-elevated)" }}>{children}</thead>
  ),

  th: ({ children }) => (
    <th
      className="px-4 py-3 text-left font-mono text-[10px] font-semibold uppercase tracking-[0.12em]"
      style={{ color: "var(--text-muted)" }}
    >
      {children}
    </th>
  ),

  td: ({ children }) => (
    <td
      className="px-4 py-3 text-[13px] leading-relaxed"
      style={{ color: "var(--text-secondary)", borderTop: "1px solid var(--border)" }}
    >
      {children}
    </td>
  ),

  pre: ({ children }) => (
    <pre
      className="overflow-x-auto rounded-[var(--radius-sm)] border p-4 text-[13px] leading-relaxed"
      style={{
        backgroundColor: "var(--surface-elevated)",
        borderColor: "var(--border)",
        color: "var(--text-primary)",
        fontFamily: "var(--font-mono)",
      }}
    >
      {children}
    </pre>
  ),

  code: ({ children, className }) => {
    // Fenced code blocks are wrapped by `pre`; only style inline code here.
    if (className?.includes("language-")) {
      return <code className={className}>{children}</code>;
    }
    return (
      <code
        className="rounded-[3px] px-1.5 py-0.5 text-[0.9em]"
        style={{
          backgroundColor: "var(--surface-elevated)",
          color: "var(--accent)",
          fontFamily: "var(--font-mono)",
        }}
      >
        {children}
      </code>
    );
  },

  strong: ({ children }) => (
    <strong className="font-semibold" style={{ color: "var(--text-primary)" }}>
      {children}
    </strong>
  ),

  img: ({ src, alt }) => {
    const source = typeof src === "string" ? src : (src?.src ?? "");
    if (!source) return null;
    return (
      <Image
        src={source}
        alt={alt ?? ""}
        width={1200}
        height={675}
        sizes="(min-width: 1024px) 720px, 100vw"
        className="w-full h-auto rounded-[var(--radius-sm)] border"
        style={{ borderColor: "var(--border)" }}
      />
    );
  },
};

export function useMDXComponents(): MDXComponents {
  return components;
}
