import type { Metadata } from "next";
import { resume } from "@/content/resume";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";

export const metadata: Metadata = {
  title: "Hire me",
  description: `${resume.identity.title} — ${resume.identity.intro}`,
};

const skillGroupIds = ["backend", "cloud", "ml", "leadership"];

function metric(id: string): string {
  return resume.highlights.find((item) => item.id === id)?.value ?? "";
}

export default function HirePage() {
  const skillGroups = resume.skills.filter((group) =>
    skillGroupIds.includes(group.id),
  );

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">Hire me</h1>
          <p className="text-body-acid text-color-ink mb-8">
            {resume.identity.title}. {resume.identity.intro}
          </p>

          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <Card className="p-6">
              <h2 className="text-ui-acid text-color-ink font-semibold mb-4">
                What I bring
              </h2>
              <ul className="list-disc pl-5 space-y-3 text-body-acid text-color-ink">
                <li>
                  Production systems for {metric("users")} concurrent users at{" "}
                  {metric("uptime")} uptime.
                </li>
                <li>
                  Event-driven microservices and transactional reliability
                  patterns: outbox, idempotency, retries with backoff and
                  dead-letter handling.
                </li>
                <li>
                  Azure, Docker, Kubernetes and CI/CD, with {metric("azure")}{" "}
                  cloud spend and {metric("errors")} deployment errors.
                </li>
                <li>
                  Technical direction of four multidisciplinary teams and
                  delivery from architecture through production operations.
                </li>
                <li>
                  Geospatial AI systems built for 4GB GPU and low-connectivity
                  environments.
                </li>
              </ul>
            </Card>

            <Card className="p-6 flex flex-col gap-6">
              <div>
                <h2 className="text-ui-acid text-color-ink font-semibold mb-4">
                  Core skills
                </h2>
                <div className="space-y-4">
                  {skillGroups.map((group) => (
                    <div key={group.id}>
                      <h3 className="text-ui-acid text-color-ink font-semibold mb-2">
                        {group.title}
                      </h3>
                      <ul className="flex flex-wrap gap-2">
                        {group.items.slice(0, 5).map((item) => (
                          <li key={item}>
                            <Tag>{item}</Tag>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-ui-acid text-color-ink font-semibold mb-2">
                  Let&rsquo;s talk
                </h2>
                <p className="text-body-acid text-color-ink mb-4">
                  Open to full-time roles in Nairobi or remote. The full career
                  history is on the résumé page.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a href="/contact" className="btn-acid btn-hot-acid">
                    Start a conversation
                  </a>
                  <a href="/resume" className="btn-acid btn-outline-acid">
                    View résumé
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
