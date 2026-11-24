import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "PC Consulting & Component Advice in Nairobi — Build List Reviews",
  description:
    "Compatibility checks, prebuilt evaluation and direct component advice before you buy — a second pair of eyes on every shilling you're about to spend on PC parts.",
};

export default function PcConsultingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">PC Consulting</h1>
          <p className="text-body-acid text-color-ink mb-8">
            Compatibility checks, prebuilt evaluation and direct component advice before you buy — a second pair of eyes on every shilling you&rsquo;re about to spend on PC parts.
          </p>
          <Card className="p-6 flex flex-col gap-4">
            <ul className="list-disc list-inside text-body-acid text-color-ink space-y-3">
              <li>Compatibility checks</li>
              <li>Prebuilt evaluation</li>
              <li>Component advice</li>
              <li>Build list reviews</li>
              <li>Purchase guidance</li>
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
