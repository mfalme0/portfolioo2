import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Resources — Guides, Tools & the Home Lab",
  description:
    "Guides, free diagnostic tools, the home infrastructure lab, hardware gallery and LAN party archive from Joseph Gitau Chege.",
};

export default function ResourcesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">Resources</h1>
          <p className="text-body-acid text-color-ink mb-8">
            Guides, free diagnostic tools, the home infrastructure lab, hardware gallery and LAN party archive — all built from real work rather than marketing.
          </p>
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="p-6 flex flex-col gap-4" href="/guides">
              <span className="text-ui-acid text-color-ink font-semibold">4 topic clusters</span>
              <h3 className="text-ui-acid text-color-ink font-semibold">Guides</h3>
              <p className="text-body-acid text-color-ink">PC building, IT infrastructure, software engineering and AI automation.</p>
              <span className="mt-auto text-ui-acid text-color-ink">Browse guides →</span>
            </Card>
            <Card className="p-6 flex flex-col gap-4" href="/blog">
              <span className="text-ui-acid text-color-ink font-semibold">11 posts</span>
              <h3 className="text-ui-acid text-color-ink font-semibold">Blog</h3>
              <p className="text-body-acid text-color-ink">Build logs, post-mortems and architecture notes — the longer version.</p>
              <span className="mt-auto text-ui-acid text-color-ink">Read the blog →</span>
            </Card>
            <Card className="p-6 flex flex-col gap-4" href="/homelab">
              <span className="text-ui-acid text-color-ink font-semibold">2 nodes · 34 services</span>
              <h3 className="text-ui-acid text-color-ink font-semibold">Home Lab</h3>
              <p className="text-body-acid text-color-ink">Self-hosted infrastructure running media, automation and monitoring.</p>
              <span className="mt-auto text-ui-acid text-color-ink">Inspect the rack →</span>
            </Card>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
