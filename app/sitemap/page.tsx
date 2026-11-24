import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Sitemap — Every Page on This Site",
  description:
    "A complete, human-readable index of every page on the site: services, PC building, blog posts, guides, case studies, tools and the home lab.",
};

export default function SitemapPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">Sitemap</h1>
          <p className="text-body-acid text-color-ink mb-8">
            A complete index of every page on this site, grouped by what they&rsquo;re for. The machine-readable version lives at /sitemap.xml.
          </p>
          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="p-6 flex flex-col gap-4">
              <h3 className="text-ui-acid text-color-ink font-semibold">Core</h3>
              <ul className="list-disc list-inside text-body-acid text-color-ink space-y-2">
                <li>Home</li>
                <li>Résumé</li>
                <li>About</li>
                <li>Hire me</li>
                <li>Work with me</li>
                <li>Projects</li>
                <li>Contact</li>
              </ul>
            </Card>
            <Card className="p-6 flex flex-col gap-4">
              <h3 className="text-ui-acid text-color-ink font-semibold">Services</h3>
              <ul className="list-disc list-inside text-body-acid text-color-ink space-y-2">
                <li>IT &amp; Infrastructure</li>
                <li>Software Engineering</li>
                <li>AI &amp; Automation</li>
                <li>Technical Leadership</li>
                <li>Custom PC Building</li>
              </ul>
            </Card>
            <Card className="p-6 flex flex-col gap-4">
              <h3 className="text-ui-acid text-color-ink font-semibold">Resources</h3>
              <ul className="list-disc list-inside text-body-acid text-color-ink space-y-2">
                <li>Setup</li>
                <li>Homelab</li>
                <li>Blog</li>
                <li>Guides</li>
                <li>Case Studies</li>
              </ul>
            </Card>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <a href="/sitemap.xml" className="text-ui-acid text-color-ink underline-offset-4">
              sitemap.xml
            </a>
            <a href="/blog/feed.xml" className="text-ui-acid text-color-ink underline-offset-4">
              blog RSS feed
            </a>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
