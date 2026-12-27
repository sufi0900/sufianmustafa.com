// app/projects/doitwithai-tools/architecture/page.jsx
// Dedicated Technical Architecture Specification route with SSR Schema.org @graph
import React from "react";
import { notFound } from "next/navigation";
import { PROJECTS, getProjectBySlug } from "../../projectsData";
import { R2_ASSETS } from "../doitwithaiData";
import {
  JsonLd,
  buildArchitectureJsonLd,
  buildArchitectureMetadata,
} from "../../_seo/projectSeo";
import DoItWithAIArchitecture from "./DoItWithAIArchitecture";

export function generateMetadata() {
  return buildArchitectureMetadata({
    slug: "doitwithai-tools",
    title: "DoItWithAI.tools Architecture: pgvector RAG & AI SEO SaaS",
    description:
      "Interactive system architecture for DoItWithAI.tools: Next.js & Cloudflare Workers AI SEO SaaS, pgvector sitemap RAG linking, atomic quotas, and Creem billing.",
    keywords: [
      "AI SEO SaaS Architecture",
      "pgvector RAG Internal Linking",
      "Cloudflare Workers Next.js SaaS",
      "Creem Merchant of Record Billing",
      "DoItWithAI.tools System Blueprint",
    ],
    ogImage: R2_ASSETS.homepageHero,
  });
}

export default function DoItWithAIArchitecturePage() {
  const project = getProjectBySlug("doitwithai-tools");
  if (!project) notFound();

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  const jsonLd = buildArchitectureJsonLd({
    slug: "doitwithai-tools",
    projectTitle: project.title,
    headline: "DoItWithAI.tools — AI SEO SaaS, pgvector RAG & Content Studio Architecture",
    description:
      "Interactive system architecture for DoItWithAI.tools: Next.js & Cloudflare Workers AI SEO SaaS, pgvector sitemap RAG linking, atomic quotas, and Creem billing.",
    image: R2_ASSETS.homepageHero.src,
    datePublished: "2026-12-26",
    dateModified: "2026-12-27",
    keywords: [
      "AI SEO SaaS Architecture",
      "pgvector RAG Internal Linking",
      "Cloudflare Workers Next.js SaaS",
      "Creem Merchant of Record Billing",
      "DoItWithAI.tools System Blueprint",
    ],
    about: [
      "AI SEO SaaS",
      "pgvector RAG",
      "Cloudflare Workers",
      "Next.js App Router",
      "Creem Billing",
    ],
    appCategory: "BusinessApplication",
    operatingSystem: "Web",
    isReport: false,
  });

  return (
    <>
      <JsonLd id="doitwithai-tools-arch-graph-ld" data={jsonLd} />
      <DoItWithAIArchitecture
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    </>
  );
}
