import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Software Engineering",
  description: "Custom software for businesses that have outgrown spreadsheets. From KSh 100,000.",
};

export default function SoftwareEngineeringPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">Software Engineering</h1>
          <p className="text-body-acid text-color-ink mb-8">
            Custom software for businesses that have outgrown spreadsheets. ERP systems, business portals, dashboards, APIs
            and integrations — designed around how your organization actually works.
          </p>
          <Card className="p-6">
            <ul className="list-disc list-inside text-body-acid text-color-ink space-y-3">
              <li>ERP &amp; business systems</li>
              <li>CRM &amp; portals</li>
              <li>Dashboards &amp; reporting</li>
              <li>APIs &amp; integrations</li>
              <li>Realtime applications</li>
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
