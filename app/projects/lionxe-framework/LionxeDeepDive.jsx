"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Layers,
  Network,
  RotateCcw,
  Scale,
  ShieldCheck,
  Sliders,
  Sparkles,
} from "lucide-react";
import {
  LIONXE_ASSETS,
  LIONXE_TOC,
  LIONXE_METRICS,
  LIONXE_GATES,
  LIONXE_ANCHOR_SCALE,
  LIONXE_EPISTEMIC_TABS,
  LIONXE_TIERS,
  LIONXE_SIMULATOR_PRESETS,
  LIONXE_OPERATING_MODES,
  LIONXE_SECTORS,
  LIONXE_PROTOTYPE_STACK,
  LIONXE_FAQS,
} from "./lionxeData";
import ProjectAdjacentNav from "../ProjectAdjacentNav";
import "../doitwithai-tools/deepDive.css";
import "./lionxeDeepDive.css";
import "../_architecture/architecture.css";

const ANCHOR_VALUES = [0, 6, 12, 18, 25];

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

function getTierForTotal(total) {
  if (total < 200) return LIONXE_TIERS[0];
  if (total < 300) return LIONXE_TIERS[1];
  if (total < 350) return LIONXE_TIERS[2];
  if (total < 380) return LIONXE_TIERS[3];
  if (total < 400) return LIONXE_TIERS[4];
  return LIONXE_TIERS[5];
}

