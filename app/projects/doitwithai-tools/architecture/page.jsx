// app/projects/doitwithai-tools/architecture/page.jsx
// Dedicated Technical Architecture Specification route for DoItWithAI.tools
import React from "react";
import Script from "next/script";
import { notFound } from "next/navigation";
import { PROJECTS, getProjectBySlug } from "../../projectsData";
import { R2_ASSETS } from "../doitwithaiData";
import DoItWithAIArchitecture from "./DoItWithAIArchitecture";

function getBaseUrl() {
  if (process.env.NODE_ENV === "production") return "https://sufianmustafa.com";
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  return "http://localhost:3000";
}

export function generateMetadata() {
  const baseUrl = getBaseUrl();
  const canonicalUrl = `${baseUrl}/projects/doitwithai-tools/architecture`;
  const title =
    "DoItWithAI.tools — Technical Architecture & AI SEO SaaS Blueprint | Sufian Mustafa";
  const description =
    "Interactive technical architecture specification for DoItWithAI.tools: Cloudflare Workers OpenNext edge topology, Supabase PostgreSQL (37+ migrations + pgvector RAG), Authority Content Writer Studio, 109 free SEO tools, 960+ prompts, and live Creem billing.";

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: "DoItWithAI.tools — System Architecture Blueprint | Sufian Mustafa",
      description,
      url: canonicalUrl,
      siteName: "Sufian Mustafa",
      locale: "en_US",
      type: "article",
      images: [
        {
          url: R2_ASSETS.homepageHero.src,
          width: R2_ASSETS.homepageHero.width,
          height: R2_ASSETS.homepageHero.height,
          alt: R2_ASSETS.homepageHero.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "DoItWithAI.tools — System Architecture Blueprint",
      description,
      creator: "@SufianWebDev",
      images: [R2_ASSETS.homepageHero.src],
    },
  };
}

export default function DoItWithAIArchitecturePage() {
  const project = getProjectBySlug("doitwithai-tools");
  if (!project) notFound();

  const baseUrl = getBaseUrl();
  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${baseUrl}/projects` },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${baseUrl}/projects/${project.slug}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "System Architecture",
        item: `${baseUrl}/projects/${project.slug}/architecture`,
      },
    ],
  };

  const techSpecSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "DoItWithAI.tools — Full-Stack AI SEO & Authority Content SaaS Architecture",
    description:
      "Complete system architecture, interactive pan-and-zoom product map, pgvector sitemap RAG pipeline, Creem Merchant-of-Record billing guardrails, and Cloudflare Workers edge topology for DoItWithAI.tools.",
    url: `${baseUrl}/projects/doitwithai-tools/architecture`,
    image: R2_ASSETS.homepageHero.src,
    dateModified: "2026-12-26",
    isPartOf: {
      "@type": "TechArticle",
      url: `${baseUrl}/projects/doitwithai-tools`,
      name: "DoItWithAI.tools & AI Content Studio Deep Dive",
    },
    author: {
      "@type": "Person",
      "@id": `${baseUrl}/#person`,
      name: "Sufian Mustafa",
      jobTitle: "Founder & AI SEO Builder",
      url: baseUrl,
    },
    proficiencyLevel: "Expert",
  };

  return (
    <>
      <Script
        id="dwa-arch-breadcrumb-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="dwa-arch-techarticle-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(techSpecSchema) }}
      />
      <DoItWithAIArchitecture
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    </>
  );
}
