"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Brain,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Cpu,
  FolderTree,
  Globe,
  Layers,
  Lock,
  Monitor,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";
import { BIZOVEYA_ASSETS } from "../bizoveyaData";
import {
  ARCH_TOC,
  ARCH_BADGES,
  ARCH_OVERVIEW_ROWS,
  ARCH_CAPABILITY_TABLES,
  ARCH_GUARDRAILS,
  ARCH_TECH_MAP,
  ARCH_TECH_STACK_LAYERS,
  ARCH_MONOREPO_COVERAGE,
  ARCH_SURFACE_COVERAGE,
  ARCH_ENV_VARS,
  ARCH_API_ROUTES,
  ARCH_PROJECT_TREE,
  ARCH_FILE_TREE_NODES,
  ARCH_VERIFICATION_CARDS,
  ARCH_ROADMAP,
  ARCH_MERMAID_DIAGRAMS,
} from "./bizoveyaArchData";
import BizoveyaProductMapDiagram from "./BizoveyaProductMapDiagram";
import BizoveyaSystemDiagram from "./BizoveyaSystemDiagram";
import BizoveyaWorkforcePipelineDiagram from "./BizoveyaWorkforcePipelineDiagram";
import BizoveyaMcpOAuthStateDiagram from "./BizoveyaMcpOAuthStateDiagram";
import CoverageDonutChart from "../../_architecture/CoverageDonutChart";
import FileTreeExplorer from "../../_architecture/FileTreeExplorer";
import ProjectAdjacentNav from "../../ProjectAdjacentNav";
import "../../doitwithai-tools/deepDive.css";
import "../../_architecture/architecture.css";

function StackIcon({ name }) {
  switch (name) {
    case "monitor":
      return <Monitor size={17} aria-hidden="true" />;
    case "brain":
      return <Brain size={17} aria-hidden="true" />;
    case "cpu":
      return <Cpu size={17} aria-hidden="true" />;
    case "globe":
      return <Globe size={17} aria-hidden="true" />;
    default:
      return <ShieldCheck size={17} aria-hidden="true" />;
  }
}

