import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of service for gitau.vercel.app.",
};

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <Card className="p-6">
            <h1 className="text-page-title text-color-ink mb-6">Terms</h1>
            <p className="text-body-acid text-color-ink">
              This is a personal portfolio site. The content is provided &ldquo;as is&rdquo;
              without warranties of any kind. Contact inquiries are handled by the
              site owner directly; no third-party processing beyond the email
              provider used to deliver messages.
            </p>
          </Card>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}