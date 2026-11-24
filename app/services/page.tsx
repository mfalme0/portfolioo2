import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Work with me",
  description: "Fractional and project work — infrastructure, distributed systems, automation.",
};

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">Work with me</h1>
          <p className="text-body-acid text-color-ink mb-8">
            Fractional and project-based engineering. Infrastructure, distributed systems,
            automation — systems that stay up.
          </p>
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              { title: "Infrastructure", items: ["Azure", "Kubernetes", "Docker", "CI/CD", "Observability"] },
              { title: "Backend Systems", items: ["C# / .NET", "Java", "Go", "Node.js", "PostgreSQL"] },
              { title: "Distributed Systems", items: ["Raft consensus", "Graph engines", "Event buses", "Chaos engineering"] },
              { title: "Automation", items: ["CI/CD pipelines", "Bash scripting", "Process automation", "Monitoring"] },
            ].map((service) => (
              <Card key={service.title} className="p-6 flex flex-col gap-4">
                <h3 className="text-ui-acid text-color-ink font-semibold">{service.title}</h3>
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
              Start a project
            </a>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
