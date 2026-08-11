import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import { Cursor } from "@/components/ui/Cursor";
import { Footer } from "@/components/sections/Footer";
import { Navigation } from "@/components/navigation/Navigation";
import { SITE_URL, person } from "@/data/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const title = `${person.name} — AI Engineer & Software Engineer`;
const description =
  "AI Engineer and Software Engineer with 3+ years of industry experience in machine learning, deep learning, generative AI and modern software — building intelligent systems, AI applications and premium digital products.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s | ${person.name}`,
  },
  description,
  applicationName: `${person.name} — Portfolio`,
  authors: [{ name: person.name, url: SITE_URL }],
  creator: person.name,
  keywords: [
    "AI Engineer",
    "Software Engineer",
    "Machine Learning Engineer",
    "Deep Learning",
    "Generative AI",
    "Computer Vision",
    "Python Developer",
    "Next.js Developer",
    "Muhammad Irfan",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: `${person.name} — AI Engineer`,
    title,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

/** Structured data. Only facts that appear elsewhere on the site. */
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  url: SITE_URL,
  email: `mailto:${person.email}`,
  telephone: person.phone,
  jobTitle: "AI Engineer",
  description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Faisalabad",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "The University of Lahore",
  },
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "Generative AI",
    "Software Engineering",
    "Python",
    "Next.js",
  ],
  sameAs: [person.github, person.linkedin],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          // Serialised from a literal above — no user input reaches this.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <Cursor />
        <Navigation />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
