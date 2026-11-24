import type { Metadata } from "next";
import { resume } from "@/content/resume";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";

export const metadata: Metadata = {
  title: "About",
  description: resume.identity.intro,
};

const focusGroupIds = ["backend", "cloud", "ml", "agents", "security", "leadership"];

function metricValue(id: string): string {
  return resume.highlights.find((item) => item.id === id)?.value ?? "";
}

export default function AboutPage() {
  const focusGroups = resume.skills.filter((group) =>
    focusGroupIds.includes(group.id),
  );

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">About Joseph</h1>
          <p className="text-body-acid text-color-ink mb-10">
            {resume.identity.intro}
          </p>

          <div className="grid gap-8 lg:grid-cols-2">
            <Card className="p-6">
              <h2 className="text-ui-acid text-color-ink font-semibold mb-4">
                What I do
              </h2>
              <p className="text-body-acid text-color-ink">{resume.summary}</p>
            </Card>

            <Card className="p-6 flex flex-col gap-6">
              <div>
                <h2 className="text-ui-acid text-color-ink font-semibold mb-4">
                  At a glance
                </h2>
                <dl className="grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-ui-acid uppercase tracking-wide">
                      Teams led
                    </dt>
                    <dd className="text-stat-numeral text-color-ink">
                      {metricValue("teams")}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-ui-acid uppercase tracking-wide">
                      Uptime
                    </dt>
                    <dd className="text-stat-numeral text-color-ink">
                      {metricValue("uptime")}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-ui-acid uppercase tracking-wide">
                      Users supported
                    </dt>
                    <dd className="text-stat-numeral text-color-ink">
                      {metricValue("users")}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-ui-acid uppercase tracking-wide">
                      Building since
                    </dt>
                    <dd className="text-stat-numeral text-color-ink">
                      {resume.identity.careerStart}
                    </dd>
                  </div>
                </dl>
              </div>
              <div>
                <h3 className="text-ui-acid text-color-ink font-semibold mb-3">
                  Based in
                </h3>
                <p className="text-body-acid text-color-ink">
                  {resume.identity.location}
                </p>
              </div>
            </Card>
          </div>
        </Section>

        <Section className="border-t-4 border-color-ink">
          <h2 className="text-section-headline text-color-ink mb-8">
            Where I work
          </h2>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {focusGroups.map((group) => (
              <Card key={group.id} className="p-6">
                <h3 className="text-ui-acid text-color-ink font-semibold mb-3">
                  {group.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.slice(0, 6).map((item) => (
                    <li key={item}>
                      <Tag>{item}</Tag>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Section>

        <Section className="border-t-4 border-color-ink">
          <div className="grid gap-8 lg:grid-cols-2">
            <Card className="p-6">
              <h2 className="text-ui-acid text-color-ink font-semibold mb-4">
                Current explorations
              </h2>
              <p className="text-body-acid text-color-ink">
                {resume.projectGroups[1]?.intro ?? resume.professionalDevelopment}
              </p>
            </Card>
            <Card className="p-6 flex flex-col gap-4">
              <h2 className="text-ui-acid text-color-ink font-semibold">
                The full evidence trail
              </h2>
              <p className="text-body-acid text-color-ink">
                Roles, projects, skills and education in one place.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="/resume" className="btn-acid btn-hot-acid">
                  View résumé
                </a>
                <a href="/contact" className="btn-acid btn-outline-acid">
                  Contact me
                </a>
              </div>
            </Card>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
