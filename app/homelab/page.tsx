import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { ServerPulse } from "../components/motion/ServerPulse";
import { SectionRail, type SectionRailItem } from "../components/console/SectionRail";
import { SectionScrollThumb } from "../components/console/SectionScrollThumb";
import { ConsoleSection } from "../components/console/ConsoleSection";
import { RogSpecRow } from "../components/rog/RogSpecRow";
import { RogSignal } from "../components/rog/RogSignal";
import { homelabServers, serviceIcon } from "./data";

export const metadata: Metadata = {
  title: "Homelab | Joseph Gitau Chege",
  description:
    "A two-server homelab for media, home automation, storage, development, and monitoring.",
};

const sections = [
  { id: "intro", label: "Overview" },
  { id: "servers", label: "Servers" },
  { id: "hardware", label: "Hardware" },
  { id: "network", label: "Network" },
  { id: "services", label: "Services" },
  { id: "flow", label: "Flow" },
  { id: "notes", label: "Notes" },
  { id: "source", label: "Source" },
] as const satisfies readonly SectionRailItem[];

const hardwareRows = [
  { label: "OS", potato: "Debian", diet: "diepti" },
  { label: "CPU", potato: "Intel i5-6500", diet: "Intel i5-3320M" },
  { label: "RAM", potato: "16 GB", diet: "6 GB" },
  { label: "Storage", potato: "15 TB", diet: "500 GB" },
  {
    label: "Role",
    potato: "Primary: media and applications",
    diet: "Secondary: IoT and redundancy",
  },
] as const;

const serviceGroups = [
  {
    title: "Media & downloads",
    description:
      "Plex, Jellyfin, Jellyseerr, Tautulli, Navidrome, SwingMusic, Feishin, Music Assistant. Radarr, Sonarr, Lidarr, Prowlarr, qBittorrent, PyLoad.",
    services: [
      "plex", "jellyfin", "jellyseerr", "tautulli", "navidrome", "swingmusic",
      "feishin", "music-assistant", "radarr", "sonarr", "lidarr", "prowlarr",
      "qbittorrent", "pyload",
    ],
  },
  {
    title: "Automation & IoT",
    description:
      "Home Assistant, ESPHome, Mosquitto (MQTT), DHT11 sensor dashboard.",
    services: ["home-assistant", "esphome", "mosquitto", "dht11", "n8n"],
  },
  {
    title: "Infrastructure & monitoring",
    description:
      "Portainer, Dozzle, Beszel, Scrutiny, Peanut (UPS), Docker Socket Proxy, OpenSpeedTest/MySpeed, Tailscale.",
    services: [
      "portainer", "dozzle", "beszel", "scrutiny", "peanut", "nut",
      "tailscale", "docker", "cloudflared",
    ],
  },
  {
    title: "Apps & development",
    description:
      "Gitea (+ Actions runner), n8n, Nextcloud, Immich, Actual Budget, HomeBox, Crafty, jobboard stack, local agents.",
    services: ["gitea", "nextcloud", "immich", "actual-budget", "homebox", "crafty", "postgres", "redis"],
  },
] as const;

const dataFlows = [
  "Plex → Tautulli for monitoring; Jellyfin → Jellyseerr for requests.",
  "Music services (SwingMusic, Navidrome, Feishin) → PyLoad for acquisition.",
  "Scrutiny → Beszel for system health integration.",
  "qBittorrent ↔ Peanut for UPS-aware downloads.",
  "ESPHome ↔ Home Assistant (dietpotato) for sensor data.",
  "Immich (super potato) ↔ File Browser (dietpotato) for photo access.",
] as const;

