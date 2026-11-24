import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "AI & Automation",
  description: "Practical automation for repetitive processes and documents. From KSh 40,000.",
};

export default function AiAutomationPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">AI & Automation</h1>
          <p className="text-body-acid text-color-ink mb-8">
            Practical automation for repetitive processes and documents. Workflow automation, document processing, internal
            assistants and AI-enabled applications built around a specific business problem.
          </p>
          <Card className="p-6">
            <ul className="list-disc list-inside text-body-acid text-color-ink space-y-3">
              <li>Workflow automation</li>
              <li>Document processing</li>
              <li>Internal AI assistants</li>
              <li>Business intelligence</li>
              <li>Repetitive task automation</li>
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
