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
  GitBranch,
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
import { VOXFOLIO_ASSETS } from "../voxfolioData";
import {
  ARCH_TOC,
  ARCH_BADGES,
  ARCH_OVERVIEW_ROWS,
  ARCH_CAPABILITY_TABLES,
  ARCH_GUARDRAILS,
  ARCH_TECH_MAP,
  ARCH_TECH_STACK_LAYERS,
  ARCH_CODEBASE_COVERAGE,
  ARCH_SURFACE_COVERAGE,
  ARCH_ENV_VARS,
  ARCH_API_ROUTES,
  ARCH_PROJECT_TREE,
  ARCH_FILE_TREE_NODES,
  ARCH_VERIFICATION_CARDS,
  ARCH_ROADMAP,
  ARCH_MERMAID_DIAGRAMS,
} from "./voxfolioArchData";
import VoxfolioProductMapDiagram from "./VoxfolioProductMapDiagram";
import VoxfolioSystemDiagram from "./VoxfolioSystemDiagram";
import VoxfolioVoiceGatewayPipelineDiagram from "./VoxfolioVoiceGatewayPipelineDiagram";
import VoxfolioSnapshotSafetyStateDiagram from "./VoxfolioSnapshotSafetyStateDiagram";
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
  "Voice & Tokens",
  "AI Gateway",
  "Studio & CV",
  "Publish & Variants",
  "Join the Vox",
];

