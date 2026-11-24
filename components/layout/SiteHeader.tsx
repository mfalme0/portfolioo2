"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { resume } from "@/content/resume";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Résumé", href: "/resume" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Hire me", href: "/hire" },
  { label: "Contact", href: "/contact" },
] as const;

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setTheme(document.documentElement.getAttribute("data-theme") || "light");
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("data-theme", next);
    } catch {
      /* ignore */
    }
  };

  return (
    <header className="z-50 border-b border-color-ink bg-color-bg/95">
      <div className="container-acid flex items-center justify-between gap-4 py-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <span
              className="flex flex-row gap-1"
              aria-label="Mfalme-O logo mark"
            >
              <span
                className="logo-shape"
                style={{
                  width: 12,
                  height: 12,
                  background: "var(--logo-circle)",
                  borderRadius: "50%",
                }}
                aria-hidden="true"
              />
              <span
                className="logo-shape"
                style={{
                  width: 12,
                  height: 12,
                  background: "var(--logo-square)",
                }}
                aria-hidden="true"
              />
              <span
                className="logo-shape"
                style={{
                  width: 0,
                  height: 0,
                  borderLeft: "6px solid transparent",
                  borderRight: "6px solid transparent",
                  borderBottom: "10px solid var(--logo-triangle)",
                }}
                aria-hidden="true"
              />
            </span>
            <span className="text-logo-acid text-color-ink">Mfalme-O</span>
          </Link>
        </div>

        <nav
          className={`nav-wrap ${
            isOpen ? "flex" : "hidden lg:flex"
          } w-full lg:auto flex-col lg:flex-row items-start lg:items-center gap-0 lg:gap-8 mt-0 lg:mt-0 border-t lg:border-0 border-color-ink pt-4 lg:pt-0`}
        >
          {navLinks.map((link) => {
            const isCurrent =
              typeof window !== "undefined" && window.location.pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className="text-ui-acid text-color-ink font-semibold transition-colors border-b-2 border-transparent hover:border-color-ink lg:border-b-0 lg:pb-0 pb-2"
                style={
                  isCurrent
                    ? { borderColor: "var(--ink)" }
                    : { borderColor: "transparent" }
                }
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 lg:ml-auto">
          <button
            onClick={toggleTheme}
            aria-label="Switch light or dark theme"
            className="w-[2.6rem] h-[2.6rem] rounded-full border-3 border-color-ink bg-transparent text-color-ink text-xl flex items-center justify-center"
          >
            ◐
          </button>
        </div>

        <button
          className="lg:hidden p-2 text-color-ink hover:text-color-mag"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16m-7 6h7"
            />
          </svg>
        </button>
      </div>

      {/* Mobile menu sheet */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[60] bg-color-bg flex flex-col"
          aria-hidden={!isOpen}
        >
          <div className="container-acid flex items-center justify-between h-[64px]">
            <Link href="/" className="text-logo-acid text-color-ink">
              Mfalme-O
            </Link>
            <button
              className="p-2 text-color-ink hover:text-color-mag"
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="flex-1 flex flex-col gap-4 p-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-lg text-ui-acid text-color-ink font-semibold hover:text-color-mag"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={resume.identity.pdfPath}
              download
              className="text-ui-acid text-color-ink font-semibold hover:text-color-mag"
              onClick={() => setIsOpen(false)}
            >
              Download résumé (PDF)
            </a>
            <button
              onClick={toggleTheme}
              aria-label="Switch light or dark theme"
              className="w-[2.6rem] h-[2.6rem] rounded-full border-3 border-color-ink bg-transparent text-color-ink text-xl flex items-center justify-center mt-4 self-start"
            >
              ◐
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

SiteHeader.displayName = "SiteHeader";
