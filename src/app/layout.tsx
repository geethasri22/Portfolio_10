import type { Metadata, Viewport } from "next";
import { portfolioData } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/env";
import "./globals.css";

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: "#06020B",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Geetha Sri Singireddy | AI/ML Engineer & Software Developer",
    template: "%s | Geetha Sri Singireddy",
  },
  description:
    "Explore the portfolio of Geetha Sri Singireddy, an AI and Machine Learning undergraduate building intelligent applications, Generative AI solutions, and modern software experiences.",
  keywords: [
    "Geetha Sri Singireddy",
    "Singireddy Geetha Sri Vara Lakshmi",
    "AI ML Engineer Portfolio",
    "Generative AI Developer",
    "NLP Engineer",
    "PhishSense-X",
    "Dear Diary AI",
    "MENTO",
    "ServiceNow CSA CAD",
    "Software Developer",
  ],
  authors: [{ name: portfolioData.identity.professionalName }],
  creator: portfolioData.identity.professionalName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Geetha Sri Singireddy — Portfolio",
    title: "Geetha Sri Singireddy | AI/ML Engineer & Software Developer",
    description:
      "Explore the portfolio of Geetha Sri Singireddy, an AI and Machine Learning undergraduate building intelligent applications, Generative AI solutions, and modern software experiences.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Geetha Sri Singireddy | AI/ML Engineer & Software Developer",
    description:
      "AI & Machine Learning Undergraduate building intelligent applications, Generative AI systems, and full-stack software.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolioData.identity.fullName,
    alternateName: portfolioData.identity.professionalName,
    url: siteUrl,
    email: `mailto:${portfolioData.contact.email}`,
    telephone: portfolioData.contact.phone,
    jobTitle: portfolioData.identity.headline,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: portfolioData.education.institution,
    },
    sameAs: [
      portfolioData.contact.linkedin,
      portfolioData.contact.github,
      portfolioData.contact.leetcode,
    ],
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Natural Language Processing",
      "Generative AI",
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "Full-Stack Development",
      "ServiceNow",
    ],
  };

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#06020B] text-[#D5C5DC] antialiased selection:bg-[#A452A1]/30 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
