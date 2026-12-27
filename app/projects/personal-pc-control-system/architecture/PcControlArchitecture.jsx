"use client";

import React from "react";
import { PC_CONTROL_ASSETS } from "../pcControlData";
import {
  ARCH_TOC,
  ARCH_BADGES,
  ARCH_OVERVIEW_ROWS,
  ARCH_CAPABILITY_TABLES,
  ARCH_GUARDRAILS,
  ARCH_TECH_STACK_LAYERS,
  ARCH_TECH_MAP,
  ARCH_RUNTIME_COVERAGE,
  ARCH_TEST_COVERAGE,
  ARCH_ENV_VARS,
  ARCH_API_ROUTES,
  ARCH_PROJECT_TREE,
  ARCH_FILE_TREE_NODES,
  ARCH_VERIFICATION_CARDS,
  ARCH_ROADMAP,
  ARCH_MERMAID_DIAGRAMS,
} from "./pcControlArchData";
import PcControlProductMapDiagram from "./PcControlProductMapDiagram";
import PcControlSystemDiagram from "./PcControlSystemDiagram";
import PcControlCommandPipelineDiagram from "./PcControlCommandPipelineDiagram";
import PairingRevocationFlowDiagram from "./PairingRevocationFlowDiagram";
import ArchitectureSpecLayout from "../../_architecture/ArchitectureSpecLayout";
import "../../doitwithai-tools/deepDive.css";
import "../../_architecture/architecture.css";

