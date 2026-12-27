// app/projects/enterprise-87-site-audit/architecture/page.jsx
// Dedicated Technical Architecture Specification route with SSR Schema.org @graph
import React from "react";
import { notFound } from "next/navigation";
import { PROJECTS, getProjectBySlug } from "../../projectsData";
import { AUDIT_ASSETS } from "../enterpriseAuditData";
import {
  JsonLd,
  buildArchitectureJsonLd,
  buildArchitectureMetadata,
} from "../../_seo/projectSeo";
import EnterpriseAuditArchitecture from "./EnterpriseAuditArchitecture";

export function generateMetadata() {
  return buildArchitectureMetadata({
    slug: "enterprise-87-site-audit",
    title: "Enterprise 87-Site SEO Audit & Clean-Slate Migration Spec",
    description:
      "Forensic systems architecture of a 190-page, 87-domain (226,200+ URL) SEO audit: URL sprawl math, 72/400 LIONXE verdict, and zero-301 clean-slate migration.",
    keywords: [
      "Enterprise Technical SEO Audit Architecture",
      "Multi-Domain Doorway Consolidation",
      "Zero 301 Clean Slate SEO Migration",
      "Crawl Budget Collapse Analysis",
      "Organizational SEO Systems Audit",
    ],
    ogImage: AUDIT_ASSETS.heroArchitecture,
  });
}

export default function EnterpriseAuditArchitecturePage() {
  const project = getProjectBySlug("enterprise-87-site-audit");
  if (!project) notFound();

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  const jsonLd = buildArchitectureJsonLd({
    slug: "enterprise-87-site-audit",
    projectTitle: project.title,
    headline: "Enterprise 87-Site SEO Audit — Forensic Systems & Clean-Slate Migration Architecture",
    description:
      "Forensic systems architecture of a 190-page, 87-domain (226,200+ URL) SEO audit: URL sprawl math, 72/400 LIONXE verdict, and zero-301 clean-slate migration.",
    image: AUDIT_ASSETS.heroArchitecture.src,
    datePublished: "2026-12-27",
    dateModified: "2026-12-27",
    keywords: [
      "Enterprise Technical SEO Audit Architecture",
      "Multi-Domain Doorway Consolidation",
      "Zero 301 Clean Slate SEO Migration",
      "Crawl Budget Collapse Analysis",
      "Organizational SEO Systems Audit",
    ],
    about: [
      "Technical SEO Audit",
      "Crawl Budget Optimization",
      "Domain Consolidation",
      "LIONXE Framework",
      "AI Search Architecture",
    ],
    appCategory: "ReferenceApplication",
    operatingSystem: "Web",
    isReport: true,
  });

  return (
    <>
      <JsonLd id="enterprise-87-site-audit-arch-graph-ld" data={jsonLd} />
      <EnterpriseAuditArchitecture
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    </>
  );
}
