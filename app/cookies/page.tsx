import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Every cookie and browser storage item used on this site, listed by name, provider, purpose, duration and category.",
};

export default function CookiesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">Cookie Policy</h1>
          <p className="text-body-acid text-color-ink mb-8">
            The full inventory of what this site stores on your device, what each item does and how long it lasts.
          </p>
          <Card className="p-6 flex flex-col gap-4">
            <h2 className="text-ui-acid text-color-ink font-semibold mb-2">
              What cookies are
            </h2>
            <p className="text-body-acid text-color-ink">
              A cookie is a small text file a website asks your browser to store. This policy also covers localStorage and
              sessionStorage because they work the same way for privacy purposes.
            </p>
          </Card>
          <Card className="p-6 flex flex-col gap-4">
            <h2 className="text-ui-acid text-color-ink font-semibold mb-2">
              How this site uses them
            </h2>
            <p className="text-body-acid text-color-ink">
              Nothing non-essential runs until you say so. Analytics scripts are not present in the page until you accept them.
            </p>
          </Card>
          <Card className="p-6 flex flex-col gap-4">
            <h2 className="text-ui-acid text-color-ink font-semibold mb-2">
              Cookies used on this site
            </h2>
            <table className="w-full border-collapse text-body-acid text-color-ink">
              <thead>
                <tr className="border-b-4 border-color-ink">
                  <th className="text-left pb-2 text-ui-acid text-color-ink font-semibold">Name</th>
                  <th className="text-left pb-2 text-ui-acid text-color-ink font-semibold">Provider</th>
                  <th className="text-left pb-2 text-ui-acid text-color-ink font-semibold">Purpose</th>
                  <th className="text-left pb-2 text-ui-acid text-color-ink font-semibold">Duration</th>
                  <th className="text-left pb-2 text-ui-acid text-color-ink font-semibold">Category</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b-2 border-color-ink">
                  <td className="py-2">__vercel_lb</td>
                  <td className="py-2">Vercel Inc.</td>
                  <td className="py-2">Routes your request to the nearest data centre.</td>
                  <td className="py-2">Session</td>
                  <td className="py-2">Strictly necessary</td>
                </tr>
              </tbody>
            </table>
            <p className="text-body-acid text-color-ink text-sm mt-2">
              No advertising cookies. No social media pixels. No third-party embeds.
            </p>
          </Card>
          <Card className="p-6 flex flex-col gap-4">
            <h2 className="text-ui-acid text-color-ink font-semibold mb-2">
              Managing consent
            </h2>
            <p className="text-body-acid text-color-ink">
              Change your mind anytime using the Cookie settings link in the footer, or by clearing your browser&rsquo;s site data.
            </p>
          </Card>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
