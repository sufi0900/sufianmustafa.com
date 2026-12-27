// app/projects/personal-pc-control-system/architecture/page.jsx
// Dedicated Technical Architecture Specification route for Personal PC Control System (v3.20)
import React from "react";
import Script from "next/script";
import { notFound } from "next/navigation";
import { PROJECTS, getProjectBySlug } from "../../projectsData";
import { PC_CONTROL_ASSETS } from "../pcControlData";
import PcControlArchitecture from "./PcControlArchitecture";

function getBaseUrl() {
  if (process.env.NODE_ENV === "production") return "https://sufianmustafa.com";
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  return "http://localhost:3000";
}

export function generateMetadata() {
  const baseUrl = getBaseUrl();
  const canonicalUrl = `${baseUrl}/projects/personal-pc-control-system/architecture`;
  const title =
    "Personal PC Control System (v3.20) — Technical Architecture & Zero-Trust Blueprint | Sufian Mustafa";
  const description =
    "Interactive technical architecture specification for Personal PC Control System (v3.20): loopback-only FastAPI companion (127.0.0.1:8765), Tailscale Serve private HTTPS, static Next.js 16 mobile PWA, Chrome MV3 bridge, and 250ms Win32 SendInput lease watchdogs.";

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: "Personal PC Control System (v3.20) — System Architecture Blueprint | Sufian Mustafa",
      description,
      url: canonicalUrl,
      siteName: "Sufian Mustafa",
      locale: "en_US",
      type: "article",
      images: [
        {
          url: PC_CONTROL_ASSETS.heroDashboard.src,
          width: PC_CONTROL_ASSETS.heroDashboard.width,
          height: PC_CONTROL_ASSETS.heroDashboard.height,
          alt: PC_CONTROL_ASSETS.heroDashboard.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Personal PC Control System (v3.20) — Architecture Blueprint",
      description,
      creator: "@SufianWebDev",
      images: [PC_CONTROL_ASSETS.heroDashboard.src],
    },
  };
}

export default function PcControlArchitecturePage() {
  const project = getProjectBySlug("personal-pc-control-system");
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
      "Personal PC Control System (v3.20) — Zero-Trust Mobile-to-Windows Remote Bridge Architecture",
    description:
      "Complete systems architecture, interactive product map, loopback Tailscale Serve security perimeter, 250ms Win32 SendInput lease guardrails, and Chrome MV3 passive voice bridge specification.",
    url: `${baseUrl}/projects/personal-pc-control-system/architecture`,
    image: PC_CONTROL_ASSETS.heroDashboard.src,
    dateModified: "2026-12-27",
    isPartOf: {
      "@type": "TechArticle",
      url: `${baseUrl}/projects/personal-pc-control-system`,
      name: "Personal PC Control System Deep Dive",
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
        id="pcc-arch-breadcrumb-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="pcc-arch-techarticle-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(techSpecSchema) }}
      />
      <PcControlArchitecture
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    </>
  );
}
