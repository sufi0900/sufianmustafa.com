"use client";

import React from "react";
import { VOXFOLIO_ASSETS } from "../voxfolioData";
import {
  ARCH_TOC,
  ARCH_BADGES,
  ARCH_OVERVIEW_ROWS,
  ARCH_CAPABILITY_TABLES,
  ARCH_GUARDRAILS,
  ARCH_TECH_STACK_LAYERS,
  ARCH_TECH_MAP,
  ARCH_CODEBASE_COVERAGE,
  ARCH_SURFACE_COVERAGE,
  ARCH_ENV_VARS,
  ARCH_API_ROUTES,
  ARCH_FILE_TREE_NODES,
  ARCH_PROJECT_TREE,
  ARCH_VERIFICATION_CARDS,
  ARCH_ROADMAP,
  ARCH_MERMAID_DIAGRAMS,
} from "./voxfolioArchData";
import VoxfolioProductMapDiagram from "./VoxfolioProductMapDiagram";
import VoxfolioSystemDiagram from "./VoxfolioSystemDiagram";
import VoxfolioVoiceGatewayPipelineDiagram from "./VoxfolioVoiceGatewayPipelineDiagram";
import VoxfolioSnapshotSafetyStateDiagram from "./VoxfolioSnapshotSafetyStateDiagram";
import ArchitectureSpecLayout from "../../_architecture/ArchitectureSpecLayout";
import "../../doitwithai-tools/deepDive.css";
import "../../_architecture/architecture.css";

