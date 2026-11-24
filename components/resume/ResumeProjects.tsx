import type { ResumeProject, ResumeProjectGroup } from "@/content/resume";
import { ResumeSection } from "@/components/resume/ResumeSection";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";

function ProjectCard({ project }: { readonly project: ResumeProject }) {
  return (
    <Card className="p-6 flex flex-col gap-4">
      <article>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <h3 className="text-ui-acid text-color-ink font-semibold text-lg">
            {project.title}
          </h3>
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View source for ${project.title}`}
              className="text-ui-acid text-color-ink underline underline-offset-4 whitespace-nowrap"
            >
              Source →
            </a>
          ) : null}
        </div>
        <ul className="flex flex-wrap gap-2" aria-label="Technology stack">
          {project.stack.map((tool) => (
            <li key={tool}>
              <Tag>{tool}</Tag>
            </li>
          ))}
        </ul>
        <ul className="list-disc pl-5 space-y-2 text-body-acid text-color-ink">
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </article>
    </Card>
  );
}

ProjectCard.displayName = "ProjectCard";

interface ResumeProjectGroupSectionProps {
  readonly group: ResumeProjectGroup;
  readonly eyebrow: string;
}

export function ResumeProjectGroupSection({
  group,
  eyebrow,
}: ResumeProjectGroupSectionProps) {
  return (
    <ResumeSection
      id={group.id}
      title={group.title}
      eyebrow={eyebrow}
    >
      {group.intro ? (
        <p className="text-body-acid text-color-ink mb-8">{group.intro}</p>
      ) : null}
      <div className="grid gap-6 lg:grid-cols-2">
        {group.projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </ResumeSection>
  );
}

ResumeProjectGroupSection.displayName = "ResumeProjectGroupSection";
