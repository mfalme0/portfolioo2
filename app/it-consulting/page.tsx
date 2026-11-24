import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "IT & Infrastructure",
  description: "Assessments, planning and operations for systems that stay up. Audits from KSh 15,000.",
};

export default function ItConsultingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">IT & Infrastructure</h1>
          <p className="text-body-acid text-color-ink mb-8">
            Assessments, planning and operations for systems that stay up. Infrastructure audits, Linux and cloud operations,
            networking, backups, monitoring and security planning.
          </p>
          <Card className="p-6">
            <ul className="list-disc list-inside text-body-acid text-color-ink space-y-3">
              <li>IT assessments &amp; audits</li>
              <li>Infrastructure planning</li>
              <li>Linux &amp; server administration</li>
              <li>Cloud (Azure) &amp; cost optimisation</li>
              <li>Networking, backups &amp; monitoring</li>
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
