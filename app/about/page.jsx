// app/about/page.jsx — Server Component (SEO + Schema Layer of sufianmustafa.com/about)
// The client-side interactive book lives in ./AboutBookClient.jsx
import React from "react";
import Script from "next/script";
import AboutBookClient from "./AboutBookClient";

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
  title:
    "About Sufian Mustafa — Founder & AI SEO Builder",
  description:
    "The journey of Sufian Mustafa: from a first HTML tag in Notepad to enterprise audits, LIONXE™, Personal PC Control System, PC Voice Agent (v5.13.0), and DoItWithAI.tools Studio.",
  keywords: [
    "Sufian Mustafa",
    "Founder & AI SEO Builder",
    "About",
    "Journey",
    "DoItWithAI Tools",
    "ContentGrit",
    "PC Voice Agent",
    "Personal PC Control System",
    "Voxfolio",
    "Bizoveya",
    "LIONXE Framework",
    "Technical SEO",
    "AI-Augmented Web Engineering",
    "MCS Computer Science",
    "Next.js Developer",
    "Enterprise Digital Audit",
    "Content Architecture",
    "AI SEO",
  ].join(", "),
  authors: [{ name: "Sufian Mustafa", url: "https://sufianmustafa.com" }],
  creator: "Sufian Mustafa",
  publisher: "Sufian Mustafa",
  formatDetection: { email: false, address: false, telephone: false },

  openGraph: {
    title:
      "About Sufian Mustafa — Founder & AI SEO Builder",
    description:
      "Fourteen chapters from a first HTML tag in Notepad to enterprise SEO audits, LIONXE™, Personal PC Control System, PC Voice Agent (v5.13.0), and DoItWithAI.tools Studio.",
    url: `${getBaseUrl()}/about`,
    siteName: "Sufian Mustafa",
    locale: "en_US",
    type: "profile",
    images: [
      {
        url: generateOGImageURL({
          title: "About Sufian Mustafa",
          subtitle: "Founder & AI SEO Builder · DoItWithAI.tools · Applied AI Systems",
          category: "The Journey",
          theme: "gold",
        }),
        width: 1200,
        height: 630,
        alt: "Sufian Mustafa — Founder & AI SEO Builder journey from first HTML tag to AI systems and SaaS",
        type: "image/png",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "About Sufian Mustafa — Founder & AI SEO Builder",
    description:
      "How a first HTML tag in Notepad evolved into enterprise audits, LIONXE™, PC Voice Agent (v5.13.0), and the commercial DoItWithAI.tools Studio.",
    images: [
      generateOGImageURL({
        title: "About Sufian Mustafa",
        subtitle: "Founder & AI SEO Builder · DoItWithAI.tools · Applied AI Systems",
        category: "The Journey",
        theme: "gold",
      }),
    ],
    creator: "@SufianWebDev",
  },

  alternates: {
    canonical: `${getBaseUrl()}/about`,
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

export default function AboutPage() {
  /* ── Schema 1: ProfilePage + Person ── */
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${getBaseUrl()}/about`,
    name: "About Sufian Mustafa — Founder & AI SEO Builder",
    description:
      "The professional journey, first-principles mindset, and execution record of Sufian Mustafa — from computer science foundations through enterprise SEO auditing, applied AI systems, and commercial SaaS.",
    mainEntity: {
      "@type": "Person",
      name: "Sufian Mustafa",
      jobTitle: "Founder & AI SEO Builder",
      url: "https://sufianmustafa.com",
      description:
        "Sufian Mustafa learns deeply and builds real systems with AI — combining technical SEO, full-stack web engineering, applied AI agents, and structured content workflows.",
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
      ],
      alumniOf: {
        "@type": "EducationalOrganization",
        name: "Abdul Wali Khan University Mardan (AWKUM)",
      },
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
      knowsAbout: [
        "AI SEO",
        "Technical SEO",
        "AI Search Visibility",
        "Full-Stack SaaS Engineering",
        "Applied AI Systems",
        "Desktop AI Agents",
        "Content Architecture",
        "LIONXE™ Framework",
        "Enterprise Digital Auditing",
        "Next.js",
        "React",
        "Supabase",
        "Cloudflare Workers",
        "Prompt Engineering",
      ],
      hasOccupation: [
        {
          "@type": "Occupation",
          name: "Founder & AI SEO Builder",
          description:
            "Building commercial AI SEO software, structured content systems, and applied AI tools from first principles.",
        },
      ],
      worksFor: {
        "@type": "Organization",
        name: "DoItWithAI.tools",
        url: "https://doitwithai.tools",
        description:
          "Commercial AI SEO SaaS featuring 100+ free SEO tools, 950+ prompts, and the AI Content Writer & SEO Studio.",
      },
      founder: {
        "@type": "Organization",
        name: "DoItWithAI.tools",
        url: "https://doitwithai.tools",
        description:
          "Solo-built AI SEO platform and Content Writer Studio evolving toward ContentGrit.",
      },
    },
  };

  /* ── Schema 2: The journey as an ItemList (timeline for AI bots) ── */
  const journeySchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Sufian Mustafa — Builder Journey",
    description:
      "The chronological journey from computer science foundations to applied AI systems and commercial AI SEO SaaS.",
    numberOfItems: 16,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "BCS Computer Science", description: "Academic foundation in logic, mathematics, and structured problem-solving." },
      { "@type": "ListItem", position: 2, name: "MCS Computer Science", description: "The turning point — first HTML tag in Notepad during a Web Fundamentals class at AWKUM." },
      { "@type": "ListItem", position: 3, name: "Manual Web Development", description: "Hand-coded HTML, CSS, JavaScript, then React, MERN stack, and Next.js + Sanity CMS." },
      { "@type": "ListItem", position: 4, name: "AI as Catalyst", description: "AI entered after the manual foundation — multiplying execution speed without replacing architectural understanding." },
      { "@type": "ListItem", position: 5, name: "Content Writing & SEO", description: "Discovered that search engines are systems. Technical SEO, schema, keyword architecture, and content depth." },
      { "@type": "ListItem", position: 6, name: "18-Month Isolation Grind", description: "Intense focused building — skills, platforms, and builder identity forged under pressure." },
      { "@type": "ListItem", position: 7, name: "DoItWithAI.tools v1", description: "Solo-built AI SEO platform — Next.js 14, Sanity CMS, 8K+ word articles, and pillar-cluster architecture." },
      { "@type": "ListItem", position: 8, name: "Think Higher Consultants", description: "First professional role — Australian immigration/education niche, corporate discipline, and reporting." },
      { "@type": "ListItem", position: 9, name: "WAYWE Gaming Enterprise Audit", description: "Enterprise SEO for UK/US service markets — 87-site network research and 15-chapter diagnostic audit." },
      { "@type": "ListItem", position: 10, name: "LIONXE™ Framework", description: "Documented four-gate quality blueprint with governing laws, sequential evaluation, and scoring logic." },
      { "@type": "ListItem", position: 11, name: "Voxfolio 3D", description: "First standalone AI build — Voice-Directed 3D Portfolio Builder for the AssemblyAI Voice Agent Hackathon." },
      { "@type": "ListItem", position: 12, name: "Bizoveya & Custom AI Chatbots", description: "Dual-app pnpm monorepo business builder, AI agent governance platform, MCP server, and custom chatbots." },
      { "@type": "ListItem", position: 13, name: "Personal PC Control System", description: "Dedicated mobile-to-PC remote control system built through hands-on AI engineering and systems learning." },
      { "@type": "ListItem", position: 14, name: "PC Voice Agent (v5.13.0)", description: "Core AI mega-project — local-first Windows Electron + Python desktop AI Agent OS with voice, chat, autonomous research, and OS execution." },
      { "@type": "ListItem", position: 15, name: "DoItWithAI.tools Mega Upgrade & Studio", description: "100+ free SEO tools, 950+ prompts, and full-stack commercial AI Content Writer & SEO Studio with credits and billing." },
      { "@type": "ListItem", position: 16, name: "Scaling the Studio → ContentGrit", description: "Growing DoItWithAI.tools Studio into ContentGrit while continuing to build next-frontier AI software and future hardware." },
    ],
  };

  /* ── Schema 3: BreadcrumbList ── */
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: getBaseUrl() },
      { "@type": "ListItem", position: 2, name: "About", item: `${getBaseUrl()}/about` },
    ],
  };

  /* ── Schema 4: WebPage ── */
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "About Sufian Mustafa",
    url: `${getBaseUrl()}/about`,
    description:
      "The complete builder journey from computer science foundations through enterprise SEO audits, applied AI systems, and commercial SaaS — told as an interactive book.",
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
      cssSelector: [".bk-cover-title", ".bk-cover-tag", ".bk-ch-title"],
    },
  };

  /* ── Schema 5: CreativeWork (the LIONXE™ framework as an authored work) ── */
  const lionxeSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: "LIONXE™ Framework",
    url: "https://lionxe.com",
    author: {
      "@type": "Person",
      name: "Sufian Mustafa",
      url: "https://sufianmustafa.com",
    },
    description:
      "A proprietary four-gate digital quality and auditing blueprint — Logic & Longevity, Internal Optimization, Non-Negotiable Integrity, Exceptional Execution.",
    genre: "Quality Framework",
    inLanguage: "en",
  };

  return (
    <>
      <Script
        id="schema-about-profile"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id="schema-about-journey"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(journeySchema) }}
        strategy="afterInteractive"
      />
      <Script
        id="schema-about-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id="schema-about-webpage"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id="schema-about-lionxe"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(lionxeSchema) }}
        strategy="afterInteractive"
      />

      <AboutBookClient />
    </>
  );
}
