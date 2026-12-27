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
  FileSearch,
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
  Workflow,
} from "lucide-react";
import { LIONXE_ASSETS } from "../lionxeData";
import {
  ARCH_TOC,
  ARCH_BADGES,
  ARCH_OVERVIEW_ROWS,
  ARCH_CAPABILITY_TABLES,
  ARCH_GUARDRAILS,
  ARCH_TECH_MAP,
  ARCH_TECH_STACK_LAYERS,
  ARCH_RUBRIC_COVERAGE,
  ARCH_PLATFORM_COVERAGE,
  ARCH_GOVERNANCE_GATES,
  ARCH_SYSTEM_CONTRACTS,
  ARCH_PROJECT_TREE,
  ARCH_FILE_TREE_NODES,
  ARCH_VERIFICATION_CARDS,
  ARCH_ROADMAP,
  ARCH_MERMAID_DIAGRAMS,
} from "./lionxeArchData";
import LionxeProductMapDiagram from "./LionxeProductMapDiagram";
import LionxeCascadeEngineDiagram from "./LionxeCascadeEngineDiagram";
import LionxeEvidencePipelineDiagram from "./LionxeEvidencePipelineDiagram";
import LionxePrototypeRuntimeDiagram from "./LionxePrototypeRuntimeDiagram";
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

const CONTRACT_GROUPS = ["All", "Rubric Engine", "API Routes", "Field Proof", "Governance"];

