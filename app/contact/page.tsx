import type { Metadata } from "next";
import { siteConfig, whatsappLink } from "@/lib/site-config";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { ContactForm } from "@/components/home/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch — hire me or work with me.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Section>
          <h1 className="text-page-title text-color-ink mb-6">Contact</h1>
          <div className="grid gap-8 lg:grid-cols-2">
            <Card className="p-6">
              <h2 className="text-ui-acid text-color-ink font-semibold mb-4">
                Say hello
              </h2>
              <p className="text-body-acid text-color-ink mb-6">
                Open to full-time roles and fractional project work. Nairobi-based, available remote.
              </p>
              <ul className="space-y-4 text-body-acid text-color-ink">
                <li>
                  <a href={`mailto:${siteConfig.email}`} className="text-color-ink underline-offset-4">
                    {siteConfig.email}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappLink("Hi Joseph, I saw your site and would like to work together.")}
                    className="text-color-ink underline-offset-4"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.socials.github}
                    className="text-color-ink underline-offset-4"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.socials.linkedin}
                    className="text-color-ink underline-offset-4"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </Card>
            <Card className="p-6">
              <ContactForm />
            </Card>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
