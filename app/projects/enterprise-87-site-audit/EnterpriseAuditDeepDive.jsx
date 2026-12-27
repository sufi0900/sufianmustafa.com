"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileSearch,
  GitBranch,
  Layers,
  Network,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import {
  AUDIT_ASSETS,
  AUDIT_TOC,
  AUDIT_METRICS,
  AUDIT_REPORT_PARTS,
  AUDIT_SCALE_SCENARIOS,
  AUDIT_CONTENT_FAILURES,
  AUDIT_ORG_LENSES,
  AUDIT_LIONXE_PILLARS,
  AUDIT_ROADMAP_PHASES,
  AUDIT_FAQS,
} from "./enterpriseAuditData";
import ProjectAdjacentNav from "../ProjectAdjacentNav";
import "../doitwithai-tools/deepDive.css";
import "./enterpriseAuditDeepDive.css";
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

export default function EnterpriseAuditDeepDive({ project, prevProject, nextProject }) {
  const [activeId, setActiveId] = useState(AUDIT_TOC[0].id);
  const [activePartId, setActivePartId] = useState(AUDIT_REPORT_PARTS[0].id);
  const [activeScenarioId, setActiveScenarioId] = useState(AUDIT_SCALE_SCENARIOS[0].id);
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
    const elements = AUDIT_TOC.map((c) => document.getElementById(c.id)).filter(Boolean);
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

  const currentPart =
    AUDIT_REPORT_PARTS.find((p) => p.id === activePartId) || AUDIT_REPORT_PARTS[0];
  const currentScenario =
    AUDIT_SCALE_SCENARIOS.find((s) => s.id === activeScenarioId) || AUDIT_SCALE_SCENARIOS[0];

  const toggleFaq = (idx) => {
    setOpenFaqs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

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
                href="/projects/enterprise-87-site-audit"
                className="arch-mode-link arch-mode-link--active"
                aria-current="page"
              >
                <BookOpen size={13} aria-hidden="true" />
                <span>Deep Dive</span>
              </Link>
              <Link
                href="/projects/enterprise-87-site-audit/architecture"
                className="arch-mode-link"
              >
                <Network size={13} aria-hidden="true" />
                <span>Architecture Spec</span>
              </Link>
            </div>
            <span className="dd-reading-badge">
              <Clock size={13} aria-hidden="true" />
              <span>10-Chapter Forensic Case Study · ~13 min read</span>
            </span>
          </div>
        </div>

        {/* Hero Banner */}
        <header className="dd-hero">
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
              <span className="dd-pill dd-pill--amber">Project 06 · Deep Research</span>
              <span className="dd-pill dd-pill--blue">190 Pages · 16 Chapters · 3 Parts</span>
              <span className="dd-pill">Anonymized Enterprise Diagnostic</span>
            </div>
            </div>
          </div>

          <h1 className="dd-hero-title">{project.title}</h1>
          <p className="dd-hero-lead">
            An independent 190-page, 16-chapter forensic investigation of a US-facing home services
            network operating 87 near-identical location microsites and 226,200+ indexed URLs.
            Built over 2–3 months to trace technical crawl waste, AI-detection theater, 261
            fragmented social accounts, and organizational load inversion back to one root-cause
            operating model—and directly giving birth to the LIONXE™ Quality Framework.
          </p>

          <div className="dd-kpi-grid">
            {AUDIT_METRICS.map((m) => (
              <div key={m.label} className="dd-kpi-tile">
                <span className="dd-kpi-val">{m.value}</span>
                <span className="dd-kpi-lbl">{m.label}</span>
              </div>
            ))}
          </div>

          <div className="dd-hero-actions">
            <div className="dd-cta-group">
              <Link href="/services/lionxe-audit" className="dd-btn-primary">
                <span>Book a LIONXE™ Diagnostic Audit</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/projects/enterprise-87-site-audit/architecture" className="dd-btn-ghost">
                <Network size={15} aria-hidden="true" />
                <span>View Architecture Spec</span>
              </Link>
              <Link href="/projects/lionxe-framework" className="dd-btn-ghost">
                <span>Explore LIONXE™ Framework</span>
              </Link>
            </div>

            <div className="dd-quick-jumps" aria-label="Quick section jumps">
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("url-multiplication")}
              >
                226,200 URL Math
              </button>
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("org-systems")}
              >
                5-Lens Org Matrix
              </button>
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("six-phase-roadmap")}
              >
                6-Phase Roadmap
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Sticky Horizontal Chapter Bar */}
        <nav className="dd-mobile-toc" aria-label="Case study quick navigation">
          {AUDIT_TOC.map((ch) => (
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
          <aside className="dd-toc-rail" aria-label="Case study chapters">
            <div className="dd-toc-header">Case Study Chapters</div>
            <ul className="dd-toc-list">
              {AUDIT_TOC.map((ch) => (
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

          {/* Main 10-Chapter Content Stream */}
          <main className="dd-main">
            {/* Chapter 1 */}
            <section id="snapshot" className="dd-chapter">
              <div className="dd-eyebrow">
                <Sparkles size={13} aria-hidden="true" />
                <span>Chapter 01 · Executive Snapshot</span>
              </div>
              <h2 className="dd-h2">
                Why 87 duplicated microsites turn expansion into algorithmic self-cannibalization
              </h2>
              <p className="dd-p">
                Across multi-location home services, one legacy SEO playbook refuses to die: spin up
                a separate website for every city, borough, or metro area, swap out the location
                tokens, and hope to capture &ldquo;near me&rdquo; search demand across dozens of
                domains at once.
              </p>
              <p className="dd-p">
                In this anonymized enterprise engagement, a US-facing carpet and rug cleaning
                operation had scaled that playbook into <strong>87 active microsites</strong>{" "}
                generating <strong>226,200+ indexed URLs</strong> and{" "}
                <strong>261 fragmented social media accounts</strong>—all maintained by a four-person
                core execution team. Leadership was troubleshooting surface symptoms (keyword
                density, AI-detector flags, sporadic ranking dips) while the underlying multi-domain
                architecture was eroding crawl efficiency, brand trust, and team capacity every
                week.
              </p>

              <EditorialFigure asset={AUDIT_ASSETS.heroArchitecture} priority />

              <div className="dd-callout">
                <span className="dd-callout-label">Confidentiality &amp; Hygiene Note</span>
                <p>
                  All private company names, domains, and client identifiers are intentionally
                  anonymized on this public portfolio page. Every metric, structural model, and
                  architectural recommendation below comes directly from the 190-page diagnostic
                  research report.
                </p>
              </div>
            </section>

            {/* Chapter 2 */}
            <section id="methodology" className="dd-chapter">
              <div className="dd-eyebrow">
                <FileSearch size={13} aria-hidden="true" />
                <span>Chapter 02 · 16-Chapter Structure &amp; Epistemic Discipline</span>
              </div>
              <h2 className="dd-h2">
                A 3-part, 190-page consulting report engineered with strict evidence boundaries
              </h2>
              <p className="dd-p">
                Most SEO audits dump a CSV export of missing alt tags and call it a strategy. To
                make executive decisions defensible, I structured the 190-page report into{" "}
                <strong>three parts across 16 chapters</strong>, pairing primary evidence
                screenshots and verified policy quotations with a mandatory{" "}
                <strong>Scope and Confidence</strong> section at the close of every single chapter—
                explicitly separating direct observation, published platform documentation, and
                directional projections.
              </p>

              <div className="dd-tabs-wrap">
                <div className="dd-tab-bar" role="tablist" aria-label="16-chapter report structure">
                  {AUDIT_REPORT_PARTS.map((part) => (
                    <button
                      key={part.id}
                      type="button"
                      role="tab"
                      aria-selected={activePartId === part.id}
                      onClick={() => setActivePartId(part.id)}
                      className={`dd-tab-btn ${
                        activePartId === part.id ? "dd-tab-btn--active" : ""
                      }`}
                    >
                      {part.label}
                    </button>
                  ))}
                </div>

                <div className="dd-tab-panel" role="tabpanel">
                  <h3>{currentPart.headline}</h3>
                  <p className="dd-tab-summary">{currentPart.summary}</p>
                  <ul className="dd-bullet-list">
                    {currentPart.chapters.map((c) => (
                      <li key={c.num}>
                        <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                        <span>
                          <strong>
                            {c.num} · {c.title}:
                          </strong>{" "}
                          {c.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Chapter 3 */}
            <section id="url-multiplication" className="dd-chapter">
              <div className="dd-eyebrow">
                <Layers size={13} aria-hidden="true" />
                <span>Chapter 03 · Infrastructure &amp; Programmatic URL Explosion</span>
              </div>
              <h2 className="dd-h2">
                How 25 base templates multiply into 226,200+ duplicate URLs—and 5.2M+ if unchecked
              </h2>
              <p className="dd-p">
                Auditing XML sitemaps, live crawl samples, and site inventories exposed the exact
                multiplication formula driving index bloat:{" "}
                <strong>87 sites × 25 base pages × 104 location swaps = 226,200 URLs</strong>,
                including <strong>45,240 identical 6-stage blog pages</strong> replicated with
                minimal token changes. Toggle the scenarios below to compare the audited baseline
                against the unchecked expansion plan and the consolidated single-brand target.
              </p>

              {/* Interactive Scale Scenario Switcher */}
              <div className="ea-sim-box">
                <div className="ea-scenario-bar" role="tablist" aria-label="Network scale scenarios">
                  {AUDIT_SCALE_SCENARIOS.map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      role="tab"
                      aria-selected={activeScenarioId === sc.id}
                      onClick={() => setActiveScenarioId(sc.id)}
                      className={`ea-scenario-btn ${
                        activeScenarioId === sc.id ? "ea-scenario-btn--active" : ""
                      }`}
                    >
                      {sc.label}
                    </button>
                  ))}
                </div>

                <div className="ea-sim-grid">
                  <div className="ea-sim-tile">
                    <span className="ea-sim-val">{currentScenario.domains.toLocaleString()}</span>
                    <span className="ea-sim-lbl">Active Domains</span>
                  </div>
                  <div className="ea-sim-tile">
                    <span className="ea-sim-val">{currentScenario.totalUrls}</span>
                    <span className="ea-sim-lbl">Total Indexed URLs</span>
                  </div>
                  <div className="ea-sim-tile">
                    <span className="ea-sim-val">{currentScenario.blogClones}</span>
                    <span className="ea-sim-lbl">Identical Blog Clones</span>
                  </div>
                  <div className="ea-sim-tile">
                    <span className="ea-sim-val">{currentScenario.socialAccounts}</span>
                    <span className="ea-sim-lbl">Social Accounts</span>
                  </div>
                </div>

                <div className="ea-risk-banner">
                  <span className={`ea-risk-tag ea-risk-tag--${currentScenario.tone}`}>
                    {currentScenario.riskLevel}
                  </span>
                  <span style={{ fontSize: "0.78rem", color: "#94a3b8" }}>
                    Base Pages/Site: {currentScenario.basePages} · Location Swaps:{" "}
                    {currentScenario.locationSwaps}
                  </span>
                </div>
                <p className="ea-risk-note">{currentScenario.note}</p>
              </div>

              <EditorialFigure asset={AUDIT_ASSETS.urlMultiplication} />
            </section>

            {/* Chapter 4 */}
            <section id="content-theater" className="dd-chapter">
              <div className="dd-eyebrow">
                <span>Chapter 04 · Content Quality &amp; AI-Detection Theater</span>
              </div>
              <h2 className="dd-h2">
                13.7% keyword stuffing, paraphraser loops, and why AI-detection theater backfires
              </h2>
              <p className="dd-p">
                When an organization tries to feed 87 domains with two writers, editorial rigor
                collapses into mechanical checklists. In this network, writers were operating inside
                a counterproductive workflow: generating drafts with LLMs, running them through
                third-party AI detectors and paraphrasers, and manually stripping standard English
                punctuation—em dashes, semicolons, and colons—to chase arbitrary &ldquo;human
                score&rdquo; percentages.
              </p>
              <p className="dd-p">
                To test whether that theater actually helped rankings, I ran the top-ranking organic
                competitors in the exact same SERPs through the same detector: market leaders still
                triggered <strong>83% AI flags</strong> while ranking #1 because Google evaluates
                usefulness, entity trust, and information gain—not punctuation bans.
              </p>

              <div className="dd-disciplines-grid">
                {AUDIT_CONTENT_FAILURES.map((item) => (
                  <div key={item.title} className="dd-discipline-card">
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Chapter 5 */}
            <section id="flat-seo-social" className="dd-chapter">
              <div className="dd-eyebrow">
                <span>Chapter 05 · Flat SEO Architecture &amp; Social Fragmentation</span>
              </div>
              <h2 className="dd-h2">
                720-row flat keyword sheets and 261 unmanaged social media accounts
              </h2>
              <p className="dd-p">
                Technical and off-page systems mirrored the same fragmentation. Keyword planning
                lived inside flat <strong>720–809-row spreadsheets</strong> with no topic
                clustering, no hub-and-spoke internal link hierarchy, and no coherent off-page
                authority plan. Every page sat isolated inside a city-swapped silo competing against
                sister domains owned by the same organization.
              </p>
              <p className="dd-p">
                Across social media, spinning up three accounts per website created{" "}
                <strong>261 distinct profiles</strong> across major platforms. With no centralized
                editorial calendar or brand voice, the vast majority went dormant—broadcasting
                neglect instead of reinforcing a single, verifiable Knowledge Graph entity.
              </p>
            </section>

            {/* Chapter 6 */}
            <section id="org-systems" className="dd-chapter">
              <div className="dd-eyebrow">
                <Users size={13} aria-hidden="true" />
                <span>Chapter 06 · 5-Lens Organizational Systems Model</span>
              </div>
              <h2 className="dd-h2">
                Fixing the water, not the fish: Load Inversion and the Structural Hiring Fallacy
              </h2>
              <p className="dd-p">
                Chapter 10 of the report stepped beyond crawlers and spreadsheets to model the
                organization itself across five departmental lenses:{" "}
                <strong>
                  Workflow Health, Skill Growth, Output Delivery, Business Return, and Budget
                  Efficiency
                </strong>
                . That systems view exposed three root organizational dynamics:
              </p>
              <p className="dd-p">
                First, an <strong>Upstream–Downstream Split</strong> where leadership approved
                domain expansion upstream while writers and SEO specialists absorbed the resulting
                maintenance burden downstream. Second, <strong>Load Inversion</strong>—four staff
                members maintaining 226,200+ URLs and 261 social accounts had zero bandwidth left for
                original research or authority building. Third, the{" "}
                <strong>Structural Hiring Fallacy</strong>: hiring more writers into a doorway
                architecture only accelerates index dilution. As framed in the report&apos;s
                aquarium analogy, you do not fix sick fish by buying more fish—you change the water.
              </p>

              <EditorialFigure asset={AUDIT_ASSETS.orgHeatMatrix} />

              <div className="dd-disciplines-grid">
                {AUDIT_ORG_LENSES.map((item) => (
                  <div key={item.lens} className="dd-discipline-card">
                    <h3>{item.lens}</h3>
                    <p>{item.finding}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Chapter 7 */}
            <section id="lionxe-verdict" className="dd-chapter">
              <div className="dd-eyebrow">
                <ShieldAlert size={13} aria-hidden="true" />
                <span>Chapter 07 · The LIONXE™ 0/4 vs. 4/4 Verdict</span>
              </div>
              <h2 className="dd-h2">
                How this audit crystallized LIONXE™—and scored the network 72 / 400
              </h2>
              <p className="dd-p">
                During Chapter 12, I formalized the four sequential diagnostic gates I had been
                applying across every layer of the investigation into the{" "}
                <Link
                  href="/projects/lionxe-framework"
                  style={{ color: "#93b4ff", textDecoration: "underline" }}
                >
                  LIONXE™ Quality Framework
                </Link>
                . Evaluated against Rubric v1.0, the 87-site network scored{" "}
                <strong>72 / 400 (0 / 4 gates passed)</strong> with immediate cascade failure at
                Gate 1—proving that tactical SEO patches could never rescue the underlying model.
              </p>

              <div className="ea-verdict-grid">
                {AUDIT_LIONXE_PILLARS.map((p) => (
                  <div key={p.code} className="ea-verdict-card">
                    <div className="ea-verdict-head">
                      <span className="ea-verdict-code">
                        <AlertTriangle size={12} aria-hidden="true" />
                        <span>
                          Gate {p.code} · {p.verdict}
                        </span>
                      </span>
                      <span className="ea-verdict-score">{p.score} / 100</span>
                    </div>
                    <h3>{p.name}</h3>
                    <div className="ea-verdict-law">{p.law}</div>
                    <p>{p.evidence}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Chapter 8 */}
            <section id="clean-slate" className="dd-chapter">
              <div className="dd-eyebrow">
                <span>Chapter 08 · Clean-Slate Single Authority Brand</span>
              </div>
              <h2 className="dd-h2">
                Why the target architecture explicitly avoided 301-redirecting toxic doorway domains
              </h2>
              <p className="dd-p">
                A common instinct during multi-site consolidation is to 301-redirect all 87 legacy
                domains straight into one new domain to &ldquo;preserve link juice.&rdquo; Chapter
                13 explicitly rejected that approach. When legacy domains carry doorway-page
                footprints, thin city-swap templates, and inconsistent NAP citations, bulk 301
                chains risk importing historical spam and quality debt directly into the flagship
                asset.
              </p>
              <p className="dd-p">
                Instead, the target state was engineered as a{" "}
                <strong>Clean-Slate Single Authority Brand</strong>: one uncontaminated national
                domain backed by a defensive domain moat, clean{" "}
                <code>/state/city/service</code> pillar-cluster architecture, genuine local proof
                and service documentation, a 5-stage insight-led editorial workflow, and one
                verified corporate channel per social platform—taking the organization from{" "}
                <strong>0/4 to 4/4 LIONXE™ gates</strong>.
              </p>
            </section>

            {/* Chapter 9 */}
            <section id="six-phase-roadmap" className="dd-chapter">
              <div className="dd-eyebrow">
                <GitBranch size={13} aria-hidden="true" />
                <span>Chapter 09 · 6-Phase Dependency-Ordered Roadmap</span>
              </div>
              <h2 className="dd-h2">
                Six sequenced phases that redirect existing departments without replacing staff
              </h2>
              <p className="dd-p">
                Enterprise transformation fails when recommendations ignore cash flow or assume an
                overnight rebuild. Chapter 15 sequenced six dependency-ordered phases so legacy
                lead flow stayed protected while the existing four-person team transitioned into
                high-leverage authority work.
              </p>

              <EditorialFigure asset={AUDIT_ASSETS.sixPhaseRoadmap} />

              <div className="ea-roadmap-grid">
                {AUDIT_ROADMAP_PHASES.map((step) => (
                  <div key={step.phase} className="ea-phase-card">
                    <span className="dd-pill dd-pill--amber">{step.phase}</span>
                    <h3>{step.title}</h3>
                    <div className="ea-phase-goal">{step.goal}</div>
                    <ul className="dd-bullet-list">
                      {step.actions.map((a) => (
                        <li key={a}>
                          <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Chapter 10 */}
            <section id="lessons-faq" className="dd-chapter">
              <div className="dd-eyebrow">
                <BookOpen size={13} aria-hidden="true" />
                <span>Chapter 10 · Lasting Impact &amp; FAQs</span>
              </div>
              <h2 className="dd-h2">
                How one forensic investigation shaped my framework, SaaS, and consulting practice
              </h2>
              <p className="dd-p">
                Executing a 190-page multi-domain diagnostic solo reshaped everything I built
                afterward. It proved that technical SEO cannot be separated from editorial
                epistemology or organizational design. Those lessons directly birthed{" "}
                <Link
                  href="/projects/lionxe-framework"
                  style={{ color: "#93b4ff", textDecoration: "underline" }}
                >
                  LIONXE™
                </Link>
                , guided the single-entity architecture of{" "}
                <Link
                  href="/projects/doitwithai-tools"
                  style={{ color: "#93b4ff", textDecoration: "underline" }}
                >
                  DoItWithAI.tools
                </Link>
                , and established the consulting standard behind my{" "}
                <Link
                  href="/services/lionxe-audit"
                  style={{ color: "#93b4ff", textDecoration: "underline" }}
                >
                  Async Technical &amp; AI SEO Audits
                </Link>
                .
              </p>

              <h3
                style={{
                  fontSize: "1.08rem",
                  fontWeight: 800,
                  color: "#f8fafc",
                  margin: "24px 0 12px",
                }}
              >
                Frequently Asked Questions
              </h3>
              <div className="dd-accordion-stack">
                {AUDIT_FAQS.map((faq, idx) => {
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
                  <h3>Suspect crawl waste, cannibalization, or structural SEO debt?</h3>
                  <p>
                    Commission an async LIONXE™ diagnostic audit—delivered with root-cause
                    evidence, a prioritized 90-day fix roadmap, and a Loom executive walkthrough.
                  </p>
                </div>
                <div className="dd-cta-group">
                  <Link href="/services/lionxe-audit" className="dd-btn-primary">
                    <span>Book a Diagnostic Audit</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                  <Link href="/projects/lionxe-framework" className="dd-btn-ghost">
                    <span>Read LIONXE™ Blueprint</span>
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
