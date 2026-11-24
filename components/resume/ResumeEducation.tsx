import { resume } from "@/content/resume";
import { ResumeSection } from "@/components/resume/ResumeSection";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";

export function ResumeEducation() {
  const { education, professionalDevelopment } = resume;

  return (
    <ResumeSection id="education" title="Education" eyebrow="08">
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between mb-4">
            <h3 className="text-ui-acid text-color-ink font-semibold text-lg">
              {education.degree}
            </h3>
            <Tag>{education.period}</Tag>
          </div>
          <p className="text-body-acid text-color-ink mb-4">
            {education.institution}
          </p>
          <ul className="list-disc pl-5 space-y-2 text-body-acid text-color-ink">
            {education.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </Card>
        <Card className="p-6">
          <h3 className="text-ui-acid text-color-ink font-semibold mb-3">
            Professional development
          </h3>
          <p className="text-body-acid text-color-ink">
            {professionalDevelopment}
          </p>
        </Card>
      </div>
    </ResumeSection>
  );
}

ResumeEducation.displayName = "ResumeEducation";
