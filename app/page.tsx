import Link from "next/link";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";

const metrics = [
  { value: "99.9%", label: "Uptime", note: "Business-critical services" },
  { value: "~800", label: "Concurrent users", note: "Infrastructure supported" },
  { value: "4 / 16", label: "Teams / people", note: "Engineering leadership" },
] as const;

const projects = [
  {
    name: "Nexus",
    stack: "Python · SRE",
    summary: "An evidence-first homelab SRE agent. Typed tools, visible evidence, human approval for risky actions.",
    href: "https://github.com/mfalme0/nexus",
  },
  {
    name: "Kifaru",
    stack: "Rust · PostgreSQL",
    summary: "A mobile-money transfer reliability simulator built around idempotency and the transactional outbox pattern.",
    href: "https://github.com/mfalme0/kifaru",
  },
  {
    name: "Atlas",
    stack: "Go · Distributed systems",
    summary: "An infrastructure graph and consensus engine for mapping state and investigating incidents.",
    href: "https://github.com/mfalme0/atlas",
  },
] as const;

const destinations = [
  { href: "/experience", name: "Experience", description: "Leadership, delivery, and operations" },
  { href: "/homelab", name: "Homelab", description: "Two hosts and documented workloads" },
  { href: "/projects", name: "Projects", description: "Systems and engineering experiments" },
] as const;

export default function Home() {
  return (
    <div className="page-shell home-shell">
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="home-intro" aria-labelledby="home-title">
          <div className="home-intro__copy">
            <p className="eyebrow">Technology operations · Nairobi, Kenya</p>
            <h1 id="home-title">I keep important systems running.</h1>
            <p className="home-intro__summary">
              I’m Joseph Gitau Chege, an engineer and technology leader working across
              backend systems, infrastructure reliability, and fintech.
            </p>
            <div className="action-row">
              <a className="button button-primary" href="mailto:joseph.gitau.c@gmail.com">Contact me</a>
              <Link className="button button-secondary" href="/experience">View experience</Link>
            </div>
          </div>
          <aside className="operating-scale" aria-labelledby="scale-title">
            <h2 id="scale-title">Operating scale</h2>
            {metrics.map((metric) => (
              <div className="scale-row" key={metric.label}>
                <p className="scale-row__value">{metric.value}</p>
                <div>
                  <p className="scale-row__label">{metric.label}</p>
                  <p className="scale-row__note">{metric.note}</p>
                </div>
              </div>
            ))}
          </aside>
        </section>

        <section className="content-section" aria-labelledby="work-title">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 id="work-title">Built, tested, operated.</h2>
            </div>
            <Link className="text-link" href="/projects">All projects</Link>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-row" key={project.name}>
                <div className="project-row__heading">
                  <h3>{project.name}</h3>
                  <p>{project.stack}</p>
                </div>
                <p className="project-row__summary">{project.summary}</p>
                <a className="text-link" href={project.href} target="_blank" rel="noopener noreferrer">
                  Repository <span className="sr-only">for {project.name} (opens in new tab)</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section" aria-labelledby="profile-title">
          <div className="section-heading-row section-heading-row--profile">
            <div>
              <p className="eyebrow">What I work on</p>
              <h2 id="profile-title">From architecture to on-call.</h2>
            </div>
            <p className="section-lede">
              I’m comfortable owning the whole path: people, platform, delivery, and the production issues after launch.
            </p>
          </div>
          <nav className="destination-list" aria-label="Explore portfolio">
            {destinations.map((destination) => (
              <Link className="destination-row" href={destination.href} key={destination.href}>
                <span className="destination-row__name">{destination.name}</span>
                <span className="destination-row__detail">{destination.description}</span>
                <span className="destination-row__arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </nav>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
