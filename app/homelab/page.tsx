import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Homelab",
  description: "Two machines. A lot of services. The infrastructure behind everything else on this site.",
};

const nodes = [
  {
    name: "Potato",
    image: "/images/homelab/potato.png",
    status: "Active",
    services: "24 services",
    hardware: "HP ProDesk 600 G2 MT",
    cpu: "Intel Core i5-6500",
    ram: "32GB DDR4",
    storage: "10TB",
    description:
      "The primary media and automation server. Runs the full *arr stack alongside Jellyfin, photo management, and home automation services — all containerized under CasaOS on Debian 13.",
  },
  {
    name: "Small Potato",
    image: "/images/homelab/small-potato.png",
    status: "Active",
    services: "10 services",
    hardware: "Lenovo ThinkPad X230",
    cpu: "Intel Core i5-3320M",
    ram: "6GB DDR3",
    storage: "500GB SSD",
    description:
      "A low-power secondary node running home automation and camera surveillance. Doubles as a media failover during outages.",
  },
];

export default function HomelabPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">Homelab</h1>
          <p className="text-body-acid text-color-ink mb-8">
            Two machines. A lot of services. The infrastructure behind everything else on this site: a pair of low-power machines
            running media, automation, backups and monitoring around the clock.
          </p>
          <div className="grid gap-4 lg:grid-cols-3 text-center mb-8">
            <div className="card-acid p-6">
              <span className="text-stat-numeral">2</span>
              <p className="text-ui-acid text-color-ink mt-2">Nodes</p>
              <p className="text-xs text-color-ink mt-1">physical machines</p>
            </div>
            <div className="card-acid p-6">
              <span className="text-stat-numeral">34</span>
              <p className="text-ui-acid text-color-ink mt-2">Services</p>
              <p className="text-xs text-color-ink mt-1">32 active · 2 passive</p>
            </div>
            <div className="card-acid p-6">
              <span className="text-stat-numeral">10.5 TB</span>
              <p className="text-ui-acid text-color-ink mt-2">Storage</p>
              <p className="text-xs text-color-ink mt-1">across both nodes</p>
            </div>
          </div>
          <h2 className="text-ui-acid text-color-ink font-semibold mb-4">The rack</h2>
          <p className="text-body-acid text-color-ink mb-6">
            One node carries the media and automation stack. The other keeps the house running and picks up the slack when the power drops.
          </p>
          <div className="grid gap-6 lg:grid-cols-2">
            {nodes.map((node) => (
              <Card key={node.name} className="p-6 flex flex-col gap-4" href={`/homelab/${node.name.toLowerCase().replace(" ", "-")}`}>
                <span className="text-ui-acid text-color-ink font-semibold">{node.status}</span>
                <span className="text-ui-acid text-color-ink text-sm">{node.services}</span>
                <h3 className="text-ui-acid text-color-ink font-semibold">{node.name}</h3>
                <p className="text-body-acid text-color-ink">{node.hardware}</p>
                <p className="text-body-acid text-color-ink">{node.description}</p>
                <div className="mt-auto grid gap-2">
                  <div><span className="text-ui-acid text-color-ink font-semibold">CPU</span>: {node.cpu}</div>
                  <div><span className="text-ui-acid text-color-ink font-semibold">RAM</span>: {node.ram}</div>
                  <div><span className="text-ui-acid text-color-ink font-semibold">Storage</span>: {node.storage}</div>
                </div>
                <span className="mt-auto text-ui-acid text-color-ink">Open node →</span>
              </Card>
            ))}
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
