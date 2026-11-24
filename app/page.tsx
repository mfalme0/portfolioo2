import type { Metadata } from "next";
import { resume } from "@/content/resume";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Hero } from "@/components/home/Hero";

export const metadata: Metadata = {
  title: `${resume.identity.name} — Systems that stay up`,
  description: resume.identity.intro,
};

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Hero />
      </main>
      <SiteFooter />
    </>
  );
}
