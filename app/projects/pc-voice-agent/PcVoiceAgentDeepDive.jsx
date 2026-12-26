"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cpu,
  Globe,
  Layers,
  Mic,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  PC_VOICE_ASSETS,
  PC_VOICE_TOC,
  PC_VOICE_METRICS,
  TURN_PIPELINE_STAGES,
  OS_SUBSYSTEMS,
  PC_VOICE_HURDLES,
  PC_VOICE_FAQS,
} from "./pcVoiceAgentData";
import "../doitwithai-tools/deepDive.css";
import "./pcVoiceAgentDeepDive.css";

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

export default function PcVoiceAgentDeepDive({ project, prevProject, nextProject }) {
  const [activeId, setActiveId] = useState(PC_VOICE_TOC[0].id);
  const [activeStageId, setActiveStageId] = useState(TURN_PIPELINE_STAGES[0].id);
  const [activeSubId, setActiveSubId] = useState(OS_SUBSYSTEMS[0].id);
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
    const elements = PC_VOICE_TOC.map((c) => document.getElementById(c.id)).filter(Boolean);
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

  const activeStage =
    TURN_PIPELINE_STAGES.find((s) => s.id === activeStageId) || TURN_PIPELINE_STAGES[0];
  const activeSub =
    OS_SUBSYSTEMS.find((s) => s.id === activeSubId) || OS_SUBSYSTEMS[0];

  return (
    <div className="dd-root">
      <div className="dd-shell">
        <div className="dd-back-row">
          <Link href="/projects" className="dd-back-link">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to all 7 projects</span>
          </Link>
          <span className="dd-reading-badge">
            <Clock size={13} aria-hidden="true" />
            <span>9-Chapter Core AI Mega-Project · ~15 min read</span>
          </span>
        </div>

        {/* Hero Banner */}
        <header className="dd-hero">
          <div className="dd-hero-top">
            <div className="dd-pill-row">
              <span className="dd-pill dd-pill--blue">
                Project {project.num} · Core AI Mega-Project
              </span>
              <span className="dd-pill dd-pill--amber">v5.13.0 · 100+ Iterative Versions</span>
              <span className="dd-pill">Electron · Python FastAPI · Local 9B Model</span>
            </div>
          </div>

          <h1 className="dd-hero-title">
            PC Voice Agent (v5.13.0): Engineering a Local-First Windows AI Agent OS on a 9B Model
          </h1>
          <p className="dd-hero-lead">
            My deepest and most demanding AI systems build—iterated across{" "}
            <strong>100+ versions from v0.1 to v5.13.0</strong>, spanning{" "}
            <strong>54,000+ lines of production code</strong> and{" "}
            <strong>1,000+ automated tests</strong>. Engineered from scratch without black-box
            agent frameworks so a quantized <strong>9-billion-parameter local model</strong> (Qwen
            3.5 9B) on an 8 GB consumer GPU delivers 3–5 second warm turns, natural voice and chat
            interaction, 20-page crash-recoverable web research, and receipt-verified Windows OS
            control.
          </p>

          <div className="dd-kpi-grid">
            {PC_VOICE_METRICS.map((m) => (
              <div key={m.label} className="dd-kpi-tile">
                <span className="dd-kpi-val">{m.value}</span>
                <span className="dd-kpi-lbl">{m.label}</span>
              </div>
            ))}
          </div>

          <div className="dd-hero-actions">
            <div className="dd-cta-group">
              <Link href="/contact" className="dd-btn-primary">
                <span>Discuss Local AI Agent Architecture</span>
              </Link>
              <Link href="/projects/personal-pc-control-system" className="dd-btn-ghost">
                <span>Compare With PC Control System (v3.20)</span>
              </Link>
            </div>

            <div className="dd-quick-jumps" aria-label="Quick section jumps">
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("local-9b-orchestration")}
              >
                9B Turn Pipeline
              </button>
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("intent-classifier")}
              >
                Intent Router
              </button>
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("deep-research-engine")}
              >
                20-Page Research
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Sticky Horizontal Chapter Bar */}
        <nav className="dd-mobile-toc" aria-label="Agent OS deep dive navigation">
          {PC_VOICE_TOC.map((ch) => (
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
            <div className="dd-toc-header">Agent OS Chapters</div>
            <ul className="dd-toc-list">
              {PC_VOICE_TOC.map((ch) => (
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
                <span>Chapter 01 · The 9B Local-First Thesis</span>
              </div>
              <h2 className="dd-h2">
                Why forcing a 9B local model to run a real Windows Agent OS taught me more than any
                cloud API wrapper
              </h2>
              <p className="dd-p">
                Wrapping a frontier cloud API in a lightweight script hides every hard systems
                problem in AI engineering. Running an autonomous voice-and-chat desktop Agent OS
                locally on an <strong>Intel Core i7 + AMD RX 580 8 GB</strong> with a{" "}
                <strong>9-billion-parameter quantized model</strong> exposes all of them
                immediately: GPU contention, tool-schema overload, hallucinated desktop actions,
                speech recognition errors, multi-turn memory decay, and mid-research crashes.
              </p>
              <p className="dd-p">
                Instead of reaching for off-the-shelf agent frameworks, I engineered the entire
                system from first principles across five coordinated layers: an Electron desktop
                shell, a custom modular conversation and memory core, a loopback Python FastAPI
                execution service, a responsive React desktop interface, and a Manifest V3 browser
                tab bridge—all verified by over 1,000 automated tests.
              </p>

              <EditorialFigure asset={PC_VOICE_ASSETS.heroWorkspace} priority />

              <div className="dd-callout">
                <span className="dd-callout-label">Clean Separation From Project 03</span>
                <p>
                  <strong>PC Voice Agent (v5.13.0)</strong> is an autonomous local-first desktop
                  AI Agent OS. It is intentionally distinct from{" "}
                  <Link
                    href="/projects/personal-pc-control-system"
                    style={{ color: "#ddd6fe", textDecoration: "underline" }}
                  >
                    Personal PC Control System (v3.20)
                  </Link>
                  , which is a deterministic phone-to-PC remote control bridge with zero LLM loop.
                </p>
              </div>
            </section>

            {/* CHAPTER 2 */}
            <section id="local-9b-orchestration" className="dd-chapter">
              <div className="dd-eyebrow">
                <Cpu size={13} aria-hidden="true" />
                <span>Chapter 02 · Local 9B Orchestration &amp; Latency</span>
              </div>
              <h2 className="dd-h2">
                How a local 9B model hits 3–5 second warm turns on 8 GB VRAM
              </h2>
              <p className="dd-p">
                Out of the box, handing a 9B quantized model dozens of tool schemas and unbounded
                chat history stalls prefill for 20+ seconds and triggers unreliable tool calls.
                Making a compact local model behave like a dependable desktop operating system
                required engineering every stage of the turn pipeline. Step through all 5 stages
                below:
              </p>

              {/* Interactive Widget #1: 9B Turn Pipeline Inspector */}
              <div className="pva-inspector-box">
                <div className="pva-tab-bar" role="tablist" aria-label="9B turn pipeline stages">
                  {TURN_PIPELINE_STAGES.map((stage) => (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={activeStage.id === stage.id}
                      onClick={() => setActiveStageId(stage.id)}
                      className={`pva-tab-btn ${
                        activeStage.id === stage.id ? "pva-tab-btn--active" : ""
                      }`}
                    >
                      {stage.label}
                    </button>
                  ))}
                </div>

                <div className="pva-head-row">
                  <span className="pva-kicker">{activeStage.kicker}</span>
                  <span className="pva-code-pill">{activeStage.badge}</span>
                </div>
                <p className="dd-p" style={{ marginBottom: "14px" }}>
                  {activeStage.summary}
                </p>

                <div className="pva-detail-grid">
                  <div className="pva-detail-tile">
                    <span className="pva-detail-lbl">Engineered Invariants</span>
                    <ul className="dd-bullet-list" style={{ margin: 0 }}>
                      {activeStage.invariants.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                          <span className="pva-detail-val">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pva-detail-tile">
                    <span className="pva-detail-lbl">Latency &amp; Hardware Profile</span>
                    <span className="pva-detail-val">{activeStage.latencyBudget}</span>
                  </div>
                </div>
              </div>
            </section>

            {/* CHAPTER 3 */}
            <section id="intent-classifier" className="dd-chapter">
              <div className="dd-eyebrow">
                <Brain size={13} aria-hidden="true" />
                <span>Chapter 03 · Universal Intent Routing</span>
              </div>
              <h2 className="dd-h2">
                Routing natural, conversational speech into safe desktop actions with zero invented
                targets
              </h2>
              <p className="dd-p">
                People do not speak in rigid command-line syntax—they say{" "}
                <em>&ldquo;Take a screenshot of the revenue tab,&rdquo;</em>{" "}
                <em>&ldquo;Check the status of that open draft,&rdquo;</em> or{" "}
                <em>&ldquo;Don&apos;t close that window, just explain what it says.&rdquo;</em> The
                v5.13.0 Universal Intent Router sits between deterministic fast paths and freeform
                conversation so everyday speech maps cleanly to real desktop state:
              </p>
              <ul className="dd-bullet-list">
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Strict Structured Decision Routing:</strong> Uses deterministic
                    structured-output classification with reasoning overhead disabled to map
                    unseen natural phrasing cleanly into bounded desktop actions or natural chat.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Live Window &amp; Tab Matching:</strong> Every selected target is
                    verified verbatim against currently open browser tabs, notes, and Windows
                    applications—rejecting low-confidence predictions rather than guessing.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Conceptual &amp; Negative Guardrails:</strong> Purely explanatory
                    questions, math, hypotheticals (<em>&ldquo;what if...&rdquo;</em>), and
                    negative instructions (<em>&ldquo;do not...&rdquo;</em>) bypass desktop tools
                    automatically so conversation never accidentally triggers an OS command.
                  </span>
                </li>
              </ul>

              <EditorialFigure asset={PC_VOICE_ASSETS.intentRouting} />
            </section>

            {/* CHAPTER 4 */}
            <section id="conversation-memory" className="dd-chapter">
              <div className="dd-eyebrow">
                <Layers size={13} aria-hidden="true" />
                <span>Chapter 04 · Natural Chat From Scratch &amp; 4-Tier Memory</span>
              </div>
              <h2 className="dd-h2">
                Building natural conversational flow without black-box agent frameworks
              </h2>
              <p className="dd-p">
                Keeping a local 9B model sharp across long multi-turn conversations inside a
                disciplined 4K context window requires deliberate memory architecture. Instead of
                dumping raw transcripts into the prompt, the custom conversation engine coordinates
                four distinct memory tiers from scratch:
              </p>

              <div className="pva-layer-grid">
                <div className="pva-layer-card">
                  <h3 className="pva-layer-title">1. Turn Memory Graph</h3>
                  <span className="pva-layer-meta">Active Focus &amp; Reference Resolution</span>
                  <p className="pva-layer-text">
                    Resolves natural references like <em>&ldquo;it,&rdquo;</em>{" "}
                    <em>&ldquo;that tab,&rdquo;</em> or <em>&ldquo;the draft we just read&rdquo;</em>{" "}
                    against active desktop focus without bloating the prompt with stale history.
                  </p>
                </div>

                <div className="pva-layer-card">
                  <h3 className="pva-layer-title">2. Persistent Work Memory</h3>
                  <span className="pva-layer-meta">Cross-Session Tasks &amp; Notes</span>
                  <p className="pva-layer-text">
                    Tracks active desktop goals, saved browser-page notes, research briefs, and
                    multi-turn follow-ups reliably across application restarts.
                  </p>
                </div>

                <div className="pva-layer-card">
                  <h3 className="pva-layer-title">3. Procedural Skill Memory</h3>
                  <span className="pva-layer-meta">Reusable Verified Routines</span>
                  <p className="pva-layer-text">
                    Stores repeatable multi-step desktop workflows and verified skill contracts so
                    familiar routines execute predictably instead of improvising every time.
                  </p>
                </div>

                <div className="pva-layer-card">
                  <h3 className="pva-layer-title">4. Ranked Archive Retrieval</h3>
                  <span className="pva-layer-meta">Selective Long-Term Recall</span>
                  <p className="pva-layer-text">
                    Indexes prior sessions with explicit relevance ranking and safety filters so
                    older context is recalled only when genuinely useful to the active turn.
                  </p>
                </div>
              </div>
            </section>

            {/* CHAPTER 5 */}
            <section id="deep-research-engine" className="dd-chapter">
              <div className="dd-eyebrow">
                <Globe size={13} aria-hidden="true" />
                <span>Chapter 05 · Autonomous Multi-Wave Deep Web Research</span>
              </div>
              <h2 className="dd-h2">
                20-page crash-recoverable research with claim-by-claim fact auditing
              </h2>
              <p className="dd-p">
                Local 9B models carry far less memorized world knowledge than massive cloud
                models—so autonomous web research had to be engineered for high recall and strict
                factual grounding. Inspired by frontier research patterns such as Stanford STORM
                and claim-level fact verification, the engine runs multi-wave research directly on
                the user&apos;s machine:
              </p>
              <ul className="dd-bullet-list">
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>20-Page Crash-Safe Checkpointing:</strong> Every crawled page and
                    extracted passage checkpoints cleanly to disk so network interruptions or app
                    restarts resume without losing prior research waves.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Negation-Safe Follow-Up Parsing:</strong> Distinguishes user critique (
                    <em>&ldquo;why did you skip that source?&rdquo;</em>) from genuine exclusion
                    filters so follow-up corrections never drop the exact topic the user asked to
                    include.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>False-Premise &amp; Claim-by-Claim Auditing:</strong> Verifies factual
                    claims against extracted source passages before streaming the cited research
                    brief word by word.
                  </span>
                </li>
              </ul>

              <EditorialFigure asset={PC_VOICE_ASSETS.deepResearch} />
            </section>

            {/* CHAPTER 6 */}
            <section id="os-voice-execution" className="dd-chapter">
              <div className="dd-eyebrow">
                <Mic size={13} aria-hidden="true" />
                <span>Chapter 06 · Voice, Windows OS Execution &amp; Human Handoff</span>
              </div>
              <h2 className="dd-h2">Six coordinated OS subsystems under loopback security</h2>
              <p className="dd-p">
                Explore each core subsystem powering real voice interaction, multi-browser control,
                native Windows automation, deep research, durable scheduling, and receipt-verified
                grounding:
              </p>

              {/* Interactive Widget #2: 6-Capability OS Subsystem Explorer */}
              <div className="pva-inspector-box">
                <div className="pva-tab-bar" role="tablist" aria-label="Agent OS subsystems">
                  {OS_SUBSYSTEMS.map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      role="tab"
                      aria-selected={activeSub.id === sub.id}
                      onClick={() => setActiveSubId(sub.id)}
                      className={`pva-tab-btn ${
                        activeSub.id === sub.id ? "pva-tab-btn--active" : ""
                      }`}
                    >
                      {sub.tab}
                    </button>
                  ))}
                </div>

                <div className="pva-head-row">
                  <span className="pva-kicker">{activeSub.heading}</span>
                  <span className="pva-code-pill">{activeSub.files}</span>
                </div>
                <p className="dd-p" style={{ marginBottom: "14px" }}>
                  {activeSub.summary}
                </p>

                <ul className="dd-bullet-list" style={{ margin: 0 }}>
                  {activeSub.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <EditorialFigure asset={PC_VOICE_ASSETS.voiceOsControl} />
            </section>

            {/* CHAPTER 7 */}
            <section id="evolution-documentation" className="dd-chapter">
              <div className="dd-eyebrow">
                <BookOpen size={13} aria-hidden="true" />
                <span>Chapter 07 · 100+ Versions &amp; Research-First Engineering Craft</span>
              </div>
              <h2 className="dd-h2">
                From v0.1 to v5.13.0: documenting every decision, benchmark, and hurdle along the
                way
              </h2>
              <p className="dd-p">
                Building a local-first AI Agent OS solo from scratch wasn&apos;t a single weekend
                sprint—it evolved through <strong>100+ iterative versions</strong> starting from{" "}
                <code>v0.1</code> and <code>v0.2</code> all the way to <code>v5.13.0</code>. Before
                implementing any major subsystem, I researched the underlying failure modes first,
                documented what was built and why, recorded every technical challenge, and locked
                behavior down with <strong>1,000+ automated tests</strong> so lessons compounded
                cleanly into future releases:
              </p>

              <div className="pva-arc-list">
                <div className="pva-arc-row">
                  <span className="pva-arc-ver">Early Prototypes (v0.1 – v0.13)</span>
                  <span className="pva-arc-text">
                    Local model diagnostics, initial voice experiments, audio playback watchdogs,
                    and core desktop chat workspace stability.
                  </span>
                </div>
                <div className="pva-arc-row">
                  <span className="pva-arc-ver">Reliability Foundations (v0.18 – v0.35)</span>
                  <span className="pva-arc-text">
                    Strict qualification gates, buffered voice turn handling, status transparency,
                    and truthful action-receipt verification.
                  </span>
                </div>
                <div className="pva-arc-row">
                  <span className="pva-arc-ver">Autonomous Research Era (v0.62 – v0.98)</span>
                  <span className="pva-arc-text">
                    Multi-wave deep web research engine, 20-page crash-safe checkpointing,
                    claim-by-claim fact auditing, and smooth token streaming.
                  </span>
                </div>
                <div className="pva-arc-row">
                  <span className="pva-arc-ver">Agent OS Architecture (v1.3 – v4.1)</span>
                  <span className="pva-arc-text">
                    Four-tier custom cognitive memory, live Manifest V3 browser tab bridging, and
                    multi-step Windows desktop task orchestration.
                  </span>
                </div>
                <div className="pva-arc-row">
                  <span className="pva-arc-ver">Local 9B Mastery (v5.7 – v5.13.0)</span>
                  <span className="pva-arc-text">
                    Browser-page note capture, 3–5 second warm-turn tuning on consumer 8 GB VRAM,
                    and the Universal Structured-Output Intent Router.
                  </span>
                </div>
              </div>

              <EditorialFigure asset={PC_VOICE_ASSETS.docsDashboard} />

              <div className="dd-callout">
                <span className="dd-callout-label">Why Research-First Documentation Matters</span>
                <p>
                  Treating every release as a documented engineering log—tracking what worked, what
                  broke, and why—created a reusable blueprint for every AI system I build next.
                  Deep-dive architectural breakdowns of individual subsystems (9B latency tuning,
                  crash-safe web research, and receipt grounding) are scheduled as dedicated
                  technical articles in the upcoming blog series.
                </p>
              </div>
            </section>

            {/* CHAPTER 8 */}
            <section id="hurdles-audit" className="dd-chapter">
              <div className="dd-eyebrow">
                <ShieldCheck size={13} aria-hidden="true" />
                <span>Chapter 08 · Hard Engineering Hurdles Solved</span>
              </div>
              <h2 className="dd-h2">The four hardest local AI systems problems solved in production</h2>
              <div className="pva-hurdle-stack">
                {PC_VOICE_HURDLES.map((h) => (
                  <article key={h.title} className="pva-hurdle-card">
                    <h3 className="pva-hurdle-title">
                      <Wrench size={15} aria-hidden="true" />
                      <span>{h.title}</span>
                    </h3>
                    <p className="pva-hurdle-text">
                      <strong>Challenge:</strong> {h.problem}
                    </p>
                    <p className="pva-hurdle-text">
                      <strong>Solution:</strong> {h.solution}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {/* CHAPTER 9 */}
            <section id="faq" className="dd-chapter">
              <div className="dd-eyebrow">
                <Sparkles size={13} aria-hidden="true" />
                <span>Chapter 09 · Architecture FAQ</span>
              </div>
              <h2 className="dd-h2">Frequently asked questions</h2>
              <div className="dd-accordion-stack">
                {PC_VOICE_FAQS.map((item, idx) => {
                  const isOpen = !!openFaqs[idx];
                  return (
                    <div key={item.q} className="dd-accordion-item">
                      <button
                        type="button"
                        className="dd-accordion-trigger"
                        aria-expanded={isOpen}
                        onClick={() => toggleFaq(idx)}
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          size={16}
                          className={`dd-chevron ${isOpen ? "dd-chevron--open" : ""}`}
                          aria-hidden="true"
                        />
                      </button>
                      <div
                        className={`dd-accordion-collapse ${
                          isOpen ? "dd-accordion-collapse--open" : ""
                        }`}
                      >
                        <div className="dd-accordion-inner">
                          <div className="dd-accordion-body">{item.a}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Closing CTA */}
            <section className="dd-closing-cta">
              <h2 className="dd-h2" style={{ marginTop: 0 }}>
                Building serious local-first or production AI agent systems?
              </h2>
              <p className="dd-p" style={{ margin: "0 auto 18px", maxWidth: "60ch" }}>
                From 9B local model orchestration and structured intent routing to crash-recoverable
                research engines and receipt-verified grounding, I architect AI systems built for
                real hardware and real-world edge cases.
              </p>
              <div className="dd-cta-group" style={{ justifyContent: "center" }}>
                <Link href="/contact" className="dd-btn-primary">
                  <span>Start a Technical Conversation</span>
                </Link>
                <Link href="/projects" className="dd-btn-ghost">
                  <span>View All 7 Flagship Projects</span>
                </Link>
              </div>
            </section>

            {/* Prev / Next Navigation */}
            <nav className="work-detail-nav" aria-label="Adjacent projects">
              {prevProject ? (
                <Link href={`/projects/${prevProject.slug}`} className="work-detail-nav-card">
                  <span className="work-detail-nav-dir">← Previous Project</span>
                  <span className="work-detail-nav-title">{prevProject.title}</span>
                </Link>
              ) : (
                <div />
              )}
              {nextProject ? (
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="work-detail-nav-card work-detail-nav-card--next"
                >
                  <span className="work-detail-nav-dir">Next Project →</span>
                  <span className="work-detail-nav-title">{nextProject.title}</span>
                </Link>
              ) : (
                <div />
              )}
            </nav>
          </main>
        </div>
      </div>
    </div>
  );
}
