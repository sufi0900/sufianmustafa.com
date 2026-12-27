"use client";

import React from "react";
import { R2_ASSETS } from "../doitwithaiData";
import {
  ARCH_TOC,
  ARCH_BADGES,
  ARCH_OVERVIEW_ROWS,
  ARCH_CAPABILITY_TABLES,
  ARCH_GUARDRAILS,
  ARCH_TECH_STACK_LAYERS,
  ARCH_TECH_MAP,
  ARCH_PLATFORM_COVERAGE,
  ARCH_TIER_SURFACE,
  ARCH_ENV_VARS,
  ARCH_API_ROUTES,
  ARCH_PROJECT_TREE,
  ARCH_FILE_TREE_NODES,
  ARCH_VERIFICATION_CARDS,
  ARCH_ROADMAP,
  ARCH_MERMAID_DIAGRAMS,
} from "./doitwithaiArchData";
import DoItWithAIProductMapDiagram from "./DoItWithAIProductMapDiagram";
import DoItWithAISystemDiagram from "./DoItWithAISystemDiagram";
import ContentStudioPipelineDiagram from "./ContentStudioPipelineDiagram";
import BillingMeteringFlowDiagram from "./BillingMeteringFlowDiagram";
import ArchitectureSpecLayout from "../../_architecture/ArchitectureSpecLayout";
import "../deepDive.css";
import "../../_architecture/architecture.css";

