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
import { AUDIT_ASSETS } from "../enterpriseAuditData";
import {
  ARCH_TOC,
  ARCH_BADGES,
  ARCH_OVERVIEW_ROWS,
  ARCH_CAPABILITY_TABLES,
  ARCH_GUARDRAILS,
  ARCH_TECH_MAP,
  ARCH_TECH_STACK_LAYERS,
  ARCH_REPORT_COVERAGE,
  ARCH_DIAGNOSTIC_COVERAGE,
  ARCH_EVIDENCE_GATES,
  ARCH_DIAGNOSTIC_CONTRACTS,
  ARCH_PROJECT_TREE,
  ARCH_FILE_TREE_NODES,
  ARCH_VERIFICATION_CARDS,
  ARCH_ROADMAP,
  ARCH_MERMAID_DIAGRAMS,
} from "./enterpriseAuditArchData";
import EnterpriseAuditProductMapDiagram from "./EnterpriseAuditProductMapDiagram";
import EnterpriseAuditSystemDiagram from "./EnterpriseAuditSystemDiagram";
import EnterpriseAuditLionxePipelineDiagram from "./EnterpriseAuditLionxePipelineDiagram";
import EnterpriseAuditMigrationStateDiagram from "./EnterpriseAuditMigrationStateDiagram";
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

const CONTRACT_GROUPS = [
  "All",
  "Technical SEO",
  "Content & AI",
  "Org & Social",
  "LIONXE Verdict",
  "Clean-Slate",
];

