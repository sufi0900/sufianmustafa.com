// app/projects/page.jsx — Server Component (SEO + SSR Schema Layer for Flagship Projects)
import React from "react";
import ProjectsClient from "./ProjectsClient";
import { PROJECTS } from "./projectsData";
import {
  DEFAULT_ROBOTS,
  JsonLd,
  getAuthorEntity,
  getBaseUrl,
} from "./_seo/projectSeo";

function generateOGImageURL(params) {
  const baseURL = `${getBaseUrl()}/api/og`;
  const searchParams = new URLSearchParams(params);
  return `${baseURL}?${searchParams.toString()}`;
}

export const metadata = {
  title: "AI SEO SaaS & Systems Architecture Projects | Sufian Mustafa",
  description:
    "Explore 7 flagship builds by Sufian Mustafa: AI SEO SaaS, local 9B Windows voice agent, zero-trust PC control, Next.js 15 MCP server, 3D studio & audits.",
  keywords: [
    "AI SEO SaaS Projects",
    "System Architecture Portfolio",
    "Local Windows AI Voice Agent",
    "Next.js 15 MCP Server",
    "Zero-Trust Phone to PC Remote Control",
    "React Three Fiber Voice 3D Studio",
    "Enterprise Technical SEO Audit",
    "LIONXE Quality Framework",
    "DoItWithAI.tools",
    "Sufian Mustafa",
  ].join(", "),
  authors: [{ name: "Sufian Mustafa", url: "https://sufianmustafa.com" }],
  creator: "Sufian Mustafa",
  publisher: "Sufian Mustafa",
  formatDetection: { email: false, address: false, telephone: false },

  openGraph: {
    title: "AI SEO SaaS & Systems Architecture Projects | Sufian Mustafa",
    description:
      "Seven flagship builds with full engineering deep dives and 28 interactive vector architecture diagrams spanning AI SEO SaaS, local AI agents, and MCP systems.",
    url: `${getBaseUrl()}/projects`,
    siteName: "Sufian Mustafa",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: generateOGImageURL({
          title: "Flagship Projects",
          subtitle: "AI SEO SaaS · Local AI Agents · 28 Architecture Diagrams",
          category: "Projects",
          theme: "gold",
        }),
        width: 1200,
        height: 630,
        alt: "Sufian Mustafa — Flagship AI SEO & Applied AI Systems Architecture Projects",
        type: "image/png",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "AI SEO SaaS & Systems Architecture Projects | Sufian Mustafa",
    description:
      "Seven flagship systems with engineering deep dives and 28 interactive vector architecture diagrams by Sufian Mustafa.",
    images: [
      generateOGImageURL({
        title: "Flagship Projects",
        subtitle: "AI SEO SaaS · Local AI Agents · 28 Architecture Diagrams",
        category: "Projects",
        theme: "gold",
      }),
    ],
    creator: "@SufianWebDev",
  },

  alternates: { canonical: `${getBaseUrl()}/projects` },
  robots: DEFAULT_ROBOTS,
};

export default function WorkPage() {
  const baseUrl = getBaseUrl();
  const author = getAuthorEntity(baseUrl);

  const projectsGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${baseUrl}/projects#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${baseUrl}/projects` },
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": `${baseUrl}/projects#webpage`,
        name: "AI SEO SaaS & Systems Architecture Projects — Sufian Mustafa",
        url: `${baseUrl}/projects`,
        inLanguage: "en-US",
        description:
          "Seven flagship systems spanning AI SEO SaaS, local-first desktop AI agents, zero-trust mobile-to-PC control, MCP servers, enterprise research, and quality frameworks.",
        isPartOf: { "@type": "WebSite", name: "Sufian Mustafa", url: baseUrl },
        about: author,
        mainEntity: { "@id": `${baseUrl}/projects#itemlist` },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".work-lede"],
        },
      },
      {
        "@type": "ItemList",
        "@id": `${baseUrl}/projects#itemlist`,
        name: "Sufian Mustafa — Flagship Projects & Architecture Specifications",
        description:
          "Seven flagship software, AI agent, research, and framework projects paired with interactive technical architecture blueprints.",
        numberOfItems: PROJECTS.length,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        itemListElement: PROJECTS.map((project, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            url: `${baseUrl}/projects/${project.slug}`,
            author,
            description: project.summary,
            genre: project.genre,
            dateCreated: project.dateCreated,
            hasPart: {
              "@type": "TechArticle",
              name: `${project.title} — Technical Architecture Specification`,
              url: `${baseUrl}/projects/${project.slug}/architecture`,
            },
          },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd id="schema-projects-graph" data={projectsGraph} />
      <ProjectsClient />
    </>
  );
}
