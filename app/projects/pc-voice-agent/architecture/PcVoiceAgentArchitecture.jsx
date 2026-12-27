"use client";

import React from "react";
import { PC_VOICE_ASSETS } from "../pcVoiceAgentData";
import {
  ARCH_TOC,
  ARCH_BADGES,
  ARCH_OVERVIEW_ROWS,
  ARCH_CAPABILITY_TABLES,
  ARCH_GUARDRAILS,
  ARCH_TECH_MAP,
  ARCH_TECH_STACK_LAYERS,
  ARCH_CODEBASE_COVERAGE,
  ARCH_CAPABILITY_COVERAGE,
  ARCH_ENV_VARS,
  ARCH_IPC_ROUTES,
  ARCH_PROJECT_TREE,
  ARCH_FILE_TREE_NODES,
  ARCH_VERIFICATION_CARDS,
  ARCH_ROADMAP,
  ARCH_MERMAID_DIAGRAMS,
} from "./pcVoiceAgentArchData";
import ProductMapDiagram from "./ProductMapDiagram";
import SystemOverviewDiagram from "./SystemOverviewDiagram";
import TurnPipelineDiagram from "./TurnPipelineDiagram";
import HandoffResearchDiagram from "./HandoffResearchDiagram";
import ArchitectureSpecLayout from "../../_architecture/ArchitectureSpecLayout";
import "../../doitwithai-tools/deepDive.css";
import "../pcVoiceAgentDeepDive.css";
import "../../_architecture/architecture.css";