export default function EnterpriseAuditArchitecture({ project, prevProject, nextProject }) {
  const [activeId, setActiveId] = useState(ARCH_TOC[0].id);
  const [chartMode, setChartMode] = useState("report");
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

  const filteredContracts = ARCH_DIAGNOSTIC_CONTRACTS.filter((c) =>
    contractFilter === "All" ? true : c.group === contractFilter
  );

  return (
    <div className="dd-root">
      <div className="arch-shell">
        {/* Top Navigation Row */}
        <div className="dd-back-row">
          <Link href="/projects/enterprise-87-site-audit" className="dd-back-link">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Enterprise 87-Site Audit Deep Dive</span>
          </Link>

          <div className="arch-mode-bar" role="navigation" aria-label="Project view mode">
            <Link href="/projects/enterprise-87-site-audit" className="arch-mode-link">
              <BookOpen size={13} aria-hidden="true" />
              <span>Deep Dive</span>
            </Link>
            <Link
              href="/projects/enterprise-87-site-audit/architecture"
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
                src={AUDIT_ASSETS.logo.src}
                alt={AUDIT_ASSETS.logo.alt}
                width={44}
                height={44}
                className="dd-logo-img"
              />
              <div className="dd-pill-row">
                <span className="dd-pill dd-pill--amber">
                  Project {project.num} · Technical Architecture Spec
                </span>
                <span className="dd-pill dd-pill--blue">190 Pages · 16 Chapters · 3 Parts</span>
                <span className="dd-pill">
                  <Clock size={11} aria-hidden="true" />
                  <span>Anonymized Enterprise Diagnostic</span>
                </span>
              </div>
            </div>
          </div>

          <h1 className="dd-hero-title">
            Enterprise 87-Site Audit — Forensic Systems, LIONXE™ Verdict &amp; Clean-Slate Blueprint
          </h1>
          <p className="dd-hero-lead">
            Full technical and organizational specification for an independent{" "}
            <strong>190-page, 16-chapter forensic investigation</strong> of an anonymized US-facing
            home services network spanning <strong>87 location microsites</strong>,{" "}
            <strong>226,200+ duplicate URLs</strong>, <strong>45,240 blog clones</strong>,{" "}
            <strong>261 fragmented social accounts</strong>, a{" "}
            <strong>LIONXE™ 72/400 (0/4 gates)</strong> diagnostic verdict, and a{" "}
            <strong>6-phase Clean-Slate Single Authority Brand</strong> blueprint.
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
              <Link href="/projects/enterprise-87-site-audit" className="dd-btn-primary">
                <BookOpen size={15} aria-hidden="true" />
                <span>Read 10-Chapter Forensic Deep Dive</span>
              </Link>
              <Link href="/projects/lionxe-framework" className="dd-btn-ghost">
                <span>Explore LIONXE™ Quality Framework</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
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
              Diagnosing 87 cloned microsites &amp; engineering a Clean-Slate Authority Brand
            </h2>
            <p className="dd-p">
              Built independently over 2–3 months, this forensic systems audit traces crawl-budget
              collapse, robotic keyword saturation, AI-detection theater, social fragmentation, and
              4-person team burnout back to one root-cause operating model—establishing the
              evidence baseline that directly gave birth to the LIONXE™ Quality Framework:
            </p>

            <div className="arch-table-wrap">
              <table className="arch-table">
                <thead>
                  <tr>
                    <th>Dimension</th>
                    <th>Specification &amp; Verified Finding</th>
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

          {/* 02 AUDIT ARCHITECTURE MAP (DIAGRAM #1) */}
          <section id="product-map" className="arch-section">
            <div className="dd-eyebrow">
              <Network size={13} aria-hidden="true" />
              <span>02 · Interactive Audit Architecture Map (Diagram #1)</span>
            </div>
            <h2 className="dd-h2">
              Five-domain forensic topology: baseline rigor to Clean-Slate remediation
            </h2>
            <p className="dd-p">
              Hover any node for forensic details or click a branch to spotlight its complete
              diagnostic lineage across Parts I–III of the 190-page dossier:
            </p>

            <EnterpriseAuditProductMapDiagram mermaidSource={ARCH_MERMAID_DIAGRAMS.productMap} />
          </section>

          {/* 03 URL MULTIPLICATION & 8-LAYER SYSTEM ARCHITECTURE (DIAGRAM #2) */}
          <section id="system-architecture" className="arch-section">
            <div className="dd-eyebrow">
              <GitBranch size={13} aria-hidden="true" />
              <span>03 · URL Multiplication &amp; 8-Layer Diagnostic System (Diagram #2)</span>
            </div>
            <h2 className="dd-h2">
              Three-tier causal engine: 87-domain fleet to 5.2M-URL expansion cliff
            </h2>
            <p className="dd-p">
              Trace how 87 cloned microsites, paraphraser loops, 261 social accounts, and a
              4-person team compound across all eight diagnostic layers into Load Inversion and the
              Clean-Slate mandate. Click any node to spotlight its upstream and downstream lineage:
            </p>

            <EnterpriseAuditSystemDiagram
              mermaidSource={ARCH_MERMAID_DIAGRAMS.systemArchitecture}
            />
          </section>

          {/* 04 LIONXE 4-GATE SCORECARD PIPELINE (DIAGRAM #3) */}
          <section id="lionxe-pipeline" className="arch-section">
            <div className="dd-eyebrow">
              <Workflow size={13} aria-hidden="true" />
              <span>04 · LIONXE™ 4-Gate Scorecard &amp; Collapse Pipeline (Diagram #3)</span>
            </div>
            <h2 className="dd-h2">
              Sequential 400-point gate evaluation: 72/400 (0/4) verdict to zero-301 quarantine
            </h2>
            <p className="dd-p">
              Follow the five-stage diagnostic pipeline from raw legacy evidence through Gates L,
              IO, N, and XE to see why blocking criteria rule out incremental patching and mandate a
              quarantined Clean-Slate Single Authority Brand:
            </p>

            <EnterpriseAuditLionxePipelineDiagram
              mermaidSource={ARCH_MERMAID_DIAGRAMS.lionxePipeline}
            />
          </section>

          {/* 05 6-PHASE CLEAN-SLATE MIGRATION STATE MACHINE (DIAGRAM #4) */}
          <section id="migration-state" className="arch-section">
            <div className="dd-eyebrow">
              <ShieldCheck size={13} aria-hidden="true" />
              <span>05 · 6-Phase Clean-Slate Migration &amp; Zero-301 State Machine (Diagram #4)</span>
            </div>
            <h2 className="dd-h2">
              Dependency-ordered rollout: freeze, quarantine, 450 hubs &amp; legacy sunsetting
            </h2>
            <p className="dd-p">
              Every transition enforces three non-negotiable invariants—strict zero legacy 301
              isolation, retraining the existing 4-person specialist team, and 4/4 LIONXE™ exit
              verification before retiring the 87 legacy domains:
            </p>

            <EnterpriseAuditMigrationStateDiagram
              mermaidSource={ARCH_MERMAID_DIAGRAMS.migrationState}
            />
          </section>

          {/* 06 DIAGNOSTIC SYSTEMS & CAPABILITIES */}
          <section id="capabilities" className="arch-section">
            <div className="dd-eyebrow">
              <Layers size={13} aria-hidden="true" />
              <span>06 · 8-Layer Root-Cause &amp; Remediation Matrix</span>
            </div>
            <h2 className="dd-h2">
              Forensic failure mechanics across infrastructure, content, org &amp; LIONXE™ gates
            </h2>
            <p className="dd-p">
              Each diagnostic layer maps observed legacy production behavior directly to quantified
              crawl, compliance, or organizational failure modes and its clean-slate replacement:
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

          {/* 07 METHODOLOGICAL GUARDRAILS */}
          <section id="guardrails" className="arch-section">
            <div className="dd-eyebrow">
              <ShieldCheck size={13} aria-hidden="true" />
              <span>07 · Methodological &amp; Remediation Guardrails</span>
            </div>
            <h2 className="dd-h2">
              Eight non-negotiable rules governing evidence integrity &amp; clean-slate isolation
            </h2>
            <p className="dd-p">
              These guardrails prevent toxic spam transfer, protect client confidentiality, and keep
              remediation anchored to structural root causes rather than cosmetic patches:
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

          {/* 08 FRAMEWORK & TELEMETRY STACK */}
          <section id="tech-stack" className="arch-section">
            <div className="dd-eyebrow">
              <Sparkles size={13} aria-hidden="true" />
              <span>08 · Diagnostic Framework &amp; Coverage Distribution</span>
            </div>
            <h2 className="dd-h2">
              Six-layer forensic stack &amp; 190-page dossier allocation
            </h2>
            <p className="dd-p">
              Toggle between the structured methodology matrix and the copyable raw specification,
              or inspect how chapters and root-cause layers distribute across the full audit:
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
              <CopyableBlock
                title="enterprise-87-site-audit-spec.txt"
                content={ARCH_TECH_MAP}
              />
            )}

            <div className="arch-filter-row" role="tablist" aria-label="Coverage chart view">
              <button
                type="button"
                role="tab"
                aria-selected={chartMode === "report"}
                onClick={() => setChartMode("report")}
                className={`arch-filter-btn ${
                  chartMode === "report" ? "arch-filter-btn--active" : ""
                }`}
              >
                16-Chapter Dossier Split
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={chartMode === "diagnostic"}
                onClick={() => setChartMode("diagnostic")}
                className={`arch-filter-btn ${
                  chartMode === "diagnostic" ? "arch-filter-btn--active" : ""
                }`}
              >
                8-Layer Diagnostic Surface
              </button>
            </div>

            <CoverageDonutChart
              data={chartMode === "report" ? ARCH_REPORT_COVERAGE : ARCH_DIAGNOSTIC_COVERAGE}
              centerValue={chartMode === "report" ? "190" : "8"}
              centerLabel={chartMode === "report" ? "Audit Pages" : "Audit Layers"}
            />
          </section>

          {/* 09 EVIDENCE & GOVERNANCE CONTRACTS */}
          <section id="governance-contracts" className="arch-section">
            <div className="dd-eyebrow">
              <Server size={13} aria-hidden="true" />
              <span>09 · Evidence Governance &amp; Diagnostic Contracts</span>
            </div>
            <h2 className="dd-h2">
              Scope &amp; Confidence tiers, anonymization gates &amp; chapter contracts
            </h2>
            <p className="dd-p">
              Every quantitative finding is bound to an explicit evidence tier and strict public
              anonymization gate before entering executive decision-making:
            </p>

            <div className="arch-table-wrap">
              <table className="arch-table">
                <thead>
                  <tr>
                    <th>Governance Gate</th>
                    <th>Requirement</th>
                    <th>Tier</th>
                    <th>Enforcement Role</th>
                  </tr>
                </thead>
                <tbody>
                  {ARCH_EVIDENCE_GATES.map((g) => (
                    <tr key={g.name}>
                      <td>
                        <code className="arch-mono">{g.name}</code>
                      </td>
                      <td>{g.required}</td>
                      <td>
                        <span
                          className={`arch-scope-pill ${
                            g.scope === "legal-hygiene"
                              ? "arch-scope-pill--secret"
                              : g.scope === "modeled-est"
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
                Zero-Contamination Redirect Policy &amp; Confidentiality Posture
              </span>
              <p>
                The Clean-Slate Single Authority Brand launches with{" "}
                <code>0 legacy 301 redirects</code> from the 87 legacy doorway domains so historical
                scaled-content spam signals never transfer. All public portfolio materials remain
                strictly anonymized to protect client confidentiality.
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
              Filterable Chapter-Level Diagnostic &amp; Remediation Contracts
            </h3>

            <div className="arch-filter-row" role="tablist" aria-label="Filter diagnostic contracts">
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
                    <th>Diagnostic Contract</th>
                    <th>Key Metric</th>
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

          {/* 10 190-PAGE REPORT STRUCTURE */}
          <section id="report-structure" className="arch-section">
            <div className="dd-eyebrow">
              <FolderTree size={13} aria-hidden="true" />
              <span>10 · 190-Page Dossier Architecture</span>
            </div>
            <h2 className="dd-h2">
              Three-part, 16-chapter forensic dossier structure (interactive explorer)
            </h2>
            <p className="dd-p">
              Click any part folder to expand or collapse chapters across Part I (Baseline &amp;
              Rigor), Part II (8-Layer Root-Cause Diagnosis), and Part III (Strategy, LIONXE™
              Verdict &amp; 6-Phase Roadmap):
            </p>

            <FileTreeExplorer
              title="enterprise-87-site-forensic-audit/"
              subtitle="190 Pages · 16 Chapters · 3 Parts · Scope & Confidence Verified"
              nodes={ARCH_FILE_TREE_NODES}
              copyText={ARCH_PROJECT_TREE}
            />
          </section>

          {/* 11 VERIFICATION & 6-PHASE ROLLOUT */}
          <section id="verification-roadmap" className="arch-section">
            <div className="dd-eyebrow">
              <CheckCircle2 size={13} aria-hidden="true" />
              <span>11 · Verification Baseline &amp; 6-Phase Remediation Roadmap</span>
            </div>
            <h2 className="dd-h2">
              Forensic audit verification &amp; dependency-ordered execution sequence
            </h2>
            <p className="dd-p">
              Every diagnostic calculation, LIONXE™ blocking gate, and client-anonymization boundary
              is verified before sequencing the six dependency-ordered remediation phases:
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
              6-Phase Clean-Slate Rollout &amp; Architecture Specification Status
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
                            r.status === "Blueprint Ready" || r.status === "Completed"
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
                <h3>Want the full 10-chapter forensic narrative &amp; interactive scenario model?</h3>
                <p>
                  Explore the chapter-by-chapter findings, 87-domain vs. 2,000-domain scale
                  simulator, and 5-lens organizational breakdown in the Deep Dive—or reach out to
                  discuss enterprise SEO and AI Search architecture.
                </p>
              </div>
              <div className="dd-cta-group">
                <Link href="/projects/enterprise-87-site-audit" className="dd-btn-primary">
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
