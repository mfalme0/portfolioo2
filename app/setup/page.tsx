import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

const categories = [
  { name: "Audio", count: "15 devices", description: "Headphones, microphones, speakers and the rest of the listening chain." },
  { name: "Keyboards", count: "22 devices", description: "The boards and switches I spend the working day typing on." },
  { name: "Mice", count: "34 devices", description: "Pointing devices selected for work, comfort and play." },
  { name: "Monitors", count: "44 devices", description: "The displays that make up my workspace." },
  { name: "Mousepads", count: "51 device", description: "The surfaces underneath the mouse, from desk mats to control pads." },
  { name: "Controllers", count: "63 devices", description: "Gamepads and other controllers I use at the desk." },
  { name: "UPS", count: "72 devices", description: "Backup power that keeps the setup safe through an outage." },
];

export const metadata: Metadata = {
  title: "My Setup",
  description: "The gear I use, and why. A practical field guide to the peripherals on my desk.",
};

export default function SetupPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">The setup</h1>
          <p className="text-body-acid text-color-ink mb-8">
            The gear I use, and why. A practical field guide to the peripherals on my desk: what each device does, why I chose it
            and how it fits into the way I work and play.
          </p>
          <div className="grid gap-4 lg:grid-cols-3">
            {categories.map((cat) => (
              <Card key={cat.name} className="p-6 flex flex-col gap-4" href={`/setup/${cat.name.toLowerCase()}`}>
                <span className="text-ui-acid text-color-ink font-semibold">{cat.count}</span>
                <h3 className="text-ui-acid text-color-ink font-semibold">{cat.name}</h3>
                <p className="text-body-acid text-color-ink">{cat.description}</p>
                <span className="mt-auto text-ui-acid text-color-ink">Explore {cat.name} →</span>
              </Card>
            ))}
          </div>
          <Card className="p-6 mt-8">
            <p className="text-body-acid text-color-ink text-sm">
              Every product, brand and company named on this page is the trademark of its respective owner. They are listed here
              purely to identify the hardware on one desk. I am not affiliated with, sponsored by, endorsed by, or claiming ownership
              of any brand or product mentioned.
            </p>
          </Card>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
