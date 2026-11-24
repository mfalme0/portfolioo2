import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getHomelabItem, homelabItems, getRelatedHomelabItems, HomelabItem, HomelabService } from "@/lib/homelab-data";
import { siteConfig, whatsappLink } from "@/lib/site-config";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";

export async function generateStaticParams() {
  return homelabItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = homelabItems.find((i) => i.slug === slug);
  if (!item) return { title: "Homelab" };
  return {
    title: `${item.name} — Homelab`,
    description: item.description,
  };
}

function SpecIcon({ icon, label, value, tag }: { icon: string; label: string; value: string; tag?: string }) {
  const icons: Record<string, React.ReactNode> = {
    cpu: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4a2 2 0 012-2h4a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"/><rect x="14" y="14" width="4" height="4" rx="1"/><rect x="6" y="14" width="4" height="4" rx="1"/></svg>,
    ram: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><rect x="2" y="6" width="20" height="12" rx="2"/><rect x="6" y="8" width="12" height="8" rx="1"/></svg>,
    storage: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>,
    os: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>,
    docker: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
    model: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>,
  };
  const Icon = icons[icon] || icons.model;
  return (
    <div className="flex items-center gap-2 text-body-acid text-color-ink">
      <span className="text-color-mag">{Icon}</span>
      <span className="text-ui-acid text-color-ink font-semibold">{label}</span>
      <span>{value}</span>
      {tag && <span className="text-xs text-color-mag">[{tag}]</span>}
    </div>
  );
}

function ServiceRow({ service }: { service: HomelabService }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-color-panel-line">
      <div className="flex items-center gap-3">
        {service.icon && <img src={service.icon} alt="" className="w-6 h-6" />}
        <div>
          <div className="text-ui-acid text-color-ink font-semibold">{service.name}</div>
          {service.description && <div className="text-body-acid text-color-ink text-sm">{service.description}</div>}
        </div>
      </div>
      <div className="text-right text-body-acid text-color-ink">
        {service.port && <div>Port: {service.port}</div>}
        <div className="text-xs capitalize">{service.status}</div>
      </div>
    </div>
  );
}

export default async function HomelabNodePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = homelabItems.find((i) => i.slug === slug);
  if (!item) notFound();

  const related = getRelatedHomelabItems(item);

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <article className="max-w-3xl mx-auto">
            <Tag>{item.category} · {item.status}</Tag>
            <h1 className="text-page-title text-color-ink mb-2">{item.name}</h1>
            <p className="text-ui-acid text-color-ink mb-6">{item.subtitle}</p>
            <p className="text-body-acid text-color-ink mb-8">{item.description}</p>

            <div className="grid gap-4 md:grid-cols-2 mb-8">
              {item.specs.map((spec) => (
                <Card key={spec.label} className="p-4">
                  <SpecIcon icon={spec.icon} label={spec.label} value={spec.value} tag={spec.tag} />
                </Card>
              ))}
            </div>

            <div className="prose prose-acid max-w-none mb-8">
              <h2 className="text-ui-acid text-color-ink font-semibold mb-4">Story</h2>
              <p className="text-body-acid text-color-ink">{item.story}</p>
            </div>

            <div className="mb-8">
              <h2 className="text-ui-acid text-color-ink font-semibold mb-4">Services ({item.services.length})</h2>
              <div className="card-acid p-4">
                {item.services.map((service) => <ServiceRow key={service.name} service={service} />)}
              </div>
            </div>

            {item.ups && (
              <div className="mb-8">
                <h2 className="text-ui-acid text-color-ink font-semibold mb-4">UPS</h2>
                <Card className="p-4">
                  <p className="text-body-acid text-color-ink">{item.ups.summary}</p>
                  <a href={item.ups.gearUrl} className="btn-acid btn-outline-acid mt-4 inline-block">View UPS Details</a>
                </Card>
              </div>
            )}

            {item.purchaseYear && (
              <div className="mb-8">
                <h2 className="text-ui-acid text-color-ink font-semibold mb-4">Purchase Info</h2>
                <div className="grid gap-2 text-body-acid text-color-ink">
                  <div>Year: {item.purchaseYear}</div>
                  {item.price && <div>Price: {item.price}</div>}
                </div>
              </div>
            )}

            {related.length > 0 && (
              <div className="mb-8">
                <h2 className="text-ui-acid text-color-ink font-semibold mb-4">Related Nodes</h2>
                <div className="grid gap-4 md:grid-cols-2">
                  {related.map((r) => (
                    <Card key={r.slug} className="p-4" href={`/homelab/${r.slug}`}>
                      <h3 className="text-ui-acid text-color-ink font-semibold">{r.name}</h3>
                      <p className="text-body-acid text-color-ink text-sm">{r.subtitle}</p>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </article>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
