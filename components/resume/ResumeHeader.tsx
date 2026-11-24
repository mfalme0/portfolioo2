import { resume } from "@/content/resume";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";

function contactHref(label: string, value: string): string {
  if (label === "Email") return `mailto:${value}`;
  if (label === "Phone") return `tel:${value.replace(/[^+\d]/g, "")}`;
  return value;
}

export function ResumeHeader() {
  const { identity } = resume;

  return (
    <Section className="resume-header border-b-4 border-color-ink">
      <div className="container-acid">
        <p className="text-ui-acid text-color-ink uppercase tracking-[0.18em] mb-4">
          Résumé · {identity.location}
        </p>
        <h1 className="text-page-title text-color-ink mb-6">{identity.name}</h1>
        <p className="text-section-headline text-color-ink mb-6">
          {identity.title}
        </p>
        <p className="text-body-acid text-color-ink mb-8">{identity.intro}</p>

        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Card className="p-6">
            <h2 className="text-ui-acid text-color-ink font-semibold mb-4">
              Professional summary
            </h2>
            <p className="text-body-acid text-color-ink">{resume.summary}</p>
          </Card>

          <Card className="p-6 flex flex-col gap-6">
            <div>
              <h2 className="text-ui-acid text-color-ink font-semibold mb-4">
                Contact
              </h2>
              <dl className="space-y-3 text-body-acid text-color-ink">
                <div>
                  <dt className="text-ui-acid uppercase tracking-wide">Email</dt>
                  <dd>
                    <a
                      href={contactHref("Email", identity.email)}
                      className="underline underline-offset-4 hover:text-color-mag"
                    >
                      {identity.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-ui-acid uppercase tracking-wide">Phone</dt>
                  <dd>
                    <a
                      href={contactHref("Phone", identity.phone)}
                      className="underline underline-offset-4 hover:text-color-mag"
                    >
                      {identity.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
            <div>
              <h3 className="text-ui-acid text-color-ink font-semibold mb-3">
                Elsewhere
              </h3>
              <ul className="flex flex-wrap gap-2">
                {identity.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block"
                    >
                      <Tag>{link.label}</Tag>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-4 resume-no-print">
              <a
                href={identity.pdfPath}
                download
                className="btn-acid btn-hot-acid"
              >
                Download PDF
              </a>
              <a href="/contact" className="btn-acid btn-outline-acid">
                Get in touch
              </a>
            </div>
          </Card>
        </div>
      </div>
    </Section>
  );
}

ResumeHeader.displayName = "ResumeHeader";
