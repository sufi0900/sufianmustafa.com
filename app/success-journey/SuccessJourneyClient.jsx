/* eslint-disable @next/next/no-img-element */
/* eslint-disable react/no-unescaped-entities */

"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import {
  GraduationCap, Code2, Boxes, PenTool, Sparkles, Moon, Rocket,
  Briefcase, Search, Layers, Cpu, Smartphone, Mic, Globe, Lock,
  ArrowRight, MousePointer2,
} from "lucide-react";
import "./successjourney.css";

const ACCENT = "#E3B341";

const PHASE_COLOR = {
  Foundation:      "#8A7340",
  Craft:           "#C9952C",
  Creation:        "#E3B341",
  Profession:      "#D4943A",
  "AI Systems":    "#f97316",
  "Commercial SaaS":"#00D9FF",
  Vision:          "#F2CC6B",
};

/* achieved milestones the climber ascends (BCS … DoItWithAI Studio) */
const MILESTONES = [
  { phase: "Foundation", icon: GraduationCap, short: "BCS", when: "Academic foundation", title: "Systems Thinking Began", tagline: "Not just a degree — a way of seeing.", body: "Strong academic foundation in logic, mathematics, and structured problem-solving. The instinct to look beneath the surface and understand how things actually work — that became the lens for everything after.", impact: "Permanently changed: started seeing everything as a system, not an isolated output." },
  { phase: "Foundation", icon: Code2, short: "MCS", when: "The turning point", title: "Code Became Visible", tagline: "The first <html> tag in Notepad.", body: "In a Web Fundamentals class during my Master's, I wrote my first HTML in Notepad, opened the file in a browser, and watched code become something I could see and interact with. That was the moment web development captured me completely.", impact: "Permanently changed: discovered that software could become something people experience." },
  { phase: "Craft", icon: Boxes, short: "Web Dev", when: "The manual years", title: "Built Everything by Hand", tagline: "No AI, no shortcuts — Notepad and debugging.", body: "HTML, CSS, JavaScript, responsive design — all hand-coded. Then React and component thinking, MERN stack and full-stack data flow, followed by Next.js and Sanity CMS when architecture and SEO demanded it.", impact: "Permanently changed: stopped thinking in pages. Started thinking in reusable systems." },
  { phase: "Craft", icon: Sparkles, short: "AI", when: "The catalyst", title: "AI Changed the Speed", tagline: "The accelerator, earned after the foundation.", body: "AI entered only after the manual foundation existed — so it multiplied execution instead of replacing understanding. Prompt engineering, AI-assisted development, AI content workflows. Through AI, the path to SEO, schema, AI search, structured content, and digital growth opened up.", impact: "Permanently changed: AI became the catalyst that unlocked every discipline that followed." },
  { phase: "Craft", icon: PenTool, short: "SEO", when: "Systems, not keywords", title: "Search Engines Are Systems", tagline: "Realized SEO is architecture, not tricks.", body: "Content writing led to SEO — GA4, keyword research, schema, technical SEO, crawl architecture, E-E-A-T. But the breakthrough was realizing search engines are systems that reward structural quality, not keyword stuffing. That insight aligned perfectly with how I already thought.", impact: "Permanently changed: search became a system I could engineer, not a game to play." },
  { phase: "Creation", icon: Moon, short: "Isolation", when: "~18 months", title: "The Deep Grind", tagline: "Heads-down, building through everything.", body: "Roughly 18 months of intense, focused building — through heat, power cuts, noise, and a tight budget. Cut all distractions. Built skills, platforms, confidence, and the professional identity that exists today. Not a gap — the most defining stretch of the journey.", impact: "Permanently changed: transformed from a learner into a builder with a live ecosystem." },
  { phase: "Creation", icon: Rocket, short: "DoItWithAI v1", when: "doitwithai.tools", title: "Do It With AI Tools (v1)", tagline: "A solo-built AI SEO platform — live.", body: "The isolation grind produced a real platform: Next.js 14, Sanity CMS, 8K+ word articles, 7+ schema types, pillar-cluster architecture, AI-augmented content workflows, and a strict quality standard. Proof that every skill ships in production.", impact: "Permanently changed: became a platform founder, not just a developer." },
  { phase: "Profession", icon: Briefcase, short: "Think Higher", when: "First professional role", title: "Think Higher Consultants", tagline: "Where personal work became commercial value.", body: "Australian immigration and education niche. First taste of corporate pressure — real deadlines, reporting, client expectations, feedback loops, and the confidence that comes from converting self-taught skills into market value.", impact: "Permanently changed: validated that the self-built portfolio could survive professional scrutiny." },
  { phase: "Profession", icon: Search, short: "WAYWE", when: "Enterprise-level work", title: "WAYWE Gaming — Enterprise SEO", tagline: "Where research became architecture.", body: "Carpet-cleaning-sector SEO for UK and US markets: service pages, local SEO, multi-location strategy, compliance-aware content, competitive analysis, and the 87-website network research that became the 190-page, 15-chapter enterprise audit. (The 'Gaming' is the company name, not the work.)", impact: "Permanently changed: proved the ability to diagnose and document enterprise-scale digital systems." },
  { phase: "Vision", icon: Layers, short: "LIONXE™", when: "The blueprint", title: "The LIONXE™ Framework", tagline: "Original methodology distilled from real-world audits.", body: "Diagnosing real-world failures across 87 sites crystallized into LIONXE™ — a four-gate quality standard with governing laws, sequential evaluation, and a scoring engine. Documented as a research blueprint for evaluating whether digital systems are built to last.", impact: "Permanently changed: moved from practitioner to original framework designer." },
  { phase: "AI Systems", icon: Sparkles, short: "Voxfolio 3D", when: "First AI build", title: "Voxfolio — Voice-Directed 3D Builder", tagline: "Choosing building over waiting.", body: "After leaving the corporate role and realizing the right job or overseas move wasn't going to hand itself to me, I doubled down on building with AI. My first build was Voxfolio — a voice-directed 3D portfolio builder created for the AssemblyAI Voice Agent Hackathon.", impact: "Permanently changed: proved I could learn a brand-new AI domain from zero and ship a working interactive product." },
  { phase: "AI Systems", icon: Cpu, short: "Bizoveya & Bots", when: "Full-stack AI & MCP", title: "Bizoveya & Custom AI Chatbots", tagline: "Multi-app AI architecture and MCP servers.", body: "Expanded rapidly into applied AI engineering — building Bizoveya (a dual-app pnpm monorepo business site builder, AI agent governance platform, and MCP server on Next.js 15, Vercel AI SDK, and Supabase) alongside multiple custom AI chatbots.", impact: "Permanently changed: mastered modern AI SDKs, MCP tool integration, and multi-app architecture." },
  { phase: "AI Systems", icon: Smartphone, short: "PC Control", when: "Mobile-to-PC system", title: "Personal PC Control System", tagline: "Remote desktop control engineered from mobile.", body: "Built a dedicated personal PC control system allowing me to operate and command my desktop computer directly from my mobile phone — combining AI-assisted engineering, networking, and real-time command routing rather than relying on off-the-shelf remote tools.", impact: "Permanently changed: bridged mobile interfaces with local desktop execution through custom engineering." },
  { phase: "AI Systems", icon: Mic, short: "PC Voice Agent", when: "Core AI mega-project", title: "PC Voice Agent (v5.13.0)", tagline: "My flagship local-first desktop AI Agent OS.", body: "My most demanding engineering build: a local-first Windows Electron + Python desktop AI Agent OS featuring voice control, a full interactive chat interface, autonomous web research, and OS-level automation. Built through relentless iteration, hard debugging struggles, and deep systems learning.", impact: "Permanently changed: forged real-world AI agent engineering grit across local LLMs, voice pipelines, and desktop OS control." },
  { phase: "Commercial SaaS", icon: Globe, short: "AI Studio SaaS", when: "doitwithai.tools", title: "DoItWithAI.tools Mega Upgrade & Studio", tagline: "Turning years of SEO + AI engineering into a commercial SaaS.", body: "Returned to DoItWithAI.tools with full AI engineering firepower — first shipping a mega expansion of 100+ free SEO tools and 950+ curated prompts, then building a complete commercial AI Content Writer & SEO Studio backend with Supabase, Cloudflare Workers, AI credit/token metering, and Creem billing.", impact: "Permanently changed: unified my primary SEO craft and AI product engineering into one live commercial SaaS." },
];

