import type { Metadata, Viewport } from "next";
import { Roboto_Condensed, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/theme/ThemeProvider";
import { PageLoader } from "./components/loaders/PageLoader";
import { RouteTransition } from "./components/motion/RouteTransition";

const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-rog-ui",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-rog-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Joseph Gitau Chege | Technology Operations Leader",
  description:
    "Technology Operations Leader focused on service reliability, observability, fintech, and platform systems. Based in Nairobi, Kenya.",
  metadataBase: new URL("https://gitau.vercel.app"),
  openGraph: {
    title: "Joseph Gitau Chege | Technology Operations Leader",
    description: "Service reliability, observability, fintech, and platform systems.",
    url: "https://gitau.vercel.app",
    siteName: "Joseph Gitau Chege",
    locale: "en_KE",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e0e0e",
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var theme = stored === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = "dark";
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${robotoCondensed.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${robotoCondensed.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ThemeProvider>
          <PageLoader />
          <RouteTransition />
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