const VOXFOLIO_SPEC = {
  slug: "voxfolio-3d",
  backLabel: "Back to Voxfolio 3D Deep Dive",
  logo: VOXFOLIO_ASSETS.logo,
  toc: ARCH_TOC,
  hero: {
    versionBadge: "v27+ · Next.js 15 + R3F + AssemblyAI",
    blueprintBadge: "Voice-Directed 3D Studio",
    title: "Voxfolio 3D — Unified Zod Command Bus, 24 kHz Voice & WebGL Architecture",
    lead: (
      <>
        Full systems specification for a Next.js 15, React Three Fiber, and Supabase{" "}
        <strong>voice-directed 3D portfolio studio</strong> spanning{" "}
        <strong>193 strict TypeScript files (~11.9k LOC)</strong>,{" "}
        <strong>50+ typed SiteCommands</strong>, <strong>27 Studio + 8 onboarding voice tools</strong>{" "}
        over <strong>24 kHz PCM AudioWorkletNode</strong>, a{" "}
        <strong>4-provider AI failover gateway</strong>, <strong>17 Supabase RLS migrations</strong>
        , and <strong>177 automated Vitest tests</strong>.
      </>
    ),
    badges: ARCH_BADGES,
    primaryCtaLabel: "Read 10-Chapter Deep Dive",
    secondaryCtaLabel: "Discuss Voice-First AI Architecture",
  },
  overview: {
    id: "overview",
    eyebrow: "01 · Executive Technical Overview",
    title: "Deterministic voice-to-3D portfolio authoring with two-turn safety gates & frozen snapshots",
    lead: (
      <>
        Voxfolio 3D compiles manual UI interactions, text chat, and 24 kHz AssemblyAI voice intents
        through a single Zod 4 <code>discriminatedUnion</code> command bus. Every sensitive
        mutation clears explicit two-turn <code>review_*</code> / <code>confirm_*</code> gates while
        public <code>/p/[slug]</code> routes serve immutable PostgreSQL snapshots backed by
        owner-only RLS.
      </>
    ),
    rows: ARCH_OVERVIEW_ROWS,
  },
  diagrams: [
    {
      id: "product-map",
      icon: "network",
      eyebrow: "02 · Product Map",
      title: "Five coordinated architecture domains radiating from Voxfolio 3D",
      lead: "Drag to pan, Ctrl + scroll to zoom up to 400% with crisp native vector typography, or click any branch or leaf pill to inspect how the unified Zod command bus, 24 kHz AssemblyAI voice pipeline, 4-provider AI gateway, 3D WebGL engine, and immutable snapshots connect.",
      render: () => <VoxfolioProductMapDiagram copySource={ARCH_MERMAID_DIAGRAMS.productMap} />,
    },
    {
      id: "system-overview",
      icon: "layers",
      eyebrow: "03 · System Overview",
      title: "Four-layer topology from 24 kHz AudioWorkletNode & WebGL Studio to 17 Supabase RLS migrations",
      lead: "Trace how browser voice streaming, 3D WebGL scene rendering, and TipTap authoring cross the 29-route Next.js App Router API boundary into the single Zod 4 command bus and owner-scoped PostgreSQL storage. Click any module to spotlight its cross-layer lineage.",
      render: () => <VoxfolioSystemDiagram copySource={ARCH_MERMAID_DIAGRAMS.systemOverview} />,
    },
    {
      id: "voice-gateway-pipeline",
      icon: "workflow",
      eyebrow: "04 · 24 kHz Voice, 4-Provider AI Gateway & Zod Command Pipeline",
      title: "Dual-lane execution: 4-provider failover cascade & zero-LLM deterministic fast path",
      lead: "Every spoken utterance streams off-main-thread at 24 kHz PCM through a single-use ephemeral token gate into 35 allowlisted voice tools—routing complex planning through the 20-second 4-provider cascade and two-turn safety gates while deterministic commands remain operational even offline.",
      render: () => (
        <VoxfolioVoiceGatewayPipelineDiagram copySource={ARCH_MERMAID_DIAGRAMS.voiceGatewayPipeline} />
      ),
    },
    {
      id: "snapshot-safety-states",
      icon: "git-branch",
      eyebrow: "05 · Two-Turn Voice Gates, Atomic Snapshots & Join the Vox State Flow",
      title: "Fail-closed state machines isolating private voice drafts from frozen /p/[slug] releases",
      lead: (
        <>
          Compare both parallel state machines side by side: Flow 01 enforces spoken read-back,
          separate-turn confirmation, and <code>expectedRevision</code> locks before mutating
          drafts, while Flow 02 executes Migration 016 atomic publishing, Migration 007{" "}
          <code>noindex</code> Opportunity Variants with 7-day revocable links, and Migration 013
          rate-limited Join the Vox visitor Q&amp;A.
        </>
      ),
      render: () => (
        <VoxfolioSnapshotSafetyStateDiagram copySource={ARCH_MERMAID_DIAGRAMS.snapshotSafetyState} />
      ),
    },
  ],
  capabilities: {
    id: "capabilities",
    eyebrow: "06 · Subsystems & Engineering Capabilities",
    title: "Complete capability breakdown across Command Bus, 24 kHz Voice, 3D Scenes & Join the Vox",
    tables: ARCH_CAPABILITY_TABLES,
  },
  guardrails: {
    id: "guardrails",
    eyebrow: "07 · Safety, Voice & Publication Guardrails",
    title: "Eight fail-closed invariants preventing hallucinated credentials, voice mis-edits & live leaks",
    lead: "Allowing spoken language to mutate a live 3D web application demands strict structural gates across Zod schemas, ephemeral tokens, provider deadlines, and atomic Postgres snapshots:",
    mode: "table",
    items: ARCH_GUARDRAILS,
  },
  techStack: {
    id: "tech-map",
    eyebrow: "08 · Technology Map & Codebase Coverage",
    title: "193-file Next.js 15 / Three.js footprint & voice/API surface distribution",
    lead: "Built on Next.js 15.5, React 19.1, TypeScript 5.9, Zod 4, AssemblyAI WebSocket streaming, Three.js 0.180 / R3F, and 17 Supabase RLS migrations:",
    layers: ARCH_TECH_STACK_LAYERS,
    rawTitle: "voxfolio-3d-stack.txt",
    rawSpec: ARCH_TECH_MAP,
    charts: [
      {
        key: "codebase",
        label: "Codebase & Migration Split",
        data: ARCH_CODEBASE_COVERAGE,
        centerValue: "193+",
        centerLabel: "TS & SQL Units",
      },
      {
        key: "surface",
        label: "API, Voice Tools & 3D Surface",
        data: ARCH_SURFACE_COVERAGE,
        centerValue: "73",
        centerLabel: "Routes & Tools",
      },
    ],
  },
  contracts: {
    id: "config-routes",
    eyebrow: "09 · Secrets, AI Providers & 29-Route API Surface",
    title: "Server-only provider keys, ephemeral voice tokens & core API contracts",
    lead: "Every AssemblyAI and LLM credential remains strictly server-side while client sessions operate on temporary tokens, revision-checked mutations, and PostgreSQL rate limits:",
    primaryTable: {
      headers: ["Variable / Gate", "Required", "Scope", "Purpose"],
      rows: ARCH_ENV_VARS,
      scopeToneMap: {
        "server-secret": "secret",
        "ci-gate": "optional",
      },
    },
    callout: {
      title: "Zero-Key Browser Posture & Immutable /p/[slug] Snapshots",
      body: (
        <>
          <code>ASSEMBLYAI_API_KEY</code> and all 4 AI gateway keys stay strictly on the Next.js
          server. Voice sessions mint single-use temporary tokens and close with{" "}
          <code>session.end</code>, while live <code>/p/[slug]</code> routes read only Migration 016
          immutable snapshots.
        </>
      ),
    },
    secondaryHeading: "Core Voice, AI Gateway, Studio, Publishing & Join the Vox Endpoints",
    filterGroups: [
      "All",
      "Voice & Tokens",
      "AI Gateway",
      "Studio & CV",
      "Publish & Variants",
      "Join the Vox",
    ],
    secondaryTable: {
      headers: ["Domain", "Endpoint", "Transport", "Role"],
      rows: ARCH_API_ROUTES,
    },
  },
  fileTree: {
    id: "project-structure",
    eyebrow: "10 · Project Structure",
    title: "193-file Next.js 15 & React Three Fiber repository layout (interactive explorer)",
    lead: "Click any folder to expand or collapse modules across the Zod command bus, 24 kHz voice client, 4-provider AI gateway, lazy-loaded 3D scene renderer, 17 Supabase SQL migrations, and 38 Vitest suites:",
    rootTitle: "voice-directed-3d-portfolio-builder/",
    subtitle: "v27+ · 193 TS Files · ~11.9k LOC · 17 SQL Migrations · 177 Vitest",
    nodes: ARCH_FILE_TREE_NODES,
    copyText: ARCH_PROJECT_TREE,
  },
  verification: {
    id: "verification-roadmap",
    eyebrow: "11 · Verification Baseline & Rollout Status",
    title: "177 Vitest assertions, CI bundle-budget caps & architecture roadmap",
    lead: "Every voice tool contract, 4-provider failover budget, 3D WebGL chunk ceiling, and immutable publication lock is continuously verified in code:",
    cards: ARCH_VERIFICATION_CARDS,
    roadmapHeading: "Platform Evolution & Architecture Specification Roadmap",
    roadmapRows: ARCH_ROADMAP,
    closingCta: {
      title: "Want the full 10-chapter Voxfolio 3D engineering deep dive?",
      body: "Explore the interactive voice scenarios, 3D scene family switcher, and engineering hurdles in the full Voxfolio Deep Dive—or reach out to collaborate on voice-first AI interfaces.",
      primaryLabel: "Read Full Deep Dive",
      secondaryLabel: "Start a Technical Conversation",
    },
  },
};

export default function VoxfolioArchitecture({ project, prevProject, nextProject }) {
  return (
    <ArchitectureSpecLayout
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
      spec={VOXFOLIO_SPEC}
    />
  );
}
