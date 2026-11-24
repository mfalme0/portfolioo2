import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMDX } from "@/lib/mdx";
import { MDXContent } from "@/lib/mdx";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

interface CaseStudyPageProps {
  params: { slug: string };
}

const caseStudyMeta: Record<string, { title: string; description: string }> = {
  "school-erp": {
    title: "School ERP — Case Study",
    description: "Full-stack ERP for student records, attendance, finance and communication.",
  },
  atlas: {
    title: "Atlas — Distributed Infrastructure Engine",
    description: "Graph-based infrastructure engine with Raft consensus and chaos engineering.",
  },
  nexus: {
    title: "NEXUS — Autonomous Homelab SRE",
    description: "Evidence-first SRE agent with typed tools and approval workflows.",
  },
};

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const meta = caseStudyMeta[slug];

  if (!meta) return { title: "Case Study" };

  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://gitau.vercel.app"}/work/${slug}` },
  };
}

export async function generateStaticParams() {
  return ["school-erp", "atlas", "nexus"].map((slug) => ({ slug }));
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const mdx = await getMDX(slug, "work");

  if (!mdx) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <Card className="p-8">
            <MDXContent source={mdx.content} />
          </Card>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
