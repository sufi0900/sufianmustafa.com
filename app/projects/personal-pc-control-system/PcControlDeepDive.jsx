"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cpu,
  FolderLock,
  Github,
  Globe,
  Layers,
  Lock,
  Mic,
  Network,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import {
  PC_CONTROL_ASSETS,
  PC_CONTROL_TOC,
  PC_CONTROL_METRICS,
  SECURITY_LAYERS,
  WORKSPACE_MODULES,
  PC_CONTROL_HURDLES,
  PC_CONTROL_FAQS,
} from "./pcControlData";
import ProjectAdjacentNav from "../ProjectAdjacentNav";
import "../doitwithai-tools/deepDive.css";
import "./pcControlDeepDive.css";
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

export default function PcControlDeepDive({ project, prevProject, nextProject }) {
  const [activeId, setActiveId] = useState(PC_CONTROL_TOC[0].id);
  const [activeLayerId, setActiveLayerId] = useState(SECURITY_LAYERS[0].id);
  const [activeModuleId, setActiveModuleId] = useState(WORKSPACE_MODULES[0].id);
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
    const elements = PC_CONTROL_TOC.map((c) => document.getElementById(c.id)).filter(Boolean);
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

  const activeLayer =
    SECURITY_LAYERS.find((l) => l.id === activeLayerId) || SECURITY_LAYERS[0];
  const activeModule =
    WORKSPACE_MODULES.find((m) => m.id === activeModuleId) || WORKSPACE_MODULES[0];

  return (
    <div className="dd-root">
      <div className="dd-shell">
        <div className="dd-back-row">
          <Link href="/projects" className="dd-back-link">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to all 7 projects</span>
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <div className="arch-mode-bar" role="navigation" aria-label="Project view mode">
              <Link
                href="/projects/personal-pc-control-system"
                className="arch-mode-link arch-mode-link--active"
                aria-current="page"
              >
                <BookOpen size={13} aria-hidden="true" />
                <span>Deep Dive</span>
              </Link>
              <Link
                href="/projects/personal-pc-control-system/architecture"
                className="arch-mode-link"
              >
                <Network size={13} aria-hidden="true" />
                <span>Architecture Spec</span>
              </Link>
            </div>
            <span className="dd-reading-badge">
              <Clock size={13} aria-hidden="true" />
              <span>9-Chapter Systems Deep Dive · ~13 min read</span>
            </span>
          </div>
        </div>

        {/* Hero Banner */}
        <header className="dd-hero">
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
              <span className="dd-pill dd-pill--blue">
                Project {project.num} · Applied AI &amp; Systems
              </span>
              <span className="dd-pill dd-pill--amber">v3.20 · Mobile-to-PC Control</span>
              <span className="dd-pill">FastAPI · Next.js 16 PWA · Chrome MV3 · Tailscale</span>
            </div>
            </div>
          </div>

          <h1 className="dd-hero-title">
            Personal PC Control System: Zero-Trust Mobile-to-Windows Remote Bridge
          </h1>
          <p className="dd-hero-lead">
            A dedicated, deterministic phone-to-PC remote control architecture—combining a
            loopback-only Python FastAPI companion (<code>127.0.0.1:8765</code>), a static-exported
            Next.js 16 mobile PWA, a Manifest V3 Chrome extension (<code>v0.3.20</code>), direct
            Win32 <code>SendInput</code> lease control, and Tailscale Serve private HTTPS.
            Intentionally architected as a precision control system, completely distinct from{" "}
            <Link
              href="/projects/pc-voice-agent"
              style={{ color: "#a7f3d0", textDecoration: "underline" }}
            >
              PC Voice Agent (v5.13.0)
            </Link>
            .
          </p>

          <div className="dd-kpi-grid">
            {PC_CONTROL_METRICS.map((m) => (
              <div key={m.label} className="dd-kpi-tile">
                <span className="dd-kpi-val">{m.value}</span>
                <span className="dd-kpi-lbl">{m.label}</span>
              </div>
            ))}
          </div>

          <div className="dd-hero-actions">
            <div className="dd-cta-group">
              <a
                href="https://deskbridge-web.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="dd-btn-primary"
              >
                <Globe size={15} aria-hidden="true" />
                <span>Download DeskBridge</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href="https://github.com/sufi0900/deskbridge"
                target="_blank"
                rel="noopener noreferrer"
                className="dd-btn-ghost"
              >
                <Github size={15} aria-hidden="true" />
                <span>GitHub Repo</span>
              </a>
              <Link href="/projects/personal-pc-control-system/architecture" className="dd-btn-ghost">
                <Network size={15} aria-hidden="true" />
                <span>Architecture Spec</span>
              </Link>
              <Link href="/projects/pc-voice-agent" className="dd-btn-ghost">
                <span>Compare With DeskPilot (v5.13.0)</span>
              </Link>
            </div>

            <div className="dd-quick-jumps" aria-label="Quick section jumps">
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("zero-trust-pairing")}
              >
                Zero-Trust Pairing
              </button>
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("mobile-workspace")}
              >
                6-Tab Workspace
              </button>
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("v320-voice-pivot")}
              >
                v3.20 Voice Pivot
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Sticky Horizontal Chapter Bar */}
        <nav className="dd-mobile-toc" aria-label="Systems deep dive navigation">
          {PC_CONTROL_TOC.map((ch) => (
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
            <div className="dd-toc-header">Systems Chapters</div>
            <ul className="dd-toc-list">
              {PC_CONTROL_TOC.map((ch) => (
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
                <span>Chapter 01 · Control System Philosophy</span>
              </div>
              <h2 className="dd-h2">
                Why a deterministic control system beats wrapping everything as an AI agent
              </h2>
              <p className="dd-p">
                Not every desktop problem needs an autonomous LLM loop. When you are away from your
                desk and want to move the cursor, type into a focused web app, switch Windows
                application focus, transfer an Android APK from your build folder, or mute an active
                browser microphone from your phone, probabilistic reasoning adds latency and risk.
              </p>
              <p className="dd-p">
                <strong>Personal PC Control System (PC Assistant v3.20)</strong> was engineered
                specifically to solve that daily workflow on real consumer hardware (Windows 11 Pro,
                Intel i7-2600, 20 GB RAM, RX 580 8 GB, Android 11 Chrome)—without touching existing
                local Ollama models, without opening router ports, and without conflating
                deterministic remote input with autonomous agent execution.
              </p>

              <EditorialFigure asset={PC_CONTROL_ASSETS.heroDashboard} priority />

              <div className="dd-callout">
                <span className="dd-callout-label">Deliberate Architectural Boundary</span>
                <p>
                  This system requires zero API keys and zero model startup. Every click, keystroke,
                  file transfer, and browser action is explicit, connection-scoped, and bounded by
                  hardware watchdogs—kept cleanly separate from{" "}
                  <strong>PC Voice Agent (v5.13.0)</strong>.
                </p>
              </div>
            </section>

            {/* CHAPTER 2 */}
            <section id="three-runtimes" className="dd-chapter">
              <div className="dd-eyebrow">
                <Layers size={13} aria-hidden="true" />
                <span>Chapter 02 · Three-Runtime Architecture</span>
              </div>
              <h2 className="dd-h2">40 focused source files across Python, Next.js 16, and MV3</h2>
              <p className="dd-p">
                Rather than shipping a bloated Electron wrapper for a remote bridge, the entire
                v3.20 control stack runs across three lightweight, single-responsibility runtimes
                totaling <code>3,302</code> lines of production source code:
              </p>

              <div className="pc-runtime-grid">
                <div className="pc-runtime-card">
                  <h3 className="pc-runtime-title">
                    <Terminal size={15} aria-hidden="true" />
                    <span>Python Companion</span>
                  </h3>
                  <span className="pc-runtime-meta">companion/ · 15 files · 2,311 LOC</span>
                  <p className="pc-runtime-text">
                    FastAPI + SQLite daemon bound strictly to <code>127.0.0.1:8765</code> exposing
                    27 HTTP/WebSocket routes, Win32 <code>ctypes</code> <code>SendInput</code>,
                    owner-scoped file grants, and the <code>Owner.ps1</code> CLI.
                  </p>
                </div>

                <div className="pc-runtime-card">
                  <h3 className="pc-runtime-title">
                    <Smartphone size={15} aria-hidden="true" />
                    <span>Next.js 16 Mobile PWA</span>
                  </h3>
                  <span className="pc-runtime-meta">apps/web/app/ · 17 files · 517 LOC</span>
                  <p className="pc-runtime-text">
                    Static-exported React/TypeScript interface served directly from{" "}
                    <code>apps/web/out</code>—meaning Node.js is not even required at runtime on
                    Windows. Tuned for one-handed Android Chrome ergonomics.
                  </p>
                </div>

                <div className="pc-runtime-card">
                  <h3 className="pc-runtime-title">
                    <Cpu size={15} aria-hidden="true" />
                    <span>Chrome Extension MV3</span>
                  </h3>
                  <span className="pc-runtime-meta">chrome-extension/ · 8 files · 474 LOC</span>
                  <p className="pc-runtime-text">
                    Manifest V3 extension (<code>v0.3.20</code>) using{" "}
                    <code>nativeMessaging</code>, <code>activeTab</code>, and per-site opt-in host
                    permissions to bridge website inputs, upload menus, and scalar speech levels.
                  </p>
                </div>
              </div>
            </section>

            {/* CHAPTER 3 */}
            <section id="zero-trust-pairing" className="dd-chapter">
              <div className="dd-eyebrow">
                <Lock size={13} aria-hidden="true" />
                <span>Chapter 03 · Zero-Trust Security Perimeter</span>
              </div>
              <h2 className="dd-h2">Loopback-only transport, Tailscale Serve &amp; terminal approval</h2>
              <p className="dd-p">
                Remote desktop tools fail catastrophically when they open ports on a home router or
                trust wildcard origins. PC Assistant treats the network as hostile by default: the
                companion listens only on loopback, Tailscale Serve provides private WireGuard-backed
                HTTPS, and every device session requires physical terminal approval on Windows.
              </p>

              {/* Interactive Security Perimeter Inspector */}
              <div className="pc-inspector-box">
                <div className="pc-tab-bar" role="tablist" aria-label="Security perimeter layers">
                  {SECURITY_LAYERS.map((layer) => (
                    <button
                      key={layer.id}
                      type="button"
                      role="tab"
                      aria-selected={activeLayer.id === layer.id}
                      onClick={() => setActiveLayerId(layer.id)}
                      className={`pc-tab-btn ${
                        activeLayer.id === layer.id ? "pc-tab-btn--active" : ""
                      }`}
                    >
                      {layer.label}
                    </button>
                  ))}
                </div>

                <div className="pc-head-row">
                  <span className="pc-kicker">{activeLayer.kicker}</span>
                  <span className="pc-code-pill">{activeLayer.badge}</span>
                </div>
                <p className="dd-p" style={{ marginBottom: "14px" }}>
                  {activeLayer.summary}
                </p>

                <div className="pc-detail-grid">
                  <div className="pc-detail-tile">
                    <span className="pc-detail-lbl">Enforced Invariants</span>
                    <ul className="dd-bullet-list" style={{ margin: 0 }}>
                      {activeLayer.invariants.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                          <span className="pc-detail-val">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pc-detail-tile">
                    <span className="pc-detail-lbl">Fail-Closed Behavior</span>
                    <span className="pc-detail-val">{activeLayer.failureMode}</span>
                  </div>
                </div>
              </div>

              <EditorialFigure asset={PC_CONTROL_ASSETS.zeroTrustPairing} />
            </section>

            {/* CHAPTER 4 */}
            <section id="mobile-workspace" className="dd-chapter">
              <div className="dd-eyebrow">
                <Smartphone size={13} aria-hidden="true" />
                <span>Chapter 04 · 6-View Mobile Workspace &amp; Win32 Input</span>
              </div>
              <h2 className="dd-h2">
                Direct Win32 <code>SendInput</code> under a 250ms connection-scoped lease
              </h2>
              <p className="dd-p">
                Instead of shelling out to slow macro scripts,{" "}
                <code>companion/input_control.py</code> calls <code>user32.dll</code> directly via
                Python <code>ctypes</code> (<code>SendInput</code>, <code>GetKeyboardLayout</code>,{" "}
                <code>GetForegroundWindow</code>, and <code>VkKeyScanExW</code>). Inspect each of
                the six mobile workspace views below:
              </p>

              {/* Interactive 6-View Workspace Explorer */}
              <div className="pc-inspector-box">
                <div className="pc-tab-bar" role="tablist" aria-label="Mobile workspace tabs">
                  {WORKSPACE_MODULES.map((mod) => (
                    <button
                      key={mod.id}
                      type="button"
                      role="tab"
                      aria-selected={activeModule.id === mod.id}
                      onClick={() => setActiveModuleId(mod.id)}
                      className={`pc-tab-btn ${
                        activeModule.id === mod.id ? "pc-tab-btn--active" : ""
                      }`}
                    >
                      {mod.tab}
                    </button>
                  ))}
                </div>

                <div className="pc-head-row">
                  <span className="pc-kicker">{activeModule.heading}</span>
                  <span className="pc-code-pill">{activeModule.route}</span>
                </div>
                <p className="dd-p" style={{ marginBottom: "14px" }}>
                  {activeModule.summary}
                </p>

                <ul className="dd-bullet-list" style={{ margin: 0 }}>
                  {activeModule.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* CHAPTER 5 */}
            <section id="v320-voice-pivot" className="dd-chapter">
              <div className="dd-eyebrow">
                <Mic size={13} aria-hidden="true" />
                <span>Chapter 05 · The v3.20 Architecture Pivot</span>
              </div>
              <h2 className="dd-h2">
                Retiring local voice copies in favor of passive scalar stream observation
              </h2>
              <p className="dd-p">
                One of the hardest disciplines in systems engineering is deleting a complex feature
                when a cleaner primitive replaces it. Earlier iterations recorded a local companion
                voice copy on Windows—requiring Opus encoding and desktop microphone enumeration at
                startup.
              </p>
              <p className="dd-p">
                <strong>v3.20 retired local voice recording completely.</strong> Authenticated legacy
                routes return <code>HTTP 410 Gone</code> (while keeping historical files untouched
                in Files). Instead, when you click a message field on an enabled Chrome tab, the
                mobile PWA opens the automatic <strong>Mobile Composer</strong> and{" "}
                <strong>Website Voice Stage</strong>:
              </p>
              <ul className="dd-bullet-list">
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Zero Second Microphone Capture:</strong> <code>voice-hook.js</code>{" "}
                    passively observes the website&apos;s existing microphone stream and transmits
                    only scalar speech levels to animate the mobile lavender Voice Orb—zero{" "}
                    <code>MediaRecorder</code> constructions.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Honest Mute vs. Pause Semantics:</strong> Native website pause/resume
                    buttons are preferred; when falling back to single-stream track mute, the UI
                    explicitly labels it as Mute (and disables synthetic mute if multiple streams
                    make ownership ambiguous).
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>4-Tuple Target Isolation:</strong> Every command verifies Chrome
                    profile, document identity, activation epoch, and input focus—preventing a
                    pending command from ever firing into a newly switched tab.
                  </span>
                </li>
              </ul>

              <EditorialFigure asset={PC_CONTROL_ASSETS.mobileComposerVoice} />
            </section>

            {/* CHAPTER 6 */}
            <section id="files-and-bridge" className="dd-chapter">
              <div className="dd-eyebrow">
                <FolderLock size={13} aria-hidden="true" />
                <span>Chapter 06 · Files, APK Transfer &amp; Chrome MV3 Bridge</span>
              </div>
              <h2 className="dd-h2">
                Owner-scoped file handoff, 256 MiB APK transfers &amp; physical fallback keys
              </h2>
              <p className="dd-p">
                File management and web attachments are where remote tools usually break down on
                real websites. PC Assistant pairs strict backend folder grants with pragmatic browser
                fallbacks:
              </p>
              <ul className="dd-bullet-list">
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Android APK Transfer (256 MiB Cap):</strong> Files detects{" "}
                    <code>.apk</code> packages, exposes a dedicated{" "}
                    <em>Download APK to phone</em> action up to 256 MiB, and surfaces explicit
                    Windows-only notices for desktop installers.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Nested Upload Menu Deduplication:</strong> The Chrome MV3 attachment
                    bridge prefers linked or focused upload menus and refuses to click ambiguous
                    candidates.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Physical Keyboard Fallback:</strong> Whenever a site&apos;s custom DOM
                    resists automated file-picker hooks, the attachment panel always keeps physical{" "}
                    <code>Up</code>, <code>Down</code>, <code>Enter</code>, and <code>Escape</code>{" "}
                    keys one tap away—respecting active desktop lease ownership.
                  </span>
                </li>
              </ul>

              <EditorialFigure asset={PC_CONTROL_ASSETS.filesWindowsBridge} />
            </section>

            {/* CHAPTER 7 */}
            <section id="verification-limits" className="dd-chapter">
              <div className="dd-eyebrow">
                <ShieldCheck size={13} aria-hidden="true" />
                <span>Chapter 07 · Verification Baseline &amp; Honest Limits</span>
              </div>
              <h2 className="dd-h2">What automated tests prove—and what still needs physical hardware</h2>
              <p className="dd-p">
                Serious systems engineering separates automated workspace verification from real-world
                hardware acceptance. The v3.20 baseline is backed by:
              </p>
              <ul className="dd-bullet-list">
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>98 Backend Pytest Checks:</strong> Covering pairing codes, SHA-256
                    session hashing, origin/host allowlists, HTTP 410 voice retirement, control lease
                    watchdogs, and owner-scoped file boundaries.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>20 Mobile UI Checks Across 4 Viewports:</strong> Validating responsive
                    mobile ergonomics, composer sheets, and keyboard/touchpad fallbacks.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Real Chromium Fake-Mic E2E Test:</strong> Verifies nonzero scalar speech
                    levels, exact-track mute/resume, stale-generation rejection, and zero{" "}
                    <code>MediaRecorder</code> constructions against a live local page.
                  </span>
                </li>
              </ul>

              <div className="dd-callout">
                <span className="dd-callout-label">Explicit Verification Boundary</span>
                <p>
                  Automated tests run in a Linux workspace rather than physical Windows 11 hardware.
                  Real Windows AudioRelay routing, signed-in multi-profile Chrome sessions, and
                  away-from-home Android 11 Tailscale HTTPS sessions remain explicitly tracked as
                  on-device acceptance gates—never overstated as audited enterprise security.
                </p>
              </div>
            </section>

            {/* CHAPTER 8 */}
            <section id="hurdles" className="dd-chapter">
              <div className="dd-eyebrow">
                <Wrench size={13} aria-hidden="true" />
                <span>Chapter 08 · Engineering Hurdles &amp; Code Audit</span>
              </div>
              <h2 className="dd-h2">Four hard systems problems solved—and tracked cleanup debt</h2>
              <div className="pc-hurdle-stack">
                {PC_CONTROL_HURDLES.map((h) => (
                  <article key={h.title} className="pc-hurdle-card">
                    <h3 className="pc-hurdle-title">
                      <Wrench size={15} aria-hidden="true" />
                      <span>{h.title}</span>
                    </h3>
                    <p className="pc-hurdle-text">
                      <strong>Challenge:</strong> {h.problem}
                    </p>
                    <p className="pc-hurdle-text">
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
                {PC_CONTROL_FAQS.map((item, idx) => {
                  const isOpen = !!openFaqs[idx];
                  return (
                    <div
                      key={item.q}
                      className={`dd-accordion-item ${isOpen ? "dd-accordion-item--open" : ""}`}
                    >
                      <button
                        type="button"
                        className="dd-accordion-trigger"
                        aria-expanded={isOpen}
                        onClick={() => toggleFaq(idx)}
                      >
                        <span>{item.q}</span>
                        <ChevronDown size={16} className="dd-chevron" aria-hidden="true" />
                      </button>
                      <div className="dd-accordion-collapse" aria-hidden={!isOpen}>
                        <div className="dd-accordion-inner">
                          <div className="dd-accordion-body">{item.a}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="dd-closing-cta">
                <div>
                  <h3>Need pragmatic systems engineering—not hype-wrapped demos?</h3>
                  <p>
                    Whether it&apos;s zero-trust local tooling, Chrome MV3 bridges, or full-stack
                    AI platforms, I architect systems around real security boundaries and honest
                    verification.
                  </p>
                </div>
                <div className="dd-cta-group">
                  <a
                    href="https://deskbridge-web.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dd-btn-primary"
                  >
                    <span>Download DeskBridge</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <a
                    href="https://github.com/sufi0900/deskbridge"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dd-btn-ghost"
                  >
                    <Github size={15} aria-hidden="true" />
                    <span>View Source on GitHub</span>
                  </a>
                  <Link href="/projects/pc-voice-agent" className="dd-btn-ghost">
                    <span>Explore DeskPilot (PC Voice Agent)</span>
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
