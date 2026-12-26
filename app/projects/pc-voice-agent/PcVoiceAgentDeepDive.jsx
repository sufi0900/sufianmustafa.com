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
            <span>9-Chapter Core AI Mega-Project · ~16 min read</span>
          </span>
        </div>

        {/* Hero Banner */}
        <header className="dd-hero">
          <div className="dd-hero-top">
            <div className="dd-pill-row">
              <span className="dd-pill dd-pill--blue">
                Project {project.num} · Core AI Mega-Project
              </span>
              <span className="dd-pill dd-pill--amber">v5.13.0 · Local-First Agent OS</span>
              <span className="dd-pill">Electron 41 · Python FastAPI · qwen3.5:9b-q4_K_M</span>
            </div>
          </div>

          <h1 className="dd-hero-title">
            PC Voice Agent (v5.13.0): Engineering a Local-First Windows AI Agent OS on a 9B Model
          </h1>
          <p className="dd-hero-lead">
            My deepest and most challenging AI systems build—spanning{" "}
            <strong>277 production source files (54,686 LOC)</strong>,{" "}
            <strong>82 cognitive core modules</strong>, <strong>1,068 automated tests</strong>, and{" "}
            <strong>415 internal engineering documents</strong>. Engineered from scratch without
            LangChain so a quantized <strong>9-billion-parameter local model</strong> (
            <code>qwen3.5:9b-q4_K_M</code>) on an 8 GB AMD RX 580 delivers 3–5 second warm turns,
            multilingual English/Hinglish/Urdu intent routing, 20-page crash-recoverable web
            research, and receipt-verified Windows OS control.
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
                v5.13 Intent Router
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
                Calling a massive cloud model inside a 200-line Python script hides every hard
                systems problem in AI engineering. Running an autonomous voice-and-chat desktop
                Agent OS locally on an <strong>Intel Core i7 + AMD RX 580 8 GB</strong> with a{" "}
                <strong>9-billion-parameter quantized model</strong> (
                <code>qwen3.5:9b-q4_K_M</code>) exposes all of them immediately: VRAM contention,
                tool-schema overload, hallucinated desktop actions, ASR typos, multi-turn memory
                decay, and mid-research crashes.
              </p>
              <p className="dd-p">
                Instead of reaching for LangChain or hiding behind a cloud API, I built the entire
                stack from scratch across five coordinated layers: Electron 41 + Node CommonJS (
                <code>114</code> files, <code>36,243</code> LOC), an 82-module{" "}
                <code>desktop/conversation-core/</code> cognitive engine, a loopback Python FastAPI
                execution daemon (<code>83</code> files, <code>14,062</code> LOC on{" "}
                <code>127.0.0.1:8776</code>), a 73-file React desktop UI with a built-in 415-doc
                engineering dashboard, and a Manifest V3 browser tab bridge.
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
                How <code>qwen3.5:9b-q4_K_M</code> hits 3–5 second warm turns on 8 GB VRAM
              </h2>
              <p className="dd-p">
                Out of the box, handing a 9B quantized model 40+ tool schemas and unbounded chat
                history stalls prefill for 20+ seconds and triggers wild tool hallucinations. Making
                a 9B model behave like a dependable desktop operating system required engineering
                every stage of the turn pipeline. Step through all 5 stages below:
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
                <span>Chapter 03 · v5.13.0 Universal Multilingual Intent Router</span>
              </div>
              <h2 className="dd-h2">
                Routing unseen English, Hinglish &amp; Urdu-mixed speech with zero invented IDs
              </h2>
              <p className="dd-p">
                Real users don&apos;t speak in rigid CLI syntax—they say{" "}
                <em>&ldquo;revenue tab ka ss le lo&rdquo;</em>,{" "}
                <em>&ldquo;iska status check karo&rdquo;</em>, or{" "}
                <em>&ldquo;don&apos;t close that window, just explain what it means.&rdquo;</em>{" "}
                In <code>v5.13.0</code>, <code>universal-intent-classifier.cjs</code> sits right
                behind deterministic fast paths (<code>clean-tool-bus.cjs</code>) and before
                freeform LLM chat:
              </p>
              <ul className="dd-bullet-list">
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Strict Structured JSON Schema:</strong> Invokes Ollama with{" "}
                    <code>temperature: 0</code>, <code>think: false</code>, and{" "}
                    <code>num_predict: 90</code> to classify into 6 canonical actions (
                    <code>chat</code>, <code>overview</code>, <code>list_tabs</code>,{" "}
                    <code>switch_and_read</code>, <code>capture_screenshot</code>,{" "}
                    <code>switch_only</code>).
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Live Candidate Validation:</strong> Every returned{" "}
                    <code>target_id</code> is verified verbatim against live observed{" "}
                    <code>[B#]</code> (browser), <code>[N#]</code> (Notepad), and <code>[W#]</code>{" "}
                    (Windows) candidates—rejecting any <code>confidence &lt; 0.65</code>.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Conceptual &amp; Negative Guard:</strong>{" "}
                    <code>shouldSkipUniversalClassifier()</code> automatically bypasses pure
                    how-to, math, hypothetical (<em>&ldquo;what if...&rdquo;</em>), and negative (
                    <em>&ldquo;do not...&rdquo;</em>) turns so normal conversation never accidentally
                    fires a desktop tool.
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
                Building natural conversational flow without LangChain or black-box frameworks
              </h2>
              <p className="dd-p">
                To keep a 9B model coherent across long multi-turn sessions inside a strict{" "}
                <code>4,096</code>-token context window, the conversation engine (
                <code>text-session.cjs</code>, <code>context-budget.cjs</code>,{" "}
                <code>context-selection.cjs</code>, <code>response-depth.cjs</code>) manages four
                explicit cognitive memory tiers from scratch:
              </p>

              <div className="pva-layer-grid">
                <div className="pva-layer-card">
                  <h3 className="pva-layer-title">1. Turn Memory Graph</h3>
                  <span className="pva-layer-meta">turn-memory-graph.cjs · local-context-guard.cjs</span>
                  <p className="pva-layer-text">
                    Resolves deictic references (<em>&ldquo;it&rdquo;</em>,{" "}
                    <em>&ldquo;that tab&rdquo;</em>, <em>&ldquo;iska&rdquo;</em>) against active
                    focus and recent turns without bloating the prompt with stale transcript history.
                  </p>
                </div>

                <div className="pva-layer-card">
                  <h3 className="pva-layer-title">2. Persistent Work Memory</h3>
                  <span className="pva-layer-meta">agent/work_memory.py · task_records.py</span>
                  <p className="pva-layer-text">
                    Tracks active desktop goals, saved browser-page notes, task briefs, and
                    multi-turn follow-ups cleanly across app restarts.
                  </p>
                </div>

                <div className="pva-layer-card">
                  <h3 className="pva-layer-title">3. Procedural Skill Memory</h3>
                  <span className="pva-layer-meta">procedural-skill-memory.cjs · atomic-skill-registry.cjs</span>
                  <p className="pva-layer-text">
                    Stores reusable multi-step desktop routines and verified skill contracts so
                    repeated workflows execute deterministically instead of improvising.
                  </p>
                </div>

                <div className="pva-layer-card">
                  <h3 className="pva-layer-title">4. Ranked Archive Retrieval</h3>
                  <span className="pva-layer-meta">archive-index.cjs · archive-ranking.cjs · archive-safety.cjs</span>
                  <p className="pva-layer-text">
                    Indexes prior conversations safely with explicit ranking and safety filters so
                    old context is recalled only when genuinely relevant to the current turn.
                  </p>
                </div>
              </div>
            </section>

            {/* CHAPTER 5 */}
            <section id="deep-research-engine" className="dd-chapter">
              <div className="dd-eyebrow">
                <Globe size={13} aria-hidden="true" />
                <span>Chapter 05 · Frontier Multi-Wave Deep Web Research</span>
              </div>
              <h2 className="dd-h2">
                20-page crash-recoverable research with claim-by-claim passage auditing
              </h2>
              <p className="dd-p">
                Local 9B models have smaller parametric knowledge than frontier cloud models—so
                autonomous web research had to be rock-solid.{" "}
                <code>deep-research-engine.cjs</code> (172 KB) and <code>web-search.cjs</code> (113
                KB) implement a multi-wave research pipeline inspired by Stanford STORM,{" "}
                <code>open_deep_research</code>, MiniCheck/FActScore, and line-numbered passage
                extraction:
              </p>
              <ul className="dd-bullet-list">
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Crash-Recoverable 20-Page <code>manifest.json</code>:</strong> Every
                    crawled page and extracted passage checkpoints to disk so network drops or app
                    restarts resume without losing prior waves.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Negation-Safe Query Parsing:</strong>{" "}
                    <code>stripNegatedClauses()</code> distinguishes user critique (
                    <em>&ldquo;why did you skip X?&rdquo;</em>) from genuine exclusion filters so
                    follow-up corrections never drop the exact entity the user asked to restore.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>False-Premise &amp; Claim-by-Claim Auditor:</strong> Verifies factual
                    claims against line-numbered source passages before streaming the final answer
                    word by word.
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
                Win32 UIA automation, deep research, durable scheduling, and execution grounding:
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
                <span>Chapter 07 · 415 Docs &amp; 1,068 Automated Tests</span>
              </div>
              <h2 className="dd-h2">
                An engineering history built directly into the desktop app (v0.2 → v5.13.0)
              </h2>
              <p className="dd-p">
                Most solo projects lose track of why decisions were made after version 1. PC Voice
                Agent ships with an in-app <strong>Documentation &amp; Project Progress Ledger</strong>{" "}
                (<code>DocumentationPanel.jsx</code>, <code>ProjectProgress.jsx</code>,{" "}
                <code>ProgressChart.jsx</code>) indexing <strong>415 internal documents</strong> (
                <code>276</code> release archive notes, <code>109</code> active plans,{" "}
                <code>12</code> architecture specs, <code>9</code> decision registers, and{" "}
                <code>7</code> research ledgers) alongside <strong>1,068 automated tests</strong>{" "}
                (<code>410</code> Python <code>pytest</code> + <code>658</code> Node tests across{" "}
                <code>379</code> test files):
              </p>

              <div className="pva-arc-list">
                <div className="pva-arc-row">
                  <span className="pva-arc-ver">v0.2 – v0.13</span>
                  <span className="pva-arc-text">
                    Ollama diagnostics, Gemini Live experiments, playback watchdogs, and core chat
                    workspace + browser draft reliability.
                  </span>
                </div>
                <div className="pva-arc-row">
                  <span className="pva-arc-ver">v0.18 – v0.35</span>
                  <span className="pva-arc-text">
                    Foundation F0/F1/F2 qualification gates, buffered voice, status turns, and
                    truthful action-receipt recovery architecture.
                  </span>
                </div>
                <div className="pva-arc-row">
                  <span className="pva-arc-ver">v0.62 – v0.98</span>
                  <span className="pva-arc-text">
                    Frontier multi-wave deep web research engine, claim-by-claim passage auditor,
                    and word-by-word token streaming.
                  </span>
                </div>
                <div className="pva-arc-row">
                  <span className="pva-arc-ver">v1.3 – v4.1</span>
                  <span className="pva-arc-text">
                    Master Vision AgentOS blueprint, 4-tier cognitive memory, personal browser tab
                    bridge, and Windows tasking.
                  </span>
                </div>
                <div className="pva-arc-row">
                  <span className="pva-arc-ver">v5.7 – v5.13</span>
                  <span className="pva-arc-text">
                    Browser-page notes, <code>qwen3.5:9b-q4_K_M</code> 3–5s warm-turn tuning, and
                    the Universal Multilingual Structured-JSON Intent Classifier.
                  </span>
                </div>
              </div>

              <EditorialFigure asset={PC_VOICE_ASSETS.docsDashboard} />
            </section>

            {/* CHAPTER 8 */}
            <section id="hurdles-audit" className="dd-chapter">
              <div className="dd-eyebrow">
                <ShieldCheck size={13} aria-hidden="true" />
                <span>Chapter 08 · Hard Hurdles &amp; Honest Self-Audit</span>
              </div>
              <h2 className="dd-h2">What broke, what got fixed, and what debt is tracked next</h2>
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
                      <strong>Resolution:</strong> {h.solution}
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
                research engines and zero-lie grounding, I build AI systems that survive real-world
                hardware and edge cases.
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
