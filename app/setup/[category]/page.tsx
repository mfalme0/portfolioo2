import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSetupCategory, getSetupDevices, setupCategories } from "@/lib/setup-data";
import { siteConfig, whatsappLink } from "@/lib/site-config";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";

export async function generateStaticParams() {
  return setupCategories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category: slug } = await params;
  const category = setupCategories.find((c) => c.slug === slug);
  if (!category) return { title: "Setup" };
  return {
    title: `${category.name} I Use — My Setup`,
    description: category.detail,
  };
}

export default async function SetupCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  const category = setupCategories.find((c) => c.slug === slug);
  if (!category) notFound();

  const devices = getSetupDevices(slug);

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <article className="max-w-3xl mx-auto">
            <Tag>Setup · {category.name}</Tag>
            <h1 className="text-page-title text-color-ink mb-4">{category.name}</h1>
            <p className="text-body-acid text-color-ink mb-8">{category.detail}</p>

            <div className="grid gap-6 lg:grid-cols-2">
              {devices.map((device) => (
                <Card key={device.slug} className="p-6 flex flex-col gap-4" href={`/setup/${slug}/${device.slug}`}>
                  <span className="text-ui-acid text-color-ink font-semibold text-sm">{device.status === "current" ? "Current" : "Previous"}</span>
                  <h3 className="text-ui-acid text-color-ink font-semibold">{device.name}</h3>
                  <p className="text-body-acid text-color-ink">{device.summary}</p>
                  <div className="mt-auto flex flex-wrap gap-2">
                    {device.specifications.slice(0, 3).map((spec, i) => (
                      <Tag key={i} className="text-xs mb-0">{spec.label}: {spec.value}</Tag>
                    ))}
                  </div>
                  <span className="mt-auto text-ui-acid text-color-ink">View Details →</span>
                </Card>
              ))}
            </div>
          </article>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