export default function LionxeDeepDive({ project, prevProject, nextProject }) {
  const [activeId, setActiveId] = useState(LIONXE_TOC[0].id);
  const [activeGateTab, setActiveGateTab] = useState(LIONXE_GATES[0].code);
  const [activeEpistemicTab, setActiveEpistemicTab] = useState(LIONXE_EPISTEMIC_TABS[0].id);
  const [activePresetId, setActivePresetId] = useState(LIONXE_SIMULATOR_PRESETS[0].id);
  const [simScores, setSimScores] = useState(() => ({ ...LIONXE_SIMULATOR_PRESETS[0].scores }));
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
    const elements = LIONXE_TOC.map((c) => document.getElementById(c.id)).filter(Boolean);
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

  const applyPreset = (preset) => {
    setActivePresetId(preset.id);
    setSimScores({ ...preset.scores });
  };

  const setCriterionScore = (critId, val) => {
    setActivePresetId("custom");
    setSimScores((prev) => ({ ...prev, [critId]: val }));
  };

  const resetToBaseline = () => {
    setActivePresetId("baseline");
    const baseline = {};
    LIONXE_GATES.forEach((g) => {
      g.criteria.forEach((c) => {
        baseline[c.id] = 6;
      });
    });
    setSimScores(baseline);
  };

  const simSummary = useMemo(() => {
    const pillarTotals = {};
    const blockingCriteria = [];
    const failingPillars = [];
    let grandTotal = 0;

    LIONXE_GATES.forEach((gate) => {
      let sum = 0;
      gate.criteria.forEach((c) => {
        const v = simScores[c.id] ?? 6;
        sum += v;
        if (v === 0) blockingCriteria.push(c.id);
      });
      pillarTotals[gate.code] = sum;
      grandTotal += sum;
      if (sum < 15) failingPillars.push(gate.code);
    });

    const isDisqualified = blockingCriteria.length > 0 || failingPillars.length > 0;
    const tier = getTierForTotal(grandTotal);

    return {
      pillarTotals,
      grandTotal,
      blockingCriteria,
      failingPillars,
      isDisqualified,
      tier,
    };
  }, [simScores]);

  const currentGate = LIONXE_GATES.find((g) => g.code === activeGateTab) || LIONXE_GATES[0];
  const currentEpistemic =
    LIONXE_EPISTEMIC_TABS.find((t) => t.id === activeEpistemicTab) || LIONXE_EPISTEMIC_TABS[0];
  const currentPreset = LIONXE_SIMULATOR_PRESETS.find((p) => p.id === activePresetId);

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
                href="/projects/lionxe-framework"
                className="arch-mode-link arch-mode-link--active"
                aria-current="page"
              >
                <BookOpen size={13} aria-hidden="true" />
                <span>Deep Dive</span>
              </Link>
              <Link
                href="/projects/lionxe-framework/architecture"
                className="arch-mode-link"
              >
                <Network size={13} aria-hidden="true" />
                <span>Architecture Spec</span>
              </Link>
            </div>
            <span className="dd-reading-badge">
              <Clock size={13} aria-hidden="true" />
              <span>10-Chapter Blueprint &amp; Rubric Deep Dive · ~14 min read</span>
            </span>
          </div>
        </div>

        {/* Hero Banner */}
        <header className="dd-hero">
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
                <span className="dd-pill dd-pill--blue">Project 07 · Proprietary Blueprint</span>
                <span className="dd-pill dd-pill--amber">Rubric v1.0 · 400-Point Scale</span>
                <span className="dd-pill">Interactive Prototype · Active Methodology</span>
              </div>
            </div>
          </div>

          <h1 className="dd-hero-title">{project.title}</h1>
          <p className="dd-hero-lead">
            A documented four-gate, 16-criterion quality and audit standard (pronounced{" "}
            <em>lee-ohn-zay</em>) born directly out of diagnosing an 87-website enterprise network.
            Built to separate compounding digital assets from fragile short-term tactics through
            sequential cascade failure logic, explicit epistemic scoring rules, and strict evidence
            filing laws.
          </p>

          <div className="dd-kpi-grid">
            {LIONXE_METRICS.map((m) => (
              <div key={m.label} className="dd-kpi-tile">
                <span className="dd-kpi-val">{m.value}</span>
                <span className="dd-kpi-lbl">{m.label}</span>
              </div>
            ))}
          </div>

          <div className="dd-hero-actions">
            <div className="dd-cta-group">
              <a
                href="https://lionxe.com"
                target="_blank"
                rel="noopener noreferrer"
                className="dd-btn-primary"
              >
                <span>Explore LIONXE.com</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <Link href="/projects/lionxe-framework/architecture" className="dd-btn-ghost">
                <Network size={15} aria-hidden="true" />
                <span>View Architecture Spec</span>
              </Link>
              <Link href="/services/lionxe-audit" className="dd-btn-ghost">
                <span>Book a LIONXE™ Diagnostic Audit</span>
              </Link>
            </div>

            <div className="dd-quick-jumps" aria-label="Quick section jumps">
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("sixteen-criteria")}
              >
                16-Criterion Matrix
              </button>
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("interactive-simulator")}
              >
                Live Score Simulator
              </button>
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("field-proof")}
              >
                Field Validation
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Sticky Horizontal Chapter Bar */}
        <nav className="dd-mobile-toc" aria-label="Chapter quick navigation">
          {LIONXE_TOC.map((ch) => (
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
          <aside className="dd-toc-rail" aria-label="Blueprint chapters">
            <div className="dd-toc-header">Blueprint Chapters</div>
            <ul className="dd-toc-list">
              {LIONXE_TOC.map((ch) => (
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
                Why standard checklists miss structural failure—and what LIONXE™ solves
              </h2>
              <p className="dd-p">
                Most digital audit tools grade surface symptoms in isolation. A website can score
                91 on PageSpeed, implement clean meta tags, and still be built on a doorway-page
                architecture that guarantees algorithmic collapse. Automated dashboards add up flat
                points without asking whether the foundation beneath those points can survive three
                years of search and market change.
              </p>
              <p className="dd-p">
                <strong>LIONXE™</strong> was engineered to eliminate what I call the{" "}
                <em>&ldquo;80% blueprint&rdquo;</em>—launching digital assets that look polished on
                the surface while resting on fragile, short-term shortcuts. Instead of flat
                checklists, LIONXE™ enforces four sequential quality gates—
                <strong>Long-Term Logic (L)</strong>,{" "}
                <strong>Internal Optimization (IO)</strong>,{" "}
                <strong>Non-Negotiable Integrity (N)</strong>, and{" "}
                <strong>eXceptional Distinction (XE)</strong>—backed by a discrete 400-point rubric
                and automatic cascade disqualification.
              </p>
              <p className="dd-p">
                To be completely transparent about its current stage: LIONXE™ is documented and
                operated today as a <strong>proprietary quality blueprint</strong>, an{" "}
                <strong>interactive web prototype</strong>, and the active diagnostic standard
                behind my client audits and product builds. Full public third-party certification is
                intentionally parked—because credible certification at scale requires specialist
                domain panels, formal right-of-reply legal governance, and institutional funding.
              </p>

              <EditorialFigure asset={LIONXE_ASSETS.platformHero} priority />

              <div className="dd-callout">
                <span className="dd-callout-label">Core Principle</span>
                <p>
                  Surface execution never redeems a broken foundation. LIONXE™ evaluates systems in
                  strict sequence so strong design, speed, or copywriting can never conceal
                  long-term structural fragility or compliance violations.
                </p>
              </div>
            </section>

            {/* Chapter 2 */}
            <section id="origin" className="dd-chapter">
              <div className="dd-eyebrow">
                <span>Chapter 02 · Origin Story</span>
              </div>
              <h2 className="dd-h2">
                Born in the trenches of an 87-site, 226,200-URL enterprise audit
              </h2>
              <p className="dd-p">
                LIONXE™ was not invented in an academic vacuum. It crystallized during a 2–3 month
                forensic investigation of an 87-website, 226,200+ URL US-facing home services
                network (documented in{" "}
                <Link
                  href="/projects/enterprise-87-site-audit"
                  style={{ color: "#93b4ff", textDecoration: "underline" }}
                >
                  Project 06: 87-Site Enterprise SEO Audit
                </Link>
                ). Across that network, teams were spending months tweaking keyword density,
                running AI-detection paraphrasers, and swapping city names across identical
                templates—treating surface symptoms while the underlying multi-site model was
                structurally cannibalizing itself.
              </p>
              <p className="dd-p">
                While writing that 190-page diagnostic report, I realized I was applying the same
                four mental tests to every layer of the organization: Is the core model built to
                compound or collapse? Are internal execution layers genuinely complete? Are claims
                and practices compliant without manipulation? And is there any defensible
                distinction beyond commodity templates?
              </p>
              <p className="dd-p">
                Writing those mental tests down turned instinct into a formal system. The framework
                began as a compact 100-point four-gate sketch and matured through iterative field
                testing into <strong>LIONXE™ Rubric v1.0</strong>—a complete 16-criterion, 400-point
                evaluation architecture with explicit epistemic rules and evidence-filing laws.
              </p>
            </section>

            {/* Chapter 3 */}
            <section id="four-gates" className="dd-chapter">
              <div className="dd-eyebrow">
                <ShieldCheck size={13} aria-hidden="true" />
                <span>Chapter 03 · The Four Sequential Gates</span>
              </div>
              <h2 className="dd-h2">
                Four governing laws and strict sequential cascade failure logic
              </h2>
              <p className="dd-p">
                Every LIONXE™ gate is governed by an explicit law and assessed at a defined
                altitude. While full audits score all four pillars for completeness of the written
                record, passage is strictly sequential: failing an upstream foundation gate triggers
                immediate cascade disqualification.
              </p>

              <div className="lx-gate-grid">
                {LIONXE_GATES.map((gate) => (
                  <div key={gate.code} className="lx-gate-card">
                    <div className="lx-gate-head">
                      <span className="lx-gate-code">Gate {gate.code}</span>
                      <span className="lx-gate-law">{gate.law}</span>
                    </div>
                    <h3>{gate.name}</h3>
                    <div className="lx-gate-alt">{gate.altitude}</div>
                    <p>{gate.description}</p>
                  </div>
                ))}
              </div>

              <div className="lx-visual-pair">
                <EditorialFigure asset={LIONXE_ASSETS.gate1} />
                <EditorialFigure asset={LIONXE_ASSETS.gate2} />
              </div>

              <div className="lx-visual-pair">
                <EditorialFigure asset={LIONXE_ASSETS.gate3} />
                <EditorialFigure asset={LIONXE_ASSETS.gate4} />
              </div>
            </section>

            {/* Chapter 4 */}
            <section id="sixteen-criteria" className="dd-chapter">
              <div className="dd-eyebrow">
                <Layers size={13} aria-hidden="true" />
                <span>Chapter 04 · 16-Criterion Matrix &amp; Anchor Scale</span>
              </div>
              <h2 className="dd-h2">
                16 defined criteria scored on a discrete 5-point anchor scale
              </h2>
              <p className="dd-p">
                Rubric v1.0 breaks each of the four gates into four non-overlapping criteria—16
                criteria in total, each worth up to 25 points for a maximum total of{" "}
                <strong>400 points</strong>. Rather than allowing arbitrary subjective scores like
                14 or 19, every criterion must be assigned one of five discrete anchors:{" "}
                <strong>0, 6, 12, 18, or 25</strong>.
              </p>

              {/* Interactive 4-Pillar Criteria Explorer */}
              <div className="dd-tabs-wrap">
                <div className="dd-tab-bar" role="tablist" aria-label="LIONXE rubric pillars">
                  {LIONXE_GATES.map((g) => (
                    <button
                      key={g.code}
                      type="button"
                      role="tab"
                      aria-selected={activeGateTab === g.code}
                      onClick={() => setActiveGateTab(g.code)}
                      className={`dd-tab-btn ${
                        activeGateTab === g.code ? "dd-tab-btn--active" : ""
                      }`}
                    >
                      {g.code} · {g.name}
                    </button>
                  ))}
                </div>

                <div className="dd-tab-panel" role="tabpanel">
                  <h3>
                    Gate {currentGate.code}: {currentGate.name} — {currentGate.law}
                  </h3>
                  <p className="dd-tab-summary">{currentGate.description}</p>
                  <ul className="dd-bullet-list">
                    {currentGate.criteria.map((c) => (
                      <li key={c.id}>
                        <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                        <span>
                          <strong>
                            {c.id} · {c.name}:
                          </strong>{" "}
                          {c.question}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 5-Point Anchor Scale */}
              <div className="lx-scale-grid">
                {LIONXE_ANCHOR_SCALE.map((item) => (
                  <div key={item.score} className="lx-scale-card">
                    <span className={`lx-scale-score lx-tone--${item.tone}`}>{item.score}</span>
                    <span className="lx-scale-label">{item.label}</span>
                    <p className="lx-scale-desc">{item.definition}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Chapter 5 */}
            <section id="epistemology" className="dd-chapter">
              <div className="dd-eyebrow">
                <Scale size={13} aria-hidden="true" />
                <span>Chapter 05 · Epistemic Rigor &amp; Filing Laws</span>
              </div>
              <h2 className="dd-h2">
                Three principles, five scoring rules, and four evidence-filing laws
              </h2>
              <p className="dd-p">
                What separates a repeatable diagnostic doctrine from an opinionated blog post is
                epistemic discipline. In most informal audits, a single flaw gets double-counted
                across multiple sections, missing public data is unfairly punished as a zero, and
                real strengths are ignored once the auditor decides a site is weak. LIONXE™
                eliminates those biases through formal principles, scoring rules, and filing laws.
              </p>

              <div className="dd-tabs-wrap">
                <div className="dd-tab-bar" role="tablist" aria-label="Epistemic framework rules">
                  {LIONXE_EPISTEMIC_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeEpistemicTab === tab.id}
                      onClick={() => setActiveEpistemicTab(tab.id)}
                      className={`dd-tab-btn ${
                        activeEpistemicTab === tab.id ? "dd-tab-btn--active" : ""
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="dd-tab-panel" role="tabpanel">
                  <h3>{currentEpistemic.headline}</h3>
                  <p className="dd-tab-summary">{currentEpistemic.summary}</p>
                  <ul className="dd-bullet-list">
                    {currentEpistemic.items.map((item) => (
                      <li key={item.title}>
                        <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                        <span>
                          <strong>{item.title}:</strong> {item.body}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Chapter 6: Live Interactive Score Simulator */}
            <section id="interactive-simulator" className="dd-chapter">
              <div className="dd-eyebrow">
                <Sliders size={13} aria-hidden="true" />
                <span>Chapter 06 · Interactive Score &amp; Disqualification Lab</span>
              </div>
              <h2 className="dd-h2">
                Test the 400-point rubric and cascade disqualification logic live
              </h2>
              <p className="dd-p">
                Select one of the field scenarios below or click any criterion&apos;s discrete
                anchor (<code>0 / 6 / 12 / 18 / 25</code>) to see how LIONXE™ computes pillar
                totals, enforces automatic disqualification (any <code>0</code> score or any pillar
                below <code>15/100</code>), and assigns outcome tiers in real time.
              </p>

              <div className="lx-sim-shell">
                <div className="lx-sim-presets">
                  {LIONXE_SIMULATOR_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset)}
                      className={`lx-preset-btn ${
                        activePresetId === preset.id ? "lx-preset-btn--active" : ""
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                  <button type="button" onClick={resetToBaseline} className="lx-preset-btn">
                    <RotateCcw
                      size={12}
                      style={{ display: "inline", marginRight: "5px", verticalAlign: "-1px" }}
                      aria-hidden="true"
                    />
                    Neutral 96/400 Baseline
                  </button>
                </div>

                <div className="lx-sim-summary">
                  <div className="lx-sim-total">
                    <span className="lx-sim-num">{simSummary.grandTotal}</span>
                    <span className="lx-sim-max">/ 400</span>
                  </div>

                  <div className="lx-sim-verdict">
                    {simSummary.isDisqualified ? (
                      <span className="lx-verdict-badge lx-verdict-badge--dq">
                        <AlertTriangle size={13} aria-hidden="true" />
                        <span>
                          Disqualified ({simSummary.blockingCriteria.length} zero
                          {simSummary.blockingCriteria.length === 1 ? "" : "s"}
                          {simSummary.failingPillars.length > 0
                            ? ` · Pillar < 15: ${simSummary.failingPillars.join(", ")}`
                            : ""}
                          )
                        </span>
                      </span>
                    ) : (
                      <span className="lx-verdict-badge lx-verdict-badge--ok">
                        <CheckCircle2 size={13} aria-hidden="true" />
                        <span>No Blocking Failures</span>
                      </span>
                    )}
                    <span className={`lx-verdict-badge lx-tone--${simSummary.tier.tone}`}>
                      {simSummary.tier.level} ({simSummary.tier.range})
                    </span>
                  </div>
                </div>

                <p className="lx-sim-note">
                  {currentPreset
                    ? currentPreset.note
                    : activePresetId === "baseline"
                    ? "Neutral No-Evidence Baseline (16 × 6 = 96/400): every criterion starts at 6 when no evidence exists—zero blocking failures, transparently capped until verified."
                    : "Custom simulation active: toggle any criterion to 0 (or drop a pillar below 15/100) to observe immediate cascade disqualification."}
                </p>

                <div className="lx-sim-pillars">
                  {LIONXE_GATES.map((gate) => {
                    const pTotal = simSummary.pillarTotals[gate.code];
                    return (
                      <div key={gate.code} className="lx-sim-pillar-card">
                        <div className="lx-sim-pillar-head">
                          <span className="lx-sim-pillar-title">
                            {gate.code} · {gate.name}
                          </span>
                          <span
                            className={`lx-sim-pillar-score ${
                              pTotal < 15 ? "lx-tone--fail" : ""
                            }`}
                          >
                            {pTotal} / 100
                          </span>
                        </div>
                        {gate.criteria.map((c) => {
                          const cur = simScores[c.id] ?? 6;
                          return (
                            <div key={c.id} className="lx-sim-row">
                              <span className="lx-sim-crit">
                                {c.id} · {c.name}
                              </span>
                              <div className="lx-anchor-btns" role="group" aria-label={c.name}>
                                {ANCHOR_VALUES.map((val) => (
                                  <button
                                    key={val}
                                    type="button"
                                    onClick={() => setCriterionScore(c.id, val)}
                                    className={`lx-anchor-btn ${
                                      cur === val ? `lx-anchor-btn--active-${val}` : ""
                                    }`}
                                  >
                                    {val}
                                  </button>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>

                <div className="lx-tier-grid">
                  {LIONXE_TIERS.map((t) => (
                    <div key={t.level} className="lx-tier-card">
                      <span className="lx-tier-name">{t.level}</span>
                      <span className={`lx-tier-range lx-tone--${t.tone}`}>{t.range}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Chapter 7 */}
            <section id="field-proof" className="dd-chapter">
              <div className="dd-eyebrow">
                <span>Chapter 07 · Anonymized Field Validation</span>
              </div>
              <h2 className="dd-h2">
                Stress-testing the rubric against real-world multi-site and public-data audits
              </h2>
              <p className="dd-p">
                A framework only earns credibility when it survives messy real-world evidence.
                Rubric v1.0 was stress-tested across two full anonymized evaluations alongside live
                product construction:
              </p>

              <div className="dd-compare-grid">
                <div className="dd-compare-card">
                  <span className="dd-compare-badge">Anonymized Case Study 01 · 72 / 400</span>
                  <h3>Multi-Site Doorway Agency Network</h3>
                  <ul className="dd-bullet-list">
                    <li>
                      <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                      <span>
                        <strong>Pillar Totals:</strong> L: 6/100 · IO: 24/100 · N: 18/100 · XE:
                        24/100 (Does Not Pass, cascade failure at Gate 1).
                      </span>
                    </li>
                    <li>
                      <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                      <span>
                        <strong>Root-Cause Signal:</strong> Hundreds of location-swapped microsites,
                        live placeholder text on published URLs, 20–28× keyword stuffing, and zero
                        contingency plan for algorithmic penalties.
                      </span>
                    </li>
                    <li>
                      <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                      <span>
                        <strong>Violation Homing in Action:</strong> Unverified experience counters
                        and deceptive multi-site SERP duplication were isolated strictly in Pillar N
                        without muddying execution diagnostics.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="dd-compare-card dd-compare-card--after">
                  <span className="dd-compare-badge">
                    Anonymized Public-Data Test · 60 / 400
                  </span>
                  <h3>15-Year Local Service Domain Assessment</h3>
                  <ul className="dd-bullet-list">
                    <li>
                      <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                      <span>
                        <strong>Reproducible Free Evidence:</strong> Scored strictly from public
                        tools (PageSpeed Insights, Wayback Machine, Moz, Semrush, Google Maps) so
                        any independent reader can verify every figure.
                      </span>
                    </li>
                    <li>
                      <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                      <span>
                        <strong>Domain Purity Verified:</strong> Genuine load speed (91 desktop /
                        89 mobile) was credited fairly inside IO1 while ~100 body-identical location
                        pages, 0% branded search after 15 years, and unverified customer-count
                        claims drove the failing verdict.
                      </span>
                    </li>
                    <li>
                      <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                      <span>
                        <strong>Pillar Totals:</strong> L: 12/100 · IO: 30/100 · N: 6/100 · XE:
                        12/100 (Does Not Pass).
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <p className="dd-p">
                On the constructive side, LIONXE™ runs continuously in{" "}
                <strong>Architect Mode</strong> inside{" "}
                <Link
                  href="/projects/doitwithai-tools"
                  style={{ color: "#93b4ff", textDecoration: "underline" }}
                >
                  DoItWithAI.tools
                </Link>
                —driving the pivot away from scattered blogging toward one cohesive AI SEO entity,
                investing in 109 durable browser utilities instead of thin volume posts, and
                enforcing strict white-hat technical and off-page standards.
              </p>
            </section>

            {/* Chapter 8 */}
            <section id="three-modes" className="dd-chapter">
              <div className="dd-eyebrow">
                <span>Chapter 08 · Operating Modes &amp; Sector Lenses</span>
              </div>
              <h2 className="dd-h2">
                Three operational modes and six universal sector lenses
              </h2>
              <p className="dd-p">
                Because LIONXE™ evaluates underlying structural laws rather than tool-specific
                checklists, the same four gates operate across three modes—Audit, Architect, and
                Lens—and translate cleanly across six distinct sectors.
              </p>

              <div className="dd-pillar-grid">
                {LIONXE_OPERATING_MODES.map((m) => (
                  <div key={m.name} className="dd-pillar-card">
                    <span className="dd-pill dd-pill--blue">{m.num}</span>
                    <h3>{m.name}</h3>
                    <p
                      style={{
                        fontSize: "0.86rem",
                        lineHeight: 1.6,
                        color: "#cbd5e1",
                        margin: 0,
                      }}
                    >
                      {m.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="dd-disciplines-grid" style={{ marginTop: "16px" }}>
                {LIONXE_SECTORS.map((s) => (
                  <div key={s.name} className="dd-discipline-card">
                    <h3>{s.name}</h3>
                    <p>{s.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Chapter 9 */}
            <section id="prototype-architecture" className="dd-chapter">
              <div className="dd-eyebrow">
                <span>Chapter 09 · Interactive Prototype Platform</span>
              </div>
              <h2 className="dd-h2">
                Engineering the Next.js prototype platform—and why public certification is parked
              </h2>
              <p className="dd-p">
                Rather than leaving LIONXE™ inside a static slide deck, I built an interactive
                Next.js + TypeScript + Sanity CMS prototype application to publish the doctrine,
                visualize diagnostic patterns, and test live 400-point rubric simulation in the
                browser.
              </p>

              <div className="dd-pillar-grid">
                {LIONXE_PROTOTYPE_STACK.map((item) => (
                  <div key={item.layer} className="dd-pillar-card">
                    <h3>{item.layer}</h3>
                    <p
                      style={{
                        fontSize: "0.86rem",
                        lineHeight: 1.6,
                        color: "#cbd5e1",
                        margin: 0,
                      }}
                    >
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="dd-callout">
                <span className="dd-callout-label">Deliberate Founder Governance</span>
                <p>
                  Turning an audit prototype into a public third-party certification bureau is not a
                  solo side-project decision—publishing named failing scores at scale demands
                  independent domain experts, timestamped evidence archiving, formal right-of-reply
                  legal processes, and dedicated funding. Keeping LIONXE™ focused as a documented
                  blueprint and active consulting methodology protects both quality and focus while
                  primary products scale.
                </p>
              </div>
            </section>

            {/* Chapter 10 */}
            <section id="horizon-faq" className="dd-chapter">
              <div className="dd-eyebrow">
                <BookOpen size={13} aria-hidden="true" />
                <span>Chapter 10 · Platform Synergy &amp; FAQs</span>
              </div>
              <h2 className="dd-h2">
                Feeding real client diagnostics and the upcoming Content Authority &amp; Proof OS
              </h2>
              <p className="dd-p">
                Even while public certification remains parked, LIONXE™ compounds across everything
                I build. It structures my{" "}
                <Link
                  href="/services/lionxe-audit"
                  style={{ color: "#93b4ff", textDecoration: "underline" }}
                >
                  Async Technical &amp; AI SEO Audits
                </Link>
                , guides architectural decisions across every product in my portfolio, and supplies
                the core epistemic principles—the No-Evidence Rule, Evidence Ceiling, and Domain
                Purity—shaping{" "}
                <strong>the upcoming Content Authority &amp; Proof OS evolution</strong>.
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
                {LIONXE_FAQS.map((faq, idx) => {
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
                  <h3>Want a LIONXE™ 4-Gate diagnostic on your website or SaaS?</h3>
                  <p>
                    Explore the full blueprint on lionxe.com, or commission an async technical and
                    AI SEO audit delivered with a prioritized 90-day fix roadmap and Loom
                    walkthrough.
                  </p>
                </div>
                <div className="dd-cta-group">
                  <a
                    href="https://lionxe.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dd-btn-primary"
                  >
                    <span>Visit LIONXE.com</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <Link href="/services/lionxe-audit" className="dd-btn-ghost">
                    <span>Request Audit Quote</span>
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
