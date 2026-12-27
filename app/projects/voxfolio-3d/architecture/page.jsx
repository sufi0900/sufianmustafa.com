// app/projects/voxfolio-3d/architecture/page.jsx
// Dedicated Technical Architecture Specification route for Voxfolio 3D
import React from "react";
import Script from "next/script";
import { notFound } from "next/navigation";
import { PROJECTS, getProjectBySlug } from "../../projectsData";
import { VOXFOLIO_ASSETS } from "../voxfolioData";
import VoxfolioArchitecture from "./VoxfolioArchitecture";

function getBaseUrl() {
  if (process.env.NODE_ENV === "production") return "https://sufianmustafa.com";
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  return "http://localhost:3000";
}

export function generateMetadata() {
  const baseUrl = getBaseUrl();
  const canonicalUrl = `${baseUrl}/projects/voxfolio-3d/architecture`;
  const title =
    "Voxfolio 3D — Voice-Directed 3D Portfolio & Zod Command Bus Architecture | Sufian Mustafa";
  const description =
    "Interactive technical architecture specification for Voxfolio 3D: unified Zod 4 discriminatedUnion command bus, 24 kHz PCM AudioWorkletNode AssemblyAI voice pipeline with 35 allowlisted tools, 4-provider AI failover gateway, 4 lazy-loaded React Three Fiber 3D scene families, 17 Supabase RLS migrations, and 177 Vitest tests.";

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: "Voxfolio 3D — System Architecture Blueprint | Sufian Mustafa",
      description,
      url: canonicalUrl,
      siteName: "Sufian Mustafa",
      locale: "en_US",
      type: "article",
      images: [
        {
          url: VOXFOLIO_ASSETS.heroStudio.src,
          width: VOXFOLIO_ASSETS.heroStudio.width,
          height: VOXFOLIO_ASSETS.heroStudio.height,
          alt: VOXFOLIO_ASSETS.heroStudio.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Voxfolio 3D — Voice-Directed 3D & Zod Command Bus Architecture",
      description,
      creator: "@SufianWebDev",
      images: [VOXFOLIO_ASSETS.heroStudio.src],
    },
  };
}

export default function VoxfolioArchitecturePage() {
  const project = getProjectBySlug("voxfolio-3d");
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
      "Voxfolio 3D — Voice-Directed 3D Portfolio Builder & Unified Zod Command Bus Architecture",
    description:
      "Complete systems architecture, interactive product map, 24 kHz PCM AssemblyAI voice pipeline, 4-provider AI failover gateway, lazy-loaded React Three Fiber scenes, atomic snapshot publishing, and 17 Supabase RLS migrations.",
    url: `${baseUrl}/projects/voxfolio-3d/architecture`,
    image: VOXFOLIO_ASSETS.heroStudio.src,
    dateModified: "2026-12-27",
    isPartOf: {
      "@type": "TechArticle",
      url: `${baseUrl}/projects/voxfolio-3d`,
      name: "Voxfolio 3D Deep Dive",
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
        id="voxfolio-arch-breadcrumb-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="voxfolio-arch-techarticle-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(techSpecSchema) }}
      />
      <VoxfolioArchitecture
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    </>
  );
}
