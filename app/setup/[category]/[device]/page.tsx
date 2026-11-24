import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSetupCategory, getSetupDevice, setupDevices, setupCategories } from "@/lib/setup-data";
import { siteConfig, whatsappLink } from "@/lib/site-config";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";

export async function generateStaticParams() {
  return setupDevices.map((device) => ({ category: device.category, device: device.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; device: string }> }): Promise<Metadata> {
  const { category: categorySlug, device: deviceSlug } = await params;
  const device = setupDevices.find((d) => d.slug === deviceSlug && d.category === categorySlug);
  if (!device) return { title: "Setup Device" };
  return {
    title: `${device.name} — My Setup`,
    description: device.summary,
  };
}

export default async function SetupDevicePage({ params }: { params: Promise<{ category: string; device: string }> }) {
  const { category: categorySlug, device: deviceSlug } = await params;
  const category = setupCategories.find((c) => c.slug === categorySlug);
  const device = setupDevices.find((d) => d.slug === deviceSlug && d.category === categorySlug);

  if (!category || !device) notFound();

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <article className="max-w-3xl mx-auto">
            <Tag>{category.name} · {device.status}</Tag>
            <h1 className="text-page-title text-color-ink mb-2">{device.name}</h1>
            <p className="text-ui-acid text-color-ink mb-6">{device.summary}</p>

            <div className="prose prose-acid max-w-none mb-8">
              <div className="mb-6">
                <h2 className="text-ui-acid text-color-ink font-semibold mb-2">Role</h2>
                <p className="text-body-acid text-color-ink">{device.role}</p>
              </div>
              <div className="mb-6">
                <h2 className="text-ui-acid text-color-ink font-semibold mb-2">Why I Chose It</h2>
                <p className="text-body-acid text-color-ink">{device.why}</p>
              </div>
              <div className="mb-6">
                <h2 className="text-ui-acid text-color-ink font-semibold mb-2">Daily Use</h2>
                <p className="text-body-acid text-color-ink">{device.dailyUse}</p>
              </div>
              <div className="mb-6">
                <h2 className="text-ui-acid text-color-ink font-semibold mb-2">Trade-offs</h2>
                <p className="text-body-acid text-color-ink">{device.tradeoffs}</p>
              </div>
              <div className="mb-6">
                <h2 className="text-ui-acid text-color-ink font-semibold mb-2">Specifications</h2>
                <ul className="list-disc list-inside text-body-acid text-color-ink space-y-2">
                  {device.specifications.map((spec, i) => (
                    <li key={i}><span className="text-ui-acid text-color-ink font-semibold">{spec.label}</span>: {spec.value}</li>
                  ))}
                </ul>
              </div>
              {device.notes && (
                <div className="mb-6">
                  <h2 className="text-ui-acid text-color-ink font-semibold mb-2">Notes</h2>
                  <p className="text-body-acid text-color-ink">{device.notes}</p>
                </div>
              )}
              {device.fault && (
                <div className="mb-6 border-l-4 border-color-mag pl-4">
                  <h2 className="text-ui-acid text-color-mag font-semibold mb-2">{device.fault.headline}</h2>
                  <p className="text-body-acid text-color-ink">{device.fault.detail}</p>
                </div>
              )}
            </div>

            <div className="mt-8 pt-8 border-t-4 border-color-ink">
              <a href={`/setup/${device.category}`} className="btn-acid btn-outline-acid">
                Back to {device.category.charAt(0).toUpperCase() + device.category.slice(1)}
              </a>
            </div>
          </article>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
