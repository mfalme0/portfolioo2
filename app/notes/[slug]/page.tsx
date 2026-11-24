import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";

const notes: Record<string, { title: string; summary: string; date: string }> = {
  "pc-build-guide-1": {
    title: "Building a Silent Workstation",
    summary: "Picking parts, thermals, and the quiet build that actually stays up under load.",
    date: "Nov 2026",
  },
  "pc-build-guide-2": {
    title: "Cable Management That Breathes",
    summary: "Airflow-first cable routing for a desk that looks as good as it performs.",
    date: "Oct 2026",
  },
  "pc-build-guide-3": {
    title: "Undervolting for Stability",
    summary: "Lower temps, lower noise, same performance — stability first.",
    date: "Sep 2026",
  },
};

interface NotePageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: NotePageProps): Promise<Metadata> {
  const note = notes[params.slug];
  if (!note) return { title: "Note" };
  return {
    title: note.title,
    description: note.summary,
  };
}

export async function generateStaticParams() {
  return Object.keys(notes).map((slug) => ({ slug }));
}

export default function NotePage({ params }: NotePageProps) {
  const note = notes[params.slug];
  if (!note) notFound();

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <Card className="p-6">
            <Tag>PC building</Tag>
            <h1 className="text-page-title text-color-ink mb-4">{note.title}</h1>
            <p className="text-body-acid text-color-ink mb-6">{note.summary}</p>
            <span className="text-ui-acid text-color-ink">{note.date}</span>
          </Card>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
