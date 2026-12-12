import type { Metadata, Viewport } from "next";
import {
  Atkinson_Hyperlegible,
  Brygada_1918,
  Kalam,
  Noto_Sans_Kannada,
} from "next/font/google";
import { FloatingChat } from "@/components/FloatingChat";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { organizationJsonLd, JsonLd } from "@/components/JsonLd";
import { SmoothScroll } from "@/components/SmoothScroll";
import { WebMCP } from "@/components/WebMCP";
import { SITE_URL, site } from "@/lib/site";
import "lenis/dist/lenis.css";
import "./globals.css";

const brygada = Brygada_1918({
  subsets: ["latin"],
  variable: "--font-brygada",
  display: "swap",
});
const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-atkinson",
  display: "swap",
});
const kalam = Kalam({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-kalam",
  display: "swap",
});
const kannada = Noto_Sans_Kannada({
  subsets: ["kannada"],
  weight: ["400", "600"],
  variable: "--font-kannada",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.name} | Patient teaching with Bhashini`,
    template: `%s | ${site.name}`,
  },
  description: site.metaDescription,
  applicationName: site.name,
  alternates: {
    canonical: "/",
    types: { "text/plain": [{ url: "/llms.txt", title: "llms.txt" }] },
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description: site.description,
    url: "/",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fdfdf8",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${brygada.variable} ${atkinson.variable} ${kalam.variable} ${kannada.variable}`}
    >
      <body className="flex flex-col">
        <noscript>
          <style>{`[data-write]{clip-path:none!important}[data-rule]>i{transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <WebMCP />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />

        <FloatingChat />

        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
