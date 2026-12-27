"use client";

import React from "react";
import { LIONXE_ASSETS } from "../lionxeData";
import {
  ARCH_TOC,
  ARCH_BADGES,
  ARCH_OVERVIEW_ROWS,
  ARCH_CAPABILITY_TABLES,
  ARCH_GUARDRAILS,
  ARCH_TECH_STACK_LAYERS,
  ARCH_TECH_MAP,
  ARCH_RUBRIC_COVERAGE,
  ARCH_PLATFORM_COVERAGE,
  ARCH_GOVERNANCE_GATES,
  ARCH_SYSTEM_CONTRACTS,
  ARCH_FILE_TREE_NODES,
  ARCH_PROJECT_TREE,
  ARCH_VERIFICATION_CARDS,
  ARCH_ROADMAP,
  ARCH_MERMAID_DIAGRAMS,
} from "./lionxeArchData";
import LionxeProductMapDiagram from "./LionxeProductMapDiagram";
import LionxeCascadeEngineDiagram from "./LionxeCascadeEngineDiagram";
import LionxeEvidencePipelineDiagram from "./LionxeEvidencePipelineDiagram";
import LionxePrototypeRuntimeDiagram from "./LionxePrototypeRuntimeDiagram";
import ArchitectureSpecLayout from "../../_architecture/ArchitectureSpecLayout";
import "../../doitwithai-tools/deepDive.css";
import "../../_architecture/architecture.css";