const DOITWITHAI_SPEC = {
  slug: "doitwithai-tools",
  backLabel: "Back to DoItWithAI.tools Deep Dive",
  logo: R2_ASSETS.logo,
  toc: ARCH_TOC,
  hero: {
    versionBadge: "Live Commercial SaaS · Cloudflare Workers",
    blueprintBadge: "Production Edge Blueprint",
    title: "DoItWithAI.tools — System Architecture & SaaS Engineering Blueprint",
    lead: (
      <>
        Full technical specification for a commercial AI SEO and Authority Content platform
        engineered across <strong>2.5+ years</strong>, <strong>109 free browser tools</strong>,{" "}
        <strong>960+ workflow prompts</strong>, and{" "}
        <strong>37+ Supabase PostgreSQL migrations</strong> on Cloudflare Workers. Inspect the
        interactive vector product map, website-aware pgvector RAG architecture, transactional Creem
        billing guardrails, and edge API contracts.
      </>
    ),
    badges: ARCH_BADGES,
    primaryCtaLabel: "Read 12-Chapter Deep Dive",
    secondaryCtaLabel: "Discuss AI SaaS Architecture",
  },
  overview: {
    id: "overview",
    eyebrow: "01 · Executive Technical Overview",
    title: "Uniting a 109-tool organic acquisition moat with a website-aware SaaS Studio",
    lead: "DoItWithAI.tools is engineered as a single cohesive AI SEO and Content OS deployed on Cloudflare Workers—pairing self-serve browser utilities and structured prompt packs with a multi-tenant Authority Content Writer Studio grounded in live XML sitemap embeddings and transactional Creem billing.",
    rows: ARCH_OVERVIEW_ROWS,
  },
  diagrams: [
    {
      id: "product-map",
      icon: "network",
      eyebrow: "02 · Product Map",
      title: "Five coordinated platform pillars radiating from DoItWithAI.tools",
      lead: "Drag to pan, Ctrl + scroll to zoom up to 400% with razor-sharp native vector text, or expand fullscreen to inspect how Content Studio, the 109-tool utility moat, the 3-in-1 SEO Workbenches, Cloudflare/Supabase infrastructure, and Creem billing interlock.",
      render: () => <DoItWithAIProductMapDiagram copySource={ARCH_MERMAID_DIAGRAMS.productMap} />,
    },
    {
      id: "system-overview",
      icon: "layers",
      eyebrow: "03 · System Overview",
      title: "Five-layer edge topology across Cloudflare Workers, Supabase & Creem",
      lead: "Browser tools and Studio clients never talk directly to AI providers or privileged database tables. Every request traverses Cloudflare Workers OpenNext edge auth, multi-layer KV caching, Durable Object job coordination, AES-256 encrypted AI pools, and Supabase PostgreSQL with Row-Level Security and pgvector embeddings.",
      render: () => <DoItWithAISystemDiagram copySource={ARCH_MERMAID_DIAGRAMS.systemOverview} />,
    },
    {
      id: "studio-pipeline",
      icon: "workflow",
      eyebrow: "04 · Website-Aware RAG & Brand Visual Pipeline",
      title: "From live XML sitemap crawl to grounded authority drafts & branded visuals",
      lead: "Connecting a domain once indexes its live XML sitemap and fetches its brand logo. Every generation dispatches parallel Editorial (Durable Object drafting, live Google SERP scoring, and 1-click NLP fixes) and Infographic Studio V5 lanes converging into 1-click WordPress publishing and a 10+ channel social/email pack.",
      render: () => (
        <ContentStudioPipelineDiagram copySource={ARCH_MERMAID_DIAGRAMS.studioPipeline} />
      ),
    },
    {
      id: "state-flow",
      icon: "git-branch",
      eyebrow: "05 · Billing, Metering & Multi-Tenant State Flow",
      title: "Atomic Creem quota locking & edge-enforced tenant continuity",
      lead: "Two parallel state machines protect revenue integrity and multi-tenant isolation: signed Creem webhooks and PostgreSQL row-level locks serialize metered jobs inside abort-safe Durable Objects, while edge-verified JWTs, RLS scoping, pre-JSON tier filtering, and instant Edge KV purges scale cleanly into ContentGrit 301 continuity.",
      render: () => (
        <BillingMeteringFlowDiagram copySource={ARCH_MERMAID_DIAGRAMS.billingStateFlow} />
      ),
    },
  ],
  capabilities: {
    id: "capabilities",
    eyebrow: "06 · Subsystems & Engineering Capabilities",
    title: "Complete capability breakdown across Studio RAG, SEO Workbenches & SaaS Ops",
    tables: ARCH_CAPABILITY_TABLES,
  },
  guardrails: {
    id: "guardrails",
    eyebrow: "07 · Security, Billing & Multi-Tenant Guardrails",
    title: "Ten enforced invariants protecting users, quotas & compute",
    lead: "Commercial AI SaaS reliability depends on server-enforced boundaries rather than UI assumptions. Every invariant below is enforced across Cloudflare Workers and Supabase PostgreSQL:",
    mode: "table",
    items: ARCH_GUARDRAILS,
  },
  techStack: {
    id: "tech-map",
    eyebrow: "08 · Technology Map & Platform Coverage",
    title: "Production edge stack & interactive platform distribution",
    lead: "Built end-to-end with Next.js, TypeScript, Cloudflare Workers, Supabase PostgreSQL, pgvector, and Creem Merchant-of-Record billing:",
    layers: ARCH_TECH_STACK_LAYERS,
    rawTitle: "doitwithai-stack.txt",
    rawSpec: ARCH_TECH_MAP,
    charts: [
      {
        key: "platform",
        label: "Platform Footprint",
        data: ARCH_PLATFORM_COVERAGE,
        centerValue: "109+",
        centerLabel: "Live Utilities",
      },
      {
        key: "tiers",
        label: "Commercial Tier Surface",
        data: ARCH_TIER_SURFACE,
        centerValue: "4 Tiers",
        centerLabel: "Creem Billing",
      },
    ],
  },
  contracts: {
    id: "config-routes",
    eyebrow: "09 · Edge Configuration & API Surface",
    title: "Security-scoped worker bindings & production API contracts",
    lead: "Sensitive keys remain isolated inside Cloudflare Workers environment bindings while browser clients interact strictly through JWT-authenticated edge endpoints.",
    primaryTable: {
      headers: ["Variable / Binding", "Required", "Scope", "Purpose"],
      rows: ARCH_ENV_VARS,
      scopeToneMap: {
        "public-safe": "local",
        "secret-edge": "secret",
      },
    },
    callout: {
      title: "Security & Commercial Boundary",
      body: "Proprietary prompt chains, provider routing weights, and internal admin URLs are intentionally omitted from this public blueprint. All paid data gating and webhook signature checks execute strictly on the Cloudflare Worker before serialization.",
    },
    secondaryHeading: "Core Edge & Studio API Contracts",
    filterGroups: [
      "All",
      "Studio & RAG",
      "SEO Workbenches",
      "Billing & Quotas",
      "Distribution",
      "Admin Ops",
    ],
    secondaryTable: {
      headers: ["Domain", "Endpoint", "Runtime", "Role"],
      rows: ARCH_API_ROUTES,
    },
  },
  fileTree: {
    id: "project-structure",
    eyebrow: "10 · Project Structure",
    title: "Modular SaaS repository architecture (interactive explorer)",
    lead: "Click any folder to expand or collapse layers. Clean separation between public SEO acquisition routes, the multi-domain Studio, encrypted AI routing, 37+ Supabase migrations, and Cloudflare Durable Objects:",
    rootTitle: "doitwithai.tools/",
    subtitle: "Next.js + Cloudflare Workers · Sanitized Public Tree",
    nodes: ARCH_FILE_TREE_NODES,
    copyText: ARCH_PROJECT_TREE,
  },
  verification: {
    id: "verification-roadmap",
    eyebrow: "11 · Reliability & ContentGrit Evolution Roadmap",
    title: "Production safeguards & unified ContentGrit consolidation",
    lead: "Every commercial layer—from atomic quota locking to pgvector sitemap grounding—was built to scale cleanly into the next-generation ContentGrit platform without breaking existing SEO equity:",
    cards: ARCH_VERIFICATION_CARDS,
    roadmapHeading: "Platform Evolution & Consolidation Roadmap",
    roadmapRows: ARCH_ROADMAP,
    closingCta: {
      title: "Want the complete 2.5-year solo founder build log?",
      body: "Read the full 12-chapter DoItWithAI.tools Deep Dive—or reach out to collaborate on AI SEO platforms, multi-tenant Next.js SaaS, and edge RAG architectures.",
      primaryLabel: "Read Full Deep Dive",
      secondaryLabel: "Start a Technical Conversation",
    },
  },
};

export default function DoItWithAIArchitecture({ project, prevProject, nextProject }) {
  return (
    <ArchitectureSpecLayout
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
      spec={DOITWITHAI_SPEC}
    />
  );
}
