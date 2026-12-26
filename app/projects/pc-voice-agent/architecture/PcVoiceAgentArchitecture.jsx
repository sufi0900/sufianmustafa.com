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
  Mic,
  Monitor,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";
import { PC_VOICE_ASSETS } from "../pcVoiceAgentData";
import {
  ARCH_TOC,
  ARCH_BADGES,
  ARCH_OVERVIEW_ROWS,
  ARCH_CAPABILITY_TABLES,
  ARCH_GUARDRAILS,
  ARCH_TECH_MAP,
  ARCH_TECH_STACK_LAYERS,
  ARCH_CODEBASE_COVERAGE,
  ARCH_CAPABILITY_COVERAGE,
  ARCH_ENV_VARS,
  ARCH_IPC_ROUTES,
  ARCH_PROJECT_TREE,
  ARCH_FILE_TREE_NODES,
  ARCH_VERIFICATION_CARDS,
  ARCH_ROADMAP,
  ARCH_MERMAID_DIAGRAMS,
} from "./pcVoiceAgentArchData";
import MermaidDiagramCanvas from "../../_architecture/MermaidDiagramCanvas";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";
import ProductMapDiagram from "./ProductMapDiagram";
import CoverageDonutChart from "../../_architecture/CoverageDonutChart";
import FileTreeExplorer from "../../_architecture/FileTreeExplorer";
import ProjectAdjacentNav from "../../ProjectAdjacentNav";
import "../../doitwithai-tools/deepDive.css";
import "../pcVoiceAgentDeepDive.css";
import "../../_architecture/architecture.css";

