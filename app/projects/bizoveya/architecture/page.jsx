// app/projects/bizoveya/architecture/page.jsx
// Dedicated Technical Architecture Specification route with SSR Schema.org @graph
import React from "react";
import { notFound } from "next/navigation";
import { PROJECTS, getProjectBySlug } from "../../projectsData";
import { BIZOVEYA_ASSETS } from "../bizoveyaData";
import {
  JsonLd,
  buildArchitectureJsonLd,
  buildArchitectureMetadata,
} from "../../_seo/projectSeo";
import BizoveyaArchitecture from "./BizoveyaArchitecture";

export function generateMetadata() {
  return buildArchitectureMetadata({
    slug: "bizoveya",
    title: "Next.js 15 Monorepo & OAuth 2.1 MCP Server Architecture",
    description:
      "Systems architecture for Bizoveya v1.26.0: dual-app Next.js 15 pnpm monorepo, 3-role Zod 4 AI campaign workforce, 77 Supabase RLS migrations & OAuth 2.1 MCP.",
    keywords: [
      "Next.js 15 Monorepo Architecture",
      "OAuth 2.1 MCP Server Architecture",
      "AI Agent Workforce Governance",
      "Supabase RLS Policy Architecture",
      "Vercel AI SDK v7",
    ],
    ogImage: BIZOVEYA_ASSETS.heroPlatform,
  });
}

export default function BizoveyaArchitecturePage() {
  const project = getProjectBySlug("bizoveya");
  if (!project) notFound();

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  const jsonLd = buildArchitectureJsonLd({
    slug: "bizoveya",
    projectTitle: project.title,
    headline: "Bizoveya (v1.26.0) — Dual-App Next.js 15 Monorepo & OAuth 2.1 MCP Architecture",
    description:
      "Systems architecture for Bizoveya v1.26.0: dual-app Next.js 15 pnpm monorepo, 3-role Zod 4 AI campaign workforce, 77 Supabase RLS migrations & OAuth 2.1 MCP.",
    image: BIZOVEYA_ASSETS.heroPlatform.src,
    datePublished: "2026-12-26",
    dateModified: "2026-12-27",
    keywords: [
      "Next.js 15 Monorepo Architecture",
      "OAuth 2.1 MCP Server Architecture",
      "AI Agent Workforce Governance",
      "Supabase RLS Policy Architecture",
      "Vercel AI SDK v7",
    ],
    about: [
      "Model Context Protocol",
      "OAuth 2.1",
      "Next.js 15",
      "Supabase RLS",
      "AI Agent Governance",
    ],
    appCategory: "BusinessApplication",
    operatingSystem: "Web",
    isReport: false,
  });

  return (
    <>
      <JsonLd id="bizoveya-arch-graph-ld" data={jsonLd} />
      <BizoveyaArchitecture
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    </>
  );
}
