"use client";

import Link from "next/link";
import { Tag } from "@/components/ui/Tag";
import { site } from "@/content/site";

export function WorkList() {
  return (
    <section>
      <div className="flex items-center gap-2 mb-8 lg:mb-12">
        <Tag className="ml-0">Level 01</Tag>
      </div>
      <div className="grid gap-6">
        {site.projects.map((project) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            className="group row flex items-start gap-4 border border-color-border rounded-[var(--radius-card)] bg-color-surface p-6 transition-all hover:border-color-accent hover:translate-x-[6px]"
          >
            <div className="flex flex-col gap-1">
              <span className="text-label text-color-subtle">{project.n}</span>
              <h3 className="text-card-heading text-color-text leading-none">{project.title}</h3>
            </div>
            <span className="text-label text-color-muted text-right">
              {project.tag}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

WorkList.displayName = "WorkList";