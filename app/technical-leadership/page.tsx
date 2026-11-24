import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Technical Leadership",
  description: "Architecture, strategy and engineering leadership for growing teams. From KSh 50,000/month.",
};

export default function TechnicalLeadershipPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">Technical Leadership</h1>
          <p className="text-body-acid text-color-ink mb-8">
            Architecture, strategy and engineering leadership for growing teams. Fractional CTO, technology strategy,
            architecture reviews and technical oversight without the cost of a full-time hire.
          </p>
          <Card className="p-6">
            <ul className="list-disc list-inside text-body-acid text-color-ink space-y-3">
              <li>Fractional CTO</li>
              <li>Technology strategy</li>
              <li>Architecture reviews</li>
              <li>Engineering leadership</li>
              <li>Technical project oversight</li>
            </ul>
          </Card>
          <div className="mt-8 flex justify-center">
            <a href="/contact" className="btn-acid btn-hot-acid">
              Start a conversation
            </a>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
