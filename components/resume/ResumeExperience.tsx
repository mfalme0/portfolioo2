import { resume } from "@/content/resume";
import { ResumeSection } from "@/components/resume/ResumeSection";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";

export function ResumeExperience() {
  return (
    <ResumeSection id="experience" title="Professional experience" eyebrow="03">
      <div className="space-y-8">
        {resume.experience.map((role) => (
          <Card key={role.id} className="p-6 lg:p-8">
            <article>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between mb-6">
                <div>
                  <h3 className="text-ui-acid text-color-ink font-semibold text-lg">
                    {role.title}
                  </h3>
                  <p className="text-body-acid text-color-ink">
                    {role.organisation}
                    {role.location ? ` · ${role.location}` : ""}
                  </p>
                </div>
                <Tag>{role.period}</Tag>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                {role.sections.map((section) => (
                  <div key={section.heading}>
                    <h4 className="text-ui-acid text-color-ink font-semibold mb-3">
                      {section.heading}
                    </h4>
                    <ul className="list-disc pl-5 space-y-2 text-body-acid text-color-ink">
                      {section.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          </Card>
        ))}
      </div>
    </ResumeSection>
  );
}

ResumeExperience.displayName = "ResumeExperience";
