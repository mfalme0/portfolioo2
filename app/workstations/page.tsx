import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Developer & AI Workstations in Nairobi — Dev, Docker, VMs, Local LLMs",
  description:
    "Workstations for software development, Docker and Kubernetes, virtual machines and local AI — where RAM, cores and storage decide whether work waits on the machine.",
};

export default function WorkstationsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">Developer &amp; AI Workstations</h1>
          <p className="text-body-acid text-color-ink mb-8">
            Workstations for software development, Docker and Kubernetes, virtual machines and local AI — where RAM, cores and storage decide whether work waits on the machine.
          </p>
          <Card className="p-6 flex flex-col gap-4">
            <ul className="list-disc list-inside text-body-acid text-color-ink space-y-3">
              <li>Software development workstations</li>
              <li>Docker &amp; Kubernetes workstations</li>
              <li>Virtual machines</li>
              <li>Local AI workstations</li>
              <li>RAM, cores &amp; storage optimised</li>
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
