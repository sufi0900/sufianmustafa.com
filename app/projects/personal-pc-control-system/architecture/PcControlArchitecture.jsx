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
import { PC_CONTROL_ASSETS } from "../pcControlData";
import {
  ARCH_TOC,
  ARCH_BADGES,
  ARCH_OVERVIEW_ROWS,
  ARCH_CAPABILITY_TABLES,
  ARCH_GUARDRAILS,
  ARCH_TECH_MAP,
  ARCH_TECH_STACK_LAYERS,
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
  "Control & Input",
  "Auth & Pairing",
  "Files & Apps",
  "Extension MV3",
  "Legacy & Health",
];

export default function PcControlArchitecture({ project, prevProject, nextProject }) {
  const [activeId, setActiveId] = useState(ARCH_TOC[0].id);
  const [chartMode, setChartMode] = useState("runtimes");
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
          <Link href="/projects/personal-pc-control-system" className="dd-back-link">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Personal PC Control System Deep Dive</span>
          </Link>

          <div className="arch-mode-bar" role="navigation" aria-label="Project view mode">
            <Link href="/projects/personal-pc-control-system" className="arch-mode-link">
              <BookOpen size={13} aria-hidden="true" />
              <span>Deep Dive</span>
            </Link>
            <Link
              href="/projects/personal-pc-control-system/architecture"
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
                src={PC_CONTROL_ASSETS.logo.src}
                alt={PC_CONTROL_ASSETS.logo.alt}
                width={44}
                height={44}
                className="dd-logo-img"
              />
              <div className="dd-pill-row">
                <span className="dd-pill dd-pill--amber">
                  Project {project.num} · Technical Architecture Spec
                </span>
                <span className="dd-pill dd-pill--blue">v3.20 · Audited Codebase</span>
                <span className="dd-pill">
                  <Clock size={11} aria-hidden="true" />
                  <span>Zero-Trust Remote Bridge</span>
                </span>
              </div>
            </div>
          </div>

          <h1 className="dd-hero-title">
            Personal PC Control System — Zero-Trust Mobile-to-Windows Architecture
          </h1>
          <p className="dd-hero-lead">
            Full systems specification for a deterministic phone-to-PC remote bridge built across{" "}
            <strong>3 lightweight runtimes</strong>, <strong>40 source files (3,302 LOC)</strong>,{" "}
            <strong>27 REST/WebSocket routes</strong>, and a{" "}
            <strong>250ms Win32 SendInput lease watchdog</strong>—bound strictly to{" "}
            <code>127.0.0.1:8765</code> behind Tailscale Serve private HTTPS with zero open router
            ports and zero autonomous LLM agent loops.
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
              <Link href="/projects/personal-pc-control-system" className="dd-btn-primary">
                <BookOpen size={15} aria-hidden="true" />
                <span>Read 9-Chapter Deep Dive</span>
              </Link>
              <Link href="/projects/pc-voice-agent/architecture" className="dd-btn-ghost">
                <span>Compare With PC Voice Agent Spec</span>
                <ArrowUpRight size={15} aria-hidden="true" />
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
              Deterministic remote control engineered around loopback zero-trust boundaries
            </h2>
            <p className="dd-p">
              PC Assistant (v3.20) deliberately separates deterministic phone-to-PC input, owner-scoped
              file handoff, and per-site Chrome MV3 website controls from autonomous AI agent loops.
              Every click, keystroke, and attachment action is explicit, connection-scoped, and
              protected by physical terminal pairing and hardware watchdogs.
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
              Five coordinated system domains radiating from PC Assistant v3.20
            </h2>
            <p className="dd-p">
              Drag to pan, Ctrl + scroll to zoom up to 400% with crisp native vector typography, or
              click any branch or leaf node to trace how the zero-trust Tailscale perimeter, Win32
              6-view mobile PWA, Chrome MV3 bridge, 3-runtime stack, and verification suite connect.
            </p>

            <PcControlProductMapDiagram copySource={ARCH_MERMAID_DIAGRAMS.productMap} />
          </section>

          {/* 03 SYSTEM OVERVIEW */}
          <section id="system-overview" className="arch-section">
            <div className="dd-eyebrow">
              <Layers size={13} aria-hidden="true" />
              <span>03 · System Overview</span>
            </div>
            <h2 className="dd-h2">
              Zero-trust Tailscale Serve HTTPS &amp; 3-runtime loopback bridge topology
            </h2>
            <p className="dd-p">
              The phone PWA never speaks to an exposed LAN port or public tunnel. Every frame
              traverses private Tailscale Serve HTTPS into FastAPI bound strictly to{" "}
              <code>127.0.0.1:8765</code> (<code>proxy_headers=False</code>), splitting across
              physical <code>Owner.ps1</code> ACL verification, direct Win32{" "}
              <code>ctypes</code> / owner-scoped file execution, and the per-site Chrome MV3{" "}
              <code>nativeMessaging</code> bridge.
            </p>

            <PcControlSystemDiagram copySource={ARCH_MERMAID_DIAGRAMS.systemOverview} />
          </section>

          {/* 04 COMMAND & PASSIVE VOICE PIPELINE */}
          <section id="command-pipeline" className="arch-section">
            <div className="dd-eyebrow">
              <Workflow size={13} aria-hidden="true" />
              <span>04 · Input Lease, Chrome MV3 &amp; Passive Voice Pipeline</span>
            </div>
            <h2 className="dd-h2">
              From one-handed mobile gesture to watchdog-guarded Win32 input &amp; scalar voice orb
            </h2>
            <p className="dd-p">
              Every mobile command clears the loopback CSRF and lease gate before branching into
              either the deterministic Win32 lane (<code>SendInput</code>, <code>250ms</code>{" "}
              modifier watchdog, and <code>8s input_ack</code>) or the Chrome MV3 lane (4-tuple
              tab isolation and passive <code>voice-hook.js</code> scalar metering with zero second{" "}
              <code>MediaRecorder</code>).
            </p>

            <PcControlCommandPipelineDiagram copySource={ARCH_MERMAID_DIAGRAMS.commandPipeline} />
          </section>

          {/* 05 PAIRING, REVOCATION & WATCHDOG STATE FLOW */}
          <section id="state-flow" className="arch-section">
            <div className="dd-eyebrow">
              <Lock size={13} aria-hidden="true" />
              <span>05 · Pairing, Revocation &amp; Input Safety State Flow</span>
            </div>
            <h2 className="dd-h2">
              Physical Owner.ps1 terminal enrollment &amp; 250ms Win32 watchdog recovery
            </h2>
            <p className="dd-p">
              Two parallel fail-closed state machines protect the Windows host: physical{" "}
              <code>Owner.ps1</code> pairing mints 8-digit SHA-256 codes (<code>300s</code> TTL)
              and enforces 1-second live WebSocket revocation (<code>4401/4403</code>), while
              connection-scoped desktop leases pair a <code>250ms</code> modifier watchdog with an{" "}
              <code>8s input_ack</code> recovery loop.
            </p>

            <PairingRevocationFlowDiagram copySource={ARCH_MERMAID_DIAGRAMS.pairingRevocationFlow} />
          </section>

          {/* 06 CAPABILITIES */}
          <section id="capabilities" className="arch-section">
            <div className="dd-eyebrow">
              <Cpu size={13} aria-hidden="true" />
              <span>06 · Subsystems &amp; Engineering Capabilities</span>
            </div>
            <h2 className="dd-h2">
              Complete capability breakdown across Zero-Trust Transport, Win32 Input &amp; Chrome MV3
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
              <span>07 · Zero-Trust Security &amp; Safety Guardrails</span>
            </div>
            <h2 className="dd-h2">Ten fail-closed invariants protecting host input, files &amp; tabs</h2>
            <p className="dd-p">
              Treating the network as hostile by default requires layered enforcement across
              Tailscale Serve, FastAPI middleware, SQLite token storage, Win32 watchdogs, and Chrome
              MV3 tab isolation:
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
            <h2 className="dd-h2">Three-runtime footprint &amp; automated verification distribution</h2>
            <p className="dd-p">
              Engineered to run smoothly on consumer hardware (Windows 11 Pro, i7-2600, 20 GB RAM,
              Android 11 Chrome) without Electron overhead or a Windows Node.js runtime:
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
              <CopyableBlock title="pc-control-stack.txt" content={ARCH_TECH_MAP} />
            )}

            <div className="arch-filter-row" role="tablist" aria-label="Coverage chart view">
              <button
                type="button"
                role="tab"
                aria-selected={chartMode === "runtimes"}
                onClick={() => setChartMode("runtimes")}
                className={`arch-filter-btn ${
                  chartMode === "runtimes" ? "arch-filter-btn--active" : ""
                }`}
              >
                3-Runtime LOC Split
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={chartMode === "tests"}
                onClick={() => setChartMode("tests")}
                className={`arch-filter-btn ${
                  chartMode === "tests" ? "arch-filter-btn--active" : ""
                }`}
              >
                Verification &amp; Route Surface
              </button>
            </div>

            <CoverageDonutChart
              data={chartMode === "runtimes" ? ARCH_RUNTIME_COVERAGE : ARCH_TEST_COVERAGE}
              centerValue={chartMode === "runtimes" ? "3,302" : "98+20"}
              centerLabel={chartMode === "runtimes" ? "Total LOC" : "Auto Checks"}
            />
          </section>

          {/* 09 CONFIG & API SURFACE */}
          <section id="config-routes" className="arch-section">
            <div className="dd-eyebrow">
              <Server size={13} aria-hidden="true" />
              <span>09 · Loopback Configuration &amp; API Surface</span>
            </div>
            <h2 className="dd-h2">
              Windows ACL-scoped bindings &amp; 27 loopback REST/WebSocket contracts
            </h2>
            <p className="dd-p">
              Owner secrets and allowlists remain isolated inside Windows ACL-protected storage while
              mobile and extension clients communicate strictly over authenticated loopback routes.
            </p>

            <div className="arch-table-wrap">
              <table className="arch-table">
                <thead>
                  <tr>
                    <th>Variable / File</th>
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
                            v.scope === "loopback-only"
                              ? "arch-scope-pill--local"
                              : v.scope === "windows-acl"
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
                Zero-Port-Forwarding Guarantee
              </span>
              <p>
                Port <code>8765</code> is never exposed on <code>0.0.0.0</code> or router NAT rules.
                All remote phone traffic terminates privately over WireGuard-backed Tailscale Serve
                HTTPS with strict Origin/Host checks and per-session CSRF validation.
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
              Core Companion &amp; Extension API Contracts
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
            <h2 className="dd-h2">40-file three-runtime repository layout (interactive explorer)</h2>
            <p className="dd-p">
              Click any folder to expand or collapse runtimes. Clean separation between the Python
              FastAPI companion, the static-exported Next.js 16 PWA, and the Chrome MV3 extension:
            </p>

            <FileTreeExplorer
              title="personal-pc-control-system/"
              subtitle="v3.20 · 40 Source Files · 3,302 LOC"
              nodes={ARCH_FILE_TREE_NODES}
              copyText={ARCH_PROJECT_TREE}
            />
          </section>

          {/* 11 VERIFICATION & ROADMAP */}
          <section id="verification-roadmap" className="arch-section">
            <div className="dd-eyebrow">
              <CheckCircle2 size={13} aria-hidden="true" />
              <span>11 · Verification Baseline &amp; Honest Limits</span>
            </div>
            <h2 className="dd-h2">Automated test proof vs. physical hardware acceptance gates</h2>
            <p className="dd-p">
              Every engineering claim is separated cleanly between what automated Linux workspace
              suites prove today and what remains tracked for on-device Windows 11 and Android 11
              acceptance:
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
              Release Evolution &amp; Tracked Cleanup Debt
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
                              : r.status === "Tracked Debt"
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
                <h3>Want the full 9-chapter zero-trust build story &amp; audit notes?</h3>
                <p>
                  Read the complete Personal PC Control System Deep Dive—or reach out to collaborate
                  on zero-trust local tooling, Chrome MV3 bridges, and deterministic systems.
                </p>
              </div>
              <div className="dd-cta-group">
                <Link href="/projects/personal-pc-control-system" className="dd-btn-primary">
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
