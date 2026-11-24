import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

const guides = [
  {
    slug: "gaming-pc-buying-guide-kenya",
    title: "Gaming PC Buying Guide for Kenya — 2026",
    cluster: "PC Building",
    readTime: "8 min read",
    summary:
      "How to buy a gaming PC in Kenya without overpaying: where parts prices come from, which components actually matter at 1080p, 1440p and 4K, and how to budget in KSh.",
  },
  {
    slug: "how-much-ram-do-you-need",
    title: "How Much RAM Do You Need? (Gaming, Programming, Editing)",
    cluster: "PC Building",
    readTime: "6 min read",
    summary:
      "A practical RAM buying guide: how much memory you actually need for modern gaming, software development, virtual machines and AI workloads — and when 32GB or 64GB is worth it.",
  },
  {
    slug: "how-to-choose-a-psu",
    title: "How to Choose a Power Supply (PSU) for Your PC",
    cluster: "PC Building",
    readTime: "6 min read",
    summary:
      "The PSU is the most ignored and most expensive-to-fail part of a PC. A practical guide to wattage, headroom, 80 PLUS ratings and brand trust when selecting a power supply.",
  },
  {
    slug: "pc-upgrade-guide",
    title: "PC Upgrade Guide: What to Upgrade First",
    cluster: "PC Building",
    readTime: "7 min read",
    summary:
      "The order that gives the biggest real-world gains: SSDs, RAM, GPUs and CPUs — with the diagnostic questions to ask before spending on the wrong part.",
  },
  {
    slug: "it-audit-guide",
    title: "What an IT Infrastructure Audit Actually Covers",
    cluster: "IT Infrastructure",
    readTime: "6 min read",
    summary:
      "What a serious IT audit checks — backups, networking, security, access control, monitoring and downtime risk — and what you should receive afterward.",
  },
  {
    slug: "when-should-a-business-build-an-erp",
    title: "When Should Your Business Build an ERP?",
    cluster: "Software Engineering",
    readTime: "7 min read",
    summary:
      "How to know your spreadsheets and disconnected tools have become the bottleneck — and when a custom business system starts paying for itself.",
  },
  {
    slug: "where-to-start-with-business-automation",
    title: "Where to Start With Business Automation",
    cluster: "AI & Automation",
    readTime: "6 min read",
    summary:
      "A practical method for finding automation that pays: pick a bounded, repetitive process, measure the hours it eats, and automate it — not everything at once.",
  },
  {
    slug: "does-my-business-need-docker",
    title: "Should My Business Use Docker? (A Practical Check)",
    cluster: "IT Infrastructure",
    readTime: "6 min read",
    summary:
      "What containers actually solve for a small or mid-size business — repeatable deployments, clean environments, testable recovery — and when they're not worth the complexity.",
  },
];

const clusters = [
  { name: "PC Building", count: "4 guides" },
  { name: "IT Infrastructure", count: "2 guides" },
  { name: "Software Engineering", count: "1 guide" },
  { name: "AI & Automation", count: "1 guide" },
];

export const metadata: Metadata = {
  title: "Guides",
  description: "Practical answers, from experience. Written by someone who operates these systems every day.",
};

export default function GuidesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">Guides</h1>
          <p className="text-body-acid text-color-ink mb-8">
            Practical answers, from experience. Written by someone who operates these systems every day — PCs, infrastructure,
            software and automation. No fluff, no sponsored recommendations.
          </p>
          <div className="grid gap-4 lg:grid-cols-4 mb-8">
            {clusters.map((cluster) => (
              <Card key={cluster.name} className="p-6 flex flex-col gap-3" href={`/guides?cluster=${cluster.name}`}>
                <span className="text-ui-acid text-color-ink text-sm">{cluster.count}</span>
                <h3 className="text-ui-acid text-color-ink font-semibold">{cluster.name}</h3>
              </Card>
            ))}
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {guides.map((guide) => (
              <Card key={guide.slug} className="p-6 flex flex-col gap-4" href={`/guides/${guide.slug}`}>
                <span className="text-ui-acid text-color-ink text-sm">{guide.cluster}</span>
                <h3 className="text-ui-acid text-color-ink font-semibold">{guide.title}</h3>
                <p className="text-body-acid text-color-ink">{guide.summary}</p>
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-ui-acid text-color-ink">{guide.readTime}</span>
                  <span className="text-xs text-color-ink">Read guide →</span>
                </div>
              </Card>
            ))}
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
