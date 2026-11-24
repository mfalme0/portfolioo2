"use client";

import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export function ClosingCta() {
  return (
    <section
      className="relative overflow-hidden bg-color-accent text-color-bg py-16 lg:py-24 rounded-[var(--radius-card)] mx-6 lg:mx-0"
    >
      <div className="container-neon relative z-10 flex flex-col items-center gap-6 text-center">
        <Tag>Press start</Tag>
        <h2 className="text-section-heading text-color-bg text-center leading-none" style={{ transform: "rotate(-1.5deg)" }}>
          Let&rsquo;s build something that stays up.
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button variant="fill" href="/contact">
            Start a conversation
          </Button>
          <a
            href={whatsappLink("Hi Joseph, I saw your site and would like to work together.")}
            className="btn btn-outline hover-outline min-w-fit px-6"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

ClosingCta.displayName = "ClosingCta";