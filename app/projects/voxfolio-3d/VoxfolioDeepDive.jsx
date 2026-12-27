"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Box,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cpu,
  Database,
  FileText,
  GitBranch,
  Layers,
  Mic,
  Network,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  VOXFOLIO_ASSETS,
  VOXFOLIO_TOC,
  VOXFOLIO_METRICS,
  VOXFOLIO_VOICE_SCENARIOS,
  VOXFOLIO_GATEWAY_PROVIDERS,
  VOXFOLIO_SCENE_FAMILIES,
  VOXFOLIO_GUARDRAILS,
  VOXFOLIO_HURDLES,
  VOXFOLIO_FAQS,
} from "./voxfolioData";
import ProjectAdjacentNav from "../ProjectAdjacentNav";
import "../doitwithai-tools/deepDive.css";
import "./voxfolioDeepDive.css";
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

export default function VoxfolioDeepDive({ project, prevProject, nextProject }) {
  const [activeId, setActiveId] = useState(VOXFOLIO_TOC[0].id);
  const [activeScenarioId, setActiveScenarioId] = useState(VOXFOLIO_VOICE_SCENARIOS[0].id);
  const [activeSceneId, setActiveSceneId] = useState(VOXFOLIO_SCENE_FAMILIES[0].id);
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
    const elements = VOXFOLIO_TOC.map((c) => document.getElementById(c.id)).filter(Boolean);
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

  const activeScenario =
    VOXFOLIO_VOICE_SCENARIOS.find((s) => s.id === activeScenarioId) ||
    VOXFOLIO_VOICE_SCENARIOS[0];

  const activeScene =
    VOXFOLIO_SCENE_FAMILIES.find((s) => s.id === activeSceneId) ||
    VOXFOLIO_SCENE_FAMILIES[0];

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
                href="/projects/voxfolio-3d"
                className="arch-mode-link arch-mode-link--active"
                aria-current="page"
              >
                <BookOpen size={13} aria-hidden="true" />
                <span>Deep Dive</span>
              </Link>
              <Link
                href="/projects/voxfolio-3d/architecture"
                className="arch-mode-link"
              >
                <Network size={13} aria-hidden="true" />
                <span>Architecture Spec</span>
              </Link>
            </div>
            <span className="dd-reading-badge">
              <Clock size={13} aria-hidden="true" />
              <span>10-Chapter Architecture Build Log · ~14 min read</span>
            </span>
          </div>
        </div>

        {/* Hero Banner */}
        <header className="dd-hero">
          <div className="dd-hero-top">
            <div className="dd-brand-lockup">
              <img
                src={VOXFOLIO_ASSETS.logo.src}
                alt={VOXFOLIO_ASSETS.logo.alt}
                width={44}
                height={44}
                className="dd-logo-img"
              />
              <div className="dd-pill-row">
              <span className="dd-pill dd-pill--amber">Project {project.num} · Applied AI Build</span>
              <span className="dd-pill dd-pill--blue">v26 · AssemblyAI Hackathon</span>
              <span className="dd-pill">Next.js 15 · React Three Fiber · Supabase</span>
            </div>
            </div>
          </div>

          <h1 className="dd-hero-title">
            Voxfolio 3D: Voice-Directed 3D Portfolio Builder
          </h1>
          <p className="dd-hero-lead">
            &ldquo;Build your story. Speak it into shape.&rdquo; Originally created as my first
            standalone AI build for the AssemblyAI Voice Agent Hackathon on lablab.ai—and iterated
            across 27+ releases into a 193-file Next.js 15, React Three Fiber, and Supabase
            studio with a unified Zod command bus, 35 allowlisted voice tools, immutable
            publication snapshots, and an evidence-grounded visitor voice agent.
          </p>

          <div className="dd-kpi-grid">
            {VOXFOLIO_METRICS.map((m) => (
              <div key={m.label} className="dd-kpi-tile">
                <span className="dd-kpi-val">{m.value}</span>
                <span className="dd-kpi-lbl">{m.label}</span>
              </div>
            ))}
          </div>

          <div className="dd-hero-actions">
            <div className="dd-cta-group">
              <a
                href="https://github.com/sufi0900/voice-directed-3d-portfolio-builder"
                target="_blank"
                rel="noopener noreferrer"
                className="dd-btn-primary"
              >
                <span>Inspect Repository on GitHub</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <Link href="/projects/voxfolio-3d/architecture" className="dd-btn-ghost">
                <Network size={15} aria-hidden="true" />
                <span>View Architecture Spec</span>
              </Link>
              <Link href="/contact" className="dd-btn-ghost">
                <span>Discuss AI Voice Architecture</span>
              </Link>
            </div>

            <div className="dd-quick-jumps" aria-label="Quick section jumps">
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("command-pipeline")}
              >
                Zod Command Trace
              </button>
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("3d-scenes")}
              >
                4 + 1 Scene Families
              </button>
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("join-the-vox")}
              >
                Join the Vox
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Sticky Horizontal Chapter Bar */}
        <nav className="dd-mobile-toc" aria-label="Build log quick navigation">
          {VOXFOLIO_TOC.map((ch) => (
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
          <aside className="dd-toc-rail" aria-label="Build log chapters">
            <div className="dd-toc-header">Build Log Chapters</div>
            <ul className="dd-toc-list">
              {VOXFOLIO_TOC.map((ch) => (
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
            {/* CHAPTER 1 */}
            <section id="overview" className="dd-chapter">
              <div className="dd-eyebrow">
                <Sparkles size={13} aria-hidden="true" />
                <span>Chapter 01 · Origin &amp; Product Philosophy</span>
              </div>
              <h2 className="dd-h2">
                Why portfolios decay—and why voice needed a real state engine
              </h2>
              <p className="dd-p">
                Most technical portfolios suffer from the same lifecycle failure: you spend a
                weekend hand-coding a site, ship it once, and then let it go stale because updating
                case studies, adjusting 3D visuals, and tailoring your story for a specific role or
                grant feels like another full-time project. Drag-and-drop builders trade code
                friction for click-fatigue—and assume every user wants to wire layouts by hand.
              </p>
              <p className="dd-p">
                Voxfolio started as my first standalone AI systems project for the{" "}
                <strong>AssemblyAI Voice Agent Hackathon</strong> on lablab.ai, built to test a
                clear thesis: what if you could speak your background, projects, and visual
                direction out loud, watch a real React Three Fiber 3D portfolio assemble live, and
                keep refining it in a bounded Studio without sacrificing determinism or safety?
              </p>

              <EditorialFigure asset={VOXFOLIO_ASSETS.heroStudio} priority />

              <div className="dd-callout">
                <span className="dd-callout-label">First-Class Voice, Never a Bolt-On</span>
                <p>
                  Rather than strapping a chatbot onto a finished website, every editing modality
                  in Voxfolio—manual UI controls, text chat, AssemblyAI voice tools, and private
                  API actions—executes the exact same typed, schema-validated, undoable command bus.
                </p>
              </div>
            </section>

            {/* CHAPTER 2 */}
            <section id="command-pipeline" className="dd-chapter">
              <div className="dd-eyebrow">
                <Cpu size={13} aria-hidden="true" />
                <span>Chapter 02 · Core Architecture</span>
              </div>
              <h2 className="dd-h2">One Zod discriminated-union command bus for every input</h2>
              <p className="dd-p">
                The biggest trap in AI-assisted builders is letting a language model mutate React
                state, DOM nodes, or Three.js scene graphs directly. One malformed payload breaks
                the canvas, corrupts saved JSON, or silently overwrites user copy.
              </p>
              <p className="dd-p">
                In Voxfolio, <code>src/domain/commands.ts</code> defines a strict{" "}
                <code>siteCommandSchema</code> built with Zod 4&apos;s{" "}
                <code>discriminatedUnion(&quot;type&quot;, [...])</code> covering 50+ atomic
                mutations across identity, design tokens, 3D scene presets, skills, experience,
                education, case studies, media assets, TipTap blog blocks, and opportunity variants.
                No input channel can bypass this gate. Every valid command produces a versioned{" "}
                <code>SiteDocument</code>, a human-readable <code>CommandReceipt</code>, and an
                immutable revision entry that supports instant undo.
              </p>

              <EditorialFigure asset={VOXFOLIO_ASSETS.commandBus} />

              <div className="vf-sim-box">
                <div className="dd-eyebrow" style={{ marginBottom: "8px" }}>
                  <Mic size={13} aria-hidden="true" />
                  <span>Interactive Trace · Voice Command Pipeline</span>
                </div>
                <p className="dd-p" style={{ marginBottom: "14px", fontSize: "0.88rem" }}>
                  Select a spoken instruction below to inspect how Voxfolio routes it through
                  allowlisted voice tools, Zod validation, and two-turn confirmation gates before
                  touching live state:
                </p>

                <div className="vf-tab-bar" role="tablist" aria-label="Voice command scenarios">
                  {VOXFOLIO_VOICE_SCENARIOS.map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      role="tab"
                      aria-selected={activeScenarioId === sc.id}
                      onClick={() => setActiveScenarioId(sc.id)}
                      className={`vf-tab-btn ${
                        activeScenarioId === sc.id ? "vf-tab-btn--active" : ""
                      }`}
                    >
                      {sc.label}
                    </button>
                  ))}
                </div>

                <div className="vf-utterance">
                  <span className="vf-utterance-lbl">
                    <Mic size={13} aria-hidden="true" />
                    Spoken Owner Request
                  </span>
                  <p className="vf-utterance-text">&ldquo;{activeScenario.utterance}&rdquo;</p>
                </div>

                <div className="vf-pipeline-grid">
                  <div className="vf-pipeline-tile">
                    <span className="vf-pipeline-kicker">Allowlisted Voice Tool</span>
                    <span className="vf-pipeline-code">{activeScenario.toolCall}</span>
                  </div>
                  <div className="vf-pipeline-tile">
                    <span className="vf-pipeline-kicker">Typed Command / RPC</span>
                    <span className="vf-pipeline-code">{activeScenario.commandType}</span>
                  </div>
                  <div className="vf-pipeline-tile">
                    <span className="vf-pipeline-kicker">Safety Gate</span>
                    <span className="vf-pipeline-val">
                      {activeScenario.guardrail} · {activeScenario.guardrailStatus}
                    </span>
                  </div>
                </div>

                <div className="vf-sim-detail">
                  <p>
                    <strong>How it enforces safety:</strong> {activeScenario.explanation}
                  </p>
                  <p>
                    <strong>State outcome:</strong> {activeScenario.result}
                  </p>
                </div>
              </div>
            </section>

            {/* CHAPTER 3 */}
            <section id="voice-architecture" className="dd-chapter">
              <div className="dd-eyebrow">
                <Mic size={13} aria-hidden="true" />
                <span>Chapter 03 · Real-Time Speech Engine</span>
              </div>
              <h2 className="dd-h2">24 kHz PCM AudioWorklet streaming &amp; 35 allowlisted tools</h2>
              <p className="dd-p">
                Real-time voice feels broken the moment latency spikes, audio clips during 3D
                rendering, or a provider key leaks into client bundles. Voxfolio separates session
                authentication from audio streaming:
              </p>
              <ul className="dd-bullet-list">
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Single-use ephemeral tokens:</strong> Authenticated clients call{" "}
                    <code>/api/assemblyai/token</code> or{" "}
                    <code>/api/assemblyai/onboarding-token</code> to mint a short-lived AssemblyAI
                    Voice Agent token. The API key never leaves the Next.js server.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Off-main-thread 24 kHz PCM capture:</strong>{" "}
                    <code>src/features/voice/use-assemblyai-agent.ts</code> streams raw 24 kHz PCM
                    over WebSocket via an <code>AudioWorkletNode</code>, keeping microphone capture
                    and synthesized speech playback smooth alongside live WebGL frames.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Clean session termination:</strong> On close, the client explicitly
                    sends <code>session.end</code> (avoiding billable idle resume grace periods)
                    and calls <code>/api/assemblyai/session/[sessionId]</code> to soft-delete the
                    provider session.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>27 Studio tools + 8 onboarding tools:</strong> Defined in{" "}
                    <code>src/features/voice/voice-tools.ts</code>, covering synchronized
                    navigation (<code>navigate_to</code>), structured case-study editing, TipTap
                    block authoring, 3D scene styling, skill focusing, and two-step{" "}
                    <code>review_*</code>/<code>confirm_*</code> publication and replacement flows.
                  </span>
                </li>
              </ul>
              <p className="dd-p">
                Crucially, text and keyboard input reach the exact same guided onboarding and
                Studio outcomes as voice—nobody is ever forced to use a microphone to build or edit
                their portfolio.
              </p>
            </section>

            {/* CHAPTER 4 */}
            <section id="ai-gateway" className="dd-chapter">
              <div className="dd-eyebrow">
                <Layers size={13} aria-hidden="true" />
                <span>Chapter 04 · Resilient Inference Layer</span>
              </div>
              <h2 className="dd-h2">Multi-provider AI gateway with strict 20-second deadline</h2>
              <p className="dd-p">
                Hackathon demos and production AI apps both fail when they hard-wire a single LLM
                endpoint. Voxfolio&apos;s server-side gateway (
                <code>src/lib/agent-provider.ts</code>) wraps every structured planning, copy
                polish, and blog-drafting request in an ordered four-provider failover chain with a
                hard <strong>20-second total budget</strong> (capped at <strong>≤ 8 seconds</strong>{" "}
                per provider), automatic Markdown fence stripping, strict Zod validation, and zero
                PII or API-key logging on failures.
              </p>

              <div className="vf-cascade-grid">
                {VOXFOLIO_GATEWAY_PROVIDERS.map((p) => (
                  <div key={p.order} className="vf-cascade-card">
                    <div className="vf-cascade-head">
                      <span className="vf-cascade-order">
                        Hop {p.order} · {p.role}
                      </span>
                      <span className="vf-cascade-budget">{p.budget}</span>
                    </div>
                    <h3 className="vf-cascade-title">{p.name}</h3>
                    <p className="vf-cascade-text">{p.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* CHAPTER 5 */}
            <section id="3d-scenes" className="dd-chapter">
              <div className="dd-eyebrow">
                <Box size={13} aria-hidden="true" />
                <span>Chapter 05 · WebGL &amp; Presentation Engine</span>
              </div>
              <h2 className="dd-h2">Four 3D scene families, 9 templates &amp; an 800 KB chunk budget</h2>
              <p className="dd-p">
                3D web portfolios routinely ship 6 MB JavaScript bundles that freeze mobile devices
                and lock users into a single rigid layout. Voxfolio decouples content from
                presentation: nine portfolio templates map onto four lazy-loaded React Three Fiber
                (<code>three 0.180</code> + <code>@react-three/fiber 9</code> +{" "}
                <code>@react-three/drei 10</code>) scene families plus a zero-WebGL Professional 2D
                family.
              </p>

              <EditorialFigure asset={VOXFOLIO_ASSETS.sceneFamilies} />

              <div className="vf-tab-bar" role="tablist" aria-label="3D scene families">
                {VOXFOLIO_SCENE_FAMILIES.map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    role="tab"
                    aria-selected={activeSceneId === sc.id}
                    onClick={() => setActiveSceneId(sc.id)}
                    className={`vf-tab-btn ${activeSceneId === sc.id ? "vf-tab-btn--active" : ""}`}
                  >
                    {sc.name}
                  </button>
                ))}
              </div>

              <div className="vf-scene-card">
                <div className="vf-cascade-head" style={{ marginBottom: "6px" }}>
                  <span className="vf-cascade-order">
                    <Box size={13} style={{ display: "inline", marginRight: "6px" }} aria-hidden="true" />
                    {activeScene.name}
                  </span>
                  <span className="vf-cascade-budget">{activeScene.templates}</span>
                </div>
                <p className="dd-p" style={{ marginBottom: 0 }}>
                  {activeScene.character}
                </p>
                <div className="vf-scene-meta-row">
                  <div className="vf-scene-meta-box">
                    <span className="vf-scene-meta-lbl">Motion &amp; Controls</span>
                    <span className="vf-scene-meta-val">{activeScene.motionControls}</span>
                  </div>
                  <div className="vf-scene-meta-box">
                    <span className="vf-scene-meta-lbl">Performance &amp; Fallback</span>
                    <span className="vf-scene-meta-val">{activeScene.fallback}</span>
                  </div>
                </div>
              </div>

              <p className="dd-p">
                To keep build regressions out permanently, <code>scripts/check-bundle-budget.mjs</code>{" "}
                scans every static chunk in <code>.next/static/chunks</code> and fails the build if
                any single JS chunk exceeds <strong>800 KB</strong> or total client JS exceeds{" "}
                <strong>4 MB</strong>.
              </p>
            </section>

            {/* CHAPTER 6 */}
            <section id="studio-cv" className="dd-chapter">
              <div className="dd-eyebrow">
                <FileText size={13} aria-hidden="true" />
                <span>Chapter 06 · Authoring &amp; Ingestion</span>
              </div>
              <h2 className="dd-h2">Bounded Studio workspace, TipTap 3 CMS &amp; governed CV intake</h2>
              <p className="dd-p">
                Beyond the 3D hero, Voxfolio operates as a full publishing workspace. Owners edit
                structured case studies (role, period, challenge, approach, outcome, and ordered
                media galleries), write standalone pages and SEO-ready blog posts inside a
                restricted-schema <strong>TipTap 3</strong> editor with live SERP previews, and
                switch seamlessly between desktop resizable panels and a mobile{" "}
                <strong>Canvas · Edit · Vox</strong> tabbed layout where the active voice session
                persists across tabs.
              </p>
              <p className="dd-p">
                For fast onboarding from existing resumes, <code>/api/cv/extract</code> ingests{" "}
                <strong>PDF</strong> (<code>pdf-parse</code>), <strong>DOCX</strong> (
                <code>mammoth</code>), and <strong>TXT</strong> files up to 5 MB strictly in memory
                without retaining the raw file. Extracted facts are surfaced as unapproved candidate
                chips with source excerpts—and if optional layout-aware AI extraction times out or
                fails validation, Voxfolio automatically falls back to a deterministic local parser.
              </p>
            </section>

            {/* CHAPTER 7 */}
            <section id="opportunity-variants" className="dd-chapter">
              <div className="dd-eyebrow">
                <Database size={13} aria-hidden="true" />
                <span>Chapter 07 · Tailoring &amp; Data Isolation</span>
              </div>
              <h2 className="dd-h2">Opportunity Variants, revocable share links &amp; 17 SQL RLS migrations</h2>
              <p className="dd-p">
                A strong portfolio for a staff engineering role looks different from a pitch for an
                accelerator or freelance retainer. Voxfolio solves this without forcing you to
                overwrite your canonical site:
              </p>
              <ul className="dd-bullet-list">
                <li>
                  <Database size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Isolated cloud variants:</strong> Each Opportunity Variant spawns as a
                    separate PostgreSQL project anchored to a source revision, letting you pick
                    exactly which case studies to include and customize the brief and audience.
                  </span>
                </li>
                <li>
                  <GitBranch size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Selective source diffing:</strong> Voice and UI tools (
                    <code>compare_opportunity_source</code> and{" "}
                    <code>accept_opportunity_source_changes</code>) show field-by-field diffs
                    against your canonical portfolio so you can pull in fresh updates without
                    clobbering tailored copy.
                  </span>
                </li>
                <li>
                  <Layers size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Privacy &amp; 7-day share tokens:</strong> Non-public variants carry
                    strict <code>noindex</code> guards (Migration 007), cannot be published by
                    voice, and support revocable 7-day share links pinned to a single immutable
                    publication snapshot (Migrations 008 &amp; 012).
                  </span>
                </li>
              </ul>
              <p className="dd-p">
                Underneath, <strong>17 ordered Supabase SQL migrations</strong> enforce owner-only
                Row-Level Security across projects, revisions, portfolio media, opportunity
                variants, share tokens, and atomic publication RPCs—backed by{" "}
                <strong>177 Vitest tests</strong> across 38 test files.
              </p>
            </section>

            {/* CHAPTER 8 */}
            <section id="join-the-vox" className="dd-chapter">
              <div className="dd-eyebrow">
                <ShieldCheck size={13} aria-hidden="true" />
                <span>Chapter 08 · Visitor Engagement &amp; Trust</span>
              </div>
              <h2 className="dd-h2">Join the Vox: evidence-grounded voice Q&amp;A on published sites</h2>
              <p className="dd-p">
                Once a canonical portfolio is published to <code>/p/[slug]</code>, owners can opt
                in to <strong>Join the Vox</strong>—a visitor-facing voice and text agent that lets
                recruiters, founders, and collaborators ask natural questions about your work.
              </p>

              <EditorialFigure asset={VOXFOLIO_ASSETS.joinTheVox} />

              <p className="dd-p">
                To eliminate hallucinated credentials, Join the Vox only answers from the frozen
                published snapshot plus individual evidence excerpts explicitly approved by the
                owner (parsed in memory from optional TXT, MD, PDF, or DOCX notes up to 2 MB, with
                original files never stored). When a visitor asks something outside approved
                evidence, the agent returns a transparent <em>no approved answer</em> fallback.
                Public routes also enforce fail-closed daily rate limits with pseudonymous hashing
                (Migration 013).
              </p>

              <div className="vf-guardrail-grid">
                {VOXFOLIO_GUARDRAILS.map((g) => (
                  <div key={g.title} className="vf-guardrail-card">
                    <h3 className="vf-guardrail-title">
                      <ShieldCheck size={16} color="#fb923c" aria-hidden="true" />
                      <span>{g.title}</span>
                    </h3>
                    <p className="vf-guardrail-text">{g.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* CHAPTER 9 */}
            <section id="engineering-hurdles" className="dd-chapter">
              <div className="dd-eyebrow">
                <Wrench size={13} aria-hidden="true" />
                <span>Chapter 09 · Engineering Build Log</span>
              </div>
              <h2 className="dd-h2">Five real engineering hurdles solved across 27+ releases</h2>
              <div className="vf-hurdle-stack">
                {VOXFOLIO_HURDLES.map((h) => (
                  <div key={h.title} className="vf-hurdle-card">
                    <h3 className="vf-hurdle-title">
                      <Wrench size={15} color="#fb923c" aria-hidden="true" />
                      <span>{h.title}</span>
                    </h3>
                    <p className="vf-hurdle-text">
                      <strong>The hurdle:</strong> {h.challenge}
                    </p>
                    <p className="vf-hurdle-text">
                      <strong>The fix:</strong> {h.solution}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* CHAPTER 10: FAQ & CLOSING CTA */}
            <section id="faq" className="dd-chapter">
              <div className="dd-eyebrow">
                <Sparkles size={13} aria-hidden="true" />
                <span>Chapter 10 · Technical FAQ</span>
              </div>
              <h2 className="dd-h2">Frequently asked questions on Voxfolio 3D</h2>
              <div className="dd-accordion-stack">
                {VOXFOLIO_FAQS.map((faq, idx) => {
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
                  <h3>Want to inspect the command bus, 3D scenes, or voice pipeline?</h3>
                  <p>
                    Browse the full TypeScript source, 17 Supabase migrations, and 177-test suite
                    on GitHub—or reach out if you&apos;re building voice-native AI software.
                  </p>
                </div>
                <div className="dd-cta-group">
                  <a
                    href="https://github.com/sufi0900/voice-directed-3d-portfolio-builder"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dd-btn-primary"
                  >
                    <span>View Voxfolio on GitHub</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <Link href="/contact" className="dd-btn-ghost">
                    <span>Start a Conversation</span>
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