export default function LionxeArchitecture({ project, prevProject, nextProject }) {
  const [activeId, setActiveId] = useState(ARCH_TOC[0].id);
  const [chartMode, setChartMode] = useState("rubric");
  const [stackView, setStackView] = useState("matrix");
  const [contractFilter, setContractFilter] = useState("All");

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

  const filteredContracts = ARCH_SYSTEM_CONTRACTS.filter((c) =>
    contractFilter === "All" ? true : c.group === contractFilter
  );

  return (
    <div className="dd-root">
      <div className="arch-shell">
        {/* Top Navigation Row */}
        <div className="dd-back-row">
          <Link href="/projects/lionxe-framework" className="dd-back-link">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to LIONXE™ Framework Deep Dive</span>
          </Link>

          <div className="arch-mode-bar" role="navigation" aria-label="Project view mode">
            <Link href="/projects/lionxe-framework" className="arch-mode-link">
              <BookOpen size={13} aria-hidden="true" />
              <span>Deep Dive</span>
            </Link>
            <Link
              href="/projects/lionxe-framework/architecture"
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
                src={LIONXE_ASSETS.logo.src}
                alt={LIONXE_ASSETS.logo.alt}
                width={44}
                height={44}
                className="dd-logo-img"
              />
              <div className="dd-pill-row">
                <span className="dd-pill dd-pill--amber">
                  Project {project.num} · Technical Architecture Spec
                </span>
                <span className="dd-pill dd-pill--blue">4 Gates · 16 Criteria · 400 Points</span>
                <span className="dd-pill">
                  <Clock size={11} aria-hidden="true" />
                  <span>Rubric v1.0 &amp; Next.js 14 Prototype</span>
                </span>
              </div>
            </div>
          </div>

          <h1 className="dd-hero-title">
            LIONXE™ Quality Framework — 4-Gate Rubric, Epistemic Laws &amp; Prototype Architecture
          </h1>
          <p className="dd-hero-lead">
            Full technical specification for <strong>LIONXE™</strong> (pronounced{" "}
            <em>lee-ohn-zay</em>)—a sequential <strong>4-gate, 16-criterion, 400-point</strong>{" "}
            diagnostic doctrine with discrete anchor math (<strong>0·6·12·18·25</strong>), a{" "}
            <strong>96/400 No-Evidence neutral baseline</strong>, hard cascade disqualification, and
            its interactive <strong>Next.js 14.1.4 + Sanity 3 + Upstash Redis + Puppeteer</strong>{" "}
            web prototype.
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
              <Link href="/projects/lionxe-framework" className="dd-btn-primary">
                <BookOpen size={15} aria-hidden="true" />
                <span>Read 10-Chapter Blueprint &amp; Simulator</span>
              </Link>
              <a
                href="https://github.com/sufi0900/lionxe"
                target="_blank"
                rel="noopener noreferrer"
                className="dd-btn-ghost"
              >
                <span>View Prototype Repo (GitHub)</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </header>

        {/* Horizontal Sticky Section Nav */}
        <nav className="arch-top-nav" aria-label="Architecture specification sections">
          {ARCH_TOC.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`arch-top-nav-btn ${
                activeId === item.id ? "arch-top-nav-btn--active" : ""
              }`}
            >
              <span className="arch-top-nav-num">{item.num}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <main className="arch-main">
          {/* 01 EXECUTIVE OVERVIEW */}
          <section id="overview" className="arch-section">
            <div className="dd-eyebrow">
              <FileSearch size={13} aria-hidden="true" />
              <span>01 · Executive Overview</span>
            </div>
            <h2 className="dd-h2">
              Codifying first-principles audit judgment into a 400-point sequential standard
            </h2>
            <p className="dd-p">
              Born directly out of the 190-page, 87-site forensic audit, LIONXE™ replaces flat
              SEO checklists with a strict four-gate cascade architecture and an interactive
              Next.js 14 prototype built to demonstrate reproducible, evidence-bounded scoring:
            </p>

            <div className="arch-table-wrap">
              <table className="arch-table">
                <thead>
                  <tr>
                    <th>Dimension</th>
                    <th>Specification &amp; Verified Architecture</th>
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

          {/* 02 ARCHITECTURE MAP (DIAGRAM #1) */}
          <section id="product-map" className="arch-section">
            <div className="dd-eyebrow">
              <Network size={13} aria-hidden="true" />
              <span>02 · Interactive Framework &amp; Prototype Map (Diagram #1)</span>
            </div>
            <h2 className="dd-h2">
              Five-domain topology: 4-gate rubric, epistemic laws &amp; Next.js 14 web stack
            </h2>
            <p className="dd-p">
              Hover any node for technical details or click a branch to spotlight its complete
              lineage across the scoring doctrine, epistemic rules, prototype app, caching/export
              layer, and governance gates:
            </p>

            <LionxeProductMapDiagram mermaidSource={ARCH_MERMAID_DIAGRAMS.productMap} />
          </section>

          {/* 03 4-GATE CASCADE & DISQUALIFICATION ENGINE (DIAGRAM #2) */}
          <section id="cascade-engine" className="arch-section">
            <div className="dd-eyebrow">
              <GitBranch size={13} aria-hidden="true" />
              <span>03 · 4-Gate Sequential Cascade &amp; Disqualification Engine (Diagram #2)</span>
            </div>
            <h2 className="dd-h2">
              Three-tier evaluation engine: altitude separation, discrete anchors &amp; cascade fails
            </h2>
            <p className="dd-p">
              Trace how the four sequential gates feed the 5-point anchor quantizer, 96/400
              No-Evidence baseline, Domain Purity firewall, and deterministic blocker gate into six
              outcome tiers. Click any node to spotlight its complete lineage:
            </p>

            <LionxeCascadeEngineDiagram mermaidSource={ARCH_MERMAID_DIAGRAMS.cascadeEngine} />
          </section>

          {/* 04 5-STAGE EVIDENCE FILING & CLASSIFICATION PIPELINE (DIAGRAM #3) */}
          <section id="evidence-pipeline" className="arch-section">
            <div className="dd-eyebrow">
              <Workflow size={13} aria-hidden="true" />
              <span>04 · 5-Stage Evidence Filing &amp; Classification Pipeline (Diagram #3)</span>
            </div>
            <h2 className="dd-h2">
              From reproducible public signals through 4 filing laws &amp; 5 scoring rules to verdict
            </h2>
            <p className="dd-p">
              Follow how raw observations are routed strictly by Domain Purity, Violation Homing,
              Facet separation, and Evidence Ceiling rules before dynamic blocker checks assign
              final certification tiers:
            </p>

            <LionxeEvidencePipelineDiagram mermaidSource={ARCH_MERMAID_DIAGRAMS.evidencePipeline} />
          </section>

          {/* 05 PROTOTYPE RUNTIME & EXPORT STATE MACHINE (DIAGRAM #4) */}
          <section id="prototype-runtime" className="arch-section">
            <div className="dd-eyebrow">
              <Cpu size={13} aria-hidden="true" />
              <span>05 · Prototype Runtime, Multi-Tier Caching &amp; Export State Machine (Diagram #4)</span>
            </div>
            <h2 className="dd-h2">
              Sanity 3, Upstash Redis, IndexedDB offline sync &amp; Puppeteer PDF lifecycle
            </h2>
            <p className="dd-p">
              Trace how structured Sanity 3 audit schemas flow through Upstash Redis caching,
              webhook invalidation, Next.js 14 App Router hydration, IndexedDB offline persistence,
              and headless Chromium PDF/OG/llms.txt export surfaces. Click any state node to
              spotlight its full runtime lineage:
            </p>

            <LionxePrototypeRuntimeDiagram mermaidSource={ARCH_MERMAID_DIAGRAMS.prototypeRuntime} />
          </section>

          {/* 06 4-GATE MATRIX & RUBRIC ENGINE */}
          <section id="capabilities" className="arch-section">
            <div className="dd-eyebrow">
              <Layers size={13} aria-hidden="true" />
              <span>06 · 4-Gate Matrix, Anchor Scale &amp; Prototype Engine</span>
            </div>
            <h2 className="dd-h2">
              Sequential gate architecture, discrete anchor scoring &amp; web subsystems
            </h2>
            <p className="dd-p">
              Every gate enforces a distinct governing law and altitude boundary so surface polish
              can never hide an extractive model or compliance violation:
            </p>

            {ARCH_CAPABILITY_TABLES.map((tbl) => (
              <div key={tbl.title} style={{ marginBottom: 22 }}>
                <h3
                  style={{
                    fontSize: "1.02rem",
                    fontWeight: 700,
                    color: "#f0f6fc",
                    margin: "0 0 8px",
                  }}
                >
                  {tbl.title}
                </h3>
                <div className="arch-table-wrap">
                  <table className="arch-table">
                    <thead>
                      <tr>
                        {tbl.columns.map((col) => (
                          <th key={col}>{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {tbl.rows.map((r, idx) => (
                        <tr key={idx}>
                          <td className="arch-td-key">{r[0]}</td>
                          <td>{r[1]}</td>
                          <td>{r[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </section>

          {/* 07 EPISTEMIC & LEGAL GUARDRAILS */}
          <section id="guardrails" className="arch-section">
            <div className="dd-eyebrow">
              <ShieldCheck size={13} aria-hidden="true" />
              <span>07 · Epistemic, Scoring &amp; Governance Guardrails</span>
            </div>
            <h2 className="dd-h2">
              Eight non-negotiable rules preventing bias, double-counting &amp; legal exposure
            </h2>
            <p className="dd-p">
              LIONXE™ encodes explicit epistemic boundaries directly into its math so missing
              evidence is separated from proven failure and every finding lands in one clean home:
            </p>

            <div className="arch-guardrail-grid">
              {ARCH_GUARDRAILS.map((g) => (
                <div key={g.id} className="arch-guardrail-card">
                  <div className="arch-guardrail-head">
                    <span className="arch-guardrail-id">{g.id}</span>
                    <h3 className="arch-guardrail-title">{g.title}</h3>
                  </div>
                  <p className="arch-guardrail-desc">{g.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 08 PROTOTYPE TECH STACK & COVERAGE */}
          <section id="tech-stack" className="arch-section">
            <div className="dd-eyebrow">
              <Sparkles size={13} aria-hidden="true" />
              <span>08 · Prototype Stack &amp; Architecture Distribution</span>
            </div>
            <h2 className="dd-h2">
              Six-layer doctrine-to-web stack &amp; 400-point rubric balance
            </h2>
            <p className="dd-p">
              Switch between the visual stack matrix and copyable raw specification, or toggle the
              donut chart between the balanced 400-point rubric weights and prototype subsystem
              surface:
            </p>

            <div className="arch-filter-row" role="tablist" aria-label="Stack display view">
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
              <CopyableBlock title="lionxe-framework-spec.txt" content={ARCH_TECH_MAP} />
            )}

            <div className="arch-filter-row" role="tablist" aria-label="Coverage chart view">
              <button
                type="button"
                role="tab"
                aria-selected={chartMode === "rubric"}
                onClick={() => setChartMode("rubric")}
                className={`arch-filter-btn ${
                  chartMode === "rubric" ? "arch-filter-btn--active" : ""
                }`}
              >
                4-Gate Rubric Weight (400 Pts)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={chartMode === "platform"}
                onClick={() => setChartMode("platform")}
                className={`arch-filter-btn ${
                  chartMode === "platform" ? "arch-filter-btn--active" : ""
                }`}
              >
                Web Prototype Surface
              </button>
            </div>

            <CoverageDonutChart
              data={chartMode === "rubric" ? ARCH_RUBRIC_COVERAGE : ARCH_PLATFORM_COVERAGE}
              centerValue={chartMode === "rubric" ? "400" : "33+"}
              centerLabel={chartMode === "rubric" ? "Max Points" : "Report Visuals"}
            />
          </section>

          {/* 09 GOVERNANCE & API CONTRACTS */}
          <section id="governance-contracts" className="arch-section">
            <div className="dd-eyebrow">
              <Server size={13} aria-hidden="true" />
              <span>09 · Governance Gates &amp; System Contracts</span>
            </div>
            <h2 className="dd-h2">
              Epistemic enforcement gates, API endpoints &amp; field-proof contracts
            </h2>
            <p className="dd-p">
              Every score computation, public assessment boundary, and prototype API route operates
              under explicit governance contracts:
            </p>

            <div className="arch-table-wrap">
              <table className="arch-table">
                <thead>
                  <tr>
                    <th>Governance Gate</th>
                    <th>Requirement</th>
                    <th>Scope</th>
                    <th>Enforcement Role</th>
                  </tr>
                </thead>
                <tbody>
                  {ARCH_GOVERNANCE_GATES.map((g) => (
                    <tr key={g.name}>
                      <td>
                        <code className="arch-mono">{g.name}</code>
                      </td>
                      <td>{g.required}</td>
                      <td>
                        <span
                          className={`arch-scope-pill ${
                            g.scope === "legal-governance"
                              ? "arch-scope-pill--secret"
                              : g.scope === "prototype-ops"
                              ? "arch-scope-pill--optional"
                              : "arch-scope-pill--local"
                          }`}
                        >
                          {g.scope}
                        </span>
                      </td>
                      <td>{g.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="dd-callout" style={{ marginBottom: 22 }}>
              <span className="dd-callout-label">
                <Lock size={12} style={{ display: "inline", marginRight: 6 }} aria-hidden="true" />
                Honest Preview Posture &amp; Commercial Certification Gate
              </span>
              <p>
                LIONXE™ is intentionally documented today as a proprietary quality doctrine,
                interactive web prototype, and live Architect Mode lens—not a commercial
                certification body. Launching public third-party certifications requires specialist
                domain panels, timestamped evidence archives, and a formal{" "}
                <code>Right-of-Reply</code> legal process.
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
              Filterable Rubric, API &amp; Field-Proof Contracts
            </h3>

            <div className="arch-filter-row" role="tablist" aria-label="Filter system contracts">
              {CONTRACT_GROUPS.map((g) => (
                <button
                  key={g}
                  type="button"
                  role="tab"
                  aria-selected={contractFilter === g}
                  onClick={() => setContractFilter(g)}
                  className={`arch-filter-btn ${
                    contractFilter === g ? "arch-filter-btn--active" : ""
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
                    <th>Contract / Route</th>
                    <th>Bound / Runtime</th>
                    <th>Role</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredContracts.map((c) => (
                    <tr key={c.channel}>
                      <td className="arch-td-key">{c.group}</td>
                      <td>
                        <code className="arch-mono">{c.channel}</code>
                      </td>
                      <td>
                        <span className="arch-scope-pill">{c.transport}</span>
                      </td>
                      <td>{c.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 10 REPOSITORY & RUBRIC STRUCTURE */}
          <section id="repo-structure" className="arch-section">
            <div className="dd-eyebrow">
              <FolderTree size={13} aria-hidden="true" />
              <span>10 · Prototype Repository Architecture</span>
            </div>
            <h2 className="dd-h2">
              Next.js 14 App Router, 33 report visuals &amp; Sanity 3 structure (interactive explorer)
            </h2>
            <p className="dd-p">
              Click any folder to expand or collapse the verified module layout of{" "}
              <code>sufi0900/lionxe</code>:
            </p>

            <FileTreeExplorer
              title="sufi0900/lionxe/"
              subtitle="Next.js 14.1.4 · React 18.2 · Sanity 3 · 33 Report Visuals · Upstash Redis"
              nodes={ARCH_FILE_TREE_NODES}
              copyText={ARCH_PROJECT_TREE}
            />
          </section>

          {/* 11 VERIFICATION & ROADMAP */}
          <section id="verification-roadmap" className="arch-section">
            <div className="dd-eyebrow">
              <CheckCircle2 size={13} aria-hidden="true" />
              <span>11 · Verification Baseline &amp; Evolution Roadmap</span>
            </div>
            <h2 className="dd-h2">
              Field validations, honest hygiene audit &amp; active cross-product synergy
            </h2>
            <p className="dd-p">
              LIONXE™ is validated on real diagnostic cases and actively shapes production builds
              while keeping institutional certification gates transparent:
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
              Framework Evolution &amp; Architecture Specification Status
            </h3>

            <div className="arch-table-wrap">
              <table className="arch-table">
                <thead>
                  <tr>
                    <th>Phase / Stage</th>
                    <th>Status</th>
                    <th>Key Milestones</th>
                  </tr>
                </thead>
                <tbody>
                  {ARCH_ROADMAP.map((r) => (
                    <tr key={r.stage}>
                      <td className="arch-td-key">{r.stage}</td>
                      <td>
                        <span
                          className={`arch-scope-pill ${
                            r.status === "Completed" || r.status === "Active"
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
                <h3>Want to test the live 400-point LIONXE™ interactive score simulator?</h3>
                <p>
                  Try the interactive 16-criterion simulator, inspect the 4 governing laws, and
                  explore all 6 sector lenses in the Deep Dive—or reach out to discuss technical
                  and AI SEO architecture.
                </p>
              </div>
              <div className="dd-cta-group">
                <Link href="/projects/lionxe-framework" className="dd-btn-primary">
                  <BookOpen size={15} aria-hidden="true" />
                  <span>Open Deep Dive &amp; Simulator</span>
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
