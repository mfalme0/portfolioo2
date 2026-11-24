import type { Metadata } from "next";
import React from "react";
import { notFound } from "next/navigation";
import { getGuide, guides, Guide } from "@/lib/guides";
import { siteConfig, whatsappLink } from "@/lib/site-config";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";

export async function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) return { title: "Guide" };
  return {
    title: guide.title,
    description: guide.description,
  };
}

interface BlockProps {
  block: Guide["blocks"][0];
}

function renderBlock({ block }: BlockProps) {
  switch (block.type) {
    case "p":
      return <p className="text-body-acid text-color-ink mb-4">{block.text}</p>;
    case "h2":
      return <h2 id={block.id} className="text-ui-acid text-color-ink font-semibold mt-8 mb-4">{block.text}</h2>;
    case "list":
      return (
        <ul className={`${block.ordered ? "list-decimal" : "list-disc"} list-inside text-body-acid text-color-ink space-y-2 mb-4`}>
          {block.items.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      );
    case "table":
      return (
        <div className="overflow-x-auto mb-4">
          <table className="w-full border-collapse text-body-acid text-color-ink">
            <thead>
              <tr className="border-b-4 border-color-ink">
                {block.head.map((h, i) => <th key={i} className="text-left pb-2 text-ui-acid text-color-ink font-semibold">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i} className="border-b-2 border-color-ink">
                  {row.map((cell, j) => <td key={j} className="py-2">{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "callout":
      return (
        <Card className="p-4 border-color-mag mb-4">
          {block.title && <h3 className="text-ui-acid text-color-mag font-semibold mb-2">{block.title}</h3>}
          <p className="text-body-acid text-color-ink">{block.text}</p>
        </Card>
      );
    default:
      return null;
  }
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) notFound();

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <article className="max-w-3xl mx-auto">
            <Tag>{guide.cluster}</Tag>
            <h1 className="text-page-title text-color-ink mb-4">{guide.title}</h1>
            <p className="text-ui-acid text-color-ink mb-6">{guide.description}</p>
            <div className="flex items-center gap-4 text-ui-acid text-color-ink mb-8">
              <time dateTime={guide.datePublished}>{guide.readingTime}</time>
              <span>·</span>
              <span>{guide.tags.join(", ")}</span>
            </div>

            <div className="prose prose-acid max-w-none">
              {guide.blocks.map((block, i) => <React.Fragment key={i}>{renderBlock({ block })}</React.Fragment>)}
            </div>

            <Card className="p-4 mb-8">
              <h3 className="text-ui-acid text-color-ink font-semibold mb-2">{guide.cta.title}</h3>
              <p className="text-body-acid text-color-ink mb-4">{guide.cta.text}</p>
              <a href={guide.cta.href} className="btn-acid btn-hot-acid">{guide.cta.label}</a>
            </Card>

            <div className="mt-8 pt-8 border-t-4 border-color-ink">
              <h3 className="text-ui-acid text-color-ink font-semibold mb-4">Related Guides</h3>
              <div className="flex flex-wrap gap-2">
                {guide.related.map((relatedSlug) => {
                  const related = guides.find((g) => g.slug === relatedSlug);
                  return related ? (
                    <a key={related.slug} href={`/guides/${related.slug}`} className="tag-acid mb-0">
                      {related.title}
                    </a>
                  ) : null;
                })}
              </div>
            </div>
          </article>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
