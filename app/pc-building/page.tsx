import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Custom PC Building",
  description: "PCs designed around what you actually do — not stock parts. Request a quote.",
};

export default function PcBuildingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">Custom PC Building</h1>
          <p className="text-body-acid text-color-ink mb-8">
            PCs designed around what you actually do — not stock parts. Gaming PCs, developer and AI workstations, content
            creation rigs and business desktops — specced, built and tested in Nairobi.
          </p>
          <Card className="p-6">
            <ul className="list-disc list-inside text-body-acid text-color-ink space-y-3">
              <li>Gaming PCs</li>
              <li>Developer workstations</li>
              <li>AI workstations</li>
              <li>Content creation rigs</li>
              <li>Upgrades &amp; troubleshooting</li>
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
