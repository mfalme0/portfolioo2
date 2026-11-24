"use client";

import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-4 border-color-ink bg-color-bg py-8 lg:py-12 mt-12">
      <div className="container-acid flex flex-col lg:flex-row items-center justify-between gap-4">
        <p className="text-ui-acid text-color-ink font-semibold">
          © {year} Mfalme-O · Built in Nairobi
        </p>
        <nav className="flex items-center gap-6 text-ui-acid">
          <a
            href={siteConfig.socials.github}
            className="text-color-ink hover:text-color-mag underline-offset-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href={siteConfig.socials.linkedin}
            className="text-color-ink hover:text-color-mag underline-offset-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href="/privacy" className="text-color-ink hover:text-color-mag underline-offset-4">
            Privacy
          </a>
          <a href="/terms" className="text-color-ink hover:text-color-mag underline-offset-4">
            Terms
          </a>
        </nav>
      </div>
    </footer>
  );
}

SiteFooter.displayName = "SiteFooter";
