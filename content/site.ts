import { resume } from "@/content/resume";

export const site = {
  name: resume.identity.name,
  wordmark: "Mfalme·0",
  location: "Nairobi",
  tagline: "Build · Ship · Scale",
  headline: "Systems that stay up.",
  intro: resume.identity.intro,
  stats: {
    uptime: { label: "Uptime", value: 99.9, unit: "%" },
    teamsLed: { label: "Teams led", value: 4, max: 4 },
    cloudCut: { label: "Cloud cost cut", value: 20, unit: "%", sign: "-" },
    deployErrors: { label: "Deploy errors", value: 45, unit: "%", sign: "-" },
  },
  loadout: ["C#", "Java", "Go", "Node.js", "Azure", "Kubernetes", "Docker", "CI/CD"],
  projects: [
    {
      slug: "school-erp",
      n: "01",
      title: "School ERP",
      summary:
        "Full-stack ERP shipped end to end, consolidating student records, attendance, finance and communication for a whole institution.",
      tag: "PROFESSIONAL",
    },
    {
      slug: "atlas",
      n: "02",
      title: "Atlas — Distributed Infrastructure Engine",
      summary:
        "Models infrastructure as a graph, replicates state through a from-scratch Raft layer, injects failures and correlates them into incidents.",
      tag: "ENGINEERING",
    },
    {
      slug: "nexus",
      n: "03",
      title: "NEXUS — Autonomous Homelab SRE",
      summary:
        "Evidence-first SRE agent with allowlisted typed tools and approvals enforced outside the model.",
      tag: "AI & OPS",
    },
  ],
} as const;

export type SiteConfig = typeof site;