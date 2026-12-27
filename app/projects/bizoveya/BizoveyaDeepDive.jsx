"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Lock,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  BIZOVEYA_ASSETS,
  BIZOVEYA_TOC,
  BIZOVEYA_METRICS,
  BIZOVEYA_AGENT_ROLES,
  BIZOVEYA_MCP_TOOLS,
  BIZOVEYA_GOVERNANCE_PILLARS,
  BIZOVEYA_HURDLES,
  BIZOVEYA_FAQS,
} from "./bizoveyaData";
import ProjectAdjacentNav from "../ProjectAdjacentNav";
import "../doitwithai-tools/deepDive.css";
import "./bizoveyaDeepDive.css";
import "../_architecture/architecture.css";

function EditorialFigure({ asset, priority = false }) {
  return (
    <figure className="dd-figure">
      <img
        src={asset.src}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        className="dd-figure-img"
      />
      {asset.caption && <figcaption className="dd-figcaption">{asset.caption}</figcaption>}
    </figure>
  );
}

export default function BizoveyaDeepDive({ project, prevProject, nextProject }) {
  const [activeId, setActiveId] = useState(BIZOVEYA_TOC[0].id);
  const [activeRoleId, setActiveRoleId] = useState(BIZOVEYA_AGENT_ROLES[0].id);
  const [mcpFilter, setMcpFilter] = useState("all");
  const [openFaqs, setOpenFaqs] = useState({ 0: true });

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const yOffset = 92;
    const top = el.getBoundingClientRect().top + window.scrollY - yOffset;
    window.scrollTo({ top, behavior: prefersReduced ? "auto" : "smooth" });
    setActiveId(id);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
    const elements = BIZOVEYA_TOC.map((c) => document.getElementById(c.id)).filter(Boolean);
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
      { rootMargin: "-18% 0px -65% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleFaq = (idx) => {
    setOpenFaqs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const activeRole =
    BIZOVEYA_AGENT_ROLES.find((r) => r.id === activeRoleId) || BIZOVEYA_AGENT_ROLES[0];

  const filteredMcpTools = BIZOVEYA_MCP_TOOLS.filter((t) =>
    mcpFilter === "all" ? true : t.mode === mcpFilter
  );

  return (
    <div className="dd-root">
      <div className="dd-shell">
        <div className="dd-back-row">
          <Link href="/projects" className="dd-back-link">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to all 7 projects</span>
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <div className="arch-mode-bar" role="navigation" aria-label="Project view mode">
              <Link
                href="/projects/bizoveya"
                className="arch-mode-link arch-mode-link--active"
                aria-current="page"
              >
                <BookOpen size={13} aria-hidden="true" />
                <span>Deep Dive</span>
              </Link>
              <Link
                href="/projects/bizoveya/architecture"
                className="arch-mode-link"
              >
                <Network size={13} aria-hidden="true" />
                <span>Architecture Spec</span>
              </Link>
            </div>
            <span className="dd-reading-badge">
              <Clock size={13} aria-hidden="true" />
              <span>9-Chapter Platform Architecture · ~14 min read</span>
            </span>
          </div>
        </div>

        {/* Hero Banner */}
        <header className="dd-hero">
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
              <span className="dd-pill dd-pill--blue">Project {project.num} · AI Platform &amp; MCP</span>
              <span className="dd-pill dd-pill--amber">v1.26 · Dual-App pnpm Monorepo</span>
              <span className="dd-pill">Next.js 15 · Vercel AI SDK v7 · Supabase RLS</span>
            </div>
            </div>
          </div>

          <h1 className="dd-hero-title">
            Bizoveya: Dual-App AI Governance Platform &amp; MCP Server
          </h1>
          <p className="dd-hero-lead">
            Evolved from Voxfolio 3D into a 573-file, dual-application <code>pnpm</code> monorepo
            uniting a modular business site builder, private approved site knowledge, a 3-role
            governed AI campaign workforce, an isolated operator spending console, and a stateless
            Bearer-only JSON-RPC 2.0 Model Context Protocol (MCP) server—verified by 77 ordered
            Supabase SQL migrations and 720 Vitest tests.
          </p>

          <div className="dd-kpi-grid">
            {BIZOVEYA_METRICS.map((m) => (
              <div key={m.label} className="dd-kpi-tile">
                <span className="dd-kpi-val">{m.value}</span>
                <span className="dd-kpi-lbl">{m.label}</span>
              </div>
            ))}
          </div>

          <div className="dd-hero-actions">
            <div className="dd-cta-group">
              <a
                href="https://github.com/sufi0900/bizoveya"
                target="_blank"
                rel="noopener noreferrer"
                className="dd-btn-primary"
              >
                <span>Inspect Monorepo on GitHub</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <Link href="/projects/bizoveya/architecture" className="dd-btn-ghost">
                <Network size={15} aria-hidden="true" />
                <span>View Architecture Spec</span>
              </Link>
              <Link href="/contact" className="dd-btn-ghost">
                <span>Discuss AI Platform &amp; MCP</span>
              </Link>
            </div>

            <div className="dd-quick-jumps" aria-label="Quick section jumps">
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("agent-contract")}
              >
                3-Role Contracts
              </button>
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("mcp-server")}
              >
                14 MCP Tools
              </button>
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("admin-governance")}
              >
                Spending Gates
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Sticky Horizontal Chapter Bar */}
        <nav className="dd-mobile-toc" aria-label="Architecture quick navigation">
          {BIZOVEYA_TOC.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollToSection(ch.id)}
              className={`dd-mobile-toc-btn ${
                activeId === ch.id ? "dd-mobile-toc-btn--active" : ""
              }`}
            >
              {ch.num} · {ch.shortLabel}
            </button>
          ))}
        </nav>

        {/* Two-Column Editorial Layout */}
        <div className="dd-layout">
          {/* Desktop Sticky Chapter Rail */}
          <aside className="dd-toc-rail" aria-label="Architecture chapters">
            <div className="dd-toc-header">Platform Chapters</div>
            <ul className="dd-toc-list">
              {BIZOVEYA_TOC.map((ch) => (
                <li key={ch.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(ch.id)}
                    className={`dd-toc-btn ${activeId === ch.id ? "dd-toc-btn--active" : ""}`}
                  >
                    <span className="dd-toc-num">{ch.num}</span>
                    <span>{ch.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          {/* Main Content Stream */}
          <main className="dd-main">
            {/* CHAPTER 1 */}
            <section id="overview" className="dd-chapter">
              <div className="dd-eyebrow">
                <Sparkles size={13} aria-hidden="true" />
                <span>Chapter 01 · Platform Evolution</span>
              </div>
              <h2 className="dd-h2">
                From single-app portfolio builder to governed multi-app AI business platform
              </h2>
              <p className="dd-p">
                Shipping an AI demo is easy. Shipping an AI platform that businesses can trust with
                private brand knowledge, multi-channel marketing campaigns, external MCP clients,
                and real provider spending budgets requires a completely different level of
                architectural discipline.
              </p>
              <p className="dd-p">
                Bizoveya evolved directly out of the engineering lessons learned in{" "}
                <Link
                  href="/projects/voxfolio-3d"
                  style={{ color: "#7dd3fc", textDecoration: "underline" }}
                >
                  Voxfolio 3D
                </Link>
                —expanding from a single-user portfolio studio into a two-application{" "}
                <code>pnpm@11.19.0</code> monorepo (<code>bizoveya-platform</code> v1.26.0)
                designed around strict operational governance: explicit human approval before
                knowledge becomes usable, reviewed pricing policies before paid LLM tests run, and
                CI-enforced physical separation between customer workspaces and admin consoles.
              </p>

              <EditorialFigure asset={BIZOVEYA_ASSETS.heroPlatform} priority />

              <div className="dd-callout">
                <span className="dd-callout-label">Cleanest Repo Hygiene Standard</span>
                <p>
                  Zero committed build artifacts, zero <code>.pnpm-store</code> bloat, zero secret{" "}
                  <code>.env</code> files—with every architectural invariant backed by automated
                  scripts (<code>pnpm check:boundaries</code>) and 720 Vitest tests.
                </p>
              </div>
            </section>

            {/* CHAPTER 2 */}
            <section id="monorepo-isolation" className="dd-chapter">
              <div className="dd-eyebrow">
                <GitBranch size={13} aria-hidden="true" />
                <span>Chapter 02 · Monorepo Architecture</span>
              </div>
              <h2 className="dd-h2">Dual-app isolation with CI-enforced zero cross-imports</h2>
              <p className="dd-p">
                Instead of hiding operator consoles behind a client-side role check inside one
                Next.js app, Bizoveya splits customer and operator surfaces into two independently
                deployed Next.js 15 applications sharing one strict contract package:
              </p>
              <ul className="dd-bullet-list">
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong><code>apps/web</code> (port 3000 · 435 files · 75 API routes):</strong>{" "}
                    Hosts the native Business Site Studio, private Site Knowledge rooms,
                    multi-channel Campaigns, Document Room, Workspaces, and the stateless JSON-RPC
                    2.0 MCP server.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong><code>apps/admin</code> (port 3001 · 136 files · 20 API routes):</strong>{" "}
                    Dedicated operator governance app deployed to its own Vercel root with isolated{" "}
                    <code>adminCookieOptions</code> session middleware across 14 admin routes.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong><code>packages/agent-contract</code>:</strong> Single source of truth
                    for Zod 4 agent schemas, campaign bundles, site preferences, and admin mutation
                    contracts.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong><code>scripts/check-app-boundaries.mjs</code>:</strong> Automated CI
                    boundary guard that scans every TypeScript file and fails the build if{" "}
                    <code>apps/web</code> imports or links to <code>/admin</code> or{" "}
                    <code>apps/admin</code> links to customer workspace routes.
                  </span>
                </li>
              </ul>
            </section>

            {/* CHAPTER 3 */}
            <section id="agent-contract" className="dd-chapter">
              <div className="dd-eyebrow">
                <Cpu size={13} aria-hidden="true" />
                <span>Chapter 03 · Governed AI Workforce</span>
              </div>
              <h2 className="dd-h2">Three strictly scoped agent roles in @bizoveya/agent-contract</h2>
              <p className="dd-p">
                Unconstrained AI agents hallucinate facts, ignore brand voice, and mix planning
                with publishing. Bizoveya decomposes campaign execution into three deterministic
                single-step roles powered by <strong>Vercel AI SDK v7</strong> (<code>ai</code>,{" "}
                <code>@ai-sdk/google</code>, <code>@ai-sdk/openai</code>,{" "}
                <code>@ai-sdk/openai-compatible</code>) with 20-second timeouts, token tracking,
                and strict Zod 4 validation.
              </p>

              <EditorialFigure asset={BIZOVEYA_ASSETS.agentWorkforce} />

              <div className="bz-inspector-box">
                <div className="dd-eyebrow" style={{ marginBottom: "8px" }}>
                  <Cpu size={13} aria-hidden="true" />
                  <span>Interactive Inspector · @bizoveya/agent-contract Roles</span>
                </div>
                <p className="dd-p" style={{ marginBottom: "14px", fontSize: "0.88rem" }}>
                  Switch between Bizoveya&apos;s three governed agent roles to inspect each
                  role&apos;s Zod schema, allowlisted tools, and security boundary:
                </p>

                <div className="bz-tab-bar" role="tablist" aria-label="Bizoveya agent roles">
                  {BIZOVEYA_AGENT_ROLES.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      role="tab"
                      aria-selected={activeRoleId === r.id}
                      onClick={() => setActiveRoleId(r.id)}
                      className={`bz-tab-btn ${activeRoleId === r.id ? "bz-tab-btn--active" : ""}`}
                    >
                      {r.order} · {r.name}
                    </button>
                  ))}
                </div>

                <div className="bz-role-head">
                  <span className="bz-role-kicker">
                    {activeRole.order} · {activeRole.name}
                  </span>
                  <span className="bz-role-schema">{activeRole.schema}</span>
                </div>

                <div className="bz-chip-row" style={{ marginBottom: "12px" }}>
                  {activeRole.tools.map((t) => (
                    <span key={t} className="bz-code-chip">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="bz-role-meta-grid">
                  <div className="bz-meta-tile">
                    <span className="bz-meta-lbl">Scope &amp; Channels</span>
                    <span className="bz-meta-val">{activeRole.channels}</span>
                  </div>
                  <div className="bz-meta-tile">
                    <span className="bz-meta-lbl">Validated Output</span>
                    <span className="bz-meta-val">{activeRole.output}</span>
                  </div>
                </div>

                <div className="bz-meta-tile" style={{ marginTop: "12px" }}>
                  <span className="bz-meta-lbl">Enforced Governance Boundary</span>
                  <span className="bz-meta-val">{activeRole.boundary}</span>
                </div>
              </div>
            </section>

            {/* CHAPTER 4 */}
            <section id="mcp-server" className="dd-chapter">
              <div className="dd-eyebrow">
                <Server size={13} aria-hidden="true" />
                <span>Chapter 04 · Model Context Protocol</span>
              </div>
              <h2 className="dd-h2">Stateless JSON-RPC 2.0 MCP server with Bearer-only OAuth 2.1</h2>
              <p className="dd-p">
                To let external AI assistants safely inspect business workspaces and prepare drafts
                without scraping dashboards or risking cookie CSRF, Bizoveya exposes a production
                stateless MCP server (<code>apps/web/src/features/mcp/handler.ts</code>, server{" "}
                <code>bizoveya-workspaces</code> v0.2.0) paired with a ready-to-install plugin
                bundle in <code>plugins/bizoveya/</code>.
              </p>
              <p className="dd-p">
                The endpoint is strictly <strong>POST-only</strong>, supports MCP protocol versions{" "}
                <code>2026-07-28</code>, <code>2025-11-25</code>, and <code>2025-06-18</code>,
                enforces a hard <strong>128 KB</strong> streaming body cap, publishes OAuth
                discovery metadata at <code>/.well-known/oauth-protected-resource/mcp</code>, and
                blocks cookie sessions entirely so only scoped Bearer tokens can call tools.
              </p>

              <EditorialFigure asset={BIZOVEYA_ASSETS.mcpServer} />

              <div className="bz-inspector-box">
                <div className="dd-eyebrow" style={{ marginBottom: "8px" }}>
                  <Lock size={13} aria-hidden="true" />
                  <span>Interactive Explorer · 14 Allowlisted MCP Tools</span>
                </div>
                <div className="bz-tab-bar" role="tablist" aria-label="Filter MCP tools">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mcpFilter === "all"}
                    onClick={() => setMcpFilter("all")}
                    className={`bz-tab-btn ${mcpFilter === "all" ? "bz-tab-btn--active" : ""}`}
                  >
                    All 14 Tools
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mcpFilter === "read"}
                    onClick={() => setMcpFilter("read")}
                    className={`bz-tab-btn ${mcpFilter === "read" ? "bz-tab-btn--active" : ""}`}
                  >
                    10 Read-Only
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mcpFilter === "write"}
                    onClick={() => setMcpFilter("write")}
                    className={`bz-tab-btn ${mcpFilter === "write" ? "bz-tab-btn--active" : ""}`}
                  >
                    4 Versioned Draft Writes
                  </button>
                </div>

                <div className="bz-mcp-grid">
                  {filteredMcpTools.map((tool) => (
                    <div key={tool.name} className="bz-mcp-card">
                      <div className="bz-mcp-top">
                        <span className="bz-mcp-name">{tool.name}</span>
                        <span
                          className={`bz-mcp-badge ${
                            tool.mode === "read" ? "bz-mcp-badge--read" : "bz-mcp-badge--write"
                          }`}
                        >
                          {tool.guard}
                        </span>
                      </div>
                      <p className="bz-mcp-desc">{tool.summary}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* CHAPTER 5 */}
            <section id="business-studio" className="dd-chapter">
              <div className="dd-eyebrow">
                <Layers size={13} aria-hidden="true" />
                <span>Chapter 05 · Customer Product Surfaces</span>
              </div>
              <h2 className="dd-h2">Modular Business Site Studio &amp; approved Private Knowledge</h2>
              <p className="dd-p">
                On the customer-facing <code>apps/web</code> side, business teams can assemble
                native websites across <strong>six business design families</strong>,{" "}
                <strong>eight modular section types</strong>, and <strong>19 layouts</strong>—with
                explicit immutable snapshot publishing to <code>/sites/&lt;uuid&gt;</code>, hidden
                section exclusion from anonymous payloads, and clean draft isolation.
              </p>
              <p className="dd-p">
                Every business workspace also maintains a <strong>Private Site Knowledge</strong>{" "}
                vault accepting text, TXT, and Markdown sources. Facts extracted from uploaded
                material remain unapproved until explicitly reviewed by the owner; editing any
                approved knowledge record automatically strips its approval flag so stale or
                unreviewed claims never feed downstream AI proposals.
              </p>
            </section>

            {/* CHAPTER 6 */}
            <section id="admin-governance" className="dd-chapter">
              <div className="dd-eyebrow">
                <ShieldCheck size={13} aria-hidden="true" />
                <span>Chapter 06 · Operator Governance Console</span>
              </div>
              <h2 className="dd-h2">14 admin consoles, default-OFF flags &amp; spending policy gates</h2>
              <p className="dd-p">
                <code>apps/admin</code> turns AI governance into a first-class engineering surface
                across 14 dedicated operator routes—including <code>/admin/agents</code>,{" "}
                <code>/admin/bindings</code>, <code>/admin/models</code>,{" "}
                <code>/admin/model-tests</code>, <code>/admin/spending</code>,{" "}
                <code>/admin/deliberations</code>, <code>/admin/generations</code>,{" "}
                <code>/admin/security</code>, and <code>/admin/audit</code>.
              </p>

              <EditorialFigure asset={BIZOVEYA_ASSETS.adminGovernance} />

              <div className="bz-gov-grid">
                {BIZOVEYA_GOVERNANCE_PILLARS.map((g) => (
                  <div key={g.title} className="bz-gov-card">
                    <h3 className="bz-gov-title">
                      <ShieldCheck size={16} color="#38bdf8" aria-hidden="true" />
                      <span>{g.title}</span>
                    </h3>
                    <p className="bz-gov-text">{g.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* CHAPTER 7 */}
            <section id="supabase-rls" className="dd-chapter">
              <div className="dd-eyebrow">
                <Database size={13} aria-hidden="true" />
                <span>Chapter 07 · Schema &amp; Verification</span>
              </div>
              <h2 className="dd-h2">77 ordered Supabase SQL migrations &amp; 720 Vitest tests</h2>
              <p className="dd-p">
                Bizoveya&apos;s data layer spans <strong>77 ordered SQL migrations</strong> (
                <code>001_projects.sql</code> through{" "}
                <code>077_local_rehearsal_snapshot.sql</code>), accounting for 32% of the entire
                codebase in PostgreSQL / PLpgSQL. Those migrations codify multi-tenant workspace
                RBAC, private business drafts, immutable publication snapshots, site knowledge
                approval history, AI model bindings, spending policies, campaign runs, agency
                handoffs, and local rehearsal snapshots under strict Row-Level Security.
              </p>
              <p className="dd-p">
                Every contract, boundary, MCP handler, and governance rule is verified by{" "}
                <strong>720 automated Vitest test cases</strong> across <strong>127 test files</strong>
                —making it the most rigorously tested repository in my portfolio.
              </p>
            </section>

            {/* CHAPTER 8 */}
            <section id="engineering-hurdles" className="dd-chapter">
              <div className="dd-eyebrow">
                <Wrench size={13} aria-hidden="true" />
                <span>Chapter 08 · Engineering Build Log</span>
              </div>
              <h2 className="dd-h2">Four real platform engineering hurdles solved</h2>
              <div className="bz-hurdle-stack">
                {BIZOVEYA_HURDLES.map((h) => (
                  <div key={h.title} className="bz-hurdle-card">
                    <h3 className="bz-hurdle-title">
                      <Wrench size={15} color="#38bdf8" aria-hidden="true" />
                      <span>{h.title}</span>
                    </h3>
                    <p className="bz-hurdle-text">
                      <strong>The hurdle:</strong> {h.challenge}
                    </p>
                    <p className="bz-hurdle-text">
                      <strong>The fix:</strong> {h.solution}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* CHAPTER 9: FAQ & CLOSING CTA */}
            <section id="faq" className="dd-chapter">
              <div className="dd-eyebrow">
                <Sparkles size={13} aria-hidden="true" />
                <span>Chapter 09 · Technical FAQ</span>
              </div>
              <h2 className="dd-h2">Frequently asked questions on Bizoveya</h2>
              <div className="dd-accordion-stack">
                {BIZOVEYA_FAQS.map((faq, idx) => {
                  const isOpen = !!openFaqs[idx];
                  return (
                    <div
                      key={faq.q}
                      className={`dd-accordion-item ${isOpen ? "dd-accordion-item--open" : ""}`}
                    >
                      <button
                        type="button"
                        className="dd-accordion-trigger"
                        aria-expanded={isOpen}
                        onClick={() => toggleFaq(idx)}
                      >
                        <span>{faq.q}</span>
                        <ChevronDown size={17} className="dd-chevron" aria-hidden="true" />
                      </button>
                      <div className="dd-accordion-collapse" aria-hidden={!isOpen}>
                        <div className="dd-accordion-inner">
                          <div className="dd-accordion-body">{faq.a}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="dd-closing-cta">
                <div>
                  <h3>Building a governed AI platform, monorepo, or MCP server?</h3>
                  <p>
                    Explore the full dual-app codebase, 77 Supabase migrations, and MCP handler on
                    GitHub—or reach out to collaborate on production AI systems architecture.
                  </p>
                </div>
                <div className="dd-cta-group">
                  <a
                    href="https://github.com/sufi0900/bizoveya"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dd-btn-primary"
                  >
                    <span>View Bizoveya on GitHub</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <Link href="/contact" className="dd-btn-ghost">
                    <span>Start a Conversation</span>
                  </Link>
                </div>
              </div>
            </section>

            {/* Prev / Next Navigation */}
            <ProjectAdjacentNav prevProject={prevProject} nextProject={nextProject} />
          </main>
        </div>
      </div>
    </div>
  );
}
