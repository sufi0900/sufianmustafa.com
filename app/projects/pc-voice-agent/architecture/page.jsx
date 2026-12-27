// app/projects/pc-voice-agent/architecture/page.jsx
// Dedicated Technical Architecture Specification route with SSR Schema.org @graph
import React from "react";
import { notFound } from "next/navigation";
import { PROJECTS, getProjectBySlug } from "../../projectsData";
import { PC_VOICE_ASSETS } from "../pcVoiceAgentData";
import {
  JsonLd,
  buildArchitectureJsonLd,
  buildArchitectureMetadata,
} from "../../_seo/projectSeo";
import PcVoiceAgentArchitecture from "./PcVoiceAgentArchitecture";

export function generateMetadata() {
  return buildArchitectureMetadata({
    slug: "pc-voice-agent",
    title: "Local Windows AI Voice Agent Architecture (Electron + 9B)",
    description:
      "Technical architecture spec for PC Voice Agent v5.13.0: 5-layer local Windows 11 AI Agent OS, 3–5s Qwen 3.5 9B turns, loopback FastAPI, and 1,000+ tests.",
    keywords: [
      "Local Windows AI Voice Agent Architecture",
      "Electron Python FastAPI AI Agent",
      "Local 9B LLM Voice Assistant",
      "Windows 11 OS Control AI",
      "PC Voice Agent v5.13.0",
    ],
    ogImage: PC_VOICE_ASSETS.heroWorkspace,
  });
}

export default function PcVoiceAgentArchitecturePage() {
  const project = getProjectBySlug("pc-voice-agent");
  if (!project) notFound();

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  const jsonLd = buildArchitectureJsonLd({
    slug: "pc-voice-agent",
    projectTitle: project.title,
    headline: "PC Voice Agent (v5.13.0) — Local-First Windows AI Agent OS Architecture",
    description:
      "Technical architecture spec for PC Voice Agent v5.13.0: 5-layer local Windows 11 AI Agent OS, 3–5s Qwen 3.5 9B turns, loopback FastAPI, and 1,000+ tests.",
    image: PC_VOICE_ASSETS.heroWorkspace.src,
    datePublished: "2026-12-26",
    dateModified: "2026-12-27",
    keywords: [
      "Local Windows AI Voice Agent Architecture",
      "Electron Python FastAPI AI Agent",
      "Local 9B LLM Voice Assistant",
      "Windows 11 OS Control AI",
      "PC Voice Agent v5.13.0",
    ],
    about: [
      "Local LLM Voice Agent",
      "Electron",
      "FastAPI",
      "Windows 11 Automation",
      "Crash-Safe Deep Research",
    ],
    appCategory: "DesktopApplication",
    operatingSystem: "Windows 11",
    isReport: false,
  });

  return (
    <>
      <JsonLd id="pc-voice-agent-arch-graph-ld" data={jsonLd} />
      <PcVoiceAgentArchitecture
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    </>
  );
}
