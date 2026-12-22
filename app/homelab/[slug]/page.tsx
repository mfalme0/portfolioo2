import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { SectionReveal } from "../../components/motion/SectionReveal";
import { ServerPulse } from "../../components/motion/ServerPulse";
import { SectionRail, type SectionRailItem } from "../../components/console/SectionRail";
import { SectionScrollThumb } from "../../components/console/SectionScrollThumb";

import { ConsoleSection } from "../../components/console/ConsoleSection";
import { StatBlock } from "../../components/console/StatBlock";
import { SpecRow } from "../../components/console/SpecRow";
import { serviceIcon } from "../data";
import { getHomelabServer, homelabServers } from "../data";

type Props = { params: Promise<{ slug: string }> };

const sections = [
  { id: "intro", label: "Node" },
  { id: "specs", label: "Specs" },
  { id: "runs", label: "Workloads" },
  { id: "exposed", label: "Network" },
  { id: "notes", label: "Notes" },
] as const satisfies readonly SectionRailItem[];

export function generateStaticParams() {
  return homelabServers.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const server = getHomelabServer(slug);
  if (!server) return { title: "Server not found | Joseph Gitau Chege" };
  return {
    title: `${server.name} | Homelab | Joseph Gitau Chege`,
    description: `${server.name} — ${server.role}. ${server.summary}`,
  };
}

export default async function HomelabServerPage({ params }: Props) {
  const { slug } = await params;
  const server = getHomelabServer(slug);
  if (!server) notFound();

  const other = homelabServers.find((s) => s.slug !== server.slug);

  return (
    <div className="console-shell">
      <SiteHeader />
      <SectionRail sections={sections} label="Homelab sections" />
      <SectionScrollThumb />

      <main id="main-content" className="console-main" tabIndex={-1}>
        <SectionReveal>
          <ConsoleSection
            id="intro"
            label="Node"
            level={1}
            kicker={
              <>
                <Link href="/homelab" className="crumb-link">
                  Homelab
                </Link>{" "}
                / {server.subtitle}
              </>
            }
            title={server.name}
          >
            <div className="case-file" data-case={server.slug}>
              <p>{server.summary}</p>
              <div
                className="stat-grid"
                style={{
                  display: "grid",
                  gap: "1rem",
                  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                  marginTop: "1rem",
                }}
              >
                <StatBlock value={server.ram} label="RAM" note="memory" />
                <StatBlock
                  value={server.storage}
                  label="storage"
                  note="disk capacity"
                  tone="signal"
                />
              </div>
              <div className="hero-actions" style={{ marginTop: "1rem" }}>
                <Link className="btn btn-secondary" href="/homelab">
                  Back to homelab
                </Link>
                {other ? (
                  <Link className="btn btn-secondary" href={`/homelab/${other.slug}`}>
                    View {other.name}
                  </Link>
                ) : null}
                <a
                  className="btn btn-secondary"
                  href="https://github.com/mfalme0/homelab"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Full repo
                </a>
              </div>
            </div>
          </ConsoleSection>
        </SectionReveal>

        <SectionReveal delayMs={80}>
          <ConsoleSection
            id="specs"
            label="Specs"
            kicker="Specs"
            title="Hardware & role"
          >
            <div className="grid-2">
              <figure className="card photo-card case-file" data-case="node-photo">
                <Image
                  src={server.image.src}
                  alt={server.image.alt}
                  width={server.image.width}
                  height={server.image.height}
                  sizes="(max-width: 700px) 100vw, 50vw"
                  style={{ height: "auto" }}
                />
                <figcaption>
                  {server.name} — {server.subtitle.toLowerCase()}
                </figcaption>
              </figure>
              <div className="card content-card case-file" data-case="node-specs">
                <div className="status-rail" aria-hidden="true" />
                <ul className="list-plain spec-list">
                  <li>
                    <span className="spec-label">OS</span>
                    <span>{server.os}</span>
                  </li>
                  <li>
                    <span className="spec-label">CPU</span>
                    <span>{server.cpu}</span>
                  </li>
                  <li>
                    <span className="spec-label">RAM</span>
                    <span>{server.ram}</span>
                  </li>
                  <li>
                    <span className="spec-label">Storage</span>
                    <span>{server.storage}</span>
                  </li>
                  <li>
                    <span className="spec-label">Role</span>
                    <span>{server.role}</span>
                  </li>
                </ul>
                <ServerPulse
                  services={server.pulseServices}
                  title={`${server.name.toUpperCase()} · SERVICE SNAPSHOT`}
                />
              </div>
            </div>
          </ConsoleSection>
        </SectionReveal>

        <SectionReveal delayMs={120}>
          <ConsoleSection
            id="runs"
            label="Workloads"
            kicker="Workloads"
            title="What it runs"
          >
            <div className="grid-2">
              {server.groups.map((group) => (
                <article className="card content-card" key={group.title}>
                  <h3>{group.title}</h3>
                  <p style={{ marginTop: "0.55rem", color: "var(--text-muted)" }}>
                    {group.description}
                  </p>
                  <div className="service-icon-strip">
                    {group.services.map((service) => (
                      <span className="service-icon" key={service} title={service}>
                        <Image
                          src={serviceIcon(service)}
                          alt=""
                          width={22}
                          height={22}
                          unoptimized
                        />
                        {service}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </ConsoleSection>
        </SectionReveal>

        <SectionReveal delayMs={160}>
          <ConsoleSection
            id="exposed"
            label="Network"
            kicker="Network"
            title="Exposed services (snapshot)"
          >
            <div className="card content-card case-file" data-case="ports">
              <ul className="list-plain">
                {server.exposed.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="note" style={{ marginTop: "1rem" }}>
                Port allocations are a snapshot from the homelab README — verify
                against <code>docker ps</code> for live state.{" "}
                <a
                  href="https://github.com/mfalme0/homelab"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  See full inventory
                </a>
                .
              </p>
            </div>
          </ConsoleSection>
        </SectionReveal>

        <SectionReveal delayMs={200}>
          <ConsoleSection
            id="notes"
            label="Notes"
            kicker="Runbook notes"
            title="Operating this node."
          >
            <dl className="card content-card">
              <SpecRow
                label="Snapshot, not telemetry"
                value="Ports and service lists come from the repo README; verify with docker ps."
              />
              <SpecRow
                label="Redundancy has a job"
                value="The secondary node exists so failures stay boring."
              />
              <SpecRow
                label="Keep the mesh private"
                value="Tailscale is the front door; exposed services are deliberate exceptions."
              />
            </dl>
          </ConsoleSection>
        </SectionReveal>
      </main>

      <SiteFooter />
    </div>
  );
}
