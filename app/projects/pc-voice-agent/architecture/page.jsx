// app/projects/pc-voice-agent/architecture/page.jsx
// Dedicated Technical Architecture Specification route for PC Voice Agent (v5.13.0)
import React from "react";
import Script from "next/script";
import { notFound } from "next/navigation";
import { PROJECTS, getProjectBySlug } from "../../projectsData";
import { PC_VOICE_ASSETS } from "../pcVoiceAgentData";
import PcVoiceAgentArchitecture from "./PcVoiceAgentArchitecture";

function getBaseUrl() {
  if (process.env.NODE_ENV === "production") return "https://sufianmustafa.com";
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  return "http://localhost:3000";
}

export function generateMetadata() {
  const baseUrl = getBaseUrl();
  const canonicalUrl = `${baseUrl}/projects/pc-voice-agent/architecture`;
  const title =
    "PC Voice Agent (v5.13.0) — Technical Architecture & System Blueprint | Sufian Mustafa";
  const description =
    "Interactive technical architecture specification for PC Voice Agent (v5.13.0): 5-layer local-first Windows 11 AI Agent OS topology, 3–5s Qwen 3.5 9B turn pipeline, 10 safety guardrails, loopback FastAPI surface, folder structure, and 1,000+ automated tests.";

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: "PC Voice Agent (v5.13.0) — System Architecture Blueprint | Sufian Mustafa",
      description,
      url: canonicalUrl,
      siteName: "Sufian Mustafa",
      locale: "en_US",
      type: "article",
      images: [
        {
          url: PC_VOICE_ASSETS.heroWorkspace.src,
          width: PC_VOICE_ASSETS.heroWorkspace.width,
          height: PC_VOICE_ASSETS.heroWorkspace.height,
          alt: PC_VOICE_ASSETS.heroWorkspace.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "PC Voice Agent (v5.13.0) — System Architecture Blueprint",
      description,
      creator: "@SufianWebDev",
      images: [PC_VOICE_ASSETS.heroWorkspace.src],
    },
  };
}

export default function PcVoiceAgentArchitecturePage() {
  const project = getProjectBySlug("pc-voice-agent");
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
    headline: "PC Voice Agent (v5.13.0) — Local-First Windows AI Agent OS System Architecture",
    description:
      "Complete 5-layer system architecture, interactive pan-and-zoom diagrams, loopback FastAPI contracts, safety guardrails, and verification matrix for PC Voice Agent v5.13.0.",
    url: `${baseUrl}/projects/pc-voice-agent/architecture`,
    image: PC_VOICE_ASSETS.heroWorkspace.src,
    dateModified: "2026-12-26",
    isPartOf: {
      "@type": "TechArticle",
      url: `${baseUrl}/projects/pc-voice-agent`,
      name: "PC Voice Agent (v5.13.0) Deep Dive",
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
        id="pva-arch-breadcrumb-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="pva-arch-techarticle-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(techSpecSchema) }}
      />
      <PcVoiceAgentArchitecture
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    </>
  );
}
