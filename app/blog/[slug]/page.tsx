import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost, getPostSlugs } from "@/lib/blog";
import { siteConfig, whatsappLink } from "@/lib/site-config";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { MDXContent } from "@/lib/mdx";

export async function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Blog Post" };
  return {
    title: post.title,
    description: post.description,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const mdx = await import(`@/content/blog/${slug}.mdx`);

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <article className="max-w-3xl mx-auto">
            <Tag>{post.tags[0] || "Blog"}</Tag>
            <h1 className="text-page-title text-color-ink mb-4">{post.title}</h1>
            <p className="text-ui-acid text-color-ink mb-6">{post.description}</p>
            <div className="flex items-center gap-4 text-ui-acid text-color-ink mb-8">
              <time dateTime={post.datePublished}>{post.readingTime}</time>
              <span>·</span>
              <span>{post.tags.slice(1).join(", ")}</span>
            </div>
            <div className="prose prose-acid max-w-none">
              <mdx.default />
            </div>
            <div className="mt-12 pt-8 border-t-4 border-color-ink">
              <div className="flex flex-wrap gap-4">
                <a href="/contact" className="btn-acid btn-hot-acid">
                  Ask a Question
                </a>
                <a
                  href={whatsappLink(`Hi Joseph, I read "${post.title}" and would like to ask a question.`)}
                  className="btn-acid btn-fill-acid"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </article>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}