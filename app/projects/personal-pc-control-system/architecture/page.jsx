// app/projects/personal-pc-control-system/architecture/page.jsx
// Dedicated Technical Architecture Specification route with SSR Schema.org @graph
import React from "react";
import { notFound } from "next/navigation";
import { PROJECTS, getProjectBySlug } from "../../projectsData";
import { PC_CONTROL_ASSETS } from "../pcControlData";
import {
  JsonLd,
  buildArchitectureJsonLd,
  buildArchitectureMetadata,
} from "../../_seo/projectSeo";
import PcControlArchitecture from "./PcControlArchitecture";

export function generateMetadata() {
  return buildArchitectureMetadata({
    slug: "personal-pc-control-system",
    title: "Mobile-to-PC Remote Control Architecture (Tailscale + Win32)",
    description:
      "Zero-trust phone-to-Windows remote control architecture: loopback FastAPI + SQLite, Tailscale Serve HTTPS, Next.js 16 PWA, Chrome MV3, and Win32 SendInput.",
    keywords: [
      "Mobile to PC Remote Control Architecture",
      "Tailscale Serve FastAPI Security",
      "Win32 SendInput Lease Watchdog",
      "Zero-Trust Remote Desktop PWA",
      "Chrome MV3 Companion Extension",
    ],
    ogImage: PC_CONTROL_ASSETS.heroDashboard,
  });
}

export default function PcControlArchitecturePage() {
  const project = getProjectBySlug("personal-pc-control-system");
  if (!project) notFound();

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  const jsonLd = buildArchitectureJsonLd({
    slug: "personal-pc-control-system",
    projectTitle: project.title,
    headline: "Personal PC Control System (v3.20) — Zero-Trust Mobile-to-Windows Architecture",
    description:
      "Zero-trust phone-to-Windows remote control architecture: loopback FastAPI + SQLite, Tailscale Serve HTTPS, Next.js 16 PWA, Chrome MV3, and Win32 SendInput.",
    image: PC_CONTROL_ASSETS.heroDashboard.src,
    datePublished: "2026-12-26",
    dateModified: "2026-12-27",
    keywords: [
      "Mobile to PC Remote Control Architecture",
      "Tailscale Serve FastAPI Security",
      "Win32 SendInput Lease Watchdog",
      "Zero-Trust Remote Desktop PWA",
      "Chrome MV3 Companion Extension",
    ],
    about: [
      "Tailscale Serve",
      "FastAPI",
      "Win32 SendInput",
      "Next.js 16 PWA",
      "Chrome MV3",
    ],
    appCategory: "UtilitiesApplication",
    operatingSystem: "Windows, iOS, Android",
    isReport: false,
  });

  return (
    <>
      <JsonLd id="personal-pc-control-system-arch-graph-ld" data={jsonLd} />
      <PcControlArchitecture
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    </>
  );
}
