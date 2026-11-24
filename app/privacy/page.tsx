import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy policy for gitau.vercel.app.",
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <Card className="p-6">
            <h1 className="text-page-title text-color-ink mb-6">Privacy</h1>
            <p className="text-body-acid text-color-ink">
              This site does not use cookies, tracking scripts, or analytics that
              profile visitors. The contact form sends your name and email to the
              site owner via Resend solely to respond to your inquiry. No data is
              sold or shared with third parties.
            </p>
          </Card>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}