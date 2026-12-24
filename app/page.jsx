// app/page.jsx — Server Component (SEO + Schema Layer)
// The client-side interactive hero lives in @/components/Hero/index
import React from "react";
import HeroClient from "@/components/Hero/index";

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
  title: "Sufian Mustafa | Founder & AI SEO Builder",
  description:
    "Sufian Mustafa is a Founder & AI SEO Builder behind DoItWithAI.tools—shipping full-stack AI SEO software, autonomous AI agents, and forensic growth systems.",
  keywords: [
    "Sufian Mustafa",
    "Founder and AI SEO Builder",
    "AI SEO Builder",
    "Technical SEO",
    "Entity SEO",
    "AI Search Optimization",
    "GEO Optimization",
    "AEO Strategy",
    "DoItWithAI.tools",
    "ContentGrit",
    "AI SaaS Builder",
    "AI Agents",
    "Custom AI Chatbots",
    "Model Context Protocol",
    "Next.js",
    "Cloudflare Workers",
    "Supabase",
    "Prompt Engineering",
    "Systems Thinking",
    "LIONXE Framework",
  ].join(", "),
  authors: [{ name: "Sufian Mustafa", url: "https://sufianmustafa.com" }],
  creator: "Sufian Mustafa",
  publisher: "Sufian Mustafa",
  formatDetection: { email: false, address: false, telephone: false },
  metadataBase: new URL(getBaseUrl()),

  openGraph: {
    title: "Sufian Mustafa — Founder & AI SEO Builder",
    description:
      "Founder of DoItWithAI.tools. Learning from first principles and building real systems with AI—from full-stack AI SEO SaaS to autonomous agents and forensic audits.",
    url: getBaseUrl(),
    siteName: "Sufian Mustafa",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: generateOGImageURL({
          title: "Sufian Mustafa",
          subtitle: "Founder & AI SEO Builder · DoItWithAI.tools · AI Agents & Systems",
          category: "Portfolio",
          theme: "gold",
        }),
        width: 1200,
        height: 630,
        alt: "Sufian Mustafa — Founder & AI SEO Builder",
        type: "image/png",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Sufian Mustafa — Founder & AI SEO Builder",
    description:
      "Founder of DoItWithAI.tools. Shipping full-stack AI SEO software, autonomous AI agents, and search-driven growth systems from first principles.",
    images: [
      generateOGImageURL({
        title: "Sufian Mustafa",
        subtitle: "Founder & AI SEO Builder · DoItWithAI.tools · AI Agents & Systems",
        category: "Portfolio",
        theme: "gold",
      }),
    ],
    creator: "@SufianWebDev",
  },

  alternates: {
    canonical: getBaseUrl(),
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

  verification: {
    // Uncomment and add your codes when ready:
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
  },
};

