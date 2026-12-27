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
  Database,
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
import CoverageDonutChart from "./CoverageDonutChart";
import FileTreeExplorer from "./FileTreeExplorer";
import ProjectAdjacentNav from "../ProjectAdjacentNav";
import "./architecture.css";
import "./architectureLayout.css";

function renderIcon(name, size = 13) {
  switch (name) {
    case "monitor":
      return <Monitor size={size} aria-hidden="true" />;
    case "brain":
      return <Brain size={size} aria-hidden="true" />;
    case "cpu":
      return <Cpu size={size} aria-hidden="true" />;
    case "mic":
      return <Mic size={size} aria-hidden="true" />;
    case "globe":
      return <Globe size={size} aria-hidden="true" />;
    case "database":
      return <Database size={size} aria-hidden="true" />;
    case "layers":
      return <Layers size={size} aria-hidden="true" />;
    case "workflow":
      return <Workflow size={size} aria-hidden="true" />;
    case "git-branch":
      return <GitBranch size={size} aria-hidden="true" />;
    case "network":
      return <Network size={size} aria-hidden="true" />;
    case "terminal":
      return <Terminal size={size} aria-hidden="true" />;
    case "server":
      return <Server size={size} aria-hidden="true" />;
    case "folder-tree":
      return <FolderTree size={size} aria-hidden="true" />;
    case "check-circle":
      return <CheckCircle2 size={size} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles size={size} aria-hidden="true" />;
    case "lock":
      return <Lock size={size} aria-hidden="true" />;
    default:
      return <ShieldCheck size={size} aria-hidden="true" />;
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

function getScopePillClass(scope, scopeToneMap) {
  if (scopeToneMap && scopeToneMap[scope]) {
    return `arch-scope-pill arch-scope-pill--${scopeToneMap[scope]}`;
  }
  const s = String(scope || "").toLowerCase();
  if (
    s.includes("secret") ||
    s.includes("legal") ||
    s.includes("admin") ||
    s.includes("acl")
  ) {
    return "arch-scope-pill arch-scope-pill--secret";
  }
  if (
    s.includes("optional") ||
    s.includes("modeled") ||
    s.includes("gate") ||
    s.includes("ops") ||
    s.includes("ci")
  ) {
    return "arch-scope-pill arch-scope-pill--optional";
  }
  return "arch-scope-pill arch-scope-pill--local";
}

function getRoadmapPillClass(status) {
  const s = String(status || "").toLowerCase();
  if (s === "active" || s === "completed" || s === "blueprint ready") {
    return "arch-scope-pill arch-scope-pill--local";
  }
  if (s === "in progress" || s === "tracked debt") {
    return "arch-scope-pill arch-scope-pill--optional";
  }
  return "arch-scope-pill";
}

export default function ArchitectureSpecLayout({
  project,
  prevProject,
  nextProject,
  spec,
}) {
  const tocItems = spec.toc || [];
  const charts = spec.techStack?.charts || [];
  const filterGroups = spec.contracts?.filterGroups || ["All"];

  const [activeId, setActiveId] = useState(tocItems[0]?.id || "overview");
  const [chartMode, setChartMode] = useState(charts[0]?.key || "primary");
  const [stackView, setStackView] = useState("matrix");
  const [routeFilter, setRouteFilter] = useState(filterGroups[0] || "All");

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop =
      typeof window !== "undefined" && window.innerWidth > 1120;
    const yOffset = isDesktop ? 96 : 138;
    const top = el.getBoundingClientRect().top + window.scrollY - yOffset;
    window.scrollTo({ top, behavior: prefersReduced ? "auto" : "smooth" });
    setActiveId(id);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }
    const elements = tocItems
      .map((c) => document.getElementById(c.id))
      .filter(Boolean);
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
  }, [tocItems]);

  const activeChart =
    charts.find((c) => c.key === chartMode) || charts[0] || null;
  const secondaryRows = spec.contracts?.secondaryTable?.rows || [];
  const filteredSecondaryRows = secondaryRows.filter((r) =>
    routeFilter === "All" ? true : r.group === routeFilter
  );

  const deepDiveHref = `/projects/${spec.slug}`;
  const archHref = `/projects/${spec.slug}/architecture`;

  return (
    <div className="dd-root">
      <div className="arch-shell">
        {/* Top Navigation Row */}
        <div className="dd-back-row">
          <Link href={deepDiveHref} className="dd-back-link">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>{spec.backLabel}</span>
          </Link>

          <div
            className="arch-mode-bar"
            role="navigation"
            aria-label="Project view mode"
          >
            <Link href={deepDiveHref} className="arch-mode-link">
              <BookOpen size={13} aria-hidden="true" />
              <span>Deep Dive</span>
            </Link>
            <Link
              href={archHref}
              className="arch-mode-link arch-mode-link--active"
              aria-current="page"
            >
              <Network size={13} aria-hidden="true" />
              <span>Architecture Spec</span>
            </Link>
          </div>
        </div>

        {/* Full-Width Hero Header */}
        <header className="dd-hero" style={{ marginBottom: 24 }}>
          <div className="dd-hero-top">
            <div className="dd-brand-lockup">
              {spec.logo?.src && (
                <img
                  src={spec.logo.src}
                  alt={spec.logo.alt || project?.title || "Project logo"}
                  width={44}
                  height={44}
                  className="dd-logo-img"
                />
              )}
              <div className="dd-pill-row">
                <span className="dd-pill dd-pill--blue">
                  Project {project?.num || spec.projectNum} · Technical
                  Architecture Spec
                </span>
                {spec.hero.versionBadge && (
                  <span className="dd-pill dd-pill--amber">
                    {spec.hero.versionBadge}
                  </span>
                )}
                {spec.hero.blueprintBadge && (
                  <span className="dd-pill">
                    <Clock size={11} aria-hidden="true" />
                    <span>{spec.hero.blueprintBadge}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          <h1 className="dd-hero-title">{spec.hero.title}</h1>
          <p className="dd-hero-lead">{spec.hero.lead}</p>

          {spec.hero.badges?.length > 0 && (
            <div
              className="arch-badge-strip"
              aria-label="System specification badges"
            >
              {spec.hero.badges.map((b) => (
                <span key={b.key} className="arch-shield">
                  <span className="arch-shield-k">{b.key}</span>
                  <span className={`arch-shield-v arch-shield-v--${b.tone}`}>
                    {b.val}
                  </span>
                </span>
              ))}
            </div>
          )}

          <div className="dd-hero-actions">
            <div className="dd-cta-group">
              <Link href={deepDiveHref} className="dd-btn-primary">
                <BookOpen size={15} aria-hidden="true" />
                <span>
                  {spec.hero.primaryCtaLabel || "Read Full Narrative Deep Dive"}
                </span>
              </Link>
              <Link
                href={spec.hero.secondaryCtaHref || "/contact"}
                className="dd-btn-ghost"
              >
                <span>
                  {spec.hero.secondaryCtaLabel ||
                    "Discuss System Architecture"}
                </span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </header>

        {/* Single-Row Scrollable Mobile/Tablet Chapter Bar (Hidden on Desktop >= 1121px) */}
        <nav
          className="arch-mobile-nav"
          aria-label="Architecture specification sections"
        >
          {tocItems.map((ch) => (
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

        {/* Two-Column Desktop Architecture Layout: Sticky Left Chapter Rail + Main Content */}
        <div className="arch-body-grid">
          <aside
            className="arch-toc-rail"
            aria-label="Architecture specification chapters"
          >
            <div className="arch-toc-header">Specification Chapters</div>
            <ul className="arch-toc-list">
              {tocItems.map((ch) => (
                <li key={ch.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(ch.id)}
                    className={`arch-toc-btn ${
                      activeId === ch.id ? "arch-toc-btn--active" : ""
                    }`}
                  >
                    <span className="arch-toc-num">{ch.num}</span>
                    <span className="arch-toc-label">{ch.shortLabel}</span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <main className="arch-full-main">
            {/* 01 OVERVIEW */}
            {spec.overview && (
              <section id={spec.overview.id || "overview"} className="arch-section">
                <div className="dd-eyebrow">
                  {renderIcon(spec.overview.icon || "sparkles", 13)}
                  <span>{spec.overview.eyebrow}</span>
                </div>
                <h2 className="dd-h2">{spec.overview.title}</h2>
                {spec.overview.lead && (
                  <p className="dd-p">{spec.overview.lead}</p>
                )}

                <div className="arch-table-wrap">
                  <table className="arch-table">
                    <thead>
                      <tr>
                        <th>{spec.overview.columns?.[0] || "Dimension"}</th>
                        <th>{spec.overview.columns?.[1] || "Specification"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {spec.overview.rows.map((row) => (
                        <tr key={row.key}>
                          <td className="arch-td-key">{row.key}</td>
                          <td>{row.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* 02-05 INTERACTIVE VECTOR DIAGRAM SECTIONS */}
            {(spec.diagrams || []).map((diag) => (
              <section key={diag.id} id={diag.id} className="arch-section">
                <div className="dd-eyebrow">
                  {renderIcon(diag.icon || "network", 13)}
                  <span>{diag.eyebrow}</span>
                </div>
                <h2 className="dd-h2">{diag.title}</h2>
                {diag.lead && <p className="dd-p">{diag.lead}</p>}
                {diag.render()}
              </section>
            ))}

            {/* 06 CAPABILITIES */}
            {spec.capabilities && (
              <section
                id={spec.capabilities.id || "capabilities"}
                className="arch-section"
              >
                <div className="dd-eyebrow">
                  {renderIcon(spec.capabilities.icon || "cpu", 13)}
                  <span>{spec.capabilities.eyebrow}</span>
                </div>
                <h2 className="dd-h2">{spec.capabilities.title}</h2>
                {spec.capabilities.lead && (
                  <p className="dd-p">{spec.capabilities.lead}</p>
                )}

                {spec.capabilities.tables.map((group) => (
                  <div key={group.id} style={{ marginBottom: 24 }}>
                    <h3 className="arch-sub-h3">{group.title}</h3>
                    <div className="arch-table-wrap">
                      <table className="arch-table">
                        <thead>
                          <tr>
                            <th>{spec.capabilities.areaHeader || "Area"}</th>
                            <th>
                              {spec.capabilities.detailHeader ||
                                "Engineered Capability"}
                            </th>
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
            )}

            {/* 07 GUARDRAILS */}
            {spec.guardrails && (
              <section
                id={spec.guardrails.id || "guardrails"}
                className="arch-section"
              >
                <div className="dd-eyebrow">
                  {renderIcon(spec.guardrails.icon || "shield", 13)}
                  <span>{spec.guardrails.eyebrow}</span>
                </div>
                <h2 className="dd-h2">{spec.guardrails.title}</h2>
                {spec.guardrails.lead && (
                  <p className="dd-p">{spec.guardrails.lead}</p>
                )}

                {spec.guardrails.mode === "cards" ? (
                  <div className="arch-guardrail-grid">
                    {spec.guardrails.items.map((g) => (
                      <div key={g.id || g.title} className="arch-guardrail-card">
                        <div className="arch-guardrail-head">
                          {g.id && (
                            <span className="arch-guardrail-id">{g.id}</span>
                          )}
                          <h3 className="arch-guardrail-title">{g.title}</h3>
                        </div>
                        <p className="arch-guardrail-desc">{g.detail}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="arch-table-wrap">
                    <table className="arch-table">
                      <thead>
                        <tr>
                          <th>{spec.guardrails.columns?.[0] || "Guardrail"}</th>
                          <th>
                            {spec.guardrails.columns?.[1] ||
                              "How It Is Enforced"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {spec.guardrails.items.map((g) => (
                          <tr key={g.guardrail || g.id}>
                            <td className="arch-td-key">
                              {g.guardrail || g.title}
                            </td>
                            <td>{g.enforcement || g.detail}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            )}

            {/* 08 TECH MAP & COVERAGE */}
            {spec.techStack && (
              <section
                id={spec.techStack.id || "tech-map"}
                className="arch-section"
              >
                <div className="dd-eyebrow">
                  {renderIcon(spec.techStack.icon || "terminal", 13)}
                  <span>{spec.techStack.eyebrow}</span>
                </div>
                <h2 className="dd-h2">{spec.techStack.title}</h2>
                {spec.techStack.lead && (
                  <p className="dd-p">{spec.techStack.lead}</p>
                )}

                <div
                  className="arch-filter-row"
                  role="tablist"
                  aria-label="Technology stack view"
                >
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
                    {spec.techStack.layers.map((item) => (
                      <div key={item.layer} className="arch-stack-card">
                        <span className="arch-stack-icon">
                          {renderIcon(item.icon, 17)}
                        </span>
                        <div>
                          <div className="arch-stack-layer">{item.layer}</div>
                          <div className="arch-stack-primary">
                            {item.primary}
                          </div>
                          <div className="arch-stack-details">
                            {item.details}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <CopyableBlock
                    title={spec.techStack.rawTitle || "technology-map.txt"}
                    content={spec.techStack.rawSpec}
                  />
                )}

                {charts.length > 0 && activeChart && (
                  <>
                    <div
                      className="arch-filter-row"
                      role="tablist"
                      aria-label="Coverage chart view"
                    >
                      {charts.map((c) => (
                        <button
                          key={c.key}
                          type="button"
                          role="tab"
                          aria-selected={chartMode === c.key}
                          onClick={() => setChartMode(c.key)}
                          className={`arch-filter-btn ${
                            chartMode === c.key ? "arch-filter-btn--active" : ""
                          }`}
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>

                    <CoverageDonutChart
                      data={activeChart.data}
                      centerValue={activeChart.centerValue}
                      centerLabel={activeChart.centerLabel}
                    />
                  </>
                )}
              </section>
            )}

            {/* 09 CONFIG / GOVERNANCE & CONTRACTS */}
            {spec.contracts && (
              <section
                id={spec.contracts.id || "config-routes"}
                className="arch-section"
              >
                <div className="dd-eyebrow">
                  {renderIcon(spec.contracts.icon || "server", 13)}
                  <span>{spec.contracts.eyebrow}</span>
                </div>
                <h2 className="dd-h2">{spec.contracts.title}</h2>
                {spec.contracts.lead && (
                  <p className="dd-p">{spec.contracts.lead}</p>
                )}

                {spec.contracts.primaryTable && (
                  <div className="arch-table-wrap">
                    <table className="arch-table">
                      <thead>
                        <tr>
                          {(
                            spec.contracts.primaryTable.headers || [
                              "Variable",
                              "Required",
                              "Scope",
                              "Purpose",
                            ]
                          ).map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {spec.contracts.primaryTable.rows.map((v) => (
                          <tr key={v.name}>
                            <td>
                              <code className="arch-mono">{v.name}</code>
                            </td>
                            <td>{v.required}</td>
                            <td>
                              <span
                                className={getScopePillClass(
                                  v.scope,
                                  spec.contracts.primaryTable.scopeToneMap
                                )}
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
                )}

                {spec.contracts.callout && (
                  <div className="dd-callout" style={{ marginBottom: 22 }}>
                    <span className="dd-callout-label">
                      <Lock
                        size={12}
                        style={{ display: "inline", marginRight: 6 }}
                        aria-hidden="true"
                      />
                      {spec.contracts.callout.title}
                    </span>
                    <p>{spec.contracts.callout.body}</p>
                  </div>
                )}

                {spec.contracts.secondaryTable && (
                  <>
                    {spec.contracts.secondaryHeading && (
                      <h3 className="arch-sub-h3">
                        {spec.contracts.secondaryHeading}
                      </h3>
                    )}

                    <div
                      className="arch-filter-row"
                      role="tablist"
                      aria-label="Filter system contracts"
                    >
                      {filterGroups.map((g) => (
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
                            {(
                              spec.contracts.secondaryTable.headers || [
                                "Domain",
                                "Channel / Endpoint",
                                "Transport",
                                "Role",
                              ]
                            ).map((h) => (
                              <th key={h}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {filteredSecondaryRows.map((r) => (
                            <tr key={`${r.group}-${r.channel}`}>
                              <td className="arch-td-key">{r.group}</td>
                              <td>
                                <code className="arch-mono">{r.channel}</code>
                              </td>
                              <td>
                                <span className="arch-scope-pill">
                                  {r.transport}
                                </span>
                              </td>
                              <td>{r.purpose}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
              </section>
            )}

            {/* 10 OPTIONAL FILE TREE / STRUCTURE EXPLORER */}
            {spec.fileTree && (
              <section
                id={spec.fileTree.id || "project-structure"}
                className="arch-section"
              >
                <div className="dd-eyebrow">
                  {renderIcon(spec.fileTree.icon || "folder-tree", 13)}
                  <span>{spec.fileTree.eyebrow}</span>
                </div>
                <h2 className="dd-h2">{spec.fileTree.title}</h2>
                {spec.fileTree.lead && (
                  <p className="dd-p">{spec.fileTree.lead}</p>
                )}

                <FileTreeExplorer
                  title={spec.fileTree.rootTitle}
                  subtitle={spec.fileTree.subtitle}
                  nodes={spec.fileTree.nodes}
                  copyText={spec.fileTree.copyText}
                />
              </section>
            )}

            {/* 11 VERIFICATION & ROADMAP */}
            {spec.verification && (
              <section
                id={spec.verification.id || "verification-roadmap"}
                className="arch-section"
              >
                <div className="dd-eyebrow">
                  {renderIcon(spec.verification.icon || "check-circle", 13)}
                  <span>{spec.verification.eyebrow}</span>
                </div>
                <h2 className="dd-h2">{spec.verification.title}</h2>
                {spec.verification.lead && (
                  <p className="dd-p">{spec.verification.lead}</p>
                )}

                <div className="arch-verify-grid">
                  {spec.verification.cards.map((card) => (
                    <div key={card.title} className="arch-verify-card">
                      <div className="arch-verify-head">
                        <h3 className="arch-verify-title">{card.title}</h3>
                        <span className="arch-scope-pill arch-scope-pill--local">
                          {card.badge}
                        </span>
                      </div>
                      <p className="arch-verify-text">{card.detail}</p>
                    </div>
                  ))}
                </div>

                {spec.verification.roadmapHeading && (
                  <h3 className="arch-sub-h3" style={{ marginTop: 22 }}>
                    {spec.verification.roadmapHeading}
                  </h3>
                )}

                {spec.verification.roadmapRows?.length > 0 && (
                  <div className="arch-table-wrap">
                    <table className="arch-table">
                      <thead>
                        <tr>
                          {(
                            spec.verification.roadmapColumns || [
                              "Stage",
                              "Status",
                              "Milestones",
                            ]
                          ).map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {spec.verification.roadmapRows.map((r) => (
                          <tr key={r.stage}>
                            <td className="arch-td-key">{r.stage}</td>
                            <td>
                              <span className={getRoadmapPillClass(r.status)}>
                                {r.status}
                              </span>
                            </td>
                            <td>{r.milestones}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {spec.verification.closingCta && (
                  <div className="dd-closing-cta">
                    <div>
                      <h3>{spec.verification.closingCta.title}</h3>
                      <p>{spec.verification.closingCta.body}</p>
                    </div>
                    <div className="dd-cta-group">
                      <Link href={deepDiveHref} className="dd-btn-primary">
                        <BookOpen size={15} aria-hidden="true" />
                        <span>
                          {spec.verification.closingCta.primaryLabel ||
                            "Read Full Deep Dive"}
                        </span>
                      </Link>
                      <Link href="/contact" className="dd-btn-ghost">
                        <span>
                          {spec.verification.closingCta.secondaryLabel ||
                            "Start a Technical Conversation"}
                        </span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* Prev / Next Project Navigation */}
            <ProjectAdjacentNav
              prevProject={prevProject}
              nextProject={nextProject}
            />
          </main>
        </div>
      </div>
    </div>
  );
}
