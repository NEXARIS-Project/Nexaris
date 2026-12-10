import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource/sora/400.css";
import "@fontsource/sora/500.css";
import "@fontsource/sora/600.css";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BrandPreloader } from "@/components/brand-preloader";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://127.0.0.1:3000",
  ),
  title: {
    default: "NEXARIS — Digital solutions, built with purpose",
    template: "%s — NEXARIS",
  },
  description:
    "We design and build digital experiences, software, and technology that move businesses and projects forward.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "NEXARIS",
    title: "NEXARIS — WE ARE NEXT.",
    description: "We turn ideas into practical digital solutions.",
    images: [
      {
        url: "/brand/social/nexaris-open-graph-1200x630.png",
        width: 1200,
        height: 630,
        alt: "NEXARIS — WE ARE NEXT.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/brand/social/nexaris-open-graph-1200x630.png"],
  },
  robots: {
    index:
      process.env.NODE_ENV === "production" &&
      Boolean(process.env.NEXT_PUBLIC_SITE_URL),
    follow:
      process.env.NODE_ENV === "production" &&
      Boolean(process.env.NEXT_PUBLIC_SITE_URL),
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div id="site-shell">
          <a className="skip-link" href="#contenido">
            Skip to content
          </a>
          <SiteHeader />
          <main id="contenido">{children}</main>
          <SiteFooter />
        </div>
        <BrandPreloader />
      </body>
    </html>
  );
}