const PC_VOICE_SPEC = {
  slug: "pc-voice-agent",
  backLabel: "Back to PC Voice Agent Deep Dive",
  logo: PC_VOICE_ASSETS.logo,
  toc: ARCH_TOC,
  hero: {
    versionBadge: "v5.13.0 · Verified Code Audit",
    blueprintBadge: "11-Section Blueprint",
    title: "PC Voice Agent (v5.13.0) — System Architecture & Engineering Blueprint",
    lead: (
      <>
        Full technical specification for a local-first Windows 11 AI Agent OS engineered across{" "}
        <strong>100+ iterative versions</strong>, <strong>54,000+ lines of code</strong>,{" "}
        <strong>82 modular conversation-core files</strong>, and{" "}
        <strong>1,000+ automated tests</strong>. Explore crisp vector diagrams with pan, zoom, and
        fullscreen inspection alongside safety guardrails, loopback contracts, and repository
        structure.
      </>
    ),
    badges: ARCH_BADGES,
    primaryCtaLabel: "Read Full Narrative Deep Dive",
    secondaryCtaLabel: "Discuss Local AI Agent Architecture",
  },
  overview: {
    id: "overview",
    eyebrow: "01 · Executive Technical Overview",
    title: "Engineering a real local 9B Agent OS without framework magic",
    lead: "PC Voice Agent is architected from first principles so a quantized 9-billion-parameter local model runs reliably as a daily Windows 11 desktop assistant on consumer GPU hardware—combining whisper-sensitive voice calls, deterministic intent routing, four-tier cognitive memory, crash-safe multi-page web research, and verified OS execution without ever leaving the user's machine.",
    rows: ARCH_OVERVIEW_ROWS,
  },
  diagrams: [
    {
      id: "product-map",
      icon: "network",
      eyebrow: "02 · Product Map",
      title: "Five coordinated domains radiating from one local Agent OS",
      lead: "Drag to pan, Ctrl + scroll to zoom up to 400% with razor-sharp native vector text, or expand fullscreen to inspect how voice, 9B routing, memory/research, OS automation, and zero-lie safety interlock.",
      render: () => <ProductMapDiagram copySource={ARCH_MERMAID_DIAGRAMS.productMap} />,
    },
    {
      id: "system-overview",
      icon: "layers",
      eyebrow: "03 · System Overview",
      title: "Five-layer runtime topology across Electron, Node, Ollama & FastAPI",
      lead: (
        <>
          The UI never invokes OS or browser primitives directly. Every turn passes through
          context-isolated Electron IPC into the 82-module Node conversation core, which serializes
          local 9B inference through Ollama and dispatches verified desktop actions over loopback
          HTTP (<code className="arch-mono">127.0.0.1:8776</code>) authenticated with a timing-safe
          session token.
        </>
      ),
      render: () => <SystemOverviewDiagram copySource={ARCH_MERMAID_DIAGRAMS.systemOverview} />,
    },
    {
      id: "turn-pipeline",
      icon: "workflow",
      eyebrow: "04 · One Turn Pipeline for Every Input",
      title: "How every voice or text turn completes in 3–5 warm seconds",
      lead: "Text chat, recorded voice notes, and live voice calls traverse the exact same five-stage pipeline—pairing deterministic structured routing with dynamic 2–5 tool shortlisting and automatic chat bypass for conceptual or negative turns.",
      render: () => <TurnPipelineDiagram copySource={ARCH_MERMAID_DIAGRAMS.turnPipeline} />,
    },
    {
      id: "handoff-research",
      icon: "git-branch",
      eyebrow: "05 · Human Handoff & Crash-Safe Research State Flows",
      title: "Graceful CAPTCHA/2FA handoff & 20-page disk checkpointing",
      lead: "Long-running browser tasks and deep web research fail in real life when sites throw CAPTCHAs or networks drop mid-crawl. Both workflows are engineered as explicit, recoverable state flows.",
      render: () => (
        <HandoffResearchDiagram copySource={ARCH_MERMAID_DIAGRAMS.handoffAndResearch} />
      ),
    },
  ],
  capabilities: {
    id: "capabilities",
    eyebrow: "06 · Subsystems & Engineering Capabilities",
    title: "Complete capability breakdown across voice, brain & OS layers",
    tables: ARCH_CAPABILITY_TABLES,
  },
  guardrails: {
    id: "guardrails",
    eyebrow: "07 · Safety, Security & Grounding Guardrails",
    title: "Ten enforced invariants protecting the local machine",
    lead: "Autonomous desktop execution is only trustworthy when boundaries are enforced in code rather than prompt prose. Every guardrail below is tested in the automated verification suite:",
    mode: "table",
    items: ARCH_GUARDRAILS,
  },
  techStack: {
    id: "tech-map",
    eyebrow: "08 · Technology Map & Subsystem Coverage",
    title: "Full local stack & interactive codebase distribution",
    lead: "Zero black-box agent frameworks. Every layer from audio capture and GPU queueing to intent routing, memory, and browser automation is explicitly owned and inspectable:",
    layers: ARCH_TECH_STACK_LAYERS,
    rawTitle: "technology-map.txt",
    rawSpec: ARCH_TECH_MAP,
    charts: [
      {
        key: "codebase",
        label: "Codebase Distribution (54,000+ LOC)",
        data: ARCH_CODEBASE_COVERAGE,
        centerValue: "54K+",
        centerLabel: "Lines of Code",
      },
      {
        key: "capabilities",
        label: "Tool & Capability Surface",
        data: ARCH_CAPABILITY_COVERAGE,
        centerValue: "5 Core",
        centerLabel: "OS Domains",
      },
    ],
  },
  contracts: {
    id: "config-routes",
    eyebrow: "09 · Runtime Configuration & Loopback API Surface",
    title: "Security-scoped environment variables & local IPC/HTTP contracts",
    lead: "PC Voice Agent runs strictly local-first. Runtime configuration exposes hardware and loopback tuning without requiring cloud keys, while session tokens stay ephemeral and loopback-scoped.",
    primaryTable: {
      headers: ["Variable", "Required", "Scope", "Purpose"],
      rows: ARCH_ENV_VARS,
      scopeToneMap: {
        "local-only": "local",
        "secret-ephemeral": "secret",
      },
    },
    callout: {
      title: "Security & Privacy Boundary",
      body: (
        <>
          Proprietary system prompts, whisper-VAD tuning thresholds, and local credential files are
          intentionally omitted from this public specification. The FastAPI service refuses
          non-loopback bindings and requires a fresh timing-safe <code>x-agent-token</code> on every
          session boot.
        </>
      ),
    },
    secondaryHeading: "Loopback Service & Electron IPC Contracts",
    filterGroups: [
      "All",
      "Voice & Audio",
      "Browser & MV3",
      "Windows OS",
      "Research & Jobs",
      "Diagnostics",
    ],
    secondaryTable: {
      headers: ["Domain", "Channel / Endpoint", "Transport", "Role"],
      rows: ARCH_IPC_ROUTES,
    },
  },
  fileTree: {
    id: "project-structure",
    eyebrow: "10 · Project Structure",
    title: "Modular repository architecture (interactive file explorer)",
    lead: "Click any folder to expand or collapse layers. Clean separation between the Electron shell, 82-module Node conversation core, Python FastAPI execution service, React workspace, multi-profile MV3 browser bridge, and 1,000+ automated tests:",
    rootTitle: "pc-voice-agent/",
    subtitle: "v5.13.0 · Sanitized Public Tree",
    nodes: ARCH_FILE_TREE_NODES,
    copyText: ARCH_PROJECT_TREE,
  },
  verification: {
    id: "verification-roadmap",
    eyebrow: "11 · Verification Suite & Release Roadmap",
    title: "1,000+ automated tests & path to public Windows release",
    lead: "Every major release from v0.1 to v5.13.0 locked behavior down with automated regression coverage before advancing to the next subsystem:",
    cards: ARCH_VERIFICATION_CARDS,
    roadmapHeading: "Version Evolution & Public Release Roadmap",
    roadmapRows: ARCH_ROADMAP,
    closingCta: {
      title: "Want the narrative engineering story behind these systems?",
      body: "Read the full 9-chapter PC Voice Agent Deep Dive—or reach out to collaborate on local-first AI agents, voice pipelines, and production desktop automation.",
      primaryLabel: "Read Full Deep Dive",
      secondaryLabel: "Start a Technical Conversation",
    },
  },
};

export default function PcVoiceAgentArchitecture({ project, prevProject, nextProject }) {
  return (
    <ArchitectureSpecLayout
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
      spec={PC_VOICE_SPEC}
    />
  );
}
