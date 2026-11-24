import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Custom Gaming PCs in Nairobi — 1080p, 1440p, 4K & Esports Builds",
  description:
    "Gaming PCs built around your games, resolution and budget — 1080p, 1440p high-refresh, 4K, esports and streaming rigs, stress-tested before delivery in Nairobi.",
};

export default function GamingPcsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">Custom Gaming PCs</h1>
          <p className="text-body-acid text-color-ink mb-8">
            Gaming PCs built around your games, resolution and budget — 1080p, 1440p high-refresh, 4K, esports and streaming rigs, stress-tested before delivery in Nairobi.
          </p>
          <Card className="p-6 flex flex-col gap-4">
            <ul className="list-disc list-inside text-body-acid text-color-ink space-y-3">
              <li>1080p, 1440p &amp; 4K builds</li>
              <li>Esports &amp; streaming rigs</li>
              <li>Developer workstations</li>
              <li>Stress-tested before delivery</li>
              <li>Built in Nairobi</li>
            </ul>
          </Card>
          <div className="mt-8 flex justify-center">
            <a href="/contact" className="btn-acid btn-hot-acid">
              Request a quote
            </a>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
