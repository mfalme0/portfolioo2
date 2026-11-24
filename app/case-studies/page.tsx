import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

const caseStudies = [
  {
    slug: "school-erp",
    title: "Full-Stack School ERP",
    tag: "Software Engineering Professional Work",
    summary:
      "Designed and shipped a full-stack ERP end-to-end — from requirements through deployment — consolidating student records, attendance, finance and communication, with notification, messaging and authentication capabilities serving the whole institution.",
  },
  {
    slug: "atlas",
    title: "Atlas — Distributed Infrastructure Engine",
    tag: "Distributed Systems Engineering Project",
    summary:
      "Atlas discovers and models infrastructure as a graph, schedules workloads, replicates state through a from-scratch Raft layer, injects controlled failures, correlates them into incidents and produces advisory AI analysis — running entirely over an in-memory event bus on a single machine, with real-time visualization and algorithmic transparency.",
  },
  {
    slug: "nexus",
    title: "NEXUS — Autonomous Homelab SRE",
    tag: "AI & Operations Engineering Project",
    summary:
      "An evidence-first autonomous SRE agent built around four hard rules — evidence over vibes, allowlisted typed tools, approval enforced outside the model, and explainable reasoning. Investigates incidents the way a careful operator would, verified live against PostgreSQL and Redis.",
  },
  {
    slug: "cs2rgb",
    title: "CS2RGB — Counter-Strike × OpenRGB Lighting",
    tag: "Automation & Hardware Engineering Project",
    summary:
      "A Python service that taps CS2's Game State Integration API and drives OpenRGB directly — lighting reacts to health, flash/smoke/burn status, game phase and round events (bomb, kills, round wins) with secure secret-key authentication and full event logging.",
  },
  {
    slug: "infrastructure",
    title: "On-Premises Infrastructure Build",
    tag: "IT & Infrastructure Personal Infrastructure",
    summary:
      "Specced, built and operated on-premises server and network infrastructure from the ground up — switching, structured cabling, storage and monitoring — that cut internet downtime by 50% and eliminated recurring ISP support calls.",
  },
  {
    slug: "automation",
    title: "Business Automation & Operations",
    tag: "AI & Automation Business Systems",
    summary:
      "Identified where staff time was being burned on repetitive work, then scripted and automated it — reclaiming 15+ hours per week and cutting release errors by 45%.",
  },
  {
    slug: "resu-clean",
    title: "resu-clean — Self-Hosted Resume Toolkit",
    tag: "AI & Career Systems Engineering Project",
    summary:
      "A self-hosted resume toolkit that cleans, ATS-scores and tailors resumes using a verified profile of facts, searches and dedupes jobs from sources, then generates application kits without inventing experience or sending anything automatically.",
  },
  {
    slug: "neo-learn",
    title: "Neo Learn — SMS as a Transport Layer",
    tag: "Distributed Systems Engineering Project",
    summary:
      "A systems experiment in treating SMS and SIM Toolkit as transport mechanisms rather than the application itself — course progress, assessment state and submissions live centrally, and the learner reaches that state through web, mobile, SMS or STK without the learning engine ever knowing which interface was used.",
  },
];

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Evidence, not claims. Selected delivered work — engineering, infrastructure, automation and systems.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">Case Studies</h1>
          <p className="text-body-acid text-color-ink mb-8">
            Evidence, not claims. Selected delivered work — engineering, infrastructure, automation and systems — with the context,
            the method and the measured results.
          </p>
          <div className="grid gap-6 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <Card key={study.slug} className="p-6 flex flex-col gap-4" href={`/case-studies/${study.slug}`}>
                <span className="text-ui-acid text-color-ink text-sm">{study.tag}</span>
                <h3 className="text-ui-acid text-color-ink font-semibold">{study.title}</h3>
                <p className="text-body-acid text-color-ink">{study.summary}</p>
                <span className="mt-auto text-ui-acid text-color-ink">Read case study →</span>
              </Card>
            ))}
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
