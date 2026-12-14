import type { Metadata, Viewport } from "next";
import "./globals.css";
import { profile } from "@/data/profile";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pablonaredo.com"; // TODO: set your real domain

const description =
  "Pablo Naredo Bernardos — Industrial Engineer specialised in industrial automation. .NET tools for AutoCAD/Civil 3D, React & Next.js web development, and on-site solar project supervision. Based in Sydney, Australia.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name} — Industrial Engineer · Automation & Software`,
  description,
  keywords: [
    "Pablo Naredo",
    "Industrial Engineer",
    "Industrial Automation",
    "Software Developer",
    ".NET",
    "AutoCAD API",
    "Civil 3D",
    "BIM",
    "React",
    "Next.js",
    "Sydney",
  ],
  authors: [{ name: profile.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    title: `${profile.name} — Industrial Engineer`,
    description,
    url: "/",
    locale: "en_AU",
  },
  twitter: { card: "summary_large_image", title: profile.name, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b1f4b",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Industrial Engineer",
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Sydney", addressCountry: "AU" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Seville" },
  knowsLanguage: ["es", "en", "pt"],
  sameAs: [profile.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
