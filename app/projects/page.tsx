import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { SectionRail, type SectionRailItem } from "../components/console/SectionRail";
import { SectionScrollThumb } from "../components/console/SectionScrollThumb";
import { ConsoleSection } from "../components/console/ConsoleSection";
import { StatBlock } from "../components/console/StatBlock";
import { RogSpecRow } from "../components/rog/RogSpecRow";
import { RogSignal } from "../components/rog/RogSignal";

export const metadata: Metadata = {
  title: "Projects | Joseph Gitau Chege",
  description:
    "Systems, tools, and experiments by Joseph Gitau Chege — focused on reliability, infrastructure, and practical software.",
};

const sections = [
  { id: "intro", label: "Projects" },
  { id: "flagship", label: "Flagship" },
  { id: "more", label: "More" },
  { id: "notes", label: "Notes" },
  { id: "all", label: "GitHub" },
] as const satisfies readonly SectionRailItem[];

const featured = [
  {
    name: "nexus",
    language: "Python",
    description:
      "Evidence-driven AI SRE agent for homelabs. Investigates incidents with typed, permission-gated tools, shows its work, and requires human approval for risky actions.",
    github: "https://github.com/mfalme0/nexus",
  },
  {
    name: "kifaru",
    language: "Rust",
    description:
      "Rust simulation of mobile-money transfer reliability using the transactional outbox pattern.",
    github: "https://github.com/mfalme0/kifaru",
  },
  {
    name: "atlas",
    language: "Go",
    description:
      "Distributed infrastructure intelligence engine with a graph engine, custom Raft consensus, and embedded LLM incident analysis.",
    github: "https://github.com/mfalme0/atlas",
  },
  {
    name: "resu-clean",
    language: "C#",
    description:
      "Self-hosted resume toolkit: clean, ATS-scan, tailor to jobs, search sources, assemble application kits. Local-first, no fabricated facts, never sends email.",
    github: "https://github.com/mfalme0/resu-clean",
  },
  {
    name: "neo-learn",
    language: "Go",
    description:
      "Offline-capable learning platform where SMS and SIM Toolkit are transport layers, not the application.",
    github: "https://github.com/mfalme0/neo-learn",
  },
  {
    name: "homelab",
    language: "Docs",
    description:
      "A two-server homelab for media, home automation, storage, development, and monitoring. Documented as code and README.",
    github: "https://github.com/mfalme0/homelab",
    internal: { href: "/homelab", label: "Read the page" },
  },
] as const;

const more = [
  {
    name: "murmur-frontend",
    language: "TypeScript",
    description: "Frontend for Murmur.",
    github: "https://github.com/mfalme0/murmur-frontend",
    live: "https://murmur-sand.vercel.app",
  },
  {
    name: "dht11-monitor",
    language: "TypeScript",
    description: "DHT11 sensor dashboard for monitoring environment data.",
    github: "https://github.com/mfalme0/dht11-monitor",
  },
  {
    name: "mon-lan",
    language: "Python",
    description: "LAN monitoring tool.",
    github: "https://github.com/mfalme0/mon-lan",
  },
  {
    name: "nuvana-jewelry",
    language: "Vue",
    description: "Botanical jewellery store built with Nuxt 3, Tailwind, and Nitro.",
    github: "https://github.com/mfalme0/nuvana-jewelry",
  },
  {
    name: "takeaway-EAeye",
    language: "C++",
    description: "Ayoayo (Kalah) text-based board game in C++.",
    github: "https://github.com/mfalme0/takeaway-EAeye",
  },
  {
    name: "CS2RGB",
    language: "Python",
    description: "CS2 RGB integration project.",
    github: "https://github.com/mfalme0/CS2RGB",
  },
] as const;

export default function ProjectsPage() {
  return (
    <div className="rog-shell">
      <SiteHeader />
      <SectionRail sections={sections} label="Projects sections" />
      <SectionScrollThumb />

      <main id="main-content" className="rog-main" tabIndex={-1}>
        <section id="intro" className="rog-section rog-section--full" tabIndex={-1}>
          <div className="rog-column">
            <div className="rog-hero-band">
              <p className="rog-kicker">Projects / field notes</p>
              <h1 className="rog-title">Things I’ve built.</h1>
              <p className="rog-sub">
                A selection of systems, tools, and experiments from my GitHub. Focused
                on reliability, infrastructure, and practical software.
              </p>
              <div className="rog-signals">
                <RogSignal variant="cyan">SIGNAL</RogSignal>
              </div>
            </div>
            <div className="rog-proof" aria-label="Projects scale">
              <StatBlock value="3" label="flagship" tone="accent" note="nexus, kifaru, atlas" />
              <StatBlock value="7+" label="more builds" tone="signal" note="See GitHub" />
            </div>
          </div>
        </section>

        <ConsoleSection
          id="flagship"
          label="Flagship"
          kicker="Selected work"
          title="Flagship projects."
          level={2}
          full
        >
          <div className="rog-project-list">
            {featured.map((project, index) => (
              <article key={project.name} className="rog-project">
                <div className="rog-project__head">
                  <div className="rog-project__meta">
                    <span className="rog-project__name">{project.name}</span>
                    <span className="rog-project__lang">{project.language}</span>
                  </div>
                  <div className="rog-project__index">{`0${index + 1}`}</div>
                </div>
                <p className="rog-project__desc">{project.description}</p>
                <div className="rog-project__links">
                  <a
                    className="rog-project__link"
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                  {"internal" in project && project.internal ? (
                    <Link className="rog-project__link" href={project.internal.href}>
                      {project.internal.label}
                    </Link>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </ConsoleSection>

        <ConsoleSection
          id="more"
          label="More"
          kicker="More from GitHub"
          title="More builds."
          level={2}
          full
        >
          <div className="rog-project-list">
            {more.map((project) => (
              <article key={project.name} className="rog-project">
                <div className="rog-project__head">
                  <div className="rog-project__meta">
                    <span className="rog-project__name">{project.name}</span>
                    <span className="rog-project__lang">{project.language}</span>
                  </div>
                </div>
                <p className="rog-project__desc">{project.description}</p>
                <div className="rog-project__links">
                  <a
                    className="rog-project__link"
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                  {"live" in project && project.live ? (
                    <a
                      className="rog-project__link"
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </ConsoleSection>

        <ConsoleSection
          id="notes"
          label="Notes"
          kicker="Engineering notes"
          title="How I build."
          level={2}
          full
        >
          <dl className="rog-spec-list">
            <RogSpecRow
              label="Start with the failure"
              value="kifaru models outbox retries before it draws a happy path."
            />
            <RogSpecRow
              label="Make agents accountable"
              value="nexus shows evidence and asks before it touches anything risky."
            />
            <RogSpecRow
              label="Prefer local-first tools"
              value="resu-clean keeps resumes on disk and never invents facts."
            />
          </dl>
        </ConsoleSection>

        <ConsoleSection
          id="all"
          label="GitHub"
          title="All repositories."
          level={2}
          full
        >
          <div className="rog-contact-card">
            <p className="rog-body">
              Want the full picture?{" "}
              <a href="https://github.com/mfalme0" target="_blank" rel="noopener noreferrer">
                See everything on GitHub
              </a>
              .
            </p>
          </div>
        </ConsoleSection>
      </main>

      <SiteFooter />
    </div>
  );
}