export default function HomePage() {
  const baseUrl = getBaseUrl();

  /* ── Schema 1: WebSite ── */
  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    name: "Sufian Mustafa",
    alternateName: "Sufian Mustafa Portfolio",
    url: baseUrl,
    description:
      "Personal portfolio and build log of Sufian Mustafa — Founder & AI SEO Builder behind DoItWithAI.tools and autonomous AI systems.",
    publisher: {
      "@id": `${baseUrl}/#person`,
    },
  };

  /* ── Schema 2: Person (primary entity for Google Knowledge Graph & LLMs) ── */
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${baseUrl}/#person`,
    name: "Sufian Mustafa",
    givenName: "Sufian",
    familyName: "Mustafa",
    jobTitle: "Founder & AI SEO Builder",
    url: "https://sufianmustafa.com",
    email: "mailto:contact@sufianmustafa.com",
    description:
      "Founder & AI SEO Builder creating DoItWithAI.tools, autonomous AI agents, and search-driven software systems from first principles.",
    image: generateOGImageURL({
      title: "Sufian Mustafa",
      subtitle: "Founder & AI SEO Builder",
      theme: "gold",
    }),
    sameAs: [
      "https://doitwithai.tools",
      "https://github.com/sufi0900",
      "https://www.linkedin.com/in/sufian-mustafa/",
      "https://x.com/SufianWebDev",
      "https://dev.to/sufian",
      "https://medium.com/@sufianmustafa0900",
      "https://substack.com/@sufianai",
      "https://www.youtube.com/@doitwithaitools",
      "https://www.instagram.com/doitwithaitools/",
      "https://linktr.ee/doitwithaitools",
    ],
    alumniOf: [
      {
        "@type": "EducationalOrganization",
        name: "Abdul Wali Khan University Mardan (AWKUM)",
      },
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Master's Degree",
        educationalLevel: "Postgraduate",
        name: "Master of Computer Science (MSc)",
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Bachelor's Degree",
        educationalLevel: "Undergraduate",
        name: "Bachelor of Computer Science (BCS)",
      },
    ],
    hasOccupation: {
      "@type": "Occupation",
      name: "Founder & AI SEO Builder",
      description:
        "Designing and shipping full-stack AI SEO software, autonomous AI agents, and search-driven content systems from first principles.",
      skills: [
        "Technical SEO",
        "AI Search Optimization (GEO / AEO)",
        "Entity SEO & JSON-LD Schema",
        "Full-Stack AI SaaS Development",
        "Next.js & Cloudflare Workers",
        "AI Agents & Autonomous Workflows",
        "Model Context Protocol (MCP)",
        "Prompt Architecture",
        "Content Systems & Editorial Strategy",
        "Enterprise Forensic Auditing",
      ],
    },
    knowsAbout: [
      {
        "@type": "Thing",
        name: "Search Engine Optimization",
        sameAs: "https://en.wikipedia.org/wiki/Search_engine_optimization",
        description:
          "Technical SEO, entity SEO, structured data (JSON-LD), Core Web Vitals, and AI search optimization (GEO/AEO).",
      },
      {
        "@type": "Thing",
        name: "Artificial Intelligence",
        sameAs: "https://en.wikipedia.org/wiki/Artificial_intelligence",
        description:
          "Applied AI workflows, prompt engineering, LLM integration, and AI-assisted full-stack product development.",
      },
      {
        "@type": "Thing",
        name: "AI Agents & Autonomous Systems",
        description:
          "Building local desktop voice agents, mobile task assistants, custom chatbots, and Model Context Protocol (MCP) platforms.",
      },
      {
        "@type": "Thing",
        name: "Full-Stack SaaS Development",
        description:
          "End-to-end web software built on Next.js, React, TypeScript, Tailwind CSS, Cloudflare Workers, Supabase, and Sanity CMS.",
      },
      {
        "@type": "Thing",
        name: "Content Systems & Strategy",
        description:
          "AI Content Writer Studio architecture, pillar-cluster models, E-E-A-T signals, and compounding organic distribution.",
      },
      {
        "@type": "Thing",
        name: "Systems Research & Auditing",
        description:
          "Forensic multi-site diagnostics (190-page, 15-chapter audit across 87 websites / 226,200+ URLs) and the LIONXE™ 4-gate standard.",
      },
    ],
    worksFor: {
      "@type": "Organization",
      "@id": "https://doitwithai.tools/#organization",
      name: "DoItWithAI.tools",
      url: "https://doitwithai.tools",
    },
    founder: [
      {
        "@type": "Organization",
        "@id": "https://doitwithai.tools/#organization",
        name: "DoItWithAI.tools",
        url: "https://doitwithai.tools",
        description:
          "A solo-built AI Content Writer & SEO Studio SaaS featuring 100+ free SEO tools, credit-metered AI workflows, and search-engineered content systems.",
        foundingDate: "2025",
      },
    ],
    nationality: {
      "@type": "Country",
      name: "Pakistan",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Rawalpindi",
      addressCountry: "PK",
    },
  };

  /* ── Schema 3: Organization + Flagship Software (DoItWithAI.tools) ── */
  const productOrgSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": "https://doitwithai.tools/#software",
    name: "DoItWithAI.tools Studio",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://doitwithai.tools",
    description:
      "Full-stack AI Content Writer & SEO Studio SaaS with 100+ free SEO tools, credit-metered workflows, and editorial scoring—evolving into ContentGrit.",
    creator: {
      "@id": `${baseUrl}/#person`,
    },
  };

  /* ── Schema 4: CreativeWork (LIONXE™ Blueprint) ── */
  const lionxeSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: "LIONXE™ Framework",
    author: {
      "@id": `${baseUrl}/#person`,
    },
    description:
      "A four-gate digital quality and auditing methodology — Logic & Longevity, Internal Optimization, Non-Negotiable Integrity, Exceptional Execution — distilled from a 15-chapter, 87-site enterprise audit.",
    genre: "Quality Framework / Audit Methodology",
    inLanguage: "en",
    dateCreated: "2025",
  };

  /* ── Schema 5: BreadcrumbList ── */
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl,
      },
    ],
  };

  /* ── Schema 6: WebPage with SpeakableSpecification ── */
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${baseUrl}/#webpage`,
    name: "Sufian Mustafa — Founder & AI SEO Builder",
    url: baseUrl,
    description:
      "Personal portfolio and build log of Sufian Mustafa — Founder & AI SEO Builder behind DoItWithAI.tools and autonomous AI systems.",
    isPartOf: {
      "@id": `${baseUrl}/#website`,
    },
    about: {
      "@id": `${baseUrl}/#person`,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".hero-fade-in p"],
    },
    mainEntity: {
      "@id": `${baseUrl}/#person`,
    },
  };

  const structuredData = [
    ["schema-website", webSiteSchema],
    ["schema-person", personSchema],
    ["schema-product", productOrgSchema],
    ["schema-lionxe", lionxeSchema],
    ["schema-breadcrumb", breadcrumbSchema],
    ["schema-webpage", webPageSchema],
  ];

  return (
    <>
      <HeroClient />
      {structuredData.map(([id, schema]) => (
        <script
          key={id}
          id={id}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
