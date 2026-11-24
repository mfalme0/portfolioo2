import type { ResumeNoteGroup } from "@/content/resume";
import { ResumeSection } from "@/components/resume/ResumeSection";
import { Card } from "@/components/ui/Card";

interface ResumeNoteGroupsProps {
  readonly id: string;
  readonly title: string;
  readonly eyebrow: string;
  readonly groups: readonly ResumeNoteGroup[];
  readonly intro?: string;
}

export function ResumeNoteGroups({
  id,
  title,
  eyebrow,
  groups,
  intro,
}: ResumeNoteGroupsProps) {
  return (
    <ResumeSection id={id} title={title} eyebrow={eyebrow}>
      {intro ? <p className="text-body-acid text-color-ink mb-8">{intro}</p> : null}
      <div className="grid gap-6 lg:grid-cols-2">
        {groups.map((group) => (
          <Card key={group.id} className="p-6">
            <section aria-label={group.title}>
              <h3 className="text-ui-acid text-color-ink font-semibold mb-3">
                {group.title}
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-body-acid text-color-ink">
                {group.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>
          </Card>
        ))}
      </div>
    </ResumeSection>
  );
}

ResumeNoteGroups.displayName = "ResumeNoteGroups";