export default function VoxfolioArchitecture({ project, prevProject, nextProject }) {
  const [activeId, setActiveId] = useState(ARCH_TOC[0].id);
  const [chartMode, setChartMode] = useState("codebase");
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
          <Link href="/projects/voxfolio-3d" className="dd-back-link">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Voxfolio 3D Deep Dive</span>
          </Link>

          <div className="arch-mode-bar" role="navigation" aria-label="Project view mode">
            <Link href="/projects/voxfolio-3d" className="arch-mode-link">
              <BookOpen size={13} aria-hidden="true" />
              <span>Deep Dive</span>
            </Link>
            <Link
              href="/projects/voxfolio-3d/architecture"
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
                src={VOXFOLIO_ASSETS.logo.src}
                alt={VOXFOLIO_ASSETS.logo.alt}
                width={44}
                height={44}
                className="dd-logo-img"
              />
              <div className="dd-pill-row">
                <span className="dd-pill dd-pill--amber">
                  Project {project.num} · Technical Architecture Spec
                </span>
                <span className="dd-pill dd-pill--blue">v27+ · AssemblyAI Hackathon</span>
                <span className="dd-pill">
                  <Clock size={11} aria-hidden="true" />
                  <span>Voice-Directed 3D Studio</span>
                </span>
              </div>
            </div>
          </div>

          <h1 className="dd-hero-title">
            Voxfolio 3D — Unified Zod Command Bus, 24 kHz Voice &amp; WebGL Architecture
          </h1>
          <p className="dd-hero-lead">
            Full systems specification for a Next.js 15, React Three Fiber, and Supabase{" "}
            <strong>voice-directed 3D portfolio studio</strong> spanning{" "}
            <strong>193 strict TypeScript files (~11.9k LOC)</strong>,{" "}
            <strong>50+ typed SiteCommands</strong>,{" "}
            <strong>27 Studio + 8 onboarding voice tools</strong> over{" "}
            <strong>24 kHz PCM AudioWorkletNode</strong>, a{" "}
            <strong>4-provider AI failover gateway</strong>,{" "}
            <strong>17 Supabase RLS migrations</strong>, and{" "}
            <strong>177 automated Vitest tests</strong>.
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
              <Link href="/projects/voxfolio-3d" className="dd-btn-primary">
                <BookOpen size={15} aria-hidden="true" />
                <span>Read 10-Chapter Deep Dive</span>
              </Link>
              <a
                href="https://github.com/sufi0900/voice-directed-3d-portfolio-builder"
                target="_blank"
                rel="noopener noreferrer"
                className="dd-btn-ghost"
              >
                <span>View Public Repository</span>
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
              Deterministic voice-to-3D portfolio authoring with two-turn safety gates &amp; frozen snapshots
            </h2>
            <p className="dd-p">
              Voxfolio 3D compiles manual UI interactions, text chat, and 24 kHz AssemblyAI voice
              intents through a single Zod 4 <code>discriminatedUnion</code> command bus. Every
              sensitive mutation clears explicit two-turn <code>review_*</code> /{" "}
              <code>confirm_*</code> gates while public <code>/p/[slug]</code> routes serve
              immutable PostgreSQL snapshots backed by owner-only RLS.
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
              Five coordinated architecture domains radiating from Voxfolio 3D
            </h2>
            <p className="dd-p">
              Drag to pan, Ctrl + scroll to zoom up to 400% with crisp native vector typography, or
              click any branch or leaf pill to inspect how the unified Zod command bus, 24 kHz
              AssemblyAI voice pipeline, 4-provider AI gateway, 3D WebGL engine, and immutable
              snapshots connect.
            </p>

            <VoxfolioProductMapDiagram copySource={ARCH_MERMAID_DIAGRAMS.productMap} />
          </section>

          {/* 03 SYSTEM OVERVIEW */}
          <section id="system-overview" className="arch-section">
            <div className="dd-eyebrow">
              <Layers size={13} aria-hidden="true" />
              <span>03 · System Overview</span>
            </div>
            <h2 className="dd-h2">
              Four-layer topology from 24 kHz AudioWorkletNode &amp; WebGL Studio to 17 Supabase RLS migrations
            </h2>
            <p className="dd-p">
              Trace how browser voice streaming, 3D WebGL scene rendering, and TipTap authoring cross
              the 29-route Next.js App Router API boundary into the single Zod 4 command bus and
              owner-scoped PostgreSQL storage. Click any module to spotlight its cross-layer lineage.
            </p>

            <VoxfolioSystemDiagram copySource={ARCH_MERMAID_DIAGRAMS.systemOverview} />
          </section>

          {/* 04 VOICE, AI GATEWAY & ZOD COMMAND PIPELINE */}
          <section id="voice-gateway-pipeline" className="arch-section">
            <div className="dd-eyebrow">
              <Workflow size={13} aria-hidden="true" />
              <span>04 · 24 kHz Voice, 4-Provider AI Gateway &amp; Zod Command Pipeline</span>
            </div>
            <h2 className="dd-h2">
              Dual-lane execution: 4-provider failover cascade &amp; zero-LLM deterministic fast path
            </h2>
            <p className="dd-p">
              Every spoken utterance streams off-main-thread at 24 kHz PCM through a single-use
              ephemeral token gate into 35 allowlisted voice tools—routing complex planning through
              the 20-second 4-provider cascade and two-turn safety gates while deterministic commands
              remain operational even offline.
            </p>

            <VoxfolioVoiceGatewayPipelineDiagram
              copySource={ARCH_MERMAID_DIAGRAMS.voiceGatewayPipeline}
            />
          </section>

          {/* 05 SNAPSHOT & SAFETY STATE FLOWS */}
          <section id="snapshot-safety-states" className="arch-section">
            <div className="dd-eyebrow">
              <GitBranch size={13} aria-hidden="true" />
              <span>05 · Two-Turn Voice Gates, Atomic Snapshots &amp; Join the Vox State Flow</span>
            </div>
            <h2 className="dd-h2">
              Fail-closed state machines isolating private voice drafts from frozen /p/[slug] releases
            </h2>
            <p className="dd-p">
              Compare both parallel state machines side by side: Flow 01 enforces spoken read-back,
              separate-turn confirmation, and <code>expectedRevision</code> locks before mutating
              drafts, while Flow 02 executes Migration 016 atomic publishing, Migration 007{" "}
              <code>noindex</code> Opportunity Variants with 7-day revocable links, and Migration 013
              rate-limited Join the Vox visitor Q&amp;A.
            </p>

            <VoxfolioSnapshotSafetyStateDiagram
              copySource={ARCH_MERMAID_DIAGRAMS.snapshotSafetyState}
            />
          </section>

          {/* 06 CAPABILITIES */}
          <section id="capabilities" className="arch-section">
            <div className="dd-eyebrow">
              <Cpu size={13} aria-hidden="true" />
              <span>06 · Subsystems &amp; Engineering Capabilities</span>
            </div>
            <h2 className="dd-h2">
              Complete capability breakdown across Command Bus, 24 kHz Voice, 3D Scenes &amp; Join the Vox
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
              <span>07 · Safety, Voice &amp; Publication Guardrails</span>
            </div>
            <h2 className="dd-h2">
              Eight fail-closed invariants preventing hallucinated credentials, voice mis-edits &amp; live leaks
            </h2>
            <p className="dd-p">
              Allowing spoken language to mutate a live 3D web application demands strict structural
              gates across Zod schemas, ephemeral tokens, provider deadlines, and atomic Postgres
              snapshots:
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
              <span>08 · Technology Map &amp; Codebase Coverage</span>
            </div>
            <h2 className="dd-h2">
              193-file Next.js 15 / Three.js footprint &amp; voice/API surface distribution
            </h2>
            <p className="dd-p">
              Built on Next.js 15.5, React 19.1, TypeScript 5.9, Zod 4, AssemblyAI WebSocket
              streaming, Three.js 0.180 / R3F, and 17 Supabase RLS migrations:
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
              <CopyableBlock title="voxfolio-3d-stack.txt" content={ARCH_TECH_MAP} />
            )}

            <div className="arch-filter-row" role="tablist" aria-label="Coverage chart view">
              <button
                type="button"
                role="tab"
                aria-selected={chartMode === "codebase"}
                onClick={() => setChartMode("codebase")}
                className={`arch-filter-btn ${
                  chartMode === "codebase" ? "arch-filter-btn--active" : ""
                }`}
              >
                Codebase &amp; Migration Split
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
                API, Voice Tools &amp; 3D Surface
              </button>
            </div>

            <CoverageDonutChart
              data={chartMode === "codebase" ? ARCH_CODEBASE_COVERAGE : ARCH_SURFACE_COVERAGE}
              centerValue={chartMode === "codebase" ? "193+" : "73"}
              centerLabel={chartMode === "codebase" ? "TS & SQL Units" : "Routes & Tools"}
            />
          </section>

          {/* 09 CONFIG & API SURFACE */}
          <section id="config-routes" className="arch-section">
            <div className="dd-eyebrow">
              <Server size={13} aria-hidden="true" />
              <span>09 · Secrets, AI Providers &amp; 29-Route API Surface</span>
            </div>
            <h2 className="dd-h2">
              Server-only provider keys, ephemeral voice tokens &amp; core API contracts
            </h2>
            <p className="dd-p">
              Every AssemblyAI and LLM credential remains strictly server-side while client sessions
              operate on temporary tokens, revision-checked mutations, and PostgreSQL rate limits:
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
                            v.scope === "server-secret"
                              ? "arch-scope-pill--secret"
                              : v.scope === "ci-gate"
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
                Zero-Key Browser Posture &amp; Immutable /p/[slug] Snapshots
              </span>
              <p>
                <code>ASSEMBLYAI_API_KEY</code> and all 4 AI gateway keys stay strictly on the
                Next.js server. Voice sessions mint single-use temporary tokens and close with{" "}
                <code>session.end</code>, while live <code>/p/[slug]</code> routes read only
                Migration 016 immutable snapshots.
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
              Core Voice, AI Gateway, Studio, Publishing &amp; Join the Vox Endpoints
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
              193-file Next.js 15 &amp; React Three Fiber repository layout (interactive explorer)
            </h2>
            <p className="dd-p">
              Click any folder to expand or collapse modules across the Zod command bus, 24 kHz
              voice client, 4-provider AI gateway, lazy-loaded 3D scene renderer, 17 Supabase SQL
              migrations, and 38 Vitest suites:
            </p>

            <FileTreeExplorer
              title="voice-directed-3d-portfolio-builder/"
              subtitle="v27+ · 193 TS Files · ~11.9k LOC · 17 SQL Migrations · 177 Vitest"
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
              177 Vitest assertions, CI bundle-budget caps &amp; architecture roadmap
            </h2>
            <p className="dd-p">
              Every voice tool contract, 4-provider failover budget, 3D WebGL chunk ceiling, and
              immutable publication lock is continuously verified in code:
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
                <h3>Want the full 10-chapter Voxfolio 3D engineering deep dive?</h3>
                <p>
                  Explore the interactive voice scenarios, 3D scene family switcher, and engineering
                  hurdles in the full Voxfolio Deep Dive—or reach out to collaborate on voice-first
                  AI interfaces.
                </p>
              </div>
              <div className="dd-cta-group">
                <Link href="/projects/voxfolio-3d" className="dd-btn-primary">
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
