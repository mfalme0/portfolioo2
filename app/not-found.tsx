"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const lines = [
  { quote: "That's rough, buddy.", show: "Avatar: The Last Airbender" },
  { quote: "Wubba Lubba Dub-Dub!", show: "Rick and Morty" },
  { quote: "I am a leaf on the wind. Watch how I soar.", show: "Serenity" },
];

const destinations: Array<[string, string]> = [
  ["Work", "/work"],
  ["Homelab", "/notes"],
  ["Play", "/notes"],
  ["Blog", "/notes"],
];

export default function NotFound() {
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    setLineIndex(Math.floor(Math.random() * lines.length));
  }, []);

  return (
    <main
      className="relative min-h-[calc(100svh_-_var(--nav-height))] overflow-hidden"
      style={{ background: "var(--bg)", borderColor: "var(--ink)" }}
    >
      <div className="container-acid flex min-h-[calc(100svh_-_var(--nav-height))] flex-col justify-between py-10 lg:py-14">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="text-logo-acid text-color-ink uppercase tracking-[0.16em]"
          >
            JG/ <span style={{ color: "var(--ink)" }}>HOME</span>
          </Link>
          <span
            className="text-ui-acid text-color-ink uppercase tracking-[0.16em]"
            style={{ color: "var(--ink)" }}
          >
            Route not found
          </span>
        </div>

        <section
          className="grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-16"
          aria-labelledby="not-found-heading"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span
                className="h-2 w-2"
                style={{ background: "var(--ink)" }}
                aria-hidden="true"
              />
              <span className="text-ui-acid text-color-ink font-semibold uppercase tracking-[0.16em]">
                404 / Lost in the index
              </span>
            </div>
            <h1
              id="not-found-heading"
              className="mt-6 text-page-title text-color-ink leading-none"
              style={{ color: "var(--ink)" }}
            >
              404<span style={{ color: "var(--mag)" }}>.</span>
            </h1>
            <p
              className="mt-6 max-w-[42ch] text-body-acid text-color-ink leading-relaxed"
            >
              This page took a side quest and didn&apos;t leave a map.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/"
                className="btn-acid btn-fill-acid"
              >
                Back to the homepage <span aria-hidden="true">↗</span>
              </Link>
              <Link
                href="/work"
                className="btn-acid btn-outline-acid"
              >
                Browse the work
              </Link>
            </div>
          </div>

          <aside className="relative lg:col-span-5 lg:translate-y-8">
            <div
              className="absolute -left-4 -top-4 h-10 w-10 border-l-4 border-t-4"
              style={{ borderColor: "var(--ink)" }}
              aria-hidden="true"
            />
            <div
              className="border-4 border-color-ink p-6 lg:p-8"
              style={{ borderColor: "var(--ink)", background: "var(--panel)" }}
            >
              <p
                className="text-ui-acid text-color-ink uppercase tracking-[0.16em]"
                style={{ color: "var(--ink)" }}
              >
                A line from the watchlist
              </p>
              <blockquote
                key={lineIndex}
                className="mt-6 text-section-headline text-color-ink leading-none"
                style={{ color: "var(--ink)" }}
              >
                &ldquo;{lines[lineIndex].quote}&rdquo;
              </blockquote>
              <p className="mt-4 text-ui-acid text-color-ink">
                — {lines[lineIndex].show}
              </p>
              <button
                type="button"
                onClick={() => setLineIndex((current) => (current + 1) % lines.length)}
                className="mt-8 w-full border-t-4 border-color-ink pt-4 text-left text-ui-acid text-color-ink uppercase tracking-[0.12em]"
                style={{ borderColor: "var(--ink)", color: "var(--ink)" }}
              >
                Pick another line ↻
              </button>
            </div>
          </aside>
        </section>

        <div
          className="flex flex-col gap-3 border-t-4 border-color-ink pt-5 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "var(--ink)" }}
        >
          <span
            className="text-ui-acid text-color-ink uppercase tracking-[0.14em]"
            style={{ color: "var(--ink)" }}
          >
            Small fan quote excerpts · show titles belong to their owners
          </span>
          <nav aria-label="Popular destinations" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {destinations.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="underline-offset-4 text-ui-acid text-color-ink hover:text-color-mag"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </main>
  );
}
