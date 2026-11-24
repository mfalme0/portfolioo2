import { resume } from "@/content/resume";
import { ResumeSection } from "@/components/resume/ResumeSection";
import { Card } from "@/components/ui/Card";

export function ResumeHighlights() {
  return (
    <ResumeSection id="highlights" title="Measurable results" eyebrow="01">
      <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {resume.highlights.map((metric) => (
          <Card key={metric.id} className="p-6 flex flex-col gap-2">
            <div>
              <dt className="text-ui-acid text-color-ink uppercase tracking-wide">
                {metric.label}
              </dt>
              <dd>
                <span className="text-stat-numeral text-color-ink">
                  {metric.value}
                </span>
                {metric.note ? (
                  <span className="block text-body-acid text-color-ink mt-2">
                    {metric.note}
                  </span>
                ) : null}
              </dd>
            </div>
          </Card>
        ))}
      </dl>
    </ResumeSection>
  );
}

ResumeHighlights.displayName = "ResumeHighlights";