function CopyableBlock({ title, content }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="arch-code-box">
      <div className="arch-code-head">
        <span className="arch-code-title">{title}</span>
        <button type="button" className="arch-copy-btn" onClick={handleCopy}>
          {copied ? (
            <>
              <Check size={13} aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy size={13} aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="arch-pre">{content}</pre>
    </div>
  );
}

const ROUTE_GROUPS = [
  "All",
  "MCP Server",
  "AI Workforce",
  "Site & Knowledge",
  "Admin Governance",
  "Auth & OAuth",
];

export default function BizoveyaArchitecture({ project, prevProject, nextProject }) {
  const [activeId, setActiveId] = useState(ARCH_TOC[0].id);
  const [chartMode, setChartMode] = useState("monorepo");
  const [stackView, setStackView] = useState("matrix");
  const [routeFilter, setRouteFilter] = useState("All");

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const yOffset = 140;
    const top = el.getBoundingClientRect().top + window.scrollY - yOffset;
    window.scrollTo({ top, behavior: prefersReduced ? "auto" : "smooth" });
    setActiveId(id);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
    const elements = ARCH_TOC.map((c) => document.getElementById(c.id)).filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const filteredRoutes = ARCH_API_ROUTES.filter((r) =>
    routeFilter === "All" ? true : r.group === routeFilter
  );

  return (
    <div className="dd-root">
      <div className="arch-shell">
        {/* Top Navigation Row */}
        <div className="dd-back-row">
          <Link href="/projects/bizoveya" className="dd-back-link">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Bizoveya Platform Deep Dive</span>
          </Link>

          <div className="arch-mode-bar" role="navigation" aria-label="Project view mode">
            <Link href="/projects/bizoveya" className="arch-mode-link">
              <BookOpen size={13} aria-hidden="true" />
              <span>Deep Dive</span>
            </Link>
            <Link
              href="/projects/bizoveya/architecture"
              className="arch-mode-link arch-mode-link--active"
              aria-current="page"
            >
              <Network size={13} aria-hidden="true" />
              <span>Architecture Spec</span>
            </Link>
          </div>
        </div>

        {/* Full-Width Hero Header */}
        <header className="dd-hero" style={{ marginBottom: 22 }}>
          <div className="dd-hero-top">
            <div className="dd-brand-lockup">
              <img
                src={BIZOVEYA_ASSETS.logo.src}
                alt={BIZOVEYA_ASSETS.logo.alt}
                width={44}
                height={44}
                className="dd-logo-img"
              />
              <div className="dd-pill-row">
                <span className="dd-pill dd-pill--amber">
                  Project {project.num} · Technical Architecture Spec
                </span>
                <span className="dd-pill dd-pill--blue">v1.26.0 · Dual-App Monorepo</span>
                <span className="dd-pill">
                  <Clock size={11} aria-hidden="true" />
                  <span>AI Governance &amp; MCP Platform</span>
                </span>
              </div>
            </div>
          </div>

          <h1 className="dd-hero-title">
            Bizoveya (v1.26.0) — Dual-App AI Governance &amp; Stateless MCP Architecture
          </h1>
          <p className="dd-hero-lead">
            Full systems specification for a CI-isolated Next.js 15{" "}
            <strong>dual-app pnpm monorepo</strong> spanning{" "}
            <strong>573 strict TypeScript files (23.4k LOC)</strong>,{" "}
            <strong>77 Supabase RLS migrations</strong>,{" "}
            <strong>720 automated Vitest tests</strong>, a{" "}
            <strong>3-role Zod 4 AI campaign workforce</strong>,{" "}
            <strong>14 operator spending/audit consoles</strong>, and a stateless{" "}
            <strong>OAuth 2.1 Bearer-only JSON-RPC 2.0 MCP server</strong> with 14 allowlisted
            tools.
          </p>

          <div className="arch-badge-strip" aria-label="System specification badges">
            {ARCH_BADGES.map((b) => (
              <span key={b.key} className="arch-shield">
                <span className="arch-shield-k">{b.key}</span>
                <span className={`arch-shield-v arch-shield-v--${b.tone}`}>{b.val}</span>
              </span>
            ))}
          </div>

          <div className="dd-hero-actions">
            <div className="dd-cta-group">
              <Link href="/projects/bizoveya" className="dd-btn-primary">
                <BookOpen size={15} aria-hidden="true" />
                <span>Read 9-Chapter Deep Dive</span>
              </Link>
              <a
                href="https://github.com/sufi0900/bizoveya"
                target="_blank"
                rel="noopener noreferrer"
                className="dd-btn-ghost"
              >
                <span>View Public Monorepo</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </header>

        {/* Compact Full-Width Sticky Horizontal Section Bar */}
        <nav className="arch-top-nav" aria-label="Architecture specification sections">
          {ARCH_TOC.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollToSection(ch.id)}
              className={`arch-top-nav-btn ${
                activeId === ch.id ? "arch-top-nav-btn--active" : ""
              }`}
            >
              <span className="arch-top-nav-num">{ch.num}</span>
              <span>{ch.shortLabel}</span>
            </button>
          ))}
        </nav>

        {/* Full-Width Single-Column Content */}
        <main className="arch-full-main">
          {/* 01 OVERVIEW */}
          <section id="overview" className="arch-section">
            <div className="dd-eyebrow">
              <Sparkles size={13} aria-hidden="true" />
              <span>01 · Executive Technical Overview</span>
            </div>
            <h2 className="dd-h2">
              Production AI platform built around fail-closed isolation, pricing gates &amp; draft-only writes
            </h2>
            <p className="dd-p">
              Bizoveya (v1.26.0) separates customer workspace execution from operator model
              governance across two independently deployed Next.js 15 applications. Every AI role
              and external MCP client operates behind strict Zod 4 schemas, human-approved site
              knowledge, reviewed pricing policies, and non-destructive draft boundaries.
            </p>

            <div className="arch-table-wrap">
              <table className="arch-table">
                <thead>
                  <tr>
                    <th>Dimension</th>
                    <th>Specification</th>
                  </tr>
                </thead>
                <tbody>
                  {ARCH_OVERVIEW_ROWS.map((row) => (
                    <tr key={row.key}>
                      <td className="arch-td-key">{row.key}</td>
                      <td>{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 02 PRODUCT MAP */}
          <section id="product-map" className="arch-section">
            <div className="dd-eyebrow">
              <Network size={13} aria-hidden="true" />
              <span>02 · Product Map</span>
            </div>
            <h2 className="dd-h2">
              Five coordinated platform domains radiating from Bizoveya v1.26
            </h2>
            <p className="dd-p">
              Drag to pan, Ctrl + scroll to zoom up to 400% with crisp native vector typography, or
              click any branch or leaf node to inspect how dual-app isolation, the 3-role AI
              workforce, the stateless MCP server, operator spend governance, and Supabase RLS
              connect.
            </p>

            <BizoveyaProductMapDiagram copySource={ARCH_MERMAID_DIAGRAMS.productMap} />
          </section>

          {/* 03 SYSTEM OVERVIEW */}
          <section id="system-overview" className="arch-section">
            <div className="dd-eyebrow">
              <Layers size={13} aria-hidden="true" />
              <span>03 · System Overview</span>
            </div>
            <h2 className="dd-h2">
              CI-isolated dual-app monorepo, stateless MCP server &amp; 77-migration Supabase RLS topology
            </h2>
            <p className="dd-p">
              Customer traffic (<code>apps/web</code>, port <code>3000</code>), external OAuth 2.1
              MCP clients (Bearer-only, <code>128 KB</code> cap), and operator consoles (
              <code>apps/admin</code>, port <code>3001</code>, dedicated{" "}
              <code>adminCookieOptions</code>) stay physically separated across deployment roots,
              CI boundary scans (<code>check-app-boundaries.mjs</code>), and shared{" "}
              <code>@bizoveya/agent-contract</code> Zod 4 schemas.
            </p>

            <BizoveyaSystemDiagram copySource={ARCH_MERMAID_DIAGRAMS.systemOverview} />
          </section>

          {/* 04 3-ROLE AI WORKFORCE & SPEND-CONTROL PIPELINE */}
          <section id="workforce-pipeline" className="arch-section">
            <div className="dd-eyebrow">
              <Workflow size={13} aria-hidden="true" />
              <span>04 · 3-Role AI Workforce &amp; Spend-Control Pipeline</span>
            </div>
            <h2 className="dd-h2">
              From human-approved knowledge through reviewed pricing gates to private drafts
            </h2>
            <p className="dd-p">
              Every campaign run clears default-OFF <code>BIZOVEYA_ENABLE_AGENT_RUNS</code> and
              operator-reviewed pricing policy in <code>/admin/spending</code> before{" "}
              <code>generateStage</code> (Vercel AI SDK v7, <code>20s</code> timeout,{" "}
              <code>maxRetries: 0</code>) drives the Coordinator, Content Specialist, and Quality
              Reviewer—with a parallel zero-spend <code>preview_agent_context</code> and{" "}
              <code>/admin/audit</code> lane converging into private draft state.
            </p>

            <BizoveyaWorkforcePipelineDiagram copySource={ARCH_MERMAID_DIAGRAMS.workforcePipeline} />
          </section>

          {/* 05 MCP OAUTH 2.1, DRAFT LOCKS & KNOWLEDGE INVALIDATION */}
          <section id="mcp-oauth-state" className="arch-section">
            <div className="dd-eyebrow">
              <Lock size={13} aria-hidden="true" />
              <span>05 · MCP OAuth 2.1, Draft Locks &amp; Knowledge Invalidation</span>
            </div>
            <h2 className="dd-h2">
              Dual fail-closed state machines for Bearer-only MCP dispatch &amp; safe concurrent writes
            </h2>
            <p className="dd-p">
              External MCP clients authenticate strictly with scoped OAuth 2.1 Bearer tokens (never
              browser cookies) behind Origin allowlists and a <code>128 KB</code> payload cap, while
              every draft write enforces <code>expectedVersion</code> optimistic concurrency locks
              and automatic knowledge approval invalidation until human RBAC re-approval.
            </p>

            <BizoveyaMcpOAuthStateDiagram copySource={ARCH_MERMAID_DIAGRAMS.mcpOAuthState} />
          </section>

          {/* 06 CAPABILITIES */}
          <section id="capabilities" className="arch-section">
            <div className="dd-eyebrow">
              <Cpu size={13} aria-hidden="true" />
              <span>06 · Subsystems &amp; Engineering Capabilities</span>
            </div>
            <h2 className="dd-h2">
              Complete capability breakdown across Dual-App Isolation, AI Workforce, MCP &amp; Admin Governance
            </h2>

            {ARCH_CAPABILITY_TABLES.map((group) => (
              <div key={group.id} style={{ marginBottom: 24 }}>
                <h3
                  style={{
                    fontSize: "1.02rem",
                    fontWeight: 700,
                    color: "#f0f6fc",
                    margin: "18px 0 8px",
                  }}
                >
                  {group.title}
                </h3>
                <div className="arch-table-wrap">
                  <table className="arch-table">
                    <thead>
                      <tr>
                        <th>Area</th>
                        <th>Engineered Capability</th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.rows.map((r) => (
                        <tr key={r.area}>
                          <td className="arch-td-key">{r.area}</td>
                          <td>{r.detail}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </section>

          {/* 07 GUARDRAILS */}
          <section id="guardrails" className="arch-section">
            <div className="dd-eyebrow">
              <ShieldCheck size={13} aria-hidden="true" />
              <span>07 · Governance &amp; Fail-Closed Guardrails</span>
            </div>
            <h2 className="dd-h2">
              Ten fail-closed invariants protecting tenant isolation, AI spend &amp; live publishing
            </h2>
            <p className="dd-p">
              Shipping autonomous AI tools and external MCP endpoints inside a multi-tenant SaaS
              requires hard mechanical boundaries across CI, middleware, OAuth 2.1, Zod 4 contracts,
              and database concurrency locks:
            </p>

            <div className="arch-table-wrap">
              <table className="arch-table">
                <thead>
                  <tr>
                    <th>Guardrail</th>
                    <th>How It Is Enforced</th>
                  </tr>
                </thead>
                <tbody>
                  {ARCH_GUARDRAILS.map((g) => (
                    <tr key={g.guardrail}>
                      <td className="arch-td-key">{g.guardrail}</td>
                      <td>{g.enforcement}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 08 TECH MAP & COVERAGE */}
          <section id="tech-map" className="arch-section">
            <div className="dd-eyebrow">
              <Terminal size={13} aria-hidden="true" />
              <span>08 · Technology Map &amp; Monorepo Coverage</span>
            </div>
            <h2 className="dd-h2">
              Dual-app pnpm monorepo footprint &amp; verified API/MCP surface distribution
            </h2>
            <p className="dd-p">
              Built on Next.js 15.5, React 19.1, TypeScript 5.9, Zod 4, Supabase SSR, and Vercel AI
              SDK v7—with strict package boundaries and 720 automated Vitest assertions:
            </p>

            <div className="arch-filter-row" role="tablist" aria-label="Technology stack view">
              <button
                type="button"
                role="tab"
                aria-selected={stackView === "matrix"}
                onClick={() => setStackView("matrix")}
                className={`arch-filter-btn ${
                  stackView === "matrix" ? "arch-filter-btn--active" : ""
                }`}
              >
                Visual Stack Matrix
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={stackView === "raw"}
                onClick={() => setStackView("raw")}
                className={`arch-filter-btn ${
                  stackView === "raw" ? "arch-filter-btn--active" : ""
                }`}
              >
                Raw Copyable Spec
              </button>
            </div>

            {stackView === "matrix" ? (
              <div className="arch-stack-grid">
                {ARCH_TECH_STACK_LAYERS.map((item) => (
                  <div key={item.layer} className="arch-stack-card">
                    <span className="arch-stack-icon">
                      <StackIcon name={item.icon} />
                    </span>
                    <div>
                      <div className="arch-stack-layer">{item.layer}</div>
                      <div className="arch-stack-primary">{item.primary}</div>
                      <div className="arch-stack-details">{item.details}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <CopyableBlock title="bizoveya-monorepo-stack.txt" content={ARCH_TECH_MAP} />
            )}

            <div className="arch-filter-row" role="tablist" aria-label="Coverage chart view">
              <button
                type="button"
                role="tab"
                aria-selected={chartMode === "monorepo"}
                onClick={() => setChartMode("monorepo")}
                className={`arch-filter-btn ${
                  chartMode === "monorepo" ? "arch-filter-btn--active" : ""
                }`}
              >
                Monorepo File &amp; Asset Split
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={chartMode === "surface"}
                onClick={() => setChartMode("surface")}
                className={`arch-filter-btn ${
                  chartMode === "surface" ? "arch-filter-btn--active" : ""
                }`}
              >
                API, MCP &amp; Console Surface
              </button>
            </div>

            <CoverageDonutChart
              data={chartMode === "monorepo" ? ARCH_MONOREPO_COVERAGE : ARCH_SURFACE_COVERAGE}
              centerValue={chartMode === "monorepo" ? "573+" : "123"}
              centerLabel={chartMode === "monorepo" ? "TS & SQL Units" : "Routes & Tools"}
            />
          </section>

          {/* 09 CONFIG & API SURFACE */}
          <section id="config-routes" className="arch-section">
            <div className="dd-eyebrow">
              <Server size={13} aria-hidden="true" />
              <span>09 · Feature Flags, Secrets &amp; API / MCP Surface</span>
            </div>
            <h2 className="dd-h2">
              Default-OFF governance flags &amp; 95 Next.js + 14 MCP endpoint contracts
            </h2>
            <p className="dd-p">
              Runtime switches fail closed by default while customer routes, operator control
              planes, and OAuth 2.1 Bearer-only MCP tools stay strictly segmented by app boundary:
            </p>

            <div className="arch-table-wrap">
              <table className="arch-table">
                <thead>
                  <tr>
                    <th>Variable / Gate</th>
                    <th>Required</th>
                    <th>Scope</th>
                    <th>Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  {ARCH_ENV_VARS.map((v) => (
                    <tr key={v.name}>
                      <td>
                        <code className="arch-mono">{v.name}</code>
                      </td>
                      <td>{v.required}</td>
                      <td>
                        <span
                          className={`arch-scope-pill ${
                            v.scope === "server-secret" || v.scope === "admin-only"
                              ? "arch-scope-pill--secret"
                              : v.scope === "feature-gate"
                              ? "arch-scope-pill--optional"
                              : "arch-scope-pill--local"
                          }`}
                        >
                          {v.scope}
                        </span>
                      </td>
                      <td>{v.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="dd-callout" style={{ marginBottom: 22 }}>
              <span className="dd-callout-label">
                <Lock size={12} style={{ display: "inline", marginRight: 6 }} aria-hidden="true" />
                Zero-Cookie MCP &amp; Zero-Auto-Publish Guarantee
              </span>
              <p>
                <code>apps/web/src/features/mcp/handler.ts</code> blocks browser cookies outright,
                enforces OAuth 2.1 Bearer tokens, Origin matching, and a <code>128 KB</code> payload
                ceiling—and restricts all 4 write tools to draft-only state with{" "}
                <code>expectedVersion</code> locks or automatic approval invalidation.
              </p>
            </div>

            <h3
              style={{
                fontSize: "1.02rem",
                fontWeight: 700,
                color: "#f0f6fc",
                margin: "16px 0 8px",
              }}
            >
              Core Platform, AI Workforce, MCP &amp; Admin API Contracts
            </h3>

            <div className="arch-filter-row" role="tablist" aria-label="Filter API routes">
              {ROUTE_GROUPS.map((g) => (
                <button
                  key={g}
                  type="button"
                  role="tab"
                  aria-selected={routeFilter === g}
                  onClick={() => setRouteFilter(g)}
                  className={`arch-filter-btn ${
                    routeFilter === g ? "arch-filter-btn--active" : ""
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>

            <div className="arch-table-wrap">
              <table className="arch-table">
                <thead>
                  <tr>
                    <th>Domain</th>
                    <th>Endpoint</th>
                    <th>Transport</th>
                    <th>Role</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRoutes.map((r) => (
                    <tr key={r.channel}>
                      <td className="arch-td-key">{r.group}</td>
                      <td>
                        <code className="arch-mono">{r.channel}</code>
                      </td>
                      <td>
                        <span className="arch-scope-pill">{r.transport}</span>
                      </td>
                      <td>{r.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 10 PROJECT STRUCTURE */}
          <section id="project-structure" className="arch-section">
            <div className="dd-eyebrow">
              <FolderTree size={13} aria-hidden="true" />
              <span>10 · Project Structure</span>
            </div>
            <h2 className="dd-h2">
              573-file dual-app pnpm monorepo layout (interactive explorer)
            </h2>
            <p className="dd-p">
              Click any folder to expand or collapse workspaces. Clean separation between customer{" "}
              <code>apps/web</code>, operator <code>apps/admin</code>, shared Zod 4 contracts in{" "}
              <code>packages/agent-contract</code>, MCP plugin packaging, and 77 Supabase RLS
              migrations:
            </p>

            <FileTreeExplorer
              title="bizoveya/"
              subtitle="v1.26.0 · 573 TS Files · 23.4k LOC · 77 SQL Migrations"
              nodes={ARCH_FILE_TREE_NODES}
              copyText={ARCH_PROJECT_TREE}
            />
          </section>

          {/* 11 VERIFICATION & ROADMAP */}
          <section id="verification-roadmap" className="arch-section">
            <div className="dd-eyebrow">
              <CheckCircle2 size={13} aria-hidden="true" />
              <span>11 · Verification Baseline &amp; Rollout Status</span>
            </div>
            <h2 className="dd-h2">
              720 Vitest assertions, CI boundary checks &amp; architecture roadmap
            </h2>
            <p className="dd-p">
              Every architectural invariant—from dual-app boundary isolation to OAuth 2.1 MCP
              authorization and Zod 4 agent outputs—is continuously verified in code:
            </p>

            <div className="arch-verify-grid">
              {ARCH_VERIFICATION_CARDS.map((card) => (
                <div key={card.title} className="arch-verify-card">
                  <div className="arch-verify-head">
                    <h3 className="arch-verify-title">{card.title}</h3>
                    <span className="arch-scope-pill arch-scope-pill--local">{card.badge}</span>
                  </div>
                  <p className="arch-verify-text">{card.detail}</p>
                </div>
              ))}
            </div>

            <h3
              style={{
                fontSize: "1.02rem",
                fontWeight: 700,
                color: "#f0f6fc",
                margin: "22px 0 8px",
              }}
            >
              Platform Evolution &amp; Architecture Specification Roadmap
            </h3>

            <div className="arch-table-wrap">
              <table className="arch-table">
                <thead>
                  <tr>
                    <th>Stage</th>
                    <th>Status</th>
                    <th>Milestones</th>
                  </tr>
                </thead>
                <tbody>
                  {ARCH_ROADMAP.map((r) => (
                    <tr key={r.stage}>
                      <td className="arch-td-key">{r.stage}</td>
                      <td>
                        <span
                          className={`arch-scope-pill ${
                            r.status === "Completed"
                              ? "arch-scope-pill--local"
                              : "arch-scope-pill--optional"
                          }`}
                        >
                          {r.status}
                        </span>
                      </td>
                      <td>{r.milestones}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="dd-closing-cta">
              <div>
                <h3>Want the full 9-chapter Bizoveya platform &amp; governance deep dive?</h3>
                <p>
                  Read the complete Bizoveya Deep Dive—or reach out to collaborate on governed AI
                  workforces, stateless MCP servers, and multi-tenant Next.js/Supabase platforms.
                </p>
              </div>
              <div className="dd-cta-group">
                <Link href="/projects/bizoveya" className="dd-btn-primary">
                  <BookOpen size={15} aria-hidden="true" />
                  <span>Read Full Deep Dive</span>
                </Link>
                <Link href="/contact" className="dd-btn-ghost">
                  <span>Start a Technical Conversation</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>

          {/* Prev / Next Project Navigation */}
          <ProjectAdjacentNav prevProject={prevProject} nextProject={nextProject} />
        </main>
      </div>
    </div>
  );
}
