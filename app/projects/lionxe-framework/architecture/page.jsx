// app/projects/lionxe-framework/architecture/page.jsx
// Dedicated Technical Architecture Specification route with SSR Schema.org @graph
import React from "react";
import { notFound } from "next/navigation";
import { PROJECTS, getProjectBySlug } from "../../projectsData";
import { LIONXE_ASSETS } from "../lionxeData";
import {
  JsonLd,
  buildArchitectureJsonLd,
  buildArchitectureMetadata,
} from "../../_seo/projectSeo";
import LionxeArchitecture from "./LionxeArchitecture";

export function generateMetadata() {
  return buildArchitectureMetadata({
    slug: "lionxe-framework",
    title: "LIONXE™ Architecture: 4-Gate Scoring Engine & Next.js 14 App",
    description:
      "Technical spec for LIONXE™: 4-gate, 16-criterion (400-point) audit scoring engine, 96/400 neutral baseline, Next.js 14 + Sanity 3 + Upstash Redis prototype.",
    keywords: [
      "Website Quality Audit Scoring Engine",
      "400-Point Digital Audit Framework",
      "Epistemic Scoring Architecture",
      "Next.js 14 Sanity Upstash Redis",
      "LIONXE Quality Framework",
    ],
    ogImage: LIONXE_ASSETS.platformHero,
  });
}

export default function LionxeArchitecturePage() {
  const project = getProjectBySlug("lionxe-framework");
  if (!project) notFound();

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  const jsonLd = buildArchitectureJsonLd({
    slug: "lionxe-framework",
    projectTitle: project.title,
    headline: "LIONXE™ Quality Framework — 4-Gate Scoring Engine & Next.js 14 Prototype Architecture",
    description:
      "Technical spec for LIONXE™: 4-gate, 16-criterion (400-point) audit scoring engine, 96/400 neutral baseline, Next.js 14 + Sanity 3 + Upstash Redis prototype.",
    image: LIONXE_ASSETS.platformHero.src,
    datePublished: "2026-12-27",
    dateModified: "2026-12-27",
    keywords: [
      "Website Quality Audit Scoring Engine",
      "400-Point Digital Audit Framework",
      "Epistemic Scoring Architecture",
      "Next.js 14 Sanity Upstash Redis",
      "LIONXE Quality Framework",
    ],
    about: [
      "Website Quality Scoring",
      "Epistemic Audit Rubric",
      "Next.js 14",
      "Sanity CMS 3",
      "Upstash Redis",
    ],
    appCategory: "DeveloperApplication",
    operatingSystem: "Web",
    isReport: false,
  });

  return (
    <>
      <JsonLd id="lionxe-framework-arch-graph-ld" data={jsonLd} />
      <LionxeArchitecture
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    </>
  );
}
