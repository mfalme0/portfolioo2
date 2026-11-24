import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";

const notes = [
  {
    slug: "pc-build-guide-1",
    title: "Building a Silent Workstation",
    summary: "Picking parts, thermals, and the quiet build that actually stays up under load.",
    date: "Nov 2026",
  },
  {
    slug: "pc-build-guide-2",
    title: "Cable Management That Breathes",
    summary: "Airflow-first cable routing for a desk that looks as good as it performs.",
    date: "Oct 2026",
  },
  {
    slug: "pc-build-guide-3",
    title: "Undervolting for Stability",
    summary: "Lower temps, lower noise, same performance — stability first.",
    date: "Sep 2026",
  },
];

export const metadata: Metadata = {
  title: "Side quests",
  description: "PC-building notes and side projects.",
};

export default function NotesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-8">Side quests</h1>
          <div className="grid gap-6 lg:grid-cols-3">
            {notes.map((note) => (
              <Card key={note.slug} className="p-6 flex flex-col gap-3" href={`/notes/${note.slug}`}>
                <Tag>PC building</Tag>
                <h3 className="text-ui-acid text-color-ink font-semibold">{note.title}</h3>
                <p className="text-body-acid text-color-ink">{note.summary}</p>
                <span className="mt-auto text-ui-acid text-color-ink">{note.date}</span>
              </Card>
            ))}
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
