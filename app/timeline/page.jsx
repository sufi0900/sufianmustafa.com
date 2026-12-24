// app/timeline/page.jsx — Server Component (SEO + Schema Layer)
// The client-side interactive railway timeline lives in ./TimelineClient.jsx
import React from "react";
import Script from "next/script";
import TimelineClient from "./TimelineClient";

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
  title: "Timeline — Sufian Mustafa | Founder & AI SEO Builder",
  description:
    "Chronological builder timeline of Sufian Mustafa — from manual web development and technical SEO through LIONXE™, Voxfolio, Bizoveya, Personal PC Control System, PC Voice Agent, and DoItWithAI.tools Studio.",
  keywords: [
    "Sufian Mustafa",
    "Founder and AI SEO Builder",
    "Builder Timeline",
    "DoItWithAI.tools Studio",
    "ContentGrit",
    "PC Voice Agent",
    "Personal PC Control System",
    "Bizoveya",
    "Voxfolio",
    "LIONXE Framework",
    "Technical SEO",
    "AI Agents",
  ].join(", "),
  authors: [{ name: "Sufian Mustafa", url: "https://sufianmustafa.com" }],
  creator: "Sufian Mustafa",
  publisher: "Sufian Mustafa",
  formatDetection: { email: false, address: false, telephone: false },

  openGraph: {
    title: "Timeline — Sufian Mustafa | Founder & AI SEO Builder",
    description:
      "Every milestone from first HTML tag through technical SEO, enterprise audits, PC Voice Agent, and DoItWithAI.tools Studio.",
    url: `${getBaseUrl()}/timeline`,
    siteName: "Sufian Mustafa",
    locale: "en_US",
    type: "profile",
    images: [
      {
        url: generateOGImageURL({
          title: "Builder Timeline",
          subtitle: "HTML → SEO → LIONXE™ → PC Voice Agent → DoItWithAI Studio",
          category: "Timeline",
          theme: "gold",
        }),
        width: 1200,
        height: 630,
        alt: "Sufian Mustafa — Founder & AI SEO Builder Timeline",
        type: "image/png",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Timeline — Sufian Mustafa | Founder & AI SEO Builder",
    description:
      "Every milestone from first HTML tag through PC Voice Agent and DoItWithAI.tools Studio.",
    images: [
      generateOGImageURL({
        title: "Builder Timeline",
        subtitle: "HTML → SEO → LIONXE™ → PC Voice Agent → DoItWithAI Studio",
        category: "Timeline",
        theme: "gold",
      }),
    ],
    creator: "@SufianWebDev",
  },

  alternates: {
    canonical: `${getBaseUrl()}/timeline`,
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

export default function TimelinePage() {
  const baseUrl = getBaseUrl();

  const timelineSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Sufian Mustafa — Builder Timeline",
    description:
      "Chronological milestones from computer science fundamentals and technical SEO through AI agents, desktop systems, and DoItWithAI.tools Studio.",
    numberOfItems: 16,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "BCS — Computer Science", description: "Academic foundation in logic, mathematics, and systems thinking." },
      { "@type": "ListItem", position: 2, name: "MCS — The First HTML Tag", description: "First HTML tag in Notepad during Web Fundamentals." },
      { "@type": "ListItem", position: 3, name: "Manual Web Development", description: "HTML, CSS, JavaScript, React, MERN, and Next.js — hand-coded, no AI." },
      { "@type": "ListItem", position: 4, name: "Content Writing & SEO", description: "GA4, keyword research, schema, and technical SEO." },
      { "@type": "ListItem", position: 5, name: "AI Workflows & Prompt Architecture", description: "AI-augmented development and layered prompt workflows." },
      { "@type": "ListItem", position: 6, name: "The Isolation Grind", description: "18 months of focused solo building." },
      { "@type": "ListItem", position: 7, name: "Do It With AI Tools (v1)", description: "Solo-built AI SEO platform on Next.js and Sanity CMS." },
      { "@type": "ListItem", position: 8, name: "Think Higher Consultants", description: "First corporate SEO role in the Australian immigration/education niche." },
      { "@type": "ListItem", position: 9, name: "WAYWE Gaming", description: "UK/US local SEO and the 190-page, 15-chapter audit across 87 websites." },
      { "@type": "ListItem", position: 10, name: "The LIONXE™ Framework", description: "Proprietary four-gate quality standard distilled from enterprise auditing." },
      { "@type": "ListItem", position: 11, name: "Voxfolio — Voice-Directed 3D Builder", description: "First AI build created for the AssemblyAI Voice Agent Hackathon." },
      { "@type": "ListItem", position: 12, name: "Bizoveya & Custom AI Chatbots", description: "Next.js 15 + Vercel AI SDK + MCP monorepo platform and custom AI chatbots." },
      { "@type": "ListItem", position: 13, name: "Personal PC Control System", description: "Mobile-to-PC remote control system engineered with AI-assisted development." },
      { "@type": "ListItem", position: 14, name: "PC Voice Agent (v5.13.0)", description: "Flagship local-first Windows Electron + Python desktop AI Agent OS with voice, chat, and autonomous research." },
      { "@type": "ListItem", position: 15, name: "DoItWithAI.tools Mega Upgrade & Studio", description: "100+ free SEO tools, 950+ prompts, and a commercial AI Content Writer & SEO Studio SaaS." },
      { "@type": "ListItem", position: 16, name: "Scaling the Studio → ContentGrit", description: "Growing DoItWithAI.tools Studio into ContentGrit and building next-frontier AI systems." },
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
      { "@type": "ListItem", position: 2, name: "Timeline", item: `${baseUrl}/timeline` },
    ],
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Timeline — Sufian Mustafa",
    url: `${baseUrl}/timeline`,
    description:
      "Chronological builder timeline from first HTML tag to PC Voice Agent and DoItWithAI.tools Studio.",
    isPartOf: { "@id": `${baseUrl}/#website` },
    about: { "@id": `${baseUrl}/#person` },
  };

  return (
    <>
      <Script id="schema-tl-list" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(timelineSchema) }} strategy="afterInteractive" />
      <Script id="schema-tl-person" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} strategy="afterInteractive" />
      <Script id="schema-tl-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} strategy="afterInteractive" />
      <Script id="schema-tl-webpage" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} strategy="afterInteractive" />
      <TimelineClient />
    </>
  );
}
