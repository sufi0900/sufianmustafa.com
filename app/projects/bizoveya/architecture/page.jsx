// app/projects/bizoveya/architecture/page.jsx
// Dedicated Technical Architecture Specification route for Bizoveya (v1.26.0)
import React from "react";
import Script from "next/script";
import { notFound } from "next/navigation";
import { PROJECTS, getProjectBySlug } from "../../projectsData";
import { BIZOVEYA_ASSETS } from "../bizoveyaData";
import BizoveyaArchitecture from "./BizoveyaArchitecture";

function getBaseUrl() {
  if (process.env.NODE_ENV === "production") return "https://sufianmustafa.com";
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  return "http://localhost:3000";
}

export function generateMetadata() {
  const baseUrl = getBaseUrl();
  const canonicalUrl = `${baseUrl}/projects/bizoveya/architecture`;
  const title =
    "Bizoveya (v1.26.0) — Dual-App AI Platform & MCP Server Architecture | Sufian Mustafa";
  const description =
    "Interactive technical architecture specification for Bizoveya (v1.26.0): CI-isolated Next.js 15 dual-app pnpm monorepo, 3-role Zod 4 AI campaign workforce, stateless OAuth 2.1 Bearer-only JSON-RPC 2.0 MCP server (14 tools), 14 operator governance consoles, 77 Supabase RLS migrations, and 720 Vitest tests.";

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: "Bizoveya (v1.26.0) — System Architecture Blueprint | Sufian Mustafa",
      description,
      url: canonicalUrl,
      siteName: "Sufian Mustafa",
      locale: "en_US",
      type: "article",
      images: [
        {
          url: BIZOVEYA_ASSETS.heroPlatform.src,
          width: BIZOVEYA_ASSETS.heroPlatform.width,
          height: BIZOVEYA_ASSETS.heroPlatform.height,
          alt: BIZOVEYA_ASSETS.heroPlatform.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Bizoveya (v1.26.0) — Dual-App AI & MCP Architecture Blueprint",
      description,
      creator: "@SufianWebDev",
      images: [BIZOVEYA_ASSETS.heroPlatform.src],
    },
  };
}

export default function BizoveyaArchitecturePage() {
  const project = getProjectBySlug("bizoveya");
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
    headline:
      "Bizoveya (v1.26.0) — Dual-App AI Governance Platform & Stateless MCP Server Architecture",
    description:
      "Complete systems architecture, interactive product map, dual-app CI isolation, 3-role Zod 4 AI campaign workforce, OAuth 2.1 Bearer-only JSON-RPC 2.0 MCP server, and 77 Supabase RLS migrations.",
    url: `${baseUrl}/projects/bizoveya/architecture`,
    image: BIZOVEYA_ASSETS.heroPlatform.src,
    dateModified: "2026-12-27",
    isPartOf: {
      "@type": "TechArticle",
      url: `${baseUrl}/projects/bizoveya`,
      name: "Bizoveya Platform Deep Dive",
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
        id="bizoveya-arch-breadcrumb-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="bizoveya-arch-techarticle-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(techSpecSchema) }}
      />
      <BizoveyaArchitecture
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    </>
  );
}