const LIONXE_SPEC = {
  slug: "lionxe-framework",
  backLabel: "Back to LIONXE™ Framework Deep Dive",
  logo: LIONXE_ASSETS.logo,
  toc: ARCH_TOC,
  hero: {
    versionBadge: "4 Gates · 16 Criteria · 400 Points",
    blueprintBadge: "Rubric v1.0 & Next.js 14 Prototype",
    title: "LIONXE™ Quality Framework — 4-Gate Rubric, Epistemic Laws & Prototype Architecture",
    lead: (
      <>
        Full technical specification for <strong>LIONXE™</strong> (pronounced{" "}
        <em>lee-ohn-zay</em>)—a sequential <strong>4-gate, 16-criterion, 400-point</strong>{" "}
        diagnostic doctrine with discrete anchor math (<strong>0·6·12·18·25</strong>), a{" "}
        <strong>96/400 No-Evidence neutral baseline</strong>, hard cascade disqualification, and
        its interactive <strong>Next.js 14.1.4 + Sanity 3 + Upstash Redis + Puppeteer</strong> web
        prototype.
      </>
    ),
    badges: ARCH_BADGES,
    primaryCtaLabel: "Read 10-Chapter Blueprint & Simulator",
    secondaryCtaLabel: "Discuss Quality & AI Audit Architecture",
  },
  overview: {
    id: "overview",
    eyebrow: "01 · Executive Overview",
    title: "Codifying first-principles audit judgment into a 400-point sequential standard",
    lead: "Born directly out of the 190-page, 87-site forensic audit, LIONXE™ replaces flat SEO checklists with a strict four-gate cascade architecture and an interactive Next.js 14 prototype built to demonstrate reproducible, evidence-bounded scoring:",
    rows: ARCH_OVERVIEW_ROWS,
  },
  diagrams: [
    {
      id: "product-map",
      icon: "network",
      eyebrow: "02 · Interactive Framework & Prototype Map (Diagram #1)",
      title: "Five-domain topology: 4-gate rubric, epistemic laws & Next.js 14 web stack",
      lead: "Hover any node for technical details or click a branch to spotlight its complete lineage across the scoring doctrine, epistemic rules, prototype app, caching/export layer, and governance gates:",
      render: () => <LionxeProductMapDiagram copySource={ARCH_MERMAID_DIAGRAMS.productMap} />,
    },
    {
      id: "cascade-engine",
      icon: "layers",
      eyebrow: "03 · 4-Gate Sequential Cascade & Disqualification Engine (Diagram #2)",
      title: "Three-tier evaluation engine: altitude separation, discrete anchors & cascade fails",
      lead: "Trace how the four sequential gates feed the 5-point anchor quantizer, 96/400 No-Evidence baseline, Domain Purity firewall, and deterministic blocker gate into six outcome tiers. Click any node to spotlight its complete lineage:",
      render: () => (
        <LionxeCascadeEngineDiagram copySource={ARCH_MERMAID_DIAGRAMS.cascadeEngine} />
      ),
    },
    {
      id: "evidence-pipeline",
      icon: "workflow",
      eyebrow: "04 · 5-Stage Evidence Filing & Classification Pipeline (Diagram #3)",
      title: "From reproducible public signals through 4 filing laws & 5 scoring rules to verdict",
      lead: "Follow how raw observations are routed strictly by Domain Purity, Violation Homing, Facet separation, and Evidence Ceiling rules before dynamic blocker checks assign final certification tiers:",
      render: () => (
        <LionxeEvidencePipelineDiagram copySource={ARCH_MERMAID_DIAGRAMS.evidencePipeline} />
      ),
    },
    {
      id: "prototype-runtime",
      icon: "git-branch",
      eyebrow: "05 · Prototype Runtime, Multi-Tier Caching & Export State Machine (Diagram #4)",
      title: "Sanity 3, Upstash Redis, IndexedDB offline sync & Puppeteer PDF lifecycle",
      lead: "Trace how structured Sanity 3 audit schemas flow through Upstash Redis caching, webhook invalidation, Next.js 14 App Router hydration, IndexedDB offline persistence, and headless Chromium PDF/OG/llms.txt export surfaces. Click any state node to spotlight its full runtime lineage:",
      render: () => (
        <LionxePrototypeRuntimeDiagram copySource={ARCH_MERMAID_DIAGRAMS.prototypeRuntime} />
      ),
    },
  ],
  capabilities: {
    id: "capabilities",
    eyebrow: "06 · 4-Gate Matrix, Anchor Scale & Prototype Engine",
    title: "Sequential gate architecture, discrete anchor scoring & web subsystems",
    lead: "Every gate enforces a distinct governing law and altitude boundary so surface polish can never hide an extractive model or compliance violation:",
    tables: ARCH_CAPABILITY_TABLES,
  },
  guardrails: {
    id: "guardrails",
    eyebrow: "07 · Epistemic, Scoring & Governance Guardrails",
    title: "Eight non-negotiable rules preventing bias, double-counting & legal exposure",
    lead: "LIONXE™ encodes explicit epistemic boundaries directly into its math so missing evidence is separated from proven failure and every finding lands in one clean home:",
    mode: "cards",
    items: ARCH_GUARDRAILS,
  },
  techStack: {
    id: "tech-stack",
    icon: "sparkles",
    eyebrow: "08 · Prototype Stack & Architecture Distribution",
    title: "Six-layer doctrine-to-web stack & 400-point rubric balance",
    lead: "Switch between the visual stack matrix and copyable raw specification, or toggle the donut chart between the balanced 400-point rubric weights and prototype subsystem surface:",
    layers: ARCH_TECH_STACK_LAYERS,
    rawTitle: "lionxe-framework-spec.txt",
    rawSpec: ARCH_TECH_MAP,
    charts: [
      {
        key: "rubric",
        label: "4-Gate Rubric Weight (400 Pts)",
        data: ARCH_RUBRIC_COVERAGE,
        centerValue: "400",
        centerLabel: "Max Points",
      },
      {
        key: "platform",
        label: "Web Prototype Surface",
        data: ARCH_PLATFORM_COVERAGE,
        centerValue: "33+",
        centerLabel: "Report Visuals",
      },
    ],
  },
  contracts: {
    id: "governance-contracts",
    eyebrow: "09 · Governance Gates & System Contracts",
    title: "Epistemic enforcement gates, API endpoints & field-proof contracts",
    lead: "Every score computation, public assessment boundary, and prototype API route operates under explicit governance contracts:",
    primaryTable: {
      headers: ["Governance Gate", "Requirement", "Scope", "Enforcement Role"],
      rows: ARCH_GOVERNANCE_GATES,
      scopeToneMap: {
        "legal-governance": "secret",
        "prototype-ops": "optional",
      },
    },
    callout: {
      title: "Honest Preview Posture & Commercial Certification Gate",
      body: (
        <>
          LIONXE™ is intentionally documented today as a proprietary quality doctrine, interactive
          web prototype, and live Architect Mode lens—not a commercial certification body. Launching
          public third-party certifications requires specialist domain panels, timestamped evidence
          archives, and a formal <code>Right-of-Reply</code> legal process.
        </>
      ),
    },
    secondaryHeading: "Filterable Rubric, API & Field-Proof Contracts",
    filterGroups: ["All", "Rubric Engine", "API Routes", "Field Proof", "Governance"],
    secondaryTable: {
      headers: ["Domain", "Contract / Route", "Bound / Runtime", "Role"],
      rows: ARCH_SYSTEM_CONTRACTS,
    },
  },
  fileTree: {
    id: "repo-structure",
    eyebrow: "10 · Prototype Repository Architecture",
    title: "Next.js 14 App Router, 33 report visuals & Sanity 3 structure (interactive explorer)",
    lead: (
      <>
        Click any folder to expand or collapse the verified module layout of{" "}
        <code>sufi0900/lionxe</code>:
      </>
    ),
    rootTitle: "sufi0900/lionxe/",
    subtitle: "Next.js 14.1.4 · React 18.2 · Sanity 3 · 33 Report Visuals · Upstash Redis",
    nodes: ARCH_FILE_TREE_NODES,
    copyText: ARCH_PROJECT_TREE,
  },
  verification: {
    id: "verification-roadmap",
    eyebrow: "11 · Verification Baseline & Evolution Roadmap",
    title: "Field validations, honest hygiene audit & active cross-product synergy",
    lead: "LIONXE™ is validated on real diagnostic cases and actively shapes production builds while keeping institutional certification gates transparent:",
    cards: ARCH_VERIFICATION_CARDS,
    roadmapHeading: "Framework Evolution & Architecture Specification Status",
    roadmapRows: ARCH_ROADMAP,
    closingCta: {
      title: "Want to test the live 400-point LIONXE™ interactive score simulator?",
      body: "Try the interactive 16-criterion simulator, inspect the 4 governing laws, and explore all 6 sector lenses in the Deep Dive—or reach out to discuss technical and AI SEO architecture.",
      primaryLabel: "Open Deep Dive & Simulator",
      secondaryLabel: "Start a Technical Conversation",
    },
  },
};

export default function LionxeArchitecture({ project, prevProject, nextProject }) {
  return (
    <ArchitectureSpecLayout
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
      spec={LIONXE_SPEC}
    />
  );
}
