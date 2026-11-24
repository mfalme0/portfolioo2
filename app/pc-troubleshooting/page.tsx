import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "PC Troubleshooting & Repair in Nairobi — Crashes, Heat, Boot Failures",
  description:
    "Diagnosis and repair for PC crashes, overheating, boot failures, strange noise and slow performance in Nairobi and surrounding areas — diagnosed, not guessed.",
};

export default function PcTroubleshootingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">PC Troubleshooting &amp; Repair</h1>
          <p className="text-body-acid text-color-ink mb-8">
            Diagnosis and repair for PC crashes, overheating, boot failures, strange noise and slow performance in Nairobi and surrounding areas — diagnosed, not guessed.
          </p>
          <Card className="p-6 flex flex-col gap-4">
            <ul className="list-disc list-inside text-body-acid text-color-ink space-y-3">
              <li>Crash diagnosis</li>
              <li>Overheating fixes</li>
              <li>Boot failure repair</li>
              <li>Noise diagnostics</li>
              <li>Performance tuning</li>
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
