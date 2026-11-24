import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Work with me",
  description: "Custom software, infrastructure improvements, AI automation and technical leadership for teams that need a dependable builder with business context.",
};

export default function WorkWithMePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">Work with me</h1>
          <p className="text-body-acid text-color-ink mb-8">
            I build the systems behind the work. Custom software, infrastructure improvements, AI automation and technical leadership
            for teams that need a dependable builder with business context.
          </p>
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "Software Engineering",
                items: ["ERP & business systems", "CRM & portals", "Dashboards & reporting", "APIs & integrations"],
                price: "From KSh 100,000",
              },
              {
                title: "IT & Infrastructure",
                items: ["IT assessments & audits", "Infrastructure planning", "Linux & server administration", "Cloud (Azure) & cost optimisation"],
                price: "Audits from KSh 15,000",
              },
              {
                title: "AI & Automation",
                items: ["Workflow automation", "Document processing", "Internal AI assistants", "Business intelligence"],
                price: "From KSh 40,000",
              },
              {
                title: "Custom PC Building",
                items: ["Gaming PCs", "Developer workstations", "AI workstations", "Content creation rigs"],
                price: "Request a quote",
              },
              {
                title: "Technical Leadership",
                items: ["Fractional CTO", "Technology strategy", "Architecture reviews", "Engineering leadership"],
                price: "From KSh 50,000/month",
              },
            ].map((service) => (
              <Card key={service.title} className="p-6 flex flex-col gap-4">
                <h3 className="text-ui-acid text-color-ink font-semibold">{service.title}</h3>
                <p className="text-ui-acid text-color-ink text-sm">{service.price}</p>
                <ul className="list-disc list-inside text-body-acid text-color-ink space-y-2">
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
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
