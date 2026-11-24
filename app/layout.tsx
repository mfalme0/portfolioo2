import type { Metadata, Viewport } from "next";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { resume } from "@/content/resume";
import { personJsonLd } from "@/lib/seo";

const baseUrl = siteConfig.url;

const title = `${resume.identity.name} | ${resume.identity.title}`;
const description = resume.identity.intro;

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s | Joseph Gitau Chege",
  },
  description,
  keywords: [
    "Joseph Gitau Chege",
    "senior backend engineer Nairobi",
    "systems engineer Kenya",
    "C# developer",
    "Java developer",
    "Go developer",
    "Rust developer",
    "Node.js developer",
    "distributed systems",
    "cloud infrastructure",
    "geospatial AI",
    "satellite imagery",
    "Azure",
    "Kubernetes",
    "Docker",
    "CI/CD",
    "portfolio",
  ],
  authors: [{ name: "Joseph Gitau Chege", url: siteConfig.socials.github }],
  creator: "Joseph Gitau Chege",
  publisher: "Joseph Gitau Chege",
  metadataBase: new URL(baseUrl),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Joseph Gitau Chege",
    title,
    description,
    url: baseUrl,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Joseph Gitau Chege — Senior Backend Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
  alternates: {
    canonical: baseUrl,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0B0A",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-mode="dark" suppressHydrationWarning>
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd()),
          }}
        />
        {/* Theme toggle script: applies saved theme / OS preference before paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                if (typeof window === 'undefined') return;
                var stored = localStorage && localStorage.getItem('data-theme');
                var preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                var theme = stored || preferred;
                document.documentElement.setAttribute('data-theme', theme);
              })();
            `,
          }}
        />
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html:
                "[data-reveal]{opacity:1 !important;transform:none !important;}",
            }}
          />
        </noscript>
      </head>
      <body className="antialiased">
        <a
          href="#main-content"
          className="skip-link skip-link-focus"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}