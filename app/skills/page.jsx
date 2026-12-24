// app/skills/page.jsx — Server Component (SEO + Schema Layer)
// The client-side interactive skill tree lives in ./SkillTreeClient.jsx
import React from "react";
import Script from "next/script";
import SkillTreeClient from "./SkillTreeClient";

/* ═══════════════════════════════════════════════════════════════════════
   ENVIRONMENT HELPERS
   ═══════════════════════════════════════════════════════════════════════ */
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

/* ═══════════════════════════════════════════════════════════════════════
   METADATA — Next.js App Router export
   ═══════════════════════════════════════════════════════════════════════ */
export const metadata = {
  title: "Skills & Capabilities — Sufian Mustafa | Founder & AI SEO Builder",
  description:
    "Explore Sufian Mustafa’s honest, proof-backed skills across AI SEO, full-stack Next.js SaaS engineering, AI agents & voice systems, enterprise auditing, LIONXE™, and content systems.",
  keywords: [
    "Sufian Mustafa",
    "Founder & AI SEO Builder",
    "Technical SEO",
    "AI SEO",
    "GEO Optimization",
    "AEO Strategy",
    "Next.js Developer",
    "Full-Stack AI SaaS",
    "PC Voice Agent",
    "AI Agents",
    "MCP Server",
    "Prompt Engineering",
    "LIONXE Framework",
    "Schema Markup",
    "JSON-LD",
    "Enterprise SEO Auditing",
    "Cloudflare Workers",
    "Upstash Redis",
    "Supabase",
    "Sanity CMS",
  ].join(", "),
  authors: [{ name: "Sufian Mustafa", url: "https://sufianmustafa.com" }],
  creator: "Sufian Mustafa",
  publisher: "Sufian Mustafa",
  formatDetection: { email: false, address: false, telephone: false },

  openGraph: {
    title: "Skills & Capabilities — Sufian Mustafa | Founder & AI SEO Builder",
    description:
      "An interactive capability tree spanning AI SEO, full-stack AI SaaS engineering, autonomous AI agents & chatbots, enterprise SEO auditing, LIONXE™, and content engineering.",
    url: `${getBaseUrl()}/skills`,
    siteName: "Sufian Mustafa",
    locale: "en_US",
    type: "profile",
    images: [
      {
        url: generateOGImageURL({
          title: "Founder & AI SEO Builder",
          subtitle: "AI SEO · Full-Stack SaaS · AI Agents · Audits · LIONXE™",
          category: "Skills & Capabilities",
          theme: "gold",
        }),
        width: 1200,
        height: 630,
        alt: "Sufian Mustafa — Founder & AI SEO Builder skill hierarchy",
        type: "image/png",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Skills & Capabilities — Sufian Mustafa | Founder & AI SEO Builder",
    description:
      "Interactive capability map: AI SEO & Systems Building at the crown, branching across Technical SEO, Full-Stack AI SaaS, AI Agents & Applied Systems, Deep Audits, and Content Engineering.",
    images: [
      generateOGImageURL({
        title: "Founder & AI SEO Builder",
        subtitle: "AI SEO · Full-Stack SaaS · AI Agents · Audits · LIONXE™",
        category: "Skills & Capabilities",
        theme: "gold",
      }),
    ],
    creator: "@SufianWebDev",
  },

  alternates: {
    canonical: `${getBaseUrl()}/skills`,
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

/* ═══════════════════════════════════════════════════════════════════════
   PAGE COMPONENT — renders schema + client tree
   ═══════════════════════════════════════════════════════════════════════ */
export default function SkillsPage() {
  /* ── Schema 1: ProfilePage + Person (core identity) ── */
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${getBaseUrl()}/skills`,
    name: "Skills & Capabilities — Sufian Mustafa",
    description:
      "A hierarchical capability map grounded in shipped projects: AI SEO & Systems Building at the crown, supported by Technical SEO, Full-Stack AI SaaS Engineering, AI Agents & Applied Systems, Deep Research & Audits, and Content Engineering.",
    mainEntity: {
      "@type": "Person",
      name: "Sufian Mustafa",
      jobTitle: "Founder & AI SEO Builder",
      url: "https://sufianmustafa.com",
      sameAs: [
        "https://doitwithai.tools",
        "https://github.com/sufi0900",
        "https://www.linkedin.com/in/sufian-mustafa/",
        "https://x.com/SufianWebDev",
        "https://dev.to/sufian",
        "https://medium.com/@sufianmustafa0900",
        "https://substack.com/@sufianai",
      ],
      alumniOf: {
        "@type": "EducationalOrganization",
        name: "Abdul Wali Khan University Mardan (AWKUM)",
      },
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Master's Degree",
        educationalLevel: "Postgraduate",
        name: "Master of Computer Science (MSc)",
      },
      knowsAbout: [
        {
          "@type": "Thing",
          name: "AI SEO & Systems Building",
          description:
            "Designing and shipping interconnected AI SEO software, search architectures, and applied AI systems from first principles.",
        },
        {
          "@type": "Thing",
          name: "Technical SEO & AI Search Visibility (AEO & GEO)",
          description:
            "Crawl architecture, indexation control, Core Web Vitals, 7+ JSON-LD entity schemas, and optimization for Google AI Overviews, ChatGPT, and Perplexity.",
        },
        {
          "@type": "Thing",
          name: "Full-Stack AI SaaS Engineering",
          description:
            "Production web platforms built with Next.js App Router, React, TypeScript, Cloudflare Workers, Upstash Redis, Supabase, and Sanity CMS.",
        },
        {
          "@type": "Thing",
          name: "Autonomous AI Agents & Voice Systems",
          description:
            "Local-first Windows Electron + Python Agent OS development demonstrated by PC Voice Agent (v5.13.0) and Voxfolio 3D.",
        },
        {
          "@type": "Thing",
          name: "Custom AI Chatbots & MCP Integrations",
          description:
            "Domain-specific chatbots, Vercel AI SDK applications, and Model Context Protocol (MCP) servers demonstrated by Bizoveya.",
        },
        {
          "@type": "Thing",
          name: "Personal Systems & Cross-Device Automation",
          description:
            "Mobile-to-PC remote control web dashboard and Chrome extension engineering demonstrated by Personal PC Control System.",
        },
        {
          "@type": "Thing",
          name: "Enterprise SEO & Network Auditing",
          description:
            "Forensic diagnostics demonstrated through a 190-page, 15-chapter audit of an 87-website network covering 226,200+ URLs.",
        },
        {
          "@type": "Thing",
          name: "LIONXE™ Quality Framework",
          description:
            "A proprietary 4-gate, 16-criterion quality evaluation blueprint covering Logic & Longevity, Internal Optimization, Non-Negotiable Integrity, and Exceptional Execution.",
        },
        {
          "@type": "Thing",
          name: "Prompt Engineering & LLM Orchestration",
          description:
            "Multi-step prompt architectures, structured JSON output contracts, editorial scoring pipelines, and quality guardrails.",
        },
        {
          "@type": "Thing",
          name: "Content Engineering & Multi-Platform Distribution",
          description:
            "Long-form E-E-A-T SEO guides, human + AI search copy formatting, AI-assisted visual workflows, and platform-native syndication.",
        },
      ],
      founder: {
        "@type": "Organization",
        name: "DoItWithAI.tools",
        url: "https://doitwithai.tools",
        description:
          "A solo-built AI SEO platform featuring 100+ free SEO tools, an AI Content Writer Studio, and structured topical authority architecture.",
      },
    },
  };

  /* ── Schema 2: ItemList (all 23 nodes in the skill tree) ── */
  const skillListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Sufian Mustafa — Skill Hierarchy",
    description:
      "Proof-backed capabilities organized from the Apex Crown through 5 Mega Skill Groups and 2 Foundational Roots.",
    numberOfItems: 23,
    itemListOrder: "https://schema.org/ItemListOrderDescending",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "AI SEO & Systems Building", description: "Core discipline combining first-principles learning, AI SEO, full-stack software, and applied AI systems." },
      { "@type": "ListItem", position: 2, name: "Technical SEO & Crawl Architecture", description: "Indexation control, XML sitemaps, Core Web Vitals, and clean dynamic routing." },
      { "@type": "ListItem", position: 3, name: "AI Search Visibility (AEO & GEO)", description: "Structuring content for citations in Google AI Overviews, ChatGPT, and Perplexity." },
      { "@type": "ListItem", position: 4, name: "On-Page SEO & JSON-LD Entity Graphs", description: "7+ structured data schemas, semantic HTML, and intentional internal linking." },
      { "@type": "ListItem", position: 5, name: "Topical Mapping & Intent Architecture", description: "Pillar-cluster content hierarchies and cannibalization prevention." },
      { "@type": "ListItem", position: 6, name: "Next.js, React & TypeScript", description: "App Router, React Server Components, ISR, and 100+ production tools on DoItWithAI.tools." },
      { "@type": "ListItem", position: 7, name: "Backend, Databases & Edge Caching", description: "3-tier caching (SWR + Upstash Redis + Cloudflare Workers/CDN), Supabase, and Sanity CMS." },
      { "@type": "ListItem", position: 8, name: "AI-Augmented Product Engineering", description: "Shipping and debugging complex full-stack systems using structured AI workflows on manual fundamentals." },
      { "@type": "ListItem", position: 9, name: "Editorial UI/UX & Interactive Interfaces", description: "Responsive dark/light design systems, zero layout shift, and interactive workspaces." },
      { "@type": "ListItem", position: 10, name: "Autonomous AI Agents & Voice Systems", description: "Local-first Electron + Python Agent OS architecture powering PC Voice Agent (v5.13.0)." },
      { "@type": "ListItem", position: 11, name: "Prompt Engineering & LLM Orchestration", description: "Multi-step prompt systems, structured outputs, editorial scoring, and quality guardrails." },
      { "@type": "ListItem", position: 12, name: "Custom AI Chatbots & MCP Integrations", description: "Bizoveya monorepo, Vercel AI SDK, Model Context Protocol servers, and Voxfolio 3D." },
      { "@type": "ListItem", position: 13, name: "Personal Systems & Cross-Device Automation", description: "Personal PC Control System — mobile-to-PC remote control web dashboard and Chrome extension." },
      { "@type": "ListItem", position: 14, name: "Enterprise SEO & Network Auditing", description: "190-page, 15-chapter forensic audit of an 87-site (226,200+ URL) network." },
      { "@type": "ListItem", position: 15, name: "LIONXE™ Quality Framework Design", description: "Proprietary 4-gate, 16-criterion evaluation blueprint and scoring methodology." },
      { "@type": "ListItem", position: 16, name: "First-Principles Systems Thinking", description: "Deconstructing unfamiliar technical domains from scratch to architect durable solutions." },
      { "@type": "ListItem", position: 17, name: "Zero-to-One Product & Brand Ownership", description: "Solo founder execution from positioning and architecture through launch and billing." },
      { "@type": "ListItem", position: 18, name: "Long-Form SEO & Authority Writing", description: "Research-backed guides, tool breakdowns, and E-E-A-T editorial standards." },
      { "@type": "ListItem", position: 19, name: "Human + AI Search Copy Architecture", description: "Formatting copy so it converts human readers while remaining clean for crawlers and LLMs." },
      { "@type": "ListItem", position: 20, name: "AI-Assisted Visual & Media Workflows", description: "Structured visual prompting, Canva production layouts, and short-form video scripting." },
      { "@type": "ListItem", position: 21, name: "Multi-Platform Content Distribution", description: "Platform-native adaptation across LinkedIn, X, Dev.to, Medium, Substack, Pinterest, and YouTube." },
      { "@type": "ListItem", position: 22, name: "Manual Web Development Foundation", description: "HTML5, CSS3, core JavaScript, and MERN full-stack engineering baseline." },
      { "@type": "ListItem", position: 23, name: "Computer Science & Analytical Logic", description: "Master of Computer Science (MSc, AWKUM) — algorithms and structured problem-solving." },
    ],
  };

  /* ── Schema 3: BreadcrumbList ── */
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: getBaseUrl() },
      { "@type": "ListItem", position: 2, name: "Skills & Capabilities", item: `${getBaseUrl()}/skills` },
    ],
  };

  /* ── Schema 4: WebPage ── */
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Skills & Capabilities — Sufian Mustafa",
    url: `${getBaseUrl()}/skills`,
    description:
      "An interactive hierarchical map of proof-backed capabilities spanning AI SEO, Full-Stack AI SaaS, AI Agents & Applied Systems, Deep Audits, LIONXE™, and Content Engineering.",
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
      cssSelector: [".vt-header h1", ".vt-header p", ".ot-crown-skill"],
    },
  };

  return (
    <>
      <Script
        id="schema-profile"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id="schema-skill-list"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(skillListSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id="schema-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id="schema-webpage"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
        strategy="afterInteractive"
      />

      <SkillTreeClient />
    </>
  );
}