const PC_CONTROL_SPEC = {
  slug: "personal-pc-control-system",
  backLabel: "Back to Personal PC Control System Deep Dive",
  logo: PC_CONTROL_ASSETS.logo,
  toc: ARCH_TOC,
  hero: {
    versionBadge: "v3.20 · Loopback 127.0.0.1:8765",
    blueprintBadge: "Zero-Trust Remote Bridge",
    title: "Personal PC Control System — Zero-Trust Mobile-to-Windows Architecture",
    lead: (
      <>
        Full systems specification for a deterministic phone-to-PC remote bridge built across{" "}
        <strong>3 lightweight runtimes</strong>, <strong>40 source files (3,302 LOC)</strong>,{" "}
        <strong>27 REST/WebSocket routes</strong>, and a{" "}
        <strong>250ms Win32 SendInput lease watchdog</strong>—bound strictly to{" "}
        <code>127.0.0.1:8765</code> behind Tailscale Serve private HTTPS with zero open router
        ports and zero autonomous LLM agent loops.
      </>
    ),
    badges: ARCH_BADGES,
    primaryCtaLabel: "Read 9-Chapter Deep Dive",
    secondaryCtaLabel: "Compare With PC Voice Agent Spec",
    secondaryCtaHref: "/projects/pc-voice-agent/architecture",
  },
  overview: {
    id: "overview",
    eyebrow: "01 · Executive Technical Overview",
    title: "Deterministic remote control engineered around loopback zero-trust boundaries",
    lead: "PC Assistant (v3.20) deliberately separates deterministic phone-to-PC input, owner-scoped file handoff, and per-site Chrome MV3 website controls from autonomous AI agent loops. Every click, keystroke, and attachment action is explicit, connection-scoped, and protected by physical terminal pairing and hardware watchdogs.",
    rows: ARCH_OVERVIEW_ROWS,
  },
  diagrams: [
    {
      id: "product-map",
      icon: "network",
      eyebrow: "02 · Product Map",
      title: "Five coordinated system domains radiating from PC Assistant v3.20",
      lead: "Drag to pan, Ctrl + scroll to zoom up to 400% with crisp native vector typography, or click any branch or leaf node to trace how the zero-trust Tailscale perimeter, Win32 6-view mobile PWA, Chrome MV3 bridge, 3-runtime stack, and verification suite connect.",
      render: () => <PcControlProductMapDiagram copySource={ARCH_MERMAID_DIAGRAMS.productMap} />,
    },
    {
      id: "system-overview",
      icon: "layers",
      eyebrow: "03 · System Overview",
      title: "Zero-trust Tailscale Serve HTTPS & 3-runtime loopback bridge topology",
      lead: (
        <>
          The phone PWA never speaks to an exposed LAN port or public tunnel. Every frame traverses
          private Tailscale Serve HTTPS into FastAPI bound strictly to <code>127.0.0.1:8765</code> (
          <code>proxy_headers=False</code>), splitting across physical <code>Owner.ps1</code> ACL
          verification, direct Win32 <code>ctypes</code> / owner-scoped file execution, and the
          per-site Chrome MV3 <code>nativeMessaging</code> bridge.
        </>
      ),
      render: () => <PcControlSystemDiagram copySource={ARCH_MERMAID_DIAGRAMS.systemOverview} />,
    },
    {
      id: "command-pipeline",
      icon: "workflow",
      eyebrow: "04 · Input Lease, Chrome MV3 & Passive Voice Pipeline",
      title: "From one-handed mobile gesture to watchdog-guarded Win32 input & scalar voice orb",
      lead: (
        <>
          Every mobile command clears the loopback CSRF and lease gate before branching into either
          the deterministic Win32 lane (<code>SendInput</code>, <code>250ms</code> modifier
          watchdog, and <code>8s input_ack</code>) or the Chrome MV3 lane (4-tuple tab isolation and
          passive <code>voice-hook.js</code> scalar metering with zero second{" "}
          <code>MediaRecorder</code>).
        </>
      ),
      render: () => (
        <PcControlCommandPipelineDiagram copySource={ARCH_MERMAID_DIAGRAMS.commandPipeline} />
      ),
    },
    {
      id: "state-flow",
      icon: "git-branch",
      eyebrow: "05 · Pairing, Revocation & Input Safety State Flow",
      title: "Physical Owner.ps1 terminal enrollment & 250ms Win32 watchdog recovery",
      lead: (
        <>
          Two parallel fail-closed state machines protect the Windows host: physical{" "}
          <code>Owner.ps1</code> pairing mints 8-digit SHA-256 codes (<code>300s</code> TTL) and
          enforces 1-second live WebSocket revocation (<code>4401/4403</code>), while
          connection-scoped desktop leases pair a <code>250ms</code> modifier watchdog with an{" "}
          <code>8s input_ack</code> recovery loop.
        </>
      ),
      render: () => (
        <PairingRevocationFlowDiagram copySource={ARCH_MERMAID_DIAGRAMS.pairingRevocationFlow} />
      ),
    },
  ],
  capabilities: {
    id: "capabilities",
    eyebrow: "06 · Subsystems & Engineering Capabilities",
    title: "Complete capability breakdown across Zero-Trust Transport, Win32 Input & Chrome MV3",
    tables: ARCH_CAPABILITY_TABLES,
  },
  guardrails: {
    id: "guardrails",
    eyebrow: "07 · Zero-Trust Security & Safety Guardrails",
    title: "Ten fail-closed invariants protecting host input, files & tabs",
    lead: "Treating the network as hostile by default requires layered enforcement across Tailscale Serve, FastAPI middleware, SQLite token storage, Win32 watchdogs, and Chrome MV3 tab isolation:",
    mode: "table",
    items: ARCH_GUARDRAILS,
  },
  techStack: {
    id: "tech-map",
    eyebrow: "08 · Technology Map & Codebase Coverage",
    title: "Three-runtime footprint & automated verification distribution",
    lead: "Engineered to run smoothly on consumer hardware (Windows 11 Pro, i7-2600, 20 GB RAM, Android 11 Chrome) without Electron overhead or a Windows Node.js runtime:",
    layers: ARCH_TECH_STACK_LAYERS,
    rawTitle: "pc-control-stack.txt",
    rawSpec: ARCH_TECH_MAP,
    charts: [
      {
        key: "runtimes",
        label: "3-Runtime LOC Split",
        data: ARCH_RUNTIME_COVERAGE,
        centerValue: "3,302",
        centerLabel: "Total LOC",
      },
      {
        key: "tests",
        label: "Verification & Route Surface",
        data: ARCH_TEST_COVERAGE,
        centerValue: "98+20",
        centerLabel: "Auto Checks",
      },
    ],
  },
  contracts: {
    id: "config-routes",
    eyebrow: "09 · Loopback Configuration & API Surface",
    title: "Windows ACL-scoped bindings & 27 loopback REST/WebSocket contracts",
    lead: "Owner secrets and allowlists remain isolated inside Windows ACL-protected storage while mobile and extension clients communicate strictly over authenticated loopback routes.",
    primaryTable: {
      headers: ["Variable / File", "Required", "Scope", "Purpose"],
      rows: ARCH_ENV_VARS,
      scopeToneMap: {
        "loopback-only": "local",
        "windows-acl": "secret",
      },
    },
    callout: {
      title: "Zero-Port-Forwarding Guarantee",
      body: (
        <>
          Port <code>8765</code> is never exposed on <code>0.0.0.0</code> or router NAT rules. All
          remote phone traffic terminates privately over WireGuard-backed Tailscale Serve HTTPS with
          strict Origin/Host checks and per-session CSRF validation.
        </>
      ),
    },
    secondaryHeading: "Core Companion & Extension API Contracts",
    filterGroups: [
      "All",
      "Control & Input",
      "Auth & Pairing",
      "Files & Apps",
      "Extension MV3",
      "Legacy & Health",
    ],
    secondaryTable: {
      headers: ["Domain", "Endpoint", "Transport", "Role"],
      rows: ARCH_API_ROUTES,
    },
  },
  fileTree: {
    id: "project-structure",
    eyebrow: "10 · Project Structure",
    title: "40-file three-runtime repository layout (interactive explorer)",
    lead: "Click any folder to expand or collapse runtimes. Clean separation between the Python FastAPI companion, the static-exported Next.js 16 PWA, and the Chrome MV3 extension:",
    rootTitle: "personal-pc-control-system/",
    subtitle: "v3.20 · 40 Source Files · 3,302 LOC",
    nodes: ARCH_FILE_TREE_NODES,
    copyText: ARCH_PROJECT_TREE,
  },
  verification: {
    id: "verification-roadmap",
    eyebrow: "11 · Verification Baseline & Honest Limits",
    title: "Automated test proof vs. physical hardware acceptance gates",
    lead: "Every engineering claim is separated cleanly between what automated Linux workspace suites prove today and what remains tracked for on-device Windows 11 and Android 11 acceptance:",
    cards: ARCH_VERIFICATION_CARDS,
    roadmapHeading: "Release Evolution & Tracked Cleanup Debt",
    roadmapRows: ARCH_ROADMAP,
    closingCta: {
      title: "Want the full 9-chapter zero-trust build story & audit notes?",
      body: "Read the complete Personal PC Control System Deep Dive—or reach out to collaborate on zero-trust local tooling, Chrome MV3 bridges, and deterministic systems.",
      primaryLabel: "Read Full Deep Dive",
      secondaryLabel: "Start a Technical Conversation",
    },
  },
};

export default function PcControlArchitecture({ project, prevProject, nextProject }) {
  return (
    <ArchitectureSpecLayout
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
      spec={PC_CONTROL_SPEC}
    />
  );
}