const GOAL = {
  phase: "Vision",
  icon: Rocket,
  short: "ContentGrit",
  title: "Scaling the Studio → ContentGrit",
  tagline: "Promoting the commercial product and building what comes next.",
  body: "The current mission is clear: grow and promote DoItWithAI.tools Studio into a thriving self-serve SaaS, evolve it into ContentGrit (a unified Content OS), and keep learning from first principles to build whatever AI software, agents, or hardware frontier comes next.",
};
const FUTURE_COUNT = 3;

const IDX_TOP = MILESTONES.length - 1;
const RUN = 172;
const RISE = 116;
const HOP = RISE * 0.62;
const CHAR_H = 100;
const HEADROOM_BUFFER = 56;
const BASE_DROP = RISE * 1.5;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (t) => t * t * (3 - 2 * t);

export default function SuccessJourney() {
  const [active, setActive] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const scrollyRef = useRef(null);
  const stageRef = useRef(null);
  const worldRef = useRef(null);
  const charRef = useRef(null);
  const shadowRef = useRef(null);
  const lastActive = useRef(0);
  const lastCelebrate = useRef(false);
  const rmRef = useRef(false);

  useEffect(() => {
    rmRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const update = useCallback(() => {
    const scrolly = scrollyRef.current, stage = stageRef.current, world = worldRef.current, char = charRef.current, shadow = shadowRef.current;
    if (!scrolly || !stage || !world || !char || !shadow) return;
    const sRect = stage.getBoundingClientRect();
    const stageW = sRect.width, stageH = sRect.height;

    const mobile = stageW < 760;
    const tablet = stageW >= 760 && stageW <= 1024;
    const scale = clamp(stageW / 1240, mobile ? 0.5 : tablet ? 0.65 : 0.78, 1.1);
    const neededHeadroom = (CHAR_H + HOP) * scale + HEADROOM_BUFFER;
    const anchorX = stageW * (mobile ? 0.5 : tablet ? 0.45 : 0.4);
    const anchorY = mobile
      ? Math.max(neededHeadroom, stageH * 0.38)
      : Math.max(neededHeadroom, stageH * (tablet ? 0.55 : 0.62));

    const cRect = scrolly.getBoundingClientRect();
    const total = cRect.height - window.innerHeight;
    const scrolled = clamp(-cRect.top, 0, total);
    const progress = total > 0 ? scrolled / total : 0;

    const f = progress * IDX_TOP;
    let i = Math.floor(f);
    let t = f - i;
    if (i >= IDX_TOP) { i = IDX_TOP; t = 0; }

    const e = smooth(t);
    const baseX = (i + e) * RUN + RUN / 2;
    const baseY = -(i + e) * RISE;

    const air = rmRef.current ? 0 : Math.sin(Math.PI * t);
    const hopPx = HOP * air;
    const charY = baseY - hopPx;

    const camX = anchorX - baseX * scale;
    const camY = anchorY - baseY * scale;
    world.style.transform = `translate(${camX}px, ${camY}px) scale(${scale})`;

    char.style.left = `${baseX}px`;
    char.style.top = `${charY}px`;
    char.style.setProperty("--air", air.toFixed(3));

    shadow.style.left = `${baseX}px`;
    shadow.style.top = `${baseY}px`;
    shadow.style.setProperty("--air", air.toFixed(3));

    const a = clamp(Math.round(f), 0, IDX_TOP);
    if (a !== lastActive.current) { lastActive.current = a; setActive(a); }

    const atSummit = progress >= 0.995;
    if (atSummit !== lastCelebrate.current) { lastCelebrate.current = atSummit; setCelebrate(atSummit); }
  }, []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; update(); }); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [update]);

  const handleStepClick = (stepIndex) => {
    const scrolly = scrollyRef.current;
    if (!scrolly) return;
    const rect = scrolly.getBoundingClientRect();
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const absoluteTop = rect.top + scrollTop;
    const total = rect.height - window.innerHeight;
    const stepIdx = Math.min(stepIndex, IDX_TOP);
    const targetProgress = stepIdx / IDX_TOP;
    const targetScrollInside = targetProgress * total;
    window.scrollTo({
      top: absoluteTop + targetScrollInside,
      behavior: "smooth",
    });
  };

  const steps = [];
  MILESTONES.forEach((m, i) => steps.push({ kind: "achieved", i, m }));
  steps.push({ kind: "goal", i: MILESTONES.length, m: GOAL });
  for (let k = 0; k < FUTURE_COUNT; k++) steps.push({ kind: "future", i: MILESTONES.length + 1 + k });

  const cur = MILESTONES[active];
  const CurIcon = cur.icon;

  return (
    <section className="sj-root" style={{ "--accent": ACCENT }} aria-label="Success journey — the climb">
      <div className="sj-ambient" aria-hidden><span className="sj-glow sj-glow--1" /><span className="sj-glow sj-glow--2" /><span className="sj-stars" /></div>

      <div className="sj-scrolly" ref={scrollyRef} style={{ height: `${IDX_TOP * 46 + 110}vh` }}>
        <div className="sj-stage" ref={stageRef}>
          <div className="sj-page-header">
            <span className="sj-header-eyebrow">
              <Rocket size={13} aria-hidden /> The Climb
            </span>
            <h1 className="sj-header-title">Success Journey</h1>
            <p className="sj-header-desc">
              Every step is a real build. Scroll to climb from my first HTML tag through AI agents and desktop systems to DoItWithAI.tools Studio — or click any step to jump directly to it.
            </p>
            <div className="sj-header-nav">
              <MousePointer2 size={13} aria-hidden /> <span>Scroll to explore the 15-step builder timeline</span>
            </div>
          </div>

          <div className="sj-world" ref={worldRef}>
            {steps.map((s) => {
              const left = s.i * RUN;
              const top = -s.i * RISE;
              const height = BASE_DROP + s.i * RISE;
              const pc = s.kind === "achieved" ? PHASE_COLOR[s.m.phase] : s.kind === "goal" ? PHASE_COLOR.Vision : "#475569";
              const reached = s.kind === "achieved" && s.i <= active;
              const isCurrent = s.kind === "achieved" && s.i === active;
              const cls = ["sj-step", `sj-step--${s.kind}`, reached ? "sj-step--reached" : "", isCurrent ? "sj-step--current" : ""].join(" ");
              return (
                <div
                  key={s.i}
                  className={cls}
                  style={{
                    left: `${left}px`,
                    top: `${top}px`,
                    width: `${RUN}px`,
                    height: `${height}px`,
                    "--pc": s.kind === "future" ? "#475569" : pc,
                    cursor: s.kind !== "future" ? "pointer" : "default",
                  }}
                  onClick={() => s.kind !== "future" && handleStepClick(s.i)}
                  onKeyDown={(e) => {
                    if (s.kind !== "future" && (e.key === "Enter" || e.key === " ")) {
                      e.preventDefault();
                      handleStepClick(s.i);
                    }
                  }}
                  role={s.kind !== "future" ? "button" : undefined}
                  tabIndex={s.kind !== "future" ? 0 : undefined}
                >
                  <div className="sj-step-top" aria-hidden="true" />
                  <div className="sj-tread" />
                  {s.kind === "achieved" && (
                    <div className="sj-step-tag">
                      <span className="sj-step-num">{String(s.i + 1).padStart(2, "0")}</span>
                      <span className="sj-step-name">{s.m.short}</span>
                    </div>
                  )}
                  {s.kind === "goal" && (
                    <div className="sj-step-tag sj-step-tag--goal">
                      <span className="sj-goal-badge"><Lock size={12} aria-hidden /></span>
                      <span className="sj-step-name">{s.m.short}</span>
                      <span className="sj-goal-flag" aria-hidden><Rocket size={14} /></span>
                    </div>
                  )}
                  {s.kind === "future" && <div className="sj-step-tag sj-step-tag--future"><span>Future</span></div>}
                </div>
              );
            })}

            <div className={`sj-char ${celebrate ? "sj-char--celebrate" : ""}`} ref={charRef} aria-hidden>
              <div className="sj-char-glow" />
              <div className="sj-char-inner">
                <div className="sj-confetti" aria-hidden="true">
                  <span className="sj-spark sj-spark--1" />
                  <span className="sj-spark sj-spark--2" />
                  <span className="sj-spark sj-spark--3" />
                  <span className="sj-spark sj-spark--4" />
                  <span className="sj-spark sj-spark--5" />
                  <span className="sj-spark sj-spark--6" />
                </div>
                <svg width="64" height="100" viewBox="0 0 64 100" className="sj-char-svg">
                  <defs>
                    <radialGradient id="sjHead3D" cx="35%" cy="28%" r="68%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="38%" stopColor="#e4eeff" />
                      <stop offset="78%" stopColor="#9eb8e6" />
                      <stop offset="100%" stopColor="#5d78ad" />
                    </radialGradient>
                    <linearGradient id="sjTorso3D" x1="12%" y1="6%" x2="88%" y2="94%">
                      <stop offset="0%" stopColor="#f8fbff" />
                      <stop offset="36%" stopColor="#d7e6ff" />
                      <stop offset="76%" stopColor="#89a5d6" />
                      <stop offset="100%" stopColor="#4f699c" />
                    </linearGradient>
                    <linearGradient id="sjTorsoRim" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.65)" />
                      <stop offset="45%" stopColor="rgba(255,255,255,0)" />
                      <stop offset="100%" stopColor="rgba(227,179,65,0.35)" />
                    </linearGradient>
                    <linearGradient id="sjLimbL3D" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#f5f9ff" />
                      <stop offset="55%" stopColor="#b9cef2" />
                      <stop offset="100%" stopColor="#6984b8" />
                    </linearGradient>
                    <linearGradient id="sjLimbR3D" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#d8e7ff" />
                      <stop offset="55%" stopColor="#93afe0" />
                      <stop offset="100%" stopColor="#556fa3" />
                    </linearGradient>
                    <linearGradient id="sjLeg3D" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#dce8ff" />
                      <stop offset="50%" stopColor="#9ab4e3" />
                      <stop offset="100%" stopColor="#4d6596" />
                    </linearGradient>
                    <linearGradient id="sjShoe3D" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#dbe8ff" />
                      <stop offset="55%" stopColor="#7a95c7" />
                      <stop offset="100%" stopColor="#1e2a4a" />
                    </linearGradient>
                    <radialGradient id="sjHand3D" cx="35%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="65%" stopColor="#c9dcfa" />
                      <stop offset="100%" stopColor="#6f8ac0" />
                    </radialGradient>
                    <linearGradient id="sjGoldEmblem" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ffe599" />
                      <stop offset="50%" stopColor="#e3b341" />
                      <stop offset="100%" stopColor="#b57d18" />
                    </linearGradient>
                    <filter id="sjCharDepth" x="-25%" y="-15%" width="150%" height="140%">
                      <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#040814" floodOpacity="0.55" />
                    </filter>
                  </defs>

                  <g filter="url(#sjCharDepth)">
                    {/* Sculpted 3D Sneakers */}
                    <g className="sj-char-feet">
                      <ellipse className="sj-cfoot-sole" cx="23.5" cy="96.5" rx="9.2" ry="3.2" />
                      <ellipse className="sj-cfoot" cx="23.5" cy="94.6" rx="8.8" ry="4.4" fill="url(#sjShoe3D)" />
                      <path className="sj-cfoot-hi" d="M17.5 93.2 Q23.5 91.2 29.2 93.2" />

                      <ellipse className="sj-cfoot-sole" cx="40.5" cy="96.5" rx="9.2" ry="3.2" />
                      <ellipse className="sj-cfoot" cx="40.5" cy="94.6" rx="8.8" ry="4.4" fill="url(#sjShoe3D)" />
                      <path className="sj-cfoot-hi" d="M34.8 93.2 Q40.5 91.2 46.5 93.2" />
                    </g>

                    {/* Cylindrical 3D Legs */}
                    <g className="sj-char-legs">
                      <path className="sj-cleg" d="M27.5 60 L23.5 91.5" stroke="url(#sjLeg3D)" />
                      <path className="sj-cleg-hi" d="M25.6 62 L22 89.5" />
                      <path className="sj-cleg" d="M36.5 60 L40.5 91.5" stroke="url(#sjLeg3D)" />
                      <path className="sj-cleg-hi" d="M34.8 62 L38.6 89.5" />
                    </g>

                    {/* Upper Body (Breathing, Leaning & Hurrah Celebration) */}
                    <g className="sj-upper">
                      <g className="sj-char-body">
                        <g className="sj-breathing-group">
                          {/* Left Arm — pivots outward & upward (+138deg..+154deg) on celebrate */}
                          <g className="sj-arm sj-arm--l">
                            <circle className="sj-shoulder-cap" cx="17" cy="31" r="4.2" fill="url(#sjLimbL3D)" />
                            <path className="sj-carm" d="M17 31 Q12.5 39 11 45" stroke="url(#sjLimbL3D)" />
                            <path className="sj-carm sj-cforearm" d="M11 45 Q9.2 51 10 56.5" stroke="url(#sjLimbL3D)" />
                            <circle className="sj-chand" cx="10" cy="57.2" r="3.4" fill="url(#sjHand3D)" />
                          </g>

                          {/* Right Arm — pivots outward & upward (-138deg..-154deg) on celebrate */}
                          <g className="sj-arm sj-arm--r">
                            <circle className="sj-shoulder-cap" cx="47" cy="31" r="4.2" fill="url(#sjLimbR3D)" />
                            <path className="sj-carm" d="M47 31 Q51.5 39 53 45" stroke="url(#sjLimbR3D)" />
                            <path className="sj-carm sj-cforearm" d="M53 45 Q54.8 51 54 56.5" stroke="url(#sjLimbR3D)" />
                            <circle className="sj-chand" cx="54" cy="57.2" r="3.4" fill="url(#sjHand3D)" />
                          </g>

                          {/* Sculpted 3D Hoodie Torso */}
                          <g className="sj-torso">
                            <path className="sj-ctorso" d="M17 30 Q32 24.5 47 30 L45 61 Q32 66.5 19 61 Z" fill="url(#sjTorso3D)" />
                            <path className="sj-ctorso-rim" d="M17 30 Q32 24.5 47 30 L45 61 Q32 66.5 19 61 Z" fill="url(#sjTorsoRim)" />
                            {/* Specular shoulder highlight & hoodie hem */}
                            <path className="sj-ctorso-spec" d="M20 32.5 Q25.5 29.5 32 29.5" />
                            <path className="sj-ctorso-hem" d="M19.5 58.8 Q32 63.8 44.5 58.8" />
                            {/* Subtle ambient occlusion under chin */}
                            <ellipse className="sj-neck-ao" cx="32" cy="28.2" rx="7.2" ry="2.6" />
                            <text className="sj-cmark" x="32" y="48.5" textAnchor="middle" fill="url(#sjGoldEmblem)">SM</text>
                          </g>

                          {/* Sculpted 3D Head with Specular Rim & Expressive Face */}
                          <g className="sj-char-head">
                            <circle className="sj-cp" cx="32" cy="15.5" r="11.8" fill="url(#sjHead3D)" />
                            {/* Glossy 3D top-left specular crescent */}
                            <ellipse className="sj-head-spec" cx="27.4" cy="10.4" rx="4.2" ry="2.4" transform="rotate(-24 27.4 10.4)" />

                            {/* Normal Climbing Eyes */}
                            <g className="sj-eyes sj-eyes--normal">
                              <circle className="sj-eye" cx="27.6" cy="15.4" r="1.65" />
                              <circle className="sj-eye-glint" cx="27.0" cy="14.7" r="0.55" />
                              <circle className="sj-eye" cx="36.4" cy="15.4" r="1.65" />
                              <circle className="sj-eye-glint" cx="35.8" cy="14.7" r="0.55" />
                              <path className="sj-mouth-calm" d="M29.4 19.6 Q32 21.3 34.6 19.6" />
                            </g>

                            {/* Joyful Celebration Face (Step 15 Hurrah!) */}
                            <g className="sj-eyes-happy">
                              <path className="sj-eye-arc" d="M25.4 15.8 Q27.6 13.0 29.8 15.8" />
                              <path className="sj-eye-arc" d="M34.2 15.8 Q36.4 13.0 38.6 15.8" />
                              <path className="sj-mouth-cheer" d="M28.2 18.8 Q32 23.2 35.8 18.8 Z" />
                            </g>
                          </g>
                        </g>
                      </g>
                    </g>
                  </g>
                </svg>
              </div>
            </div>
            <div className="sj-shadow" ref={shadowRef} aria-hidden />
          </div>

          <aside className="sj-panel" style={{ "--pc": PHASE_COLOR[cur.phase] }} aria-live="polite">
            {celebrate && (
              <div className="sj-panel-celebrate"><Sparkles size={14} aria-hidden /> Live SaaS shipped — scaling to ContentGrit</div>
            )}
            <div className="sj-panel-top">
              <span className="sj-panel-icon"><CurIcon size={20} aria-hidden /></span>
              <div className="sj-panel-meta"><span className="sj-panel-phase">{cur.phase}</span><span className="sj-panel-when">{cur.when}</span></div>
              <span className="sj-panel-step">{String(active + 1).padStart(2, "0")}<i>/ {MILESTONES.length}</i></span>
            </div>
            <h2 className="sj-panel-title">{cur.title}</h2>
            <p className="sj-panel-tagline">{cur.tagline}</p>
            <p className="sj-panel-body">{cur.body}</p>
            {cur.impact && <p className="sj-panel-impact">{cur.impact}</p>}
            <div className="sj-panel-track" aria-hidden><span className="sj-panel-track-fill" style={{ width: `${(active / IDX_TOP) * 100}%` }} /></div>
            {active === IDX_TOP && (
              <div className="sj-panel-next"><span className="sj-panel-next-dot" /> Next summit in sight: <strong>Scaling the Studio → ContentGrit</strong></div>
            )}
          </aside>
        </div>
      </div>

      <div className="sj-outro">
        <div className="sj-outro-card">
          <span className="sj-outro-badge"><Rocket size={18} aria-hidden /></span>
          <h2 className="sj-outro-title">The summit ahead: <span className="sj-gold">Scaling the Studio → ContentGrit</span></h2>
          <p className="sj-outro-sub">Every step so far built the foundation. Right now the focus is growing DoItWithAI.tools Studio into a compounding commercial SaaS, evolving it into ContentGrit, and continuing to learn from first principles to build whatever AI software, agents, or hardware frontier comes next.</p>
          <a href="https://doitwithai.tools" target="_blank" rel="noopener noreferrer" className="sj-outro-link">Explore DoItWithAI.tools Studio <ArrowRight size={16} aria-hidden /></a>
        </div>
      </div>
    </section>
  );
}
