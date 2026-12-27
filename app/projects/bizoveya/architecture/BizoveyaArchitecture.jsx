"use client";

import React from "react";
import { BIZOVEYA_ASSETS } from "../bizoveyaData";
import {
  ARCH_TOC,
  ARCH_BADGES,
  ARCH_OVERVIEW_ROWS,
  ARCH_CAPABILITY_TABLES,
  ARCH_GUARDRAILS,
  ARCH_TECH_STACK_LAYERS,
  ARCH_TECH_MAP,
  ARCH_MONOREPO_COVERAGE,
  ARCH_SURFACE_COVERAGE,
  ARCH_ENV_VARS,
  ARCH_API_ROUTES,
  ARCH_FILE_TREE_NODES,
  ARCH_PROJECT_TREE,
  ARCH_VERIFICATION_CARDS,
  ARCH_ROADMAP,
  ARCH_MERMAID_DIAGRAMS,
} from "./bizoveyaArchData";
import BizoveyaProductMapDiagram from "./BizoveyaProductMapDiagram";
import BizoveyaSystemDiagram from "./BizoveyaSystemDiagram";
import BizoveyaWorkforcePipelineDiagram from "./BizoveyaWorkforcePipelineDiagram";
import BizoveyaMcpOAuthStateDiagram from "./BizoveyaMcpOAuthStateDiagram";
import ArchitectureSpecLayout from "../../_architecture/ArchitectureSpecLayout";
import "../../doitwithai-tools/deepDive.css";
import "../../_architecture/architecture.css";

