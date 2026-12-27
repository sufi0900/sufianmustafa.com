"use client";

import React from "react";
import { AUDIT_ASSETS } from "../enterpriseAuditData";
import {
  ARCH_TOC,
  ARCH_BADGES,
  ARCH_OVERVIEW_ROWS,
  ARCH_CAPABILITY_TABLES,
  ARCH_GUARDRAILS,
  ARCH_TECH_STACK_LAYERS,
  ARCH_TECH_MAP,
  ARCH_REPORT_COVERAGE,
  ARCH_DIAGNOSTIC_COVERAGE,
  ARCH_EVIDENCE_GATES,
  ARCH_DIAGNOSTIC_CONTRACTS,
  ARCH_FILE_TREE_NODES,
  ARCH_PROJECT_TREE,
  ARCH_VERIFICATION_CARDS,
  ARCH_ROADMAP,
  ARCH_MERMAID_DIAGRAMS,
} from "./enterpriseAuditArchData";
import EnterpriseAuditProductMapDiagram from "./EnterpriseAuditProductMapDiagram";
import EnterpriseAuditSystemDiagram from "./EnterpriseAuditSystemDiagram";
import EnterpriseAuditLionxePipelineDiagram from "./EnterpriseAuditLionxePipelineDiagram";
import EnterpriseAuditMigrationStateDiagram from "./EnterpriseAuditMigrationStateDiagram";
import ArchitectureSpecLayout from "../../_architecture/ArchitectureSpecLayout";
import "../../doitwithai-tools/deepDive.css";
import "../../_architecture/architecture.css";

