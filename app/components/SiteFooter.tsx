"use client";

import Link from "next/link";
import { GitHubCalendar } from "react-github-calendar";
import { useTheme } from "./theme/ThemeProvider";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Experience", href: "/experience" },
  { label: "Homelab", href: "/homelab" },
  { label: "Projects", href: "/projects" },
];

const elsewhereLinks = [
  { label: "GitHub", href: "https://github.com/mfalme0" },
  { label: "LinkedIn", href: "https://linkedin.com/in/josephgitauc" },
  { label: "Email", href: "mailto:joseph.gitau.c@gmail.com" },
  { label: "Website", href: "https://gitau.vercel.app" },
];

export function SiteFooter() {
  const { theme } = useTheme();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <p className="footer-title">Joseph Gitau Chege</p>
          <p className="footer-tagline">
            Technology Operations Leader / Service Reliability &amp; Observability
          </p>
          <p className="footer-location">Nairobi, Kenya</p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <ul className="footer-link-list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link className="footer-link" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-elsewhere">
          <p className="footer-label">Elsewhere</p>
          <ul className="footer-link-list">
            {elsewhereLinks.map((link) => {
              const external = link.href.startsWith("http");
              return (
                <li key={link.label}>
                  <a
                    className="footer-link"
                    href={link.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="footer-calendar-block">
          <p className="footer-label">GitHub activity</p>
          <div className="calendar-card">
            <div className="calendar-scroll">
              <GitHubCalendar
                username="mfalme0"
                colorScheme={theme === "light" ? "light" : "dark"}
                blockSize={10}
                blockMargin={3}
                fontSize={12}
                showWeekdayLabels
              />
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="footer-copyright">© {year} Joseph Gitau Chege</p>
      </div>
    </footer>
  );
}
