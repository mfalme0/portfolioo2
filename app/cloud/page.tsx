import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Cloud & DevOps — Azure, Docker, Kubernetes, CI/CD in Nairobi",
  description:
    "Azure cloud infrastructure, containers, CI/CD and cost optimisation — operated with discipline. Cloud costs cut by 20%, deployment errors down 45%.",
};

export default function CloudPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">Cloud &amp; DevOps</h1>
          <p className="text-body-acid text-color-ink mb-8">
            Azure cloud infrastructure, containers, CI/CD and cost optimisation — operated with discipline. Cloud costs cut by 20%, deployment errors down 45%.
          </p>
          <Card className="p-6 flex flex-col gap-4">
            <ul className="list-disc list-inside text-body-acid text-color-ink space-y-3">
              <li>Azure cloud infrastructure</li>
              <li>Docker &amp; Kubernetes</li>
              <li>CI/CD pipelines</li>
              <li>Cloud cost optimisation</li>
              <li>Containerised workloads</li>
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
