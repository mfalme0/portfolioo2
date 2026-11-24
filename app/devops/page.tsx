import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "DevOps & Deployment Automation in Nairobi — CI/CD Pipelines",
  description:
    "CI/CD pipelines, automation scripts and reproducible environments that replaced manual releases — and cut deployment errors by 45%.",
};

export default function DevopsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">DevOps &amp; Deployment Automation</h1>
          <p className="text-body-acid text-color-ink mb-8">
            CI/CD pipelines, automation scripts and reproducible environments that replaced manual releases — and cut deployment errors by 45%.
          </p>
          <Card className="p-6 flex flex-col gap-4">
            <ul className="list-disc list-inside text-body-acid text-color-ink space-y-3">
              <li>CI/CD pipelines</li>
              <li>Automation scripts</li>
              <li>Reproducible environments</li>
              <li>Deployment error reduction</li>
              <li>Release automation</li>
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
