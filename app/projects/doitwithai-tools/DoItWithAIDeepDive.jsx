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
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  R2_ASSETS,
  TOC_CHAPTERS,
  HERO_METRICS,
  VELOCITY_ERAS,
  SEO_PILLARS,
  ARCH_TABS,
  ENGINEERING_DRAWERS,
  DISTRIBUTION_CHANNELS,
  SOLO_DISCIPLINES,
  BLOG_SPOKES,
  DOITWITHAI_FAQS,
} from "./doitwithaiData";
import "./deepDive.css";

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

export default function DoItWithAIDeepDive({ project, prevProject, nextProject }) {
  const [activeId, setActiveId] = useState(TOC_CHAPTERS[0].id);
  const [activeArchTab, setActiveArchTab] = useState(ARCH_TABS[0].id);
  const [openDrawers, setOpenDrawers] = useState({ [ENGINEERING_DRAWERS[0].id]: true });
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
    const elements = TOC_CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean);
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

  const toggleDrawer = (id) => {
    setOpenDrawers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleFaq = (idx) => {
    setOpenFaqs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const currentArch = ARCH_TABS.find((t) => t.id === activeArchTab) || ARCH_TABS[0];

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
            <span>12-Chapter Flagship Build Log · ~14 min read</span>
          </span>
        </div>

        {/* Hero Banner */}
        <header className="dd-hero">
          <div className="dd-hero-top">
            <div className="dd-brand-lockup">
              <img
                src={R2_ASSETS.logo.src}
                alt={R2_ASSETS.logo.alt}
                width={44}
                height={44}
                className="dd-logo-img"
              />
              <div className="dd-pill-row">
                <span className="dd-pill dd-pill--amber">Project 01 · Flagship SaaS</span>
                <span className="dd-pill dd-pill--blue">Live Commercial Platform</span>
                <span className="dd-pill">Solo Built · 2024–2026</span>
              </div>
            </div>
          </div>

          <h1 className="dd-hero-title">{project.title}</h1>
          <p className="dd-hero-lead">
            The complete 2.5+ year solo engineering, AI SEO, and product build log—from registering{" "}
            <strong>doitwithai.tools</strong> on July 3, 2024 and hand-coding the first prototype
            over 12 months, to shipping 109 free SEO tools, 960+ curated prompts, and a commercial
            Authority Content Writer Studio backed by 37+ PostgreSQL migrations and live Creem
            billing.
          </p>

          <div className="dd-kpi-grid">
            {HERO_METRICS.map((m) => (
              <div key={m.label} className="dd-kpi-tile">
                <span className="dd-kpi-val">{m.value}</span>
                <span className="dd-kpi-lbl">{m.label}</span>
              </div>
            ))}
          </div>

          <div className="dd-hero-actions">
            <div className="dd-cta-group">
              <a
                href="https://doitwithai.tools"
                target="_blank"
                rel="noopener noreferrer"
                className="dd-btn-primary"
              >
                <span>Visit DoItWithAI.tools</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <Link href="/contact" className="dd-btn-ghost">
                <span>Discuss an AI SEO or SaaS build</span>
              </Link>
            </div>

            <div className="dd-quick-jumps" aria-label="Quick section jumps">
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("studio-breakthrough")}
              >
                Jump to Studio
              </button>
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("saas-backend")}
              >
                Backend &amp; Security
              </button>
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("seo-architecture")}
              >
                SEO Architecture
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Sticky Horizontal Chapter Bar */}
        <nav className="dd-mobile-toc" aria-label="Chapter quick navigation">
          {TOC_CHAPTERS.map((ch) => (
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
              {TOC_CHAPTERS.map((ch) => (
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

          {/* Main 12-Chapter Content Stream */}
          <main className="dd-main">
            {/* Chapter 1 */}
            <section id="snapshot" className="dd-chapter">
              <div className="dd-eyebrow">
                <Sparkles size={13} aria-hidden="true" />
                <span>Chapter 01 · Executive Snapshot</span>
              </div>
              <h2 className="dd-h2">What DoItWithAI.tools is today</h2>
              <p className="dd-p">
                <strong>DoItWithAI.tools</strong> is my flagship solo-built product: a commercial
                AI SEO and content publishing platform uniting an organic pillar-cluster knowledge
                hub, <strong>109 free browser-based SEO utilities</strong>,{" "}
                <strong>960+ structured prompts</strong>, and the paid{" "}
                <strong>Authority Content Writer Studio</strong> under one roof.
              </p>
              <p className="dd-p">
                Rather than splitting content, tools, and SaaS monetization across disconnected
                experiments, every layer feeds the same growth loop. Free utilities attract daily
                practitioners from Google and AI search, pillar guides prove real methodology, and
                the Studio converts that trust into a multi-tenant workspace connected directly to
                each user&apos;s live website.
              </p>

              <EditorialFigure asset={R2_ASSETS.homepageHero} priority />

              <div className="dd-callout">
                <span className="dd-callout-label">Core Thesis</span>
                <p>
                  Talking about AI SEO is easy. Engineering a live commercial SaaS that practices
                  topical authority, multi-layer edge caching, RAG-powered internal linking, and
                  Zero-Trust billing in production is proof that compounds.
                </p>
              </div>
            </section>

            {/* Chapter 2 */}
            <section id="origin" className="dd-chapter">
              <div className="dd-eyebrow">
                <span>Chapter 02 · The Origin Story</span>
              </div>
              <h2 className="dd-h2">Hand-coding from scratch before modern AI coding assistants</h2>
              <p className="dd-p">
                The project began on <strong>July 3, 2024</strong> when I registered{" "}
                <code>doitwithai.tools</code> on Namecheap, designed the circular <code>dAI</code>{" "}
                chip monogram logo, and started building the first codebase manually. At that point,
                modern agentic coding workflows did not exist in the form we use today—every layout
                component, route, styling adjustment, visual asset, and technical SEO fix was coded
                and debugged by hand.
              </p>
              <p className="dd-p">
                That first prototype took roughly <strong>one full year</strong> of solo iteration.
                Small technical updates could consume days, and styling or performance bottlenecks
                had to be solved from first principles. Looking back, that slow Year 1 grind was not
                wasted time—it forced me to deeply understand Next.js rendering, Core Web Vitals,
                structured data, and UX architecture before accelerating with AI in Year 3.
              </p>

              <EditorialFigure asset={R2_ASSETS.domainProof} />

              <div className="dd-velocity-box">
                <h3 className="dd-velocity-title">
                  The Compounding Velocity Curve: 12 Months vs. 1 Month
                </h3>
                <div className="dd-velocity-list">
                  {VELOCITY_ERAS.map((item) => (
                    <div key={item.era} className="dd-velocity-item">
                      <div className="dd-velocity-head">
                        <span className="dd-velocity-era">{item.era}</span>
                        <span className="dd-velocity-dur">{item.duration}</span>
                      </div>
                      <h4 className="dd-velocity-name">{item.title}</h4>
                      <div className="dd-velocity-bar-track" aria-hidden="true">
                        <div
                          className={`dd-velocity-bar-fill dd-velocity-bar-fill--${item.tone}`}
                          style={{ width: `${item.barPercent}%` }}
                        />
                      </div>
                      <p className="dd-velocity-desc">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Chapter 3 */}
            <section id="topical-authority" className="dd-chapter">
              <div className="dd-eyebrow">
                <span>Chapter 03 · Topical Authority Pivot</span>
              </div>
              <h2 className="dd-h2">Escaping the random blogging trap through pillar clustering</h2>
              <p className="dd-p">
                Early on, I made the classic solo-publisher mistake: publishing scattered articles
                whenever an interesting AI topic appeared—covering random AI tools one week, AI
                learning and earning the next, then AI coding and general productivity apps. The
                writing took real effort, yet Google had no clear entity signal for what{" "}
                <code>doitwithai.tools</code> actually stood for.
              </p>
              <p className="dd-p">
                Fixing that required stepping back from publishing volume to study{" "}
                <strong>topical authority</strong> and <strong>pillar-cluster architecture</strong>.
                I pruned the scattered direction and locked the entire domain around one cohesive
                commercial pillar: <strong>AI SEO</strong>—covering how real practitioners rank
                across both Google Search and AI answer engines.
              </p>

              <div className="dd-compare-grid">
                <div className="dd-compare-card">
                  <span className="dd-compare-badge">Before · Diluted Signal</span>
                  <h3>Scattered General AI Topics</h3>
                  <ul className="dd-bullet-list">
                    <li>
                      <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                      <span>Unrelated posts on AI earning, coding tips, and random productivity apps.</span>
                    </li>
                    <li>
                      <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                      <span>Weak internal linking with no semantic parent-child hierarchy.</span>
                    </li>
                    <li>
                      <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                      <span>Hard for search engines to classify domain expertise or trust.</span>
                    </li>
                  </ul>
                </div>

                <div className="dd-compare-card dd-compare-card--after">
                  <span className="dd-compare-badge">After · Focused Entity</span>
                  <h3>AI SEO Pillar + Tool Spokes</h3>
                  <ul className="dd-bullet-list">
                    <li>
                      <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                      <span>Single core pillar (&ldquo;What is AI SEO?&rdquo;) anchored by tightly scoped guides.</span>
                    </li>
                    <li>
                      <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                      <span>Every guide links directly to matching interactive SEO tools and prompt packs.</span>
                    </li>
                    <li>
                      <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                      <span>Clear topical graph reinforced by consistent JSON-LD entity markup.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <Link href="/blogs" className="dd-spoke-link">
                <span>
                  Methodology Spoke: Topical Authority &amp; Pillar Clustering Case Study (Blog
                  Series)
                </span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </section>

            {/* Chapter 4 */}
            <section id="content-craft" className="dd-chapter">
              <div className="dd-eyebrow">
                <span>Chapter 04 · Content Craft &amp; GSC Discipline</span>
              </div>
              <h2 className="dd-h2">The 10-blog GSC launch rule and a 2-month master pillar</h2>
              <p className="dd-p">
                Instead of submitting a half-empty site to Google Search Console and hoping crawlers
                would figure it out later, I enforced a strict launch discipline: I wrote{" "}
                <strong>10 cohesive, deeply original AI SEO articles first</strong>—each with
                practical workflows, clear before-and-after examples, and custom visuals—before
                submitting the domain to Google Search Console.
              </p>
              <p className="dd-p">
                Individual articles routinely took 10 to 12 days of research, drafting, and editing.
                My cornerstone master guide, <em>&ldquo;What is AI SEO?&rdquo;</em>, took nearly{" "}
                <strong>two full months</strong> to research, illustrate, and refine. That slow,
                practitioner-grade editorial bar later became the exact blueprint encoded into the
                AI Content Writer Studio.
              </p>

              <EditorialFigure asset={R2_ASSETS.seoHub} />

              <Link href="/blogs" className="dd-spoke-link">
                <span>
                  Methodology Spoke: How I Write High-Authority AI SEO Content (Full Editorial
                  Workflow)
                </span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </section>

            {/* Chapter 5 */}
            <section id="seo-architecture" className="dd-chapter">
              <div className="dd-eyebrow">
                <span>Chapter 05 · SEO Engineering</span>
              </div>
              <h2 className="dd-h2">Technical, on-page, and white-hat off-page SEO in production</h2>
              <p className="dd-p">
                <code>DoItWithAI.tools</code> operates as a live technical SEO laboratory. Every
                architectural decision—from edge caching and canonical category routes to schema
                graphs and utility-led outreach—was built and verified in production rather than
                left as slide-deck advice.
              </p>

              <div className="dd-pillar-grid">
                {SEO_PILLARS.map((pillar) => (
                  <div key={pillar.tag} className="dd-pillar-card">
                    <span className="dd-pill dd-pill--amber">{pillar.tag}</span>
                    <h3>{pillar.title}</h3>
                    <ul className="dd-bullet-list">
                      {pillar.points.map((pt, i) => (
                        <li key={i}>
                          <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="dd-callout">
                <span className="dd-callout-label">GEO &amp; AI Search Readiness</span>
                <p>
                  Modern search visibility requires serving both Google&apos;s crawl graph and LLM
                  retrieval engines (ChatGPT Search, Gemini AI Overviews, Perplexity, Claude).
                  Pairing clean semantic HTML with 7+ JSON-LD schema types and concise, verifiable
                  practitioner answers keeps pages citation-ready across both worlds.
                </p>
              </div>
            </section>

            {/* Chapter 6 */}
            <section id="consolidation" className="dd-chapter">
              <div className="dd-eyebrow">
                <span>Chapter 06 · Strategic Consolidation</span>
              </div>
              <h2 className="dd-h2">Job pauses, split focus, and returning to the compounding asset</h2>
              <p className="dd-p">
                Building a multi-year product solo is rarely a straight line. Full-time work
                commitments forced temporary pauses on the site, and between sprints my attention
                split across standalone experiments—building local-first desktop AI agents, custom
                chatbots, and automation prototypes.
              </p>
              <p className="dd-p">
                Each side build sharpened my engineering depth, yet dividing effort across
                disconnected repos meant none of them received compounding distribution. The turning
                point came from a simple strategic audit: <code>doitwithai.tools</code> already had
                indexed authority and real organic clicks. Rather than chasing another cold-start
                domain, I committed to pouring every accumulated skill—SEO, full-stack systems, and
                AI agent orchestration—straight back into this single flagship asset.
              </p>

              <div className="dd-callout">
                <span className="dd-callout-label">Why Focus Won</span>
                <p>
                  Every hour spent on standalone experiments reset distribution to zero. Consolidating
                  all AI engineering back into an existing organic domain turned code commits into
                  compounding business equity.
                </p>
              </div>
            </section>

            {/* Chapter 7 */}
            <section id="tools-prompts" className="dd-chapter">
              <div className="dd-eyebrow">
                <span>Chapter 07 · Utility-First Product Shift</span>
              </div>
              <h2 className="dd-h2">Expanding from blogs to 109 free SEO tools and 960+ prompts</h2>
              <p className="dd-p">
                As AI Overviews and chat-based answers reshaped search behavior, I made a deliberate
                product bet: passive blog reading may face higher friction in the future, but{" "}
                <strong>interactive browser utilities never go out of style</strong>. Practitioners
                still need fast, accurate tools to audit headings, inspect schema, check keyword
                density, generate infographics, and benchmark E-E-A-T signals.
              </p>
              <p className="dd-p">
                I engineered <strong>109 free browser-based SEO and content tools</strong> spanning
                On-Page SEO, Technical SEO, Keyword Research, AI Search &amp; GEO, Social Media,
                Content Writing, Off-Page SEO, and Content Conversion—alongside portable offline{" "}
                <code>.ZIP</code> tool kits and a companion Chrome extension.
              </p>

              <EditorialFigure asset={R2_ASSETS.toolsHub} />

              <p className="dd-p">
                To bridge the gap between static checklists and hands-on execution, I also built a{" "}
                <strong>960+ structured prompt library</strong> organized by practitioner workflow
                (Local SEO, On-Page E-E-A-T, Technical SEO, YouTube/Shorts/Reels/TikTok scripts, and
                infographic briefs), with each prompt pack linking directly into its matching Studio
                tool.
              </p>

              <EditorialFigure asset={R2_ASSETS.promptsLibrary} />
            </section>

            {/* Chapter 8 */}
            <section id="studio-breakthrough" className="dd-chapter">
              <div className="dd-eyebrow">
                <Cpu size={13} aria-hidden="true" />
                <span>Chapter 08 · The 1-Month Studio Breakthrough</span>
              </div>
              <h2 className="dd-h2">
                Shipping the commercial Authority Content Writer Studio in ~30 days
              </h2>
              <p className="dd-p">
                The defining milestone of the entire 2.5+ year journey is the contrast in build
                velocity. My first static prototype took <strong>12 months</strong>. Yet the largest
                and most complex commercial release in the platform&apos;s history—the{" "}
                <strong>Authority Content Writer Studio</strong>—took roughly{" "}
                <strong>one month</strong> to architect and ship.
              </p>
              <p className="dd-p">
                That speed was not luck—it was the dividend of everything built before it. Years of
                SEO practice, UI/UX design, and hands-on AI agent engineering converged with modern
                AI development workflows so I could focus on solving the real flaws of generic AI
                writing tools.
              </p>

              <EditorialFigure asset={R2_ASSETS.writerLanding} />

              <p className="dd-p">
                Most AI writers generate generic text in a vacuum—hallucinating internal links,
                ignoring your brand visuals, and skipping live SERP benchmarks. In{" "}
                <strong>DoItWithAI Studio</strong>, you connect your website once and the workspace
                syncs your live sitemap (171 to 413+ URLs per domain), indexes real internal pages
                for <strong>RAG-backed internal linking</strong>, automatically fetches your brand
                logo and embeds it inside generated 1200×630 featured visuals and Infographic Studio
                V5 outputs, injects contextual CTAs, scores drafts live against Google SERP
                competitors (including 1-click NLP term fixes), and publishes directly to WordPress
                alongside 3-in-1 SEO Workbenches, 10+ social/email channels, and an Editorial
                Planner.
              </p>

              <EditorialFigure asset={R2_ASSETS.studioEditor} />
            </section>

            {/* Chapter 9 */}
            <section id="saas-backend" className="dd-chapter">
              <div className="dd-eyebrow">
                <ShieldCheck size={13} aria-hidden="true" />
                <span>Chapter 09 · Zero-Trust SaaS Backend &amp; Admin Studio</span>
              </div>
              <h2 className="dd-h2">
                Production multi-tenancy, atomic quotas, Creem billing, and Admin Ops
              </h2>
              <p className="dd-p">
                Turning an organic content hub into a commercial multi-tenant SaaS required
                re-engineering the backend around strict Zero-Trust guarantees. Every domain
                workspace operates in isolation across <strong>37+ Supabase SQL migrations</strong>,
                Cloudflare Workers, Durable Objects, KV caching, and live Creem Merchant-of-Record
                billing.
              </p>

              <EditorialFigure asset={R2_ASSETS.workspaceHub} />

              {/* Interactive 4-Tab Architecture Switcher */}
              <div className="dd-tabs-wrap">
                <div className="dd-tab-bar" role="tablist" aria-label="SaaS architecture layers">
                  {ARCH_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeArchTab === tab.id}
                      onClick={() => setActiveArchTab(tab.id)}
                      className={`dd-tab-btn ${
                        activeArchTab === tab.id ? "dd-tab-btn--active" : ""
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="dd-tab-panel" role="tabpanel">
                  <h3>{currentArch.headline}</h3>
                  <p className="dd-tab-summary">{currentArch.summary}</p>
                  <ul className="dd-bullet-list">
                    {currentArch.bullets.map((b, i) => (
                      <li key={i}>
                        <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Collapsible Engineering Proof Drawers */}
              <div className="dd-accordion-stack">
                {ENGINEERING_DRAWERS.map((drawer) => {
                  const isOpen = !!openDrawers[drawer.id];
                  return (
                    <div
                      key={drawer.id}
                      className={`dd-accordion-item ${isOpen ? "dd-accordion-item--open" : ""}`}
                    >
                      <button
                        type="button"
                        className="dd-accordion-trigger"
                        aria-expanded={isOpen}
                        onClick={() => toggleDrawer(drawer.id)}
                      >
                        <span className="dd-accordion-meta">
                          <span className="dd-accordion-tag">{drawer.tag}</span>
                          <span>{drawer.title}</span>
                        </span>
                        <ChevronDown size={17} className="dd-chevron" aria-hidden="true" />
                      </button>
                      <div className="dd-accordion-collapse" aria-hidden={!isOpen}>
                        <div className="dd-accordion-inner">
                          <div className="dd-accordion-body">{drawer.body}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Chapter 10 */}
            <section id="distribution" className="dd-chapter">
              <div className="dd-eyebrow">
                <span>Chapter 10 · Multi-Platform Distribution &amp; AI Video</span>
              </div>
              <h2 className="dd-h2">Operating a one-person growth and video production engine</h2>
              <p className="dd-p">
                Shipping software in silence rarely produces traction. Alongside engineering and
                SEO, I built a multi-platform distribution system covering Medium, Dev.to,
                Pinterest, Instagram, Facebook, TikTok, and YouTube—treating content packaging and
                AI-assisted video production as first-class engineering workflows rather than
                afterthoughts.
              </p>

              <div className="dd-table-wrap">
                <table className="dd-table">
                  <thead>
                    <tr>
                      <th>Platform</th>
                      <th>Content Format</th>
                      <th>Strategic Role</th>
                      <th>Systematization</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DISTRIBUTION_CHANNELS.map((row) => (
                      <tr key={row.platform}>
                        <td>{row.platform}</td>
                        <td>{row.format}</td>
                        <td>{row.role}</td>
                        <td>{row.system}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <Link href="/blogs" className="dd-spoke-link">
                <span>
                  Methodology Spoke: Solo Founder Social Distribution &amp; AI Video Workflows
                </span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </section>

            {/* Chapter 11 */}
            <section id="solo-founder" className="dd-chapter">
              <div className="dd-eyebrow">
                <Layers size={13} aria-hidden="true" />
                <span>Chapter 11 · Solo Introvert Founder Reality</span>
              </div>
              <h2 className="dd-h2">Six disciplines owned end-to-end with zero team or PR</h2>
              <p className="dd-p">
                Every pixel, SQL migration, SEO audit, blog guide, tool utility, billing webhook,
                and video workflow on <code>DoItWithAI.tools</code> was built solo—without external
                funding, a marketing agency, or a public-relations network. Working quietly as an
                introverted builder turned out to be an unexpected structural advantage: zero
                coordination drag and immediate feedback loops between search data and production
                code.
              </p>

              <div className="dd-disciplines-grid">
                {SOLO_DISCIPLINES.map((d) => (
                  <div key={d.name} className="dd-discipline-card">
                    <h3>{d.name}</h3>
                    <p>{d.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Chapter 12 */}
            <section id="whats-next" className="dd-chapter">
              <div className="dd-eyebrow">
                <BookOpen size={13} aria-hidden="true" />
                <span>Chapter 12 · Next Horizon, Deep-Dive Spokes &amp; FAQs</span>
              </div>
              <h2 className="dd-h2">
                The upcoming Content Authority &amp; Proof OS evolution
              </h2>
              <p className="dd-p">
                The next phase of this platform goes beyond generating well-structured articles. As
                AI-generated noise floods search results, the real moat shifts from{" "}
                <em>producing text</em> to <strong>proving authentic authority and research provenance</strong>.
                Everything built inside <code>DoItWithAI.tools</code>—live sitemap indexing, RAG
                grounding, brand-aware visuals, and Zero-Trust multi-tenancy—is laying the direct
                foundation for <strong>the upcoming Content Authority &amp; Proof OS evolution</strong>.
              </p>

              {/* Related Blog Spokes Hub */}
              <div className="dd-disciplines-grid">
                {BLOG_SPOKES.map((spoke) => (
                  <Link
                    key={spoke.title}
                    href={spoke.href}
                    className="dd-discipline-card"
                    style={{ textDecoration: "none", display: "block" }}
                  >
                    <span className="dd-pill dd-pill--blue" style={{ marginBottom: "8px" }}>
                      {spoke.chapter} · {spoke.status}
                    </span>
                    <h3>{spoke.title}</h3>
                  </Link>
                ))}
              </div>

              {/* Expandable FAQ Accordion (mirrors FAQPage JSON-LD) */}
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
                {DOITWITHAI_FAQS.map((faq, idx) => {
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

              {/* Stack & Proof Closing CTA */}
              <div className="dd-closing-cta">
                <div>
                  <h3>Want to test the platform or build an AI SEO system together?</h3>
                  <p>
                    Explore all 109 free tools and the Writer Studio live, or reach out if you need
                    technical AI SEO architecture or a custom full-stack AI system.
                  </p>
                </div>
                <div className="dd-cta-group">
                  <a
                    href="https://doitwithai.tools"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dd-btn-primary"
                  >
                    <span>Open DoItWithAI.tools</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <Link href="/contact" className="dd-btn-ghost">
                    <span>Work With Me</span>
                  </Link>
                </div>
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