export default function HomelabPage() {
  return (
    <div className="rog-shell">
      <SiteHeader />
      <SectionRail sections={sections} label="Homelab sections" />
      <SectionScrollThumb />

      <main id="main-content" className="rog-main" tabIndex={-1}>
        <section id="intro" className="rog-section rog-section--full" tabIndex={-1}>
          <div className="rog-column">
            <div className="rog-hero-band">
              <p className="rog-kicker">Homelab</p>
              <h1 className="rog-title">Two servers. Real workloads.</h1>
              <p className="rog-sub">
                A two-server homelab for media, home automation, storage, development,
                and monitoring. Split between super potato (primary) and dietpotato
                (secondary/redundancy).
              </p>
              <div className="rog-signals">
                <RogSignal variant="cyan">2 nodes</RogSignal>
                <RogSignal variant="lime">15 TB</RogSignal>
                <RogSignal variant="red">40+ services</RogSignal>
              </div>
            </div>
          </div>
        </section>

        <ConsoleSection
          id="servers"
          label="Servers"
          kicker="The machines"
          title="Pick a server."
          level={2}
          full
        >
          <div className="rog-grid rog-grid--2">
            {[
              {
                href: "/homelab/super-potato",
                title: "super potato",
                note: "Primary / media and applications / 16 GB / 15 TB",
              },
              {
                href: "/homelab/dietpotato",
                title: "dietpotato",
                note: "Secondary / IoT, automation and redundancy / 6 GB / 500 GB",
              },
            ].map((server) => (
              <Link key={server.href} className="rog-gateway" href={server.href}>
                <div className="rog-gateway__body">
                  <h3 className="rog-gateway__title">{server.title}</h3>
                  <p className="rog-gateway__desc">{server.note}</p>
                </div>
                <span className="rog-gateway__cta">Open server page</span>
              </Link>
            ))}
          </div>
        </ConsoleSection>

        <ConsoleSection
          id="hardware"
          label="Hardware"
          kicker="At a glance"
          title="Hardware."
          level={2}
          full
        >
          <div className="rog-spec-table-wrap">
            <table className="rog-spec-table">
              <thead>
                <tr>
                  <th scope="col" className="rog-spec-table__label">Spec</th>
                  <th scope="col">super potato</th>
                  <th scope="col">dietpotato</th>
                </tr>
              </thead>
              <tbody>
                {hardwareRows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="rog-spec-table__row-label">{row.label}</th>
                    <td className="rog-spec-table__cell">{row.potato}</td>
                    <td className="rog-spec-table__cell">{row.diet}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rog-photo-grid">
            <figure className="rog-photo-card">
              <Image
                src="/images/potato.png"
                alt="Super potato tower server"
                width={500}
                height={500}
                sizes="(max-width: 700px) 100vw, 50vw"
                style={{ height: "auto" }}
              />
              <figcaption className="rog-photo__caption">Super potato — primary server</figcaption>
            </figure>
            <figure className="rog-photo-card">
              <Image
                src="/images/small-potato.png"
                alt="Dietpotato laptop server"
                width={690}
                height={362}
                sizes="(max-width: 700px) 100vw, 50vw"
                style={{ height: "auto" }}
              />
              <figcaption className="rog-photo__caption">Dietpotato — secondary server</figcaption>
            </figure>
          </div>
        </ConsoleSection>

        <ConsoleSection
          id="network"
          label="Network"
          kicker="Network at a glance"
          title="Network."
          level={2}
          full
        >
          <div className="rog-flow-list">
            <ul className="rog-flow-list__items">
              <li>
                <strong>Tailscale VPN mesh</strong> joins both hosts for secure internal
                access.
              </li>
              <li>
                <strong>Super potato exposed services</strong> include Gitea
                (2222/3008), Immich (2283), media apps (Plex/Jellyfin stack),
                monitoring (Beszel/Dozzle/Scrutiny), automation (n8n/Mosquitto), and
                more.
              </li>
              <li>
                <strong>Dietpotato exposed services</strong> include Home Assistant
                ecosystem support, Jellyfin, *arr stack, File Browser, Portainer agent,
                Dozzle, and Tailscale.
              </li>
            </ul>
            <p className="rog-note">
              Port allocations are a snapshot from the repo README — check{" "}
              <code>docker ps</code> for live state.
            </p>
            <ServerPulse
              services={homelabServers[0].pulseServices.slice(0, 12)}
              title="LAB NETWORK · SERVICE SNAPSHOT"
            />
          </div>
        </ConsoleSection>

        <ConsoleSection
          id="services"
          label="Services"
          kicker="Service groups"
          title="What runs."
          level={2}
          full
        >
          <div className="rog-service-groups">
            {serviceGroups.map((group) => (
              <article key={group.title} className="rog-service-group">
                <h3 className="rog-service-group__title">{group.title}</h3>
                <p className="rog-service-group__desc">{group.description}</p>
                <div className="rog-service-icons">
                  {group.services.map((service) => (
                    <span key={service} className="rog-service-icon">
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

        <ConsoleSection
          id="flow"
          label="Flow"
          kicker="Data flow"
          title="How it connects."
          level={2}
          full
        >
          <ul className="rog-flow-list__items">
            {dataFlows.map((flow) => (
              <li key={flow}>{flow}</li>
            ))}
          </ul>
        </ConsoleSection>

        <ConsoleSection
          id="notes"
          label="Notes"
          kicker="Design decisions"
          title="Why it looks like this."
          level={2}
          full
        >
          <dl className="rog-spec-list">
            <RogSpecRow
              label="Two nodes, clear roles"
              value="Primary carries media and apps; secondary handles IoT and redundancy."
            />
            <RogSpecRow
              label="Documented as code"
              value="README is the source of truth for ports, services, and wiring."
            />
            <RogSpecRow
              label="Private by default"
              value="Tailscale mesh first; exposure only where it earns its place."
            />
          </dl>
        </ConsoleSection>

        <ConsoleSection
          id="source"
          label="Source"
          kicker="Source"
          title="The full picture."
          level={2}
          full
        >
          <div className="rog-contact-card">
            <p className="rog-body">
              This page is a summary of my homelab repo. The full service inventory,
              ports, and architecture notes live in the README.
            </p>
            <p className="rog-body">
              <a
                className="rog-body__link"
                href="https://github.com/mfalme0/homelab"
                target="_blank"
                rel="noopener noreferrer"
              >
                View the homelab repo on GitHub
              </a>
            </p>
          </div>
        </ConsoleSection>
      </main>

      <SiteFooter />
    </div>
  );
}
