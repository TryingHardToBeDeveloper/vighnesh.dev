import type { Metadata } from "next";
import type { ReactNode } from "react";
import { profile } from "@/content/profile";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Preloader } from "@/components/preloader";
import { CustomCursor } from "@/components/cursor";
import { ScrollSignal } from "@/components/scroll-signal";
import "../styles.css";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.titles.join(", "),
  email: profile.email,
  address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
  url: "/",
  sameAs: profile.socials.filter((s) => s.href.startsWith("http")).map((s) => s.href),
};

export const metadata: Metadata = {
  title: `${profile.name} — AI/ML Engineer & Full Stack Developer`,
  description: profile.bio,
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    siteName: profile.name,
    title: `${profile.name} — AI/ML Engineer & Full Stack Developer`,
    description: profile.bio,
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body
        className="min-h-screen antialiased"
        style={{
          backgroundColor: "#F6F1E8",
          color: "#262626",
          fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <SmoothScroll>
          <Preloader />
          <CustomCursor />
          <ScrollSignal />
          <div className="grain-overlay" aria-hidden="true" />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:px-3 focus:py-2 focus:text-sm"
            style={{ backgroundColor: "#262626", color: "#FCFCFA" }}
          >
            Skip to content
          </a>
          <SiteNav />
          {children}
          <SiteFooter />
        </SmoothScroll>
      </body>
    </html>
  );
}
