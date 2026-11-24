"use client";

import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";

interface NoteCardProps {
  title: string;
  summary: string;
  slug: string;
  date: string;
}

export function SideQuestCard({ title, summary, slug, date }: NoteCardProps) {
  return (
    <Card className="p-6 flex flex-col gap-3" href={`/notes/${slug}`}>
      <Tag>PC building</Tag>
      <h3 className="text-card-heading text-color-text leading-none">{title}</h3>
      <p className="text-body text-color-muted">{summary}</p>
      <span className="mt-auto text-label text-color-subtle">{date}</span>
    </Card>
  );
}

SideQuestCard.displayName = "SideQuestCard";

export function SideQuests({ notes }: { notes: Array<{ slug: string; title: string; summary: string; date: string }> }) {
  return (
    <section>
      <div className="flex items-center gap-2 mb-8 lg:mb-12">
        <Tag>Side quests</Tag>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {notes.map((note) => (
          <SideQuestCard key={note.slug} {...note} />
        ))}
      </div>
    </section>
  );
}

SideQuests.displayName = "SideQuests";