import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCaseStudy, caseStudies } from "@/lib/case-studies";
import { siteConfig, whatsappLink } from "@/lib/site-config";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";

export async function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) return { title: "Case Study" };
  return {
    title: `${study.title} — Case Study`,
    description: study.summary,
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) notFound();

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <article className="max-w-3xl mx-auto">
            <Tag>{study.category} · {study.kind}</Tag>
            <h1 className="text-page-title text-color-ink mb-4">{study.title}</h1>
            <p className="text-ui-acid text-color-ink mb-6">{study.summary}</p>
            <div className="flex flex-wrap gap-2 text-ui-acid text-color-ink mb-8">
              {study.tags.map((tag) => (
                <span key={tag} className="text-xs border border-color-ink px-2 py-1">{tag}</span>
              ))}
            </div>

            <div className="prose prose-acid max-w-none mb-12">
              <div className="mb-8">
                <h2 className="text-ui-acid text-color-ink font-semibold mb-4">Context</h2>
                <p className="text-body-acid text-color-ink">{study.context}</p>
              </div>

              <div className="mb-8">
                <h2 className="text-ui-acid text-color-ink font-semibold mb-4">Problem</h2>
                <ul className="list-disc list-inside text-body-acid text-color-ink space-y-2">
                  {study.problem.map((p, i) => <li key={i}>{p}</li>)}
                </ul>
              </div>

              <div className="mb-8">
                <h2 className="text-ui-acid text-color-ink font-semibold mb-4">Approach</h2>
                <div className="space-y-6">
                  {study.approach.map((section, i) => (
                    <div key={i} className="border-l-4 border-color-mag pl-4">
                      <h3 className="text-ui-acid text-color-ink font-semibold mb-2">{section.heading}</h3>
                      <p className="text-body-acid text-color-ink">{section.body}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-ui-acid text-color-ink font-semibold mb-4">Outcomes</h2>
                <ul className="list-disc list-inside text-body-acid text-color-ink space-y-2">
                  {study.outcomes.map((o, i) => <li key={i}>{o}</li>)}
                </ul>
              </div>

              <div className="mb-8">
                <h2 className="text-ui-acid text-color-ink font-semibold mb-4">Metrics</h2>
                <div className="grid gap-4 md:grid-cols-2">
                  {study.metrics.map((metric, i) => (
                    <Card key={i} className="p-4">
                      <div className="text-stat-numeral text-color-mag">{metric.value}</div>
                      <div className="text-ui-acid text-color-ink font-semibold mb-1">{metric.label}</div>
                      {metric.detail && <div className="text-body-acid text-color-ink text-sm">{metric.detail}</div>}
                    </Card>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-ui-acid text-color-ink font-semibold mb-4">Stack</h2>
                <div className="flex flex-wrap gap-2">
                  {study.stack.map((tech, i) => (
                    <Tag key={i} className="mb-0">{tech}</Tag>
                  ))}
                </div>
              </div>
            </div>

            {study.github && (
              <div className="mt-8 pt-8 border-t-4 border-color-ink">
                <a href={study.github} target="_blank" rel="noopener noreferrer" className="btn-acid btn-outline-acid">
                  View on GitHub
                </a>
              </div>
            )}
          </article>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
