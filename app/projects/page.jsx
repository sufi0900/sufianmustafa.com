// app/projects/page.jsx — Server Component (SEO + Schema Layer for Flagship Projects)
import React from "react";
import Script from "next/script";
import ProjectsClient from "./ProjectsClient";
import { PROJECTS } from "./projectsData";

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
  title: "Projects — Sufian Mustafa | Founder & AI SEO Builder",
  description:
    "Seven flagship projects by Sufian Mustafa: DoItWithAI.tools Studio, PC Voice Agent (v5.13.0), Personal PC Control System, Bizoveya MCP, Voxfolio 3D, 87-Site Enterprise SEO Audit, and LIONXE™.",
  keywords: [
    "Sufian Mustafa Projects",
    "Founder & AI SEO Builder",
    "DoItWithAI Tools",
    "PC Voice Agent",
    "Personal PC Control System",
    "Bizoveya MCP",
    "Voxfolio 3D",
    "Enterprise SEO Audit",
    "LIONXE Framework",
    "AI SaaS Portfolio",
  ].join(", "),
  authors: [{ name: "Sufian Mustafa", url: "https://sufianmustafa.com" }],
  creator: "Sufian Mustafa",
  publisher: "Sufian Mustafa",
  formatDetection: { email: false, address: false, telephone: false },

  openGraph: {
    title: "Projects — Sufian Mustafa | Founder & AI SEO Builder",
    description:
      "Seven flagship systems spanning AI SEO SaaS, local-first desktop AI agents, mobile-to-PC control, enterprise research, and original frameworks.",
    url: `${getBaseUrl()}/projects`,
    siteName: "Sufian Mustafa",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: generateOGImageURL({
          title: "Flagship Projects",
          subtitle: "DoItWithAI.tools · PC Voice Agent · Applied AI & SEO Systems",
          category: "Projects",
          theme: "gold",
        }),
        width: 1200,
        height: 630,
        alt: "Sufian Mustafa — Flagship AI SEO & Applied AI Projects",
        type: "image/png",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Projects — Sufian Mustafa | Founder & AI SEO Builder",
    description:
      "Seven flagship builds: DoItWithAI.tools Studio, PC Voice Agent (v5.13.0), Personal PC Control System, Bizoveya, Voxfolio 3D, 87-Site Audit & LIONXE™.",
    images: [
      generateOGImageURL({
        title: "Flagship Projects",
        subtitle: "DoItWithAI.tools · PC Voice Agent · Applied AI & SEO Systems",
        category: "Projects",
        theme: "gold",
      }),
    ],
    creator: "@SufianWebDev",
  },

  alternates: { canonical: `${getBaseUrl()}/projects` },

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

export default function WorkPage() {
  const baseUrl = getBaseUrl();

  const projectsListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Sufian Mustafa — Flagship Projects",
    description:
      "Seven flagship software, AI agent, research, and framework projects built by Sufian Mustafa.",
    numberOfItems: PROJECTS.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: PROJECTS.map((project, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "CreativeWork",
        name: project.title,
        url: `${baseUrl}/projects/${project.slug}`,
        author: { "@type": "Person", name: "Sufian Mustafa", url: baseUrl },
        description: project.summary,
        genre: project.genre,
        dateCreated: project.dateCreated,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${baseUrl}/projects` },
    ],
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Projects — Sufian Mustafa",
    url: `${baseUrl}/projects`,
    description:
      "Seven flagship builds spanning AI SEO SaaS, local-first desktop AI agents, mobile-to-PC systems, enterprise research, and frameworks.",
    isPartOf: { "@type": "WebSite", name: "Sufian Mustafa", url: baseUrl },
    about: {
      "@type": "Person",
      name: "Sufian Mustafa",
      jobTitle: "Founder & AI SEO Builder",
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".work-lede"],
    },
  };

  return (
    <>
      <Script
        id="schema-work-list"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsListSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id="schema-work-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id="schema-work-webpage"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
        strategy="afterInteractive"
      />
      <ProjectsClient />
    </>
  );
}
