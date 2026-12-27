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
import { R2_ASSETS } from "../doitwithaiData";
import {
  ARCH_TOC,
  ARCH_BADGES,
  ARCH_OVERVIEW_ROWS,
  ARCH_CAPABILITY_TABLES,
  ARCH_GUARDRAILS,
  ARCH_TECH_MAP,
  ARCH_TECH_STACK_LAYERS,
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
import CoverageDonutChart from "../../_architecture/CoverageDonutChart";
import FileTreeExplorer from "../../_architecture/FileTreeExplorer";
import ProjectAdjacentNav from "../../ProjectAdjacentNav";
import "../deepDive.css";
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
  "Studio & RAG",
  "SEO Workbenches",
  "Billing & Quotas",
  "Distribution",
  "Admin Ops",
];

export default function DoItWithAIArchitecture({ project, prevProject, nextProject }) {
  const [activeId, setActiveId] = useState(ARCH_TOC[0].id);
  const [chartMode, setChartMode] = useState("platform");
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
          <Link href="/projects/doitwithai-tools" className="dd-back-link">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to DoItWithAI.tools Deep Dive</span>
          </Link>

          <div className="arch-mode-bar" role="navigation" aria-label="Project view mode">
            <Link href="/projects/doitwithai-tools" className="arch-mode-link">
              <BookOpen size={13} aria-hidden="true" />
              <span>Deep Dive</span>
            </Link>
            <Link
              href="/projects/doitwithai-tools/architecture"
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
                src={R2_ASSETS.logo.src}
                alt={R2_ASSETS.logo.alt}
                width={44}
                height={44}
                className="dd-logo-img"
              />
              <div className="dd-pill-row">
                <span className="dd-pill dd-pill--amber">
                  Project {project.num} · Technical Architecture Spec
                </span>
                <span className="dd-pill dd-pill--blue">Live Commercial SaaS</span>
                <span className="dd-pill">
                  <Clock size={11} aria-hidden="true" />
                  <span>Production Edge Blueprint</span>
                </span>
              </div>
            </div>
          </div>

          <h1 className="dd-hero-title">
            DoItWithAI.tools — System Architecture &amp; SaaS Engineering Blueprint
          </h1>
          <p className="dd-hero-lead">
            Full technical specification for a commercial AI SEO and Authority Content platform
            engineered across <strong>2.5+ years</strong>, <strong>109 free browser tools</strong>,{" "}
            <strong>960+ workflow prompts</strong>, and{" "}
            <strong>37+ Supabase PostgreSQL migrations</strong> on Cloudflare Workers. Inspect the
            interactive vector product map, website-aware pgvector RAG architecture, transactional
            Creem billing guardrails, and edge API contracts.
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
              <a
                href="https://doitwithai.tools"
                target="_blank"
                rel="noopener noreferrer"
                className="dd-btn-primary"
              >
                <span>Visit DoItWithAI.tools</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <Link href="/projects/doitwithai-tools" className="dd-btn-ghost">
                <BookOpen size={15} aria-hidden="true" />
                <span>Read 12-Chapter Deep Dive</span>
              </Link>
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
              Uniting a 109-tool organic acquisition moat with a website-aware SaaS Studio
            </h2>
            <p className="dd-p">
              DoItWithAI.tools is engineered as a single cohesive AI SEO and Content OS deployed on
              Cloudflare Workers—pairing self-serve browser utilities and structured prompt packs
              with a multi-tenant Authority Content Writer Studio grounded in live XML sitemap
              embeddings and transactional Creem billing.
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
              Five coordinated platform pillars radiating from DoItWithAI.tools
            </h2>
            <p className="dd-p">
              Drag to pan, Ctrl + scroll to zoom up to 400% with razor-sharp native vector text, or
              expand fullscreen to inspect how Content Studio, the 109-tool utility moat, the 3-in-1
              SEO Workbenches, Cloudflare/Supabase infrastructure, and Creem billing interlock.
            </p>

            <DoItWithAIProductMapDiagram copySource={ARCH_MERMAID_DIAGRAMS.productMap} />
          </section>

          {/* 03 SYSTEM OVERVIEW */}
          <section id="system-overview" className="arch-section">
            <div className="dd-eyebrow">
              <Layers size={13} aria-hidden="true" />
              <span>03 · System Overview</span>
            </div>
            <h2 className="dd-h2">
              Five-layer edge topology across Cloudflare Workers, Supabase &amp; Creem
            </h2>
            <p className="dd-p">
              Browser tools and Studio clients never talk directly to AI providers or privileged
              database tables. Every request traverses Cloudflare Workers OpenNext edge auth,
              multi-layer KV caching, Durable Object job coordination, AES-256 encrypted AI pools,
              and Supabase PostgreSQL with Row-Level Security and pgvector embeddings.
            </p>

            <DoItWithAISystemDiagram copySource={ARCH_MERMAID_DIAGRAMS.systemOverview} />
          </section>

          {/* 04 STUDIO RAG & VISUAL PIPELINE */}
          <section id="studio-pipeline" className="arch-section">
            <div className="dd-eyebrow">
              <Workflow size={13} aria-hidden="true" />
              <span>04 · Website-Aware RAG &amp; Brand Visual Pipeline</span>
            </div>
            <h2 className="dd-h2">
              From live XML sitemap crawl to grounded authority drafts &amp; branded visuals
            </h2>
            <p className="dd-p">
              Connecting a domain once indexes its live XML sitemap and fetches its brand logo.
              Every generation dispatches parallel Editorial (Durable Object drafting, live Google
              SERP scoring, and 1-click NLP fixes) and Infographic Studio V5 lanes converging into
              1-click WordPress publishing and a 10+ channel social/email pack.
            </p>

            <ContentStudioPipelineDiagram copySource={ARCH_MERMAID_DIAGRAMS.studioPipeline} />
          </section>

          {/* 05 BILLING, METERING & CONTINUITY STATE FLOW */}
          <section id="state-flow" className="arch-section">
            <div className="dd-eyebrow">
              <Lock size={13} aria-hidden="true" />
              <span>05 · Billing, Metering &amp; Multi-Tenant State Flow</span>
            </div>
            <h2 className="dd-h2">
              Atomic Creem quota locking &amp; edge-enforced tenant continuity
            </h2>
            <p className="dd-p">
              Two parallel state machines protect revenue integrity and multi-tenant isolation:
              signed Creem webhooks and PostgreSQL row-level locks serialize metered jobs inside
              abort-safe Durable Objects, while edge-verified JWTs, RLS scoping, pre-JSON tier
              filtering, and instant Edge KV purges scale cleanly into ContentGrit 301 continuity.
            </p>

            <BillingMeteringFlowDiagram copySource={ARCH_MERMAID_DIAGRAMS.billingStateFlow} />
          </section>

          {/* 06 CAPABILITIES */}
          <section id="capabilities" className="arch-section">
            <div className="dd-eyebrow">
              <Cpu size={13} aria-hidden="true" />
              <span>06 · Subsystems &amp; Engineering Capabilities</span>
            </div>
            <h2 className="dd-h2">
              Complete capability breakdown across Studio RAG, SEO Workbenches &amp; SaaS Ops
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
              <span>07 · Security, Billing &amp; Multi-Tenant Guardrails</span>
            </div>
            <h2 className="dd-h2">Ten enforced invariants protecting users, quotas &amp; compute</h2>
            <p className="dd-p">
              Commercial AI SaaS reliability depends on server-enforced boundaries rather than UI
              assumptions. Every invariant below is enforced across Cloudflare Workers and Supabase
              PostgreSQL:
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
              <span>08 · Technology Map &amp; Platform Coverage</span>
            </div>
            <h2 className="dd-h2">Production edge stack &amp; interactive platform distribution</h2>
            <p className="dd-p">
              Built end-to-end with Next.js, TypeScript, Cloudflare Workers, Supabase PostgreSQL,
              pgvector, and Creem Merchant-of-Record billing:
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
              <CopyableBlock title="doitwithai-stack.txt" content={ARCH_TECH_MAP} />
            )}

            <div className="arch-filter-row" role="tablist" aria-label="Coverage chart view">
              <button
                type="button"
                role="tab"
                aria-selected={chartMode === "platform"}
                onClick={() => setChartMode("platform")}
                className={`arch-filter-btn ${
                  chartMode === "platform" ? "arch-filter-btn--active" : ""
                }`}
              >
                Platform Footprint
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={chartMode === "tiers"}
                onClick={() => setChartMode("tiers")}
                className={`arch-filter-btn ${
                  chartMode === "tiers" ? "arch-filter-btn--active" : ""
                }`}
              >
                Commercial Tier Surface
              </button>
            </div>

            <CoverageDonutChart
              data={chartMode === "platform" ? ARCH_PLATFORM_COVERAGE : ARCH_TIER_SURFACE}
              centerValue={chartMode === "platform" ? "109+" : "4 Tiers"}
              centerLabel={chartMode === "platform" ? "Live Utilities" : "Creem Billing"}
            />
          </section>

          {/* 09 CONFIG & API SURFACE */}
          <section id="config-routes" className="arch-section">
            <div className="dd-eyebrow">
              <Server size={13} aria-hidden="true" />
              <span>09 · Edge Configuration &amp; API Surface</span>
            </div>
            <h2 className="dd-h2">
              Security-scoped worker bindings &amp; production API contracts
            </h2>
            <p className="dd-p">
              Sensitive keys remain isolated inside Cloudflare Workers environment bindings while
              browser clients interact strictly through JWT-authenticated edge endpoints.
            </p>

            <div className="arch-table-wrap">
              <table className="arch-table">
                <thead>
                  <tr>
                    <th>Variable / Binding</th>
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
                            v.scope === "public-safe"
                              ? "arch-scope-pill--local"
                              : v.scope === "secret-edge"
                              ? "arch-scope-pill--secret"
                              : "arch-scope-pill--optional"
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
                Security &amp; Commercial Boundary
              </span>
              <p>
                Proprietary prompt chains, provider routing weights, and internal admin URLs are
                intentionally omitted from this public blueprint. All paid data gating and webhook
                signature checks execute strictly on the Cloudflare Worker before serialization.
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
              Core Edge &amp; Studio API Contracts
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
                    <th>Runtime</th>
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
            <h2 className="dd-h2">Modular SaaS repository architecture (interactive explorer)</h2>
            <p className="dd-p">
              Click any folder to expand or collapse layers. Clean separation between public SEO
              acquisition routes, the multi-domain Studio, encrypted AI routing, 37+ Supabase
              migrations, and Cloudflare Durable Objects:
            </p>

            <FileTreeExplorer
              title="doitwithai.tools/"
              subtitle="Next.js + Cloudflare Workers · Sanitized Public Tree"
              nodes={ARCH_FILE_TREE_NODES}
              copyText={ARCH_PROJECT_TREE}
            />
          </section>

          {/* 11 VERIFICATION & ROADMAP */}
          <section id="verification-roadmap" className="arch-section">
            <div className="dd-eyebrow">
              <CheckCircle2 size={13} aria-hidden="true" />
              <span>11 · Reliability &amp; ContentGrit Evolution Roadmap</span>
            </div>
            <h2 className="dd-h2">Production safeguards &amp; unified ContentGrit consolidation</h2>
            <p className="dd-p">
              Every commercial layer—from atomic quota locking to pgvector sitemap grounding—was
              built to scale cleanly into the next-generation ContentGrit platform without breaking
              existing SEO equity:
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
              Platform Evolution &amp; Consolidation Roadmap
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
                            r.status === "Active"
                              ? "arch-scope-pill--local"
                              : r.status === "In Progress"
                              ? "arch-scope-pill--optional"
                              : ""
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
                <h3>Want the complete 2.5-year solo founder build log?</h3>
                <p>
                  Read the full 12-chapter DoItWithAI.tools Deep Dive—or reach out to collaborate
                  on AI SEO platforms, multi-tenant Next.js SaaS, and edge RAG architectures.
                </p>
              </div>
              <div className="dd-cta-group">
                <Link href="/projects/doitwithai-tools" className="dd-btn-primary">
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
