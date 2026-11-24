import type { Metadata } from "next";
import { site } from "@/content/site";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected projects — School ERP, Atlas, NEXUS.",
};

export default function WorkPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-8">Selected work</h1>
          <div className="grid gap-8 lg:grid-cols-2">
            {site.projects.map((project) => (
              <Card key={project.slug} className="p-6 flex flex-col gap-4" href={`/work/${project.slug}`}>
                <div className="flex flex-col gap-2">
                  <Tag>{project.tag}</Tag>
                  <h2 className="text-ui-acid text-color-ink font-semibold">{project.title}</h2>
                  <p className="text-body-acid text-color-ink">{project.summary}</p>
                  <span className="mt-auto text-ui-acid text-color-ink">
                    View case study →
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
