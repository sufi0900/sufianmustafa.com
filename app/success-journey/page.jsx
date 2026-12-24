// app/success-journey/page.jsx — Server Component (SEO + Schema Layer)
// The client-side interactive staircase lives in ./SuccessJourneyClient.jsx
import React from "react";
import Script from "next/script";
import SuccessJourneyClient from "./SuccessJourneyClient";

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
  title: "Success Journey — Sufian Mustafa | Founder & AI SEO Builder",
  description:
    "The 15-step builder journey of Sufian Mustafa — from a first HTML tag and technical SEO to Voxfolio 3D, Bizoveya MCP, Personal PC Control System, PC Voice Agent, and DoItWithAI.tools Studio.",
  keywords: [
    "Sufian Mustafa",
    "Founder and AI SEO Builder",
    "Success Journey",
    "DoItWithAI.tools Studio",
    "ContentGrit",
    "PC Voice Agent",
    "Personal PC Control System",
    "Bizoveya",
    "Voxfolio",
    "LIONXE Framework",
    "Technical SEO",
    "AI Agents",
    "Full-Stack AI SaaS",
  ].join(", "),
  authors: [{ name: "Sufian Mustafa", url: "https://sufianmustafa.com" }],
  creator: "Sufian Mustafa",
  publisher: "Sufian Mustafa",
  formatDetection: { email: false, address: false, telephone: false },

  openGraph: {
    title: "Success Journey — Sufian Mustafa | Founder & AI SEO Builder",
    description:
      "An interactive 15-step staircase from first HTML tag through technical SEO, enterprise audits, LIONXE™, AI systems (PC Voice Agent, Personal PC Control System, Bizoveya), and DoItWithAI.tools Studio.",
    url: `${getBaseUrl()}/success-journey`,
    siteName: "Sufian Mustafa",
    locale: "en_US",
    type: "profile",
    images: [
      {
        url: generateOGImageURL({
          title: "Success Journey",
          subtitle: "First HTML → SEO → LIONXE™ → PC Voice Agent → DoItWithAI Studio",
          category: "Success Journey",
          theme: "gold",
        }),
        width: 1200,
        height: 630,
        alt: "Sufian Mustafa — Founder & AI SEO Builder Success Journey",
        type: "image/png",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Success Journey — Sufian Mustafa | Founder & AI SEO Builder",
    description:
      "Every milestone from first HTML tag to PC Voice Agent and DoItWithAI.tools Studio.",
    images: [
      generateOGImageURL({
        title: "Success Journey",
        subtitle: "First HTML → SEO → LIONXE™ → PC Voice Agent → DoItWithAI Studio",
        category: "Success Journey",
        theme: "gold",
      }),
    ],
    creator: "@SufianWebDev",
  },

  alternates: {
    canonical: `${getBaseUrl()}/success-journey`,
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

export default function JourneyPage() {
  const baseUrl = getBaseUrl();

  const journeySchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Sufian Mustafa — Success Journey",
    description:
      "A 15-step chronological record of how Sufian Mustafa evolved from computer science fundamentals and SEO into a Founder & AI SEO Builder shipping AI agents and full-stack SaaS.",
    numberOfItems: 16,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Systems Thinking Began", description: "Academic foundation in logic, mathematics, and structured problem-solving." },
      { "@type": "ListItem", position: 2, name: "Code Became Visible", description: "First HTML tag written in Notepad during Web Fundamentals." },
      { "@type": "ListItem", position: 3, name: "Built Everything by Hand", description: "Manual HTML, CSS, JavaScript, React, MERN, and Next.js + Sanity CMS." },
      { "@type": "ListItem", position: 4, name: "AI Changed the Speed", description: "AI workflows and prompt engineering layered onto a manual coding foundation." },
      { "@type": "ListItem", position: 5, name: "Search Engines Are Systems", description: "Technical SEO, schema, crawl architecture, and E-E-A-T." },
      { "@type": "ListItem", position: 6, name: "The Deep Grind", description: "18 months of focused solo building." },
      { "@type": "ListItem", position: 7, name: "Do It With AI Tools (v1)", description: "Solo-built AI SEO platform on Next.js and Sanity CMS." },
      { "@type": "ListItem", position: 8, name: "Think Higher Consultants", description: "First corporate SEO role in the Australian immigration and education niche." },
      { "@type": "ListItem", position: 9, name: "WAYWE Gaming — Enterprise SEO", description: "UK/US local SEO and a 190-page, 15-chapter audit across 87 websites (226,200+ URLs)." },
      { "@type": "ListItem", position: 10, name: "The LIONXE™ Framework", description: "Four-gate quality and auditing methodology distilled from enterprise diagnostics." },
      { "@type": "ListItem", position: 11, name: "Voxfolio — Voice-Directed 3D Builder", description: "First AI build created for the AssemblyAI Voice Agent Hackathon." },
      { "@type": "ListItem", position: 12, name: "Bizoveya & Custom AI Chatbots", description: "Next.js 15 + Vercel AI SDK + MCP monorepo platform and custom AI chatbots." },
      { "@type": "ListItem", position: 13, name: "Personal PC Control System", description: "Mobile-to-PC remote control system engineered with AI-assisted development." },
      { "@type": "ListItem", position: 14, name: "PC Voice Agent (v5.13.0)", description: "Core local-first Windows Electron + Python desktop AI Agent OS with voice, chat, and autonomous research." },
      { "@type": "ListItem", position: 15, name: "DoItWithAI.tools Mega Upgrade & Studio", description: "100+ free SEO tools, 950+ prompts, and a full commercial AI Content Writer & SEO Studio SaaS backend." },
      { "@type": "ListItem", position: 16, name: "Scaling the Studio → ContentGrit", description: "Growing DoItWithAI.tools Studio, evolving into ContentGrit, and building next-frontier AI systems." },
    ],
  };

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${baseUrl}/#person`,
    name: "Sufian Mustafa",
    jobTitle: "Founder & AI SEO Builder",
    url: "https://sufianmustafa.com",
    sameAs: [
      "https://doitwithai.tools",
      "https://github.com/sufi0900",
      "https://www.linkedin.com/in/sufian-mustafa/",
      "https://x.com/SufianWebDev",
      "https://dev.to/sufian",
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
      { "@type": "ListItem", position: 2, name: "Success Journey", item: `${baseUrl}/success-journey` },
    ],
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Success Journey — Sufian Mustafa",
    url: `${baseUrl}/success-journey`,
    description:
      "Interactive 15-step builder journey from first HTML tag to PC Voice Agent and DoItWithAI.tools Studio.",
    isPartOf: { "@id": `${baseUrl}/#website` },
    about: { "@id": `${baseUrl}/#person` },
  };

  return (
    <>
      <Script id="schema-journey-list" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(journeySchema) }} strategy="afterInteractive" />
      <Script id="schema-journey-person" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} strategy="afterInteractive" />
      <Script id="schema-journey-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} strategy="afterInteractive" />
      <Script id="schema-journey-webpage" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} strategy="afterInteractive" />
      <SuccessJourneyClient />
    </>
  );
}
