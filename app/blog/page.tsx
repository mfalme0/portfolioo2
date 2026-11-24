import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

const posts = [
  {
    slug: "zz-cache-probe-temp",
    title: "Cache Probe Temp",
    date: "10 October 2026",
    summary: "Throwaway post used to verify that the blog content cache invalidates when a new file appears.",
    readTime: "1 min read",
  },
  {
    slug: "sony-opened-pandoras-box-playstation-down",
    title: "Sony Opened Pandora's Box",
    date: "9 October 2026",
    summary:
      "The gates of hell weren't opened by pirates. They were opened by engineers with something to prove, tools that keep getting better, and increasingly little patience for corporate control.",
    readTime: "20 min read",
    tag: "PlayStation Reverse Engineering",
  },
  {
    slug: "built-atlas-then-broke-it",
    title: "I Built Atlas, Then Started Breaking It on Purpose",
    date: "6 October 2026",
    summary:
      "What a distributed systems lab taught me about Raft, network partitions, split votes, and the uncomfortable reality of making computers agree with each other.",
    readTime: "9 min read",
    tag: "Distributed Systems Raft",
  },
  {
    slug: "business-central-erp-integration",
    title: "Making Business Central Talk to Our ERP Without Creating a Distributed Mess",
    date: "2 October 2026",
    summary:
      "Integrating two enterprise systems is not about making HTTP requests — it's about handling the moment when one system believes something happened and the other has no idea. Idempotency, failure routing, reconciliation and recovery.",
    readTime: "12 min read",
    tag: "Enterprise Integration APIs",
  },
  {
    slug: "five-things-ive-learned-from-hosting-lan-parties",
    title: "5 Things I've Learned From Hosting LAN Parties",
    date: "1 October 2026",
    summary:
      "Having run LANs in campus hostels, at my own place, and alongside other organisers, these are the five things I keep coming back to when I plan the next one.",
    readTime: "7 min read",
    tag: "LAN Parties Gaming",
  },
  {
    slug: "the-headphones-i-actually-use-every-day",
    title: "The Headphones I Actually Use Every Day",
    date: "30 September 2026",
    summary:
      "Three pairs of headphones, three very different jobs. Why a pair of wired IEMs ends up doing nearly everything at my desk, while a wireless gaming headset and a pair of AirPods each kept one specific job.",
    readTime: "11 min read",
    tag: "Audio Headphones",
  },
  {
    slug: "oh-i-like-immich",
    title: "Oh, I Like Immich",
    date: "28 September 2026",
    summary:
      "A love letter to Immich, the open-source, self-hosted photo and video platform. Why it earned a permanent place in my homelab, and why I keep recommending it.",
    readTime: "9 min read",
    tag: "Self-Hosting Homelab",
  },
  {
    slug: "system-design-pen-and-paper",
    title: "When Your System Design Outgrows Your Head, Get a Pen and Paper",
    date: "25 September 2026",
    summary:
      "Why I close the laptop and draw the system when it gets too complicated to hold in my head — and why distributed systems are a timeline problem wearing a box problem.",
    readTime: "11 min read",
    tag: "System Design Distributed Systems",
  },
  {
    slug: "how-anakin-skywalker-made-me-a-better-engineer",
    title: "How Anakin Skywalker Made Me a Better Software Engineer",
    date: "20 September 2026",
    summary:
      "Anakin taught me to be capable, Vader taught me not to wait for rescue — and both taught me that trust without verification is not engineering.",
    readTime: "8 min read",
    tag: "Software Engineering Mindset",
  },
  {
    slug: "self-hosting-bad-idea",
    title: "Self-Hosting Is a Bad Idea, and I Keep Doing It Anyway",
    date: "13 September 2026",
    summary:
      "A confession about homelabs: 10 TB nobody asked for, RAID that isn't a backup, a laptop consumed by local AI, a Kubernetes cluster for three containers — and why I still do it anyway.",
    readTime: "12 min read",
    tag: "Homelab Self-Hosting",
  },
  {
    slug: "my-sub-is-bigger-than-the-box-his-home-theatre-came-in",
    title: "My Sub Is Bigger Than the Box His Whole Home Theatre Came In",
    date: "10 August 2026",
    summary:
      "A 12 inch sub, two random speakers and a 1,500 bob Chinese amp went blow for blow with a brand new Sony home theatre.",
    readTime: "3 min read",
    tag: "Audio DIY",
  },
];

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes from the work. Build logs, post-mortems, and the reasoning behind decisions.",
};

export default function BlogPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">Blog</h1>
          <p className="text-body-acid text-color-ink mb-8">
            Notes from the work. The longer version: build logs, post-mortems, and the reasoning behind decisions that are too
            detailed for a guide. Written by someone who operates these systems daily.
          </p>
          <div className="grid gap-6 lg:grid-cols-3">
            {posts.map((post) => (
              <Card key={post.slug} className="p-6 flex flex-col gap-4" href={`/blog/${post.slug}`}>
                <span className="text-ui-acid text-color-ink text-sm">{post.tag || ""}</span>
                <h3 className="text-ui-acid text-color-ink font-semibold">{post.title}</h3>
                <p className="text-body-acid text-color-ink">{post.summary}</p>
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-ui-acid text-color-ink">{post.date}</span>
                  <span className="text-xs text-color-ink">{post.readTime}</span>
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
