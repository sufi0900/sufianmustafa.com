// app/projects/voxfolio-3d/architecture/page.jsx
// Dedicated Technical Architecture Specification route with SSR Schema.org @graph
import React from "react";
import { notFound } from "next/navigation";
import { PROJECTS, getProjectBySlug } from "../../projectsData";
import { VOXFOLIO_ASSETS } from "../voxfolioData";
import {
  JsonLd,
  buildArchitectureJsonLd,
  buildArchitectureMetadata,
} from "../../_seo/projectSeo";
import VoxfolioArchitecture from "./VoxfolioArchitecture";

export function generateMetadata() {
  return buildArchitectureMetadata({
    slug: "voxfolio-3d",
    title: "Voice-Directed 3D Studio Architecture (R3F + AssemblyAI)",
    description:
      "Technical architecture for Voxfolio 3D: 24 kHz PCM AssemblyAI voice streaming, 50+ command Zod bus, 4-provider AI failover gateway, and React Three Fiber.",
    keywords: [
      "React Three Fiber Studio Architecture",
      "AssemblyAI 24 kHz Voice Pipeline",
      "4-Provider AI Failover Gateway",
      "Zod Discriminated Union Command Bus",
      "Voxfolio 3D Architecture",
    ],
    ogImage: VOXFOLIO_ASSETS.heroStudio,
  });
}

export default function VoxfolioArchitecturePage() {
  const project = getProjectBySlug("voxfolio-3d");
  if (!project) notFound();

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  const jsonLd = buildArchitectureJsonLd({
    slug: "voxfolio-3d",
    projectTitle: project.title,
    headline: "Voxfolio 3D — Voice-Directed React Three Fiber & AssemblyAI Architecture",
    description:
      "Technical architecture for Voxfolio 3D: 24 kHz PCM AssemblyAI voice streaming, 50+ command Zod bus, 4-provider AI failover gateway, and React Three Fiber.",
    image: VOXFOLIO_ASSETS.heroStudio.src,
    datePublished: "2026-12-26",
    dateModified: "2026-12-27",
    keywords: [
      "React Three Fiber Studio Architecture",
      "AssemblyAI 24 kHz Voice Pipeline",
      "4-Provider AI Failover Gateway",
      "Zod Discriminated Union Command Bus",
      "Voxfolio 3D Architecture",
    ],
    about: [
      "React Three Fiber",
      "AssemblyAI",
      "Next.js 15",
      "Supabase",
      "Voice-Directed 3D UI",
    ],
    appCategory: "DesignApplication",
    operatingSystem: "Web",
    isReport: false,
  });

  return (
    <>
      <JsonLd id="voxfolio-3d-arch-graph-ld" data={jsonLd} />
      <VoxfolioArchitecture
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    </>
  );
}
