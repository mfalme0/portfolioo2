import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "PC Upgrades in Nairobi — SSD, RAM, GPU & CPU, Diagnosed First",
  description:
    "PC upgrades planned around the measured bottleneck, not the newest part: SSD, RAM, GPU and CPU upgrades in Nairobi with diagnosis first.",
};

export default function PcUpgradesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">PC Upgrades</h1>
          <p className="text-body-acid text-color-ink mb-8">
            PC upgrades planned around the measured bottleneck, not the newest part: SSD, RAM, GPU and CPU upgrades in Nairobi with diagnosis first.
          </p>
          <Card className="p-6 flex flex-col gap-4">
            <ul className="list-disc list-inside text-body-acid text-color-ink space-y-3">
              <li>SSD upgrades</li>
              <li>RAM upgrades</li>
              <li>GPU upgrades</li>
              <li>CPU upgrades</li>
              <li>Diagnosis first</li>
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
