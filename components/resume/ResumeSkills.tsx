import { resume } from "@/content/resume";
import { ResumeSection } from "@/components/resume/ResumeSection";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";

export function ResumeSkills() {
  return (
    <ResumeSection id="skills" title="Technical skills" eyebrow="02">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {resume.skills.map((group) => (
          <Card key={group.id} className="p-6">
            <h3 className="text-ui-acid text-color-ink font-semibold mb-4">
              {group.title}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item}>
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </ResumeSection>
  );
}

ResumeSkills.displayName = "ResumeSkills";