function StackIcon({ name }) {
  switch (name) {
    case "monitor":
      return <Monitor size={17} aria-hidden="true" />;
    case "brain":
      return <Brain size={17} aria-hidden="true" />;
    case "cpu":
      return <Cpu size={17} aria-hidden="true" />;
    case "mic":
      return <Mic size={17} aria-hidden="true" />;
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
  "Voice & Audio",
  "Browser & MV3",
  "Windows OS",
  "Research & Jobs",
  "Diagnostics",
];

export default function PcVoiceAgentArchitecture({ project, prevProject, nextProject }) {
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

  const filteredRoutes = ARCH_IPC_ROUTES.filter((r) =>
    routeFilter === "All" ? true : r.group === routeFilter
  );

  return (
    <div className="dd-root">
      <div className="arch-shell">
        {/* Top Navigation Row */}
        <div className="dd-back-row">
          <Link href="/projects/pc-voice-agent" className="dd-back-link">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to PC Voice Agent Deep Dive</span>
          </Link>

          <div className="arch-mode-bar" role="navigation" aria-label="Project view mode">
            <Link href="/projects/pc-voice-agent" className="arch-mode-link">
              <BookOpen size={13} aria-hidden="true" />
              <span>Deep Dive</span>
            </Link>
            <Link
              href="/projects/pc-voice-agent/architecture"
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
                src={PC_VOICE_ASSETS.logo.src}
                alt={PC_VOICE_ASSETS.logo.alt}
                width={44}
                height={44}
                className="dd-logo-img"
              />
              <div className="dd-pill-row">
                <span className="dd-pill dd-pill--blue">
                  Project {project.num} · Technical Architecture Spec
                </span>
                <span className="dd-pill dd-pill--amber">v5.13.0 · Verified Code Audit</span>
                <span className="dd-pill">
                  <Clock size={11} aria-hidden="true" />
                  <span>11-Section Blueprint</span>
                </span>
              </div>
            </div>
          </div>

          <h1 className="dd-hero-title">
            PC Voice Agent (v5.13.0) — System Architecture &amp; Engineering Blueprint
          </h1>
          <p className="dd-hero-lead">
            Full technical specification for a local-first Windows 11 AI Agent OS engineered across{" "}
            <strong>100+ iterative versions</strong>, <strong>54,000+ lines of code</strong>,{" "}
            <strong>82 modular conversation-core files</strong>, and{" "}
            <strong>1,000+ automated tests</strong>. Explore crisp vector Mermaid diagrams with
            pan, zoom, and fullscreen inspection alongside safety guardrails, loopback contracts,
            and repository structure.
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
              <Link href="/projects/pc-voice-agent" className="dd-btn-primary">
                <BookOpen size={15} aria-hidden="true" />
                <span>Read Full Narrative Deep Dive</span>
              </Link>
              <Link href="/contact" className="dd-btn-ghost">
                <span>Discuss Local AI Agent Architecture</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </header>

        {/* Compact Full-Width Sticky Horizontal Section Bar (Zero Left Sidebar) */}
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
            <h2 className="dd-h2">Engineering a real local 9B Agent OS without framework magic</h2>
            <p className="dd-p">
              PC Voice Agent is architected from first principles so a quantized 9-billion-parameter
              local model runs reliably as a daily Windows 11 desktop assistant on consumer GPU
              hardware—combining whisper-sensitive voice calls, deterministic intent routing,
              4-tier cognitive memory, 20-page crash-recoverable web research, and receipt-verified
              execution.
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
            <h2 className="dd-h2">Five coordinated domains radiating from one local Agent OS</h2>
            <p className="dd-p">
              Drag to pan, Ctrl + scroll to zoom up to 400% with razor-sharp native vector text, or
              expand fullscreen to inspect how voice, 9B routing, memory/research, OS automation,
              and zero-lie safety interlock.
            </p>

            <VectorDiagramCanvas
              title="Product Map — PC Voice Agent v5.13.0"
              subtitle="Interactive Vector Map"
              viewBoxWidth={1560}
              viewBoxHeight={860}
              minHeight={540}
              maxHeight={640}
              copySource={ARCH_MERMAID_DIAGRAMS.productMap}
              copyLabel="Mermaid"
              caption="All five capability domains share one unified conversation core, one 4K context budget, and one deterministic receipt verifier."
            >
              <ProductMapDiagram />
            </VectorDiagramCanvas>
          </section>

          {/* 03 SYSTEM OVERVIEW */}
          <section id="system-overview" className="arch-section">
            <div className="dd-eyebrow">
              <Layers size={13} aria-hidden="true" />
              <span>03 · System Overview</span>
            </div>
            <h2 className="dd-h2">
              Five-layer runtime topology across Electron, Node, Ollama &amp; FastAPI
            </h2>
            <p className="dd-p">
              The UI never invokes OS or browser primitives directly. Every turn passes through
              context-isolated Electron IPC into the 82-module Node conversation core, which
              serializes local 9B inference through Ollama and dispatches verified desktop actions
              over loopback HTTP (<code className="arch-mono">127.0.0.1:8776</code>) authenticated
              with a timing-safe session token.
            </p>

            <MermaidDiagramCanvas
              title="System Overview — 5-Layer Local-First Topology"
              subtitle="flowchart TB"
              definition={ARCH_MERMAID_DIAGRAMS.systemOverview}
              minHeight={560}
              maxHeight={760}
              caption="Strict loopback isolation separates the Electron UI, Node reasoning core, Ollama GPU queue, Python FastAPI execution service, and multi-profile Chrome/Edge/Brave MV3 bridge."
            />
          </section>

          {/* 04 TURN PIPELINE */}
          <section id="turn-pipeline" className="arch-section">
            <div className="dd-eyebrow">
              <Workflow size={13} aria-hidden="true" />
              <span>04 · One Turn Pipeline for Every Input</span>
            </div>
            <h2 className="dd-h2">How every voice or text turn completes in 3–5 warm seconds</h2>
            <p className="dd-p">
              Text chat, recorded voice notes, and live voice calls traverse the exact same
              five-stage pipeline—pairing deterministic structured routing with dynamic 2–5 tool
              shortlisting and automatic chat bypass for conceptual or negative turns.
            </p>

            <MermaidDiagramCanvas
              title="End-to-End 9B Turn Pipeline (3–5s Warm Budget)"
              subtitle="flowchart LR"
              definition={ARCH_MERMAID_DIAGRAMS.turnPipeline}
              minHeight={420}
              maxHeight={580}
              caption="Conceptual questions, math, hypotheticals, and negative instructions ('do not close...') bypass OS tools automatically; every executed tool must produce a receipt before final reply delivery."
            />
          </section>

          {/* 05 HANDOFF & CRASH RECOVERY */}
          <section id="handoff-research" className="arch-section">
            <div className="dd-eyebrow">
              <GitBranch size={13} aria-hidden="true" />
              <span>05 · Human Handoff &amp; Crash-Safe Research State Flows</span>
            </div>
            <h2 className="dd-h2">Graceful CAPTCHA/2FA handoff &amp; 20-page disk checkpointing</h2>
            <p className="dd-p">
              Long-running browser tasks and deep web research fail in real life when sites throw
              CAPTCHAs or networks drop mid-crawl. Both workflows are engineered as explicit,
              recoverable state flows.
            </p>

            <MermaidDiagramCanvas
              title="Human Handoff & 20-Page Research Checkpointing"
              subtitle="stateDiagram-v2"
              definition={ARCH_MERMAID_DIAGRAMS.handoffAndResearch}
              minHeight={500}
              maxHeight={720}
              caption="Top: Isolated Playwright tasks pause cleanly on CAPTCHA/2FA without scraping credentials. Bottom: Every crawled wave checkpoints atomically to manifest.json so restarts resume cleanly."
            />
          </section>

          {/* 06 CAPABILITIES */}
          <section id="capabilities" className="arch-section">
            <div className="dd-eyebrow">
              <Cpu size={13} aria-hidden="true" />
              <span>06 · Subsystems &amp; Engineering Capabilities</span>
            </div>
            <h2 className="dd-h2">Complete capability breakdown across voice, brain &amp; OS layers</h2>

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
              <span>07 · Safety, Security &amp; Grounding Guardrails</span>
            </div>
            <h2 className="dd-h2">Ten enforced invariants protecting the local machine</h2>
            <p className="dd-p">
              Autonomous desktop execution is only trustworthy when boundaries are enforced in
              code rather than prompt prose. Every guardrail below is tested in the automated
              verification suite:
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
              <span>08 · Technology Map &amp; Subsystem Coverage</span>
            </div>
            <h2 className="dd-h2">Full local stack &amp; interactive codebase distribution</h2>
            <p className="dd-p">
              Zero black-box agent frameworks. Every layer from audio capture and GPU queueing to
              intent routing, memory, and browser automation is explicitly owned and inspectable:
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
              <CopyableBlock title="technology-map.txt" content={ARCH_TECH_MAP} />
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
                Codebase Distribution (54,000+ LOC)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={chartMode === "capabilities"}
                onClick={() => setChartMode("capabilities")}
                className={`arch-filter-btn ${
                  chartMode === "capabilities" ? "arch-filter-btn--active" : ""
                }`}
              >
                Tool &amp; Capability Surface
              </button>
            </div>

            <CoverageDonutChart
              data={
                chartMode === "codebase" ? ARCH_CODEBASE_COVERAGE : ARCH_CAPABILITY_COVERAGE
              }
              centerValue={chartMode === "codebase" ? "54K+" : "5 Core"}
              centerLabel={chartMode === "codebase" ? "Lines of Code" : "OS Domains"}
            />
          </section>

          {/* 09 CONFIG & LOOPBACK ROUTES */}
          <section id="config-routes" className="arch-section">
            <div className="dd-eyebrow">
              <Server size={13} aria-hidden="true" />
              <span>09 · Runtime Configuration &amp; Loopback API Surface</span>
            </div>
            <h2 className="dd-h2">
              Security-scoped environment variables &amp; local IPC/HTTP contracts
            </h2>
            <p className="dd-p">
              PC Voice Agent runs strictly local-first. Runtime configuration exposes hardware and
              loopback tuning without requiring cloud keys, while session tokens stay ephemeral
              and loopback-scoped.
            </p>

            <div className="arch-table-wrap">
              <table className="arch-table">
                <thead>
                  <tr>
                    <th>Variable</th>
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
                            v.scope === "local-only"
                              ? "arch-scope-pill--local"
                              : v.scope === "secret-ephemeral"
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
                Security &amp; Privacy Boundary
              </span>
              <p>
                Proprietary system prompts, whisper-VAD tuning thresholds, and local credential
                files are intentionally omitted from this public specification. The FastAPI
                service refuses non-loopback bindings and requires a fresh timing-safe{" "}
                <code>x-agent-token</code> on every session boot.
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
              Loopback Service &amp; Electron IPC Contracts
            </h3>

            <div className="arch-filter-row" role="tablist" aria-label="Filter local routes">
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
                    <th>Channel / Endpoint</th>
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
            <h2 className="dd-h2">Modular repository architecture (interactive file explorer)</h2>
            <p className="dd-p">
              Click any folder to expand or collapse layers. Clean separation between the Electron
              shell, 82-module Node conversation core, Python FastAPI execution service, React
              workspace, multi-profile MV3 browser bridge, and 1,000+ automated tests:
            </p>

            <FileTreeExplorer
              title="pc-voice-agent/"
              subtitle="v5.13.0 · Sanitized Public Tree"
              nodes={ARCH_FILE_TREE_NODES}
              copyText={ARCH_PROJECT_TREE}
            />
          </section>

          {/* 11 VERIFICATION & ROADMAP */}
          <section id="verification-roadmap" className="arch-section">
            <div className="dd-eyebrow">
              <CheckCircle2 size={13} aria-hidden="true" />
              <span>11 · Verification Suite &amp; Release Roadmap</span>
            </div>
            <h2 className="dd-h2">1,000+ automated tests &amp; path to public Windows release</h2>
            <p className="dd-p">
              Every major release from v0.1 to v5.13.0 locked behavior down with automated
              regression coverage before advancing to the next subsystem:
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
              Version Evolution &amp; Public Release Roadmap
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
                <h3>Want the narrative engineering story behind these systems?</h3>
                <p>
                  Read the full 9-chapter PC Voice Agent Deep Dive—or reach out to collaborate on
                  local-first AI agents, voice pipelines, and production desktop automation.
                </p>
              </div>
              <div className="dd-cta-group">
                <Link href="/projects/pc-voice-agent" className="dd-btn-primary">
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