const ENTERPRISE_AUDIT_SPEC = {
  slug: "enterprise-87-site-audit",
  backLabel: "Back to Enterprise 87-Site Audit Deep Dive",
  logo: AUDIT_ASSETS.logo,
  toc: ARCH_TOC,
  hero: {
    versionBadge: "190 Pages · 87 Domains · 72/400 LIONXE™",
    blueprintBadge: "Anonymized Enterprise Diagnostic",
    title: "Enterprise 87-Site Audit — Forensic Systems, LIONXE™ Verdict & Clean-Slate Blueprint",
    lead: (
      <>
        Full technical and organizational specification for an independent{" "}
        <strong>190-page, 16-chapter forensic investigation</strong> of an anonymized US-facing
        home services network spanning <strong>87 location microsites</strong>,{" "}
        <strong>226,200+ duplicate URLs</strong>, <strong>45,240 blog clones</strong>,{" "}
        <strong>261 fragmented social accounts</strong>, a{" "}
        <strong>LIONXE™ 72/400 (0/4 gates)</strong> diagnostic verdict, and a{" "}
        <strong>6-phase Clean-Slate Single Authority Brand</strong> blueprint.
      </>
    ),
    badges: ARCH_BADGES,
    primaryCtaLabel: "Read 10-Chapter Forensic Deep Dive",
    secondaryCtaLabel: "Explore LIONXE™ Quality Framework",
    secondaryCtaHref: "/projects/lionxe-framework",
  },
  overview: {
    id: "overview",
    eyebrow: "01 · Executive Overview",
    title: "Diagnosing 87 cloned microsites & engineering a Clean-Slate Authority Brand",
    lead: "Built independently over 2–3 months, this forensic systems audit traces crawl-budget collapse, robotic keyword saturation, AI-detection theater, social fragmentation, and 4-person team burnout back to one root-cause operating model—establishing the evidence baseline that directly gave birth to the LIONXE™ Quality Framework:",
    rows: ARCH_OVERVIEW_ROWS,
  },
  diagrams: [
    {
      id: "product-map",
      icon: "network",
      eyebrow: "02 · Interactive Audit Architecture Map (Diagram #1)",
      title: "Five-domain forensic topology: baseline rigor to Clean-Slate remediation",
      lead: "Hover any node for forensic details or click a branch to spotlight its complete diagnostic lineage across Parts I–III of the 190-page dossier:",
      render: () => (
        <EnterpriseAuditProductMapDiagram copySource={ARCH_MERMAID_DIAGRAMS.productMap} />
      ),
    },
    {
      id: "system-architecture",
      icon: "layers",
      eyebrow: "03 · URL Multiplication & 8-Layer Diagnostic System (Diagram #2)",
      title: "Three-tier causal engine: 87-domain fleet to 5.2M-URL expansion cliff",
      lead: "Trace how 87 cloned microsites, paraphraser loops, 261 social accounts, and a 4-person team compound across all eight diagnostic layers into Load Inversion and the Clean-Slate mandate. Click any node to spotlight its upstream and downstream lineage:",
      render: () => (
        <EnterpriseAuditSystemDiagram copySource={ARCH_MERMAID_DIAGRAMS.systemArchitecture} />
      ),
    },
    {
      id: "lionxe-pipeline",
      icon: "workflow",
      eyebrow: "04 · LIONXE™ 4-Gate Scorecard & Collapse Pipeline (Diagram #3)",
      title: "Sequential 400-point gate evaluation: 72/400 (0/4) verdict to zero-301 quarantine",
      lead: "Follow the five-stage diagnostic pipeline from raw legacy evidence through Gates L, IO, N, and XE to see why blocking criteria rule out incremental patching and mandate a quarantined Clean-Slate Single Authority Brand:",
      render: () => (
        <EnterpriseAuditLionxePipelineDiagram copySource={ARCH_MERMAID_DIAGRAMS.lionxePipeline} />
      ),
    },
    {
      id: "migration-state",
      icon: "git-branch",
      eyebrow: "05 · 6-Phase Clean-Slate Migration & Zero-301 State Machine (Diagram #4)",
      title: "Dependency-ordered rollout: freeze, quarantine, 450 hubs & legacy sunsetting",
      lead: "Every transition enforces three non-negotiable invariants—strict zero legacy 301 isolation, retraining the existing 4-person specialist team, and 4/4 LIONXE™ exit verification before retiring the 87 legacy domains:",
      render: () => (
        <EnterpriseAuditMigrationStateDiagram copySource={ARCH_MERMAID_DIAGRAMS.migrationState} />
      ),
    },
  ],
  capabilities: {
    id: "capabilities",
    eyebrow: "06 · 8-Layer Root-Cause & Remediation Matrix",
    title: "Forensic failure mechanics across infrastructure, content, org & LIONXE™ gates",
    lead: "Each diagnostic layer maps observed legacy production behavior directly to quantified crawl, compliance, or organizational failure modes and its clean-slate replacement:",
    tables: ARCH_CAPABILITY_TABLES,
  },
  guardrails: {
    id: "guardrails",
    eyebrow: "07 · Methodological & Remediation Guardrails",
    title: "Eight non-negotiable rules governing evidence integrity & clean-slate isolation",
    lead: "These guardrails prevent toxic spam transfer, protect client confidentiality, and keep remediation anchored to structural root causes rather than cosmetic patches:",
    mode: "cards",
    items: ARCH_GUARDRAILS,
  },
  techStack: {
    id: "tech-stack",
    icon: "sparkles",
    eyebrow: "08 · Diagnostic Framework & Coverage Distribution",
    title: "Six-layer forensic stack & 190-page dossier allocation",
    lead: "Toggle between the structured methodology matrix and the copyable raw specification, or inspect how chapters and root-cause layers distribute across the full audit:",
    layers: ARCH_TECH_STACK_LAYERS,
    rawTitle: "enterprise-87-site-audit-spec.txt",
    rawSpec: ARCH_TECH_MAP,
    charts: [
      {
        key: "report",
        label: "16-Chapter Dossier Split",
        data: ARCH_REPORT_COVERAGE,
        centerValue: "190",
        centerLabel: "Audit Pages",
      },
      {
        key: "diagnostic",
        label: "8-Layer Diagnostic Surface",
        data: ARCH_DIAGNOSTIC_COVERAGE,
        centerValue: "8",
        centerLabel: "Audit Layers",
      },
    ],
  },
  contracts: {
    id: "governance-contracts",
    eyebrow: "09 · Evidence Governance & Diagnostic Contracts",
    title: "Scope & Confidence tiers, anonymization gates & chapter contracts",
    lead: "Every quantitative finding is bound to an explicit evidence tier and strict public anonymization gate before entering executive decision-making:",
    primaryTable: {
      headers: ["Governance Gate", "Requirement", "Tier", "Enforcement Role"],
      rows: ARCH_EVIDENCE_GATES,
      scopeToneMap: {
        "legal-hygiene": "secret",
        "modeled-est": "optional",
      },
    },
    callout: {
      title: "Zero-Contamination Redirect Policy & Confidentiality Posture",
      body: (
        <>
          The Clean-Slate Single Authority Brand launches with{" "}
          <code>0 legacy 301 redirects</code> from the 87 legacy doorway domains so historical
          scaled-content spam signals never transfer. All public portfolio materials remain strictly
          anonymized to protect client confidentiality.
        </>
      ),
    },
    secondaryHeading: "Filterable Chapter-Level Diagnostic & Remediation Contracts",
    filterGroups: [
      "All",
      "Technical SEO",
      "Content & AI",
      "Org & Social",
      "LIONXE Verdict",
      "Clean-Slate",
    ],
    secondaryTable: {
      headers: ["Domain", "Diagnostic Contract", "Key Metric", "Role"],
      rows: ARCH_DIAGNOSTIC_CONTRACTS,
    },
  },
  fileTree: {
    id: "report-structure",
    eyebrow: "10 · 190-Page Dossier Architecture",
    title: "Three-part, 16-chapter forensic dossier structure (interactive explorer)",
    lead: "Click any part folder to expand or collapse chapters across Part I (Baseline & Rigor), Part II (8-Layer Root-Cause Diagnosis), and Part III (Strategy, LIONXE™ Verdict & 6-Phase Roadmap):",
    rootTitle: "enterprise-87-site-forensic-audit/",
    subtitle: "190 Pages · 16 Chapters · 3 Parts · Scope & Confidence Verified",
    nodes: ARCH_FILE_TREE_NODES,
    copyText: ARCH_PROJECT_TREE,
  },
  verification: {
    id: "verification-roadmap",
    eyebrow: "11 · Verification Baseline & 6-Phase Remediation Roadmap",
    title: "Forensic audit verification & dependency-ordered execution sequence",
    lead: "Every diagnostic calculation, LIONXE™ blocking gate, and client-anonymization boundary is verified before sequencing the six dependency-ordered remediation phases:",
    cards: ARCH_VERIFICATION_CARDS,
    roadmapHeading: "6-Phase Clean-Slate Rollout & Architecture Specification Status",
    roadmapRows: ARCH_ROADMAP,
    closingCta: {
      title: "Want the full 10-chapter forensic narrative & interactive scenario model?",
      body: "Explore the chapter-by-chapter findings, 87-domain vs. 2,000-domain scale simulator, and 5-lens organizational breakdown in the Deep Dive—or reach out to discuss enterprise SEO and AI Search architecture.",
      primaryLabel: "Read Full Deep Dive",
      secondaryLabel: "Start a Technical Conversation",
    },
  },
};

export default function EnterpriseAuditArchitecture({ project, prevProject, nextProject }) {
  return (
    <ArchitectureSpecLayout
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
      spec={ENTERPRISE_AUDIT_SPEC}
    />
  );
}
