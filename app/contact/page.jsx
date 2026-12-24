// app/contact/page.jsx — Server Component (SEO + Schema Layer)
// The client-side contact interface lives in @/components/Contact
import React from "react";
import Script from "next/script";
import ContactClient from "@/components/Contact";

function getBaseUrl() {
  if (process.env.NODE_ENV === "production") return "https://sufianmustafa.com";
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  return "http://localhost:3000";
}

function generateOGImageURL(params) {
  const baseURL = `${getBaseUrl()}/api/og`;
  const searchParams = new URLSearchParams(params);
  return `${baseURL}?${searchParams.toString()}`;
}

export const metadata = {
  title: "Contact — Sufian Mustafa | Founder & AI SEO Builder",
  description:
    "Reach Sufian Mustafa for async technical & AI SEO audits, Next.js search architecture sprints, custom AI chatbots & MCP builds, or select remote builder roles.",
  keywords: [
    "Contact Sufian Mustafa",
    "Founder & AI SEO Builder",
    "Technical SEO Audit",
    "AI SEO Consulting",
    "LIONXE Framework",
    "Next.js SEO Architecture",
    "Custom AI Chatbots",
    "MCP Server Development",
    "DoItWithAI Tools",
  ].join(", "),
  authors: [{ name: "Sufian Mustafa", url: "https://sufianmustafa.com" }],
  creator: "Sufian Mustafa",
  publisher: "Sufian Mustafa",
  formatDetection: { email: false, address: false, telephone: false },

  openGraph: {
    title: "Contact — Sufian Mustafa | Founder & AI SEO Builder",
    description:
      "Async technical & AI SEO audits, Next.js search architecture sprints, custom AI systems, and select remote builder collaborations.",
    url: `${getBaseUrl()}/contact`,
    siteName: "Sufian Mustafa",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: generateOGImageURL({
          title: "Get in Touch",
          subtitle: "Async Audits · Next.js AI SEO · Custom AI Builds",
          category: "Contact",
          theme: "gold",
        }),
        width: 1200,
        height: 630,
        alt: "Contact Sufian Mustafa — Founder & AI SEO Builder",
        type: "image/png",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Contact — Sufian Mustafa | Founder & AI SEO Builder",
    description:
      "Reach out for async technical & AI SEO audits, Next.js search architecture sprints, custom AI builds, or remote builder roles.",
    images: [
      generateOGImageURL({
        title: "Get in Touch",
        subtitle: "Async Audits · Next.js AI SEO · Custom AI Builds",
        category: "Contact",
        theme: "gold",
      }),
    ],
    creator: "@SufianWebDev",
  },

  alternates: {
    canonical: `${getBaseUrl()}/contact`,
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function ContactPage() {
  /* ── Schema 1: Person with contactPoint ── */
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sufian Mustafa",
    jobTitle: "Founder & AI SEO Builder",
    url: "https://sufianmustafa.com",
    email: "contact@sufianmustafa.com",
    description:
      "Founder & AI SEO Builder shipping full-stack AI SEO software (DoItWithAI.tools), autonomous AI agents, custom chatbots, and forensic SEO audits.",
    sameAs: [
      "https://doitwithai.tools",
      "https://github.com/sufi0900",
      "https://www.linkedin.com/in/sufian-mustafa/",
      "https://x.com/SufianWebDev",
      "https://dev.to/sufian",
      "https://medium.com/@sufianmustafa0900",
      "https://substack.com/@sufianai",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "Professional inquiries",
        email: "contact@sufianmustafa.com",
        url: `${getBaseUrl()}/contact`,
        availableLanguage: "English",
        description:
          "Async technical & AI SEO audits, Next.js search architecture sprints, custom AI builds, and remote builder roles.",
      },
      {
        "@type": "ContactPoint",
        contactType: "Platform inquiries",
        email: "contact@doitwithai.tools",
        url: "https://doitwithai.tools",
        availableLanguage: "English",
        description: "DoItWithAI.tools — AI SEO tools & Content Writer Studio inquiries.",
      },
    ],
  };

  /* ── Schema 2: BreadcrumbList ── */
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: getBaseUrl() },
      { "@type": "ListItem", position: 2, name: "Contact", item: `${getBaseUrl()}/contact` },
    ],
  };

  /* ── Schema 3: WebPage ── */
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Contact — Sufian Mustafa",
    url: `${getBaseUrl()}/contact`,
    description:
      "Reach Sufian Mustafa for async technical & AI SEO audits, Next.js search architecture sprints, custom AI builds, and select remote builder roles.",
    isPartOf: {
      "@type": "WebSite",
      name: "Sufian Mustafa",
      url: getBaseUrl(),
    },
    about: {
      "@type": "Person",
      name: "Sufian Mustafa",
      jobTitle: "Founder & AI SEO Builder",
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".contact-lede"],
    },
    potentialAction: {
      "@type": "CommunicateAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "mailto:contact@sufianmustafa.com",
        actionPlatform: "http://schema.org/DesktopWebPlatform",
      },
      description: "Email Sufian Mustafa for professional inquiries.",
    },
  };

  return (
    <>
      <Script
        id="schema-contact-person"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id="schema-contact-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id="schema-contact-webpage"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
        strategy="afterInteractive"
      />

      <ContactClient />
    </>
  );
}