const BIZOVEYA_SPEC = {
  slug: "bizoveya",
  backLabel: "Back to Bizoveya Platform Deep Dive",
  logo: BIZOVEYA_ASSETS.logo,
  toc: ARCH_TOC,
  hero: {
    versionBadge: "v1.26.0 · Dual-App Monorepo",
    blueprintBadge: "AI Governance & MCP Platform",
    title: "Bizoveya (v1.26.0) — Dual-App AI Governance & Stateless MCP Architecture",
    lead: (
      <>
        Full systems specification for a CI-isolated Next.js 15{" "}
        <strong>dual-app pnpm monorepo</strong> spanning{" "}
        <strong>573 strict TypeScript files (23.4k LOC)</strong>,{" "}
        <strong>77 Supabase RLS migrations</strong>, <strong>720 automated Vitest tests</strong>,
        a <strong>3-role Zod 4 AI campaign workforce</strong>,{" "}
        <strong>14 operator spending/audit consoles</strong>, and a stateless{" "}
        <strong>OAuth 2.1 Bearer-only JSON-RPC 2.0 MCP server</strong> with 14 allowlisted tools.
      </>
    ),
    badges: ARCH_BADGES,
    primaryCtaLabel: "Read 9-Chapter Deep Dive",
    secondaryCtaLabel: "Discuss Governed AI Architecture",
  },
  overview: {
    id: "overview",
    eyebrow: "01 · Executive Technical Overview",
    title: "Production AI platform built around fail-closed isolation, pricing gates & draft-only writes",
    lead: "Bizoveya (v1.26.0) separates customer workspace execution from operator model governance across two independently deployed Next.js 15 applications. Every AI role and external MCP client operates behind strict Zod 4 schemas, human-approved site knowledge, reviewed pricing policies, and non-destructive draft boundaries.",
    rows: ARCH_OVERVIEW_ROWS,
  },
  diagrams: [
    {
      id: "product-map",
      icon: "network",
      eyebrow: "02 · Product Map",
      title: "Five coordinated platform domains radiating from Bizoveya v1.26",
      lead: "Drag to pan, Ctrl + scroll to zoom up to 400% with crisp native vector typography, or click any branch or leaf node to inspect how dual-app isolation, the 3-role AI workforce, the stateless MCP server, operator spend governance, and Supabase RLS connect.",
      render: () => <BizoveyaProductMapDiagram copySource={ARCH_MERMAID_DIAGRAMS.productMap} />,
    },
    {
      id: "system-overview",
      icon: "layers",
      eyebrow: "03 · System Overview",
      title: "CI-isolated dual-app monorepo, stateless MCP server & 77-migration Supabase RLS topology",
      lead: (
        <>
          Customer traffic (<code>apps/web</code>, port <code>3000</code>), external OAuth 2.1 MCP
          clients (Bearer-only, <code>128 KB</code> cap), and operator consoles (
          <code>apps/admin</code>, port <code>3001</code>, dedicated <code>adminCookieOptions</code>
          ) stay physically separated across deployment roots, CI boundary scans (
          <code>check-app-boundaries.mjs</code>), and shared <code>@bizoveya/agent-contract</code>{" "}
          Zod 4 schemas.
        </>
      ),
      render: () => <BizoveyaSystemDiagram copySource={ARCH_MERMAID_DIAGRAMS.systemOverview} />,
    },
    {
      id: "workforce-pipeline",
      icon: "workflow",
      eyebrow: "04 · 3-Role AI Workforce & Spend-Control Pipeline",
      title: "From human-approved knowledge through reviewed pricing gates to private drafts",
      lead: (
        <>
          Every campaign run clears default-OFF <code>BIZOVEYA_ENABLE_AGENT_RUNS</code> and
          operator-reviewed pricing policy in <code>/admin/spending</code> before{" "}
          <code>generateStage</code> (Vercel AI SDK v7, <code>20s</code> timeout,{" "}
          <code>maxRetries: 0</code>) drives the Coordinator, Content Specialist, and Quality
          Reviewer—with a parallel zero-spend <code>preview_agent_context</code> and{" "}
          <code>/admin/audit</code> lane converging into private draft state.
        </>
      ),
      render: () => (
        <BizoveyaWorkforcePipelineDiagram copySource={ARCH_MERMAID_DIAGRAMS.workforcePipeline} />
      ),
    },
    {
      id: "mcp-oauth-state",
      icon: "git-branch",
      eyebrow: "05 · MCP OAuth 2.1, Draft Locks & Knowledge Invalidation",
      title: "Dual fail-closed state machines for Bearer-only MCP dispatch & safe concurrent writes",
      lead: (
        <>
          External MCP clients authenticate strictly with scoped OAuth 2.1 Bearer tokens (never
          browser cookies) behind Origin allowlists and a <code>128 KB</code> payload cap, while
          every draft write enforces <code>expectedVersion</code> optimistic concurrency locks and
          automatic knowledge approval invalidation until human RBAC re-approval.
        </>
      ),
      render: () => (
        <BizoveyaMcpOAuthStateDiagram copySource={ARCH_MERMAID_DIAGRAMS.mcpOAuthState} />
      ),
    },
  ],
  capabilities: {
    id: "capabilities",
    eyebrow: "06 · Subsystems & Engineering Capabilities",
    title: "Complete capability breakdown across Dual-App Isolation, AI Workforce, MCP & Admin Governance",
    tables: ARCH_CAPABILITY_TABLES,
  },
  guardrails: {
    id: "guardrails",
    eyebrow: "07 · Governance & Fail-Closed Guardrails",
    title: "Ten fail-closed invariants protecting tenant isolation, AI spend & live publishing",
    lead: "Shipping autonomous AI tools and external MCP endpoints inside a multi-tenant SaaS requires hard mechanical boundaries across CI, middleware, OAuth 2.1, Zod 4 contracts, and database concurrency locks:",
    mode: "table",
    items: ARCH_GUARDRAILS,
  },
  techStack: {
    id: "tech-map",
    eyebrow: "08 · Technology Map & Monorepo Coverage",
    title: "Dual-app pnpm monorepo footprint & verified API/MCP surface distribution",
    lead: "Built on Next.js 15.5, React 19.1, TypeScript 5.9, Zod 4, Supabase SSR, and Vercel AI SDK v7—with strict package boundaries and 720 automated Vitest assertions:",
    layers: ARCH_TECH_STACK_LAYERS,
    rawTitle: "bizoveya-monorepo-stack.txt",
    rawSpec: ARCH_TECH_MAP,
    charts: [
      {
        key: "monorepo",
        label: "Monorepo File & Asset Split",
        data: ARCH_MONOREPO_COVERAGE,
        centerValue: "573+",
        centerLabel: "TS & SQL Units",
      },
      {
        key: "surface",
        label: "API, MCP & Console Surface",
        data: ARCH_SURFACE_COVERAGE,
        centerValue: "123",
        centerLabel: "Routes & Tools",
      },
    ],
  },
  contracts: {
    id: "config-routes",
    eyebrow: "09 · Feature Flags, Secrets & API / MCP Surface",
    title: "Default-OFF governance flags & 95 Next.js + 14 MCP endpoint contracts",
    lead: "Runtime switches fail closed by default while customer routes, operator control planes, and OAuth 2.1 Bearer-only MCP tools stay strictly segmented by app boundary:",
    primaryTable: {
      headers: ["Variable / Gate", "Required", "Scope", "Purpose"],
      rows: ARCH_ENV_VARS,
      scopeToneMap: {
        "server-secret": "secret",
        "admin-only": "secret",
        "feature-gate": "optional",
      },
    },
    callout: {
      title: "Zero-Cookie MCP & Zero-Auto-Publish Guarantee",
      body: (
        <>
          <code>apps/web/src/features/mcp/handler.ts</code> blocks browser cookies outright,
          enforces OAuth 2.1 Bearer tokens, Origin matching, and a <code>128 KB</code> payload
          ceiling—and restricts all 4 write tools to draft-only state with{" "}
          <code>expectedVersion</code> locks or automatic approval invalidation.
        </>
      ),
    },
    secondaryHeading: "Core Platform, AI Workforce, MCP & Admin API Contracts",
    filterGroups: [
      "All",
      "MCP Server",
      "AI Workforce",
      "Site & Knowledge",
      "Admin Governance",
      "Auth & OAuth",
    ],
    secondaryTable: {
      headers: ["Domain", "Endpoint", "Transport", "Role"],
      rows: ARCH_API_ROUTES,
    },
  },
  fileTree: {
    id: "project-structure",
    eyebrow: "10 · Project Structure",
    title: "573-file dual-app pnpm monorepo layout (interactive explorer)",
    lead: (
      <>
        Click any folder to expand or collapse workspaces. Clean separation between customer{" "}
        <code>apps/web</code>, operator <code>apps/admin</code>, shared Zod 4 contracts in{" "}
        <code>packages/agent-contract</code>, MCP plugin packaging, and 77 Supabase RLS migrations:
      </>
    ),
    rootTitle: "bizoveya/",
    subtitle: "v1.26.0 · 573 TS Files · 23.4k LOC · 77 SQL Migrations",
    nodes: ARCH_FILE_TREE_NODES,
    copyText: ARCH_PROJECT_TREE,
  },
  verification: {
    id: "verification-roadmap",
    eyebrow: "11 · Verification Baseline & Rollout Status",
    title: "720 Vitest assertions, CI boundary checks & architecture roadmap",
    lead: "Every architectural invariant—from dual-app boundary isolation to OAuth 2.1 MCP authorization and Zod 4 agent outputs—is continuously verified in code:",
    cards: ARCH_VERIFICATION_CARDS,
    roadmapHeading: "Platform Evolution & Architecture Specification Roadmap",
    roadmapRows: ARCH_ROADMAP,
    closingCta: {
      title: "Want the full 9-chapter Bizoveya platform & governance deep dive?",
      body: "Read the complete Bizoveya Deep Dive—or reach out to collaborate on governed AI workforces, stateless MCP servers, and multi-tenant Next.js/Supabase platforms.",
      primaryLabel: "Read Full Deep Dive",
      secondaryLabel: "Start a Technical Conversation",
    },
  },
};

export default function BizoveyaArchitecture({ project, prevProject, nextProject }) {
  return (
    <ArchitectureSpecLayout
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
      spec={BIZOVEYA_SPEC}
    />
  );
}
