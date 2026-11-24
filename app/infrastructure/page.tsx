import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "IT & Network Infrastructure — Linux, Storage, Backups in Nairobi",
  description:
    "Servers, storage, networking, backups and monitoring — infrastructure designed, built and operated from the ground up for Nairobi businesses.",
};

export default function InfrastructurePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">IT &amp; Network Infrastructure</h1>
          <p className="text-body-acid text-color-ink mb-8">
            Servers, storage, networking, backups and monitoring — infrastructure designed, built and operated from the ground up for Nairobi businesses.
          </p>
          <Card className="p-6 flex flex-col gap-4">
            <ul className="list-disc list-inside text-body-acid text-color-ink space-y-3">
              <li>Servers &amp; storage</li>
              <li>Networking &amp; VLANs</li>
              <li>Backups &amp; monitoring</li>
              <li>Linux administration</li>
              <li>Infrastructure planning</li>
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
