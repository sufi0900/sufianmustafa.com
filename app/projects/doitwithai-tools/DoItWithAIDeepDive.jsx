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
  Network,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  R2_ASSETS,
  TOC_CHAPTERS,
  HERO_METRICS,
  EVOLUTION_PHASES,
  SEO_PILLARS,
  ARCH_TABS,
  ENGINEERING_DRAWERS,
  DISTRIBUTION_CHANNELS,
  SOLO_DISCIPLINES,
  DOITWITHAI_FAQS,
} from "./doitwithaiData";
import ProjectAdjacentNav from "../ProjectAdjacentNav";
import "./deepDive.css";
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
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <div className="arch-mode-bar" role="navigation" aria-label="Project view mode">
              <Link
                href="/projects/doitwithai-tools"
                className="arch-mode-link arch-mode-link--active"
                aria-current="page"
              >
                <BookOpen size={13} aria-hidden="true" />
                <span>Deep Dive</span>
              </Link>
              <Link href="/projects/doitwithai-tools/architecture" className="arch-mode-link">
                <Network size={13} aria-hidden="true" />
                <span>Architecture Spec</span>
              </Link>
            </div>
            <span className="dd-reading-badge">
              <Clock size={13} aria-hidden="true" />
              <span>12-Chapter Flagship Build Log · ~18 min read</span>
            </span>
          </div>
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
                <span className="dd-pill">Solo Built · Since July 2024</span>
              </div>
            </div>
          </div>

          <h1 className="dd-hero-title">{project.title}</h1>
          <p className="dd-hero-lead">
            The complete 2.5+ year solo engineering, AI SEO, and product build log behind{" "}
            <strong>doitwithai.tools</strong>—tracing how a hand-coded website started in July 2024
            evolved through topical authority pivots, cornerstone SEO research, 109 free browser
            utilities, and 960+ structured prompts into a commercial multi-tenant AI Content Writer
            Studio powered by live sitemap retrieval and production SaaS billing.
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
              <Link href="/projects/doitwithai-tools/architecture" className="dd-btn-ghost">
                <Network size={15} aria-hidden="true" />
                <span>View Architecture Spec</span>
              </Link>
              <Link href="/contact" className="dd-btn-ghost">
                <span>Discuss an AI SEO or SaaS build</span>
              </Link>
            </div>

            <div className="dd-quick-jumps" aria-label="Quick section jumps">
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("studio-architecture")}
              >
                Jump to Studio
              </button>
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("saas-backend")}
              >
                SaaS Architecture
              </button>
              <button
                type="button"
                className="dd-jump-chip"
                onClick={() => scrollToSection("seo-architecture")}
              >
                SEO Engineering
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
              <h2 className="dd-h2">What DoItWithAI.tools is today and why it matters</h2>
              <p className="dd-p">
                <strong>DoItWithAI.tools</strong> is my flagship solo-built product: a commercial AI
                SEO and content publishing platform that unites an organic pillar-cluster editorial
                hub, <strong>109 free browser-based SEO utilities</strong>,{" "}
                <strong>960+ workflow-grouped prompts</strong>, and the paid{" "}
                <strong>Authority Content Writer Studio</strong> inside a single coherent system.
              </p>
              <p className="dd-p">
                Most digital builders split their work across disconnected silos—a blog on one
                domain, a handful of free widgets on another, and a SaaS prototype with zero organic
                traffic on a third. Every layer of <code>DoItWithAI.tools</code> was architected to
                reinforce the same compounding loop. Free browser utilities attract daily
                practitioners from Google and AI answer engines, deeply researched pillar guides
                demonstrate real-world methodology, and the commercial Studio converts that earned
                trust into a multi-tenant workspace connected directly to each user&apos;s live
                website.
              </p>
              <p className="dd-p">
                For founders, agency leads, and engineering teams evaluating my work, this project
                is the clearest proof of how I operate. It is not a static portfolio demo or a
                weekend wrapper around a chat prompt—it is a production web platform spanning over
                two and a half years of continuous technical SEO, editorial discipline, full-stack
                engineering, database design, billing integration, and multi-channel distribution.
              </p>

              <EditorialFigure asset={R2_ASSETS.homepageHero} priority />

              <div className="dd-callout">
                <span className="dd-callout-label">Core Principle</span>
                <p>
                  Writing theory about AI SEO is easy. Engineering a live commercial SaaS that
                  practices topical authority, edge performance, website-aware internal linking, and
                  production billing under real search conditions is proof that compounds.
                </p>
              </div>
            </section>

            {/* Chapter 2 */}
            <section id="origin" className="dd-chapter">
              <div className="dd-eyebrow">
                <span>Chapter 02 · The Foundation Era</span>
              </div>
              <h2 className="dd-h2">
                Starting from scratch: domain, brand identity, and hand-coded architecture
              </h2>
              <p className="dd-p">
                The foundation of <code>DoItWithAI.tools</code> began in <strong>July 2024</strong>.
                Before writing a single line of application code, I spent deliberate time on brand
                positioning—choosing a domain name that immediately communicated practical action
                rather than passive hype, designing the circular <code>dAI</code> microchip monogram
                logo, and establishing a clean visual language that felt engineered rather than
                templated.
              </p>
              <p className="dd-p">
                When I started building the first codebase, modern agentic coding workflows were not
                what they are today. Nearly every part of the initial platform was written, styled,
                and debugged manually from first principles. Building custom layouts, structuring
                Next.js App Router routes, configuring Sanity CMS schemas, designing custom article
                visuals, and resolving technical SEO bugs took roughly{" "}
                <strong>an entire year</strong> of steady solo iteration.
              </p>
              <p className="dd-p">
                In that first year, even small technical upgrades could take days of troubleshooting
                across caching layers, responsive breakpoints, metadata generation, and Core Web
                Vitals. While that pace felt demanding at the time, it built an irreplaceable
                foundation: I learned exactly how modern Next.js applications behave in production,
                how search crawlers parse rendered HTML and structured data, and where subtle UI
                friction causes visitors to bounce. Every major architectural breakthrough that came
                later stood directly on top of those Year 1 fundamentals.
              </p>

              <div className="dd-velocity-box">
                <h3 className="dd-velocity-title">
                  2.5+ Year Platform Evolution: From Hand-Coded Prototype to Commercial SaaS
                </h3>
                <div className="dd-velocity-list">
                  {EVOLUTION_PHASES.map((item) => (
                    <div key={item.era} className="dd-velocity-item">
                      <div className="dd-velocity-head">
                        <span className="dd-velocity-era">{item.era}</span>
                        <span className="dd-velocity-dur">{item.milestone}</span>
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
              <h2 className="dd-h2">
                Escaping scattered blogging through topical authority and pillar clustering
              </h2>
              <p className="dd-p">
                Once the first version of the site was live, I ran straight into the classic
                early-publisher trap. Whenever an interesting AI topic caught my attention, I wrote
                about it—publishing a guide on random AI tools one week, an article on AI learning
                and earning the next, followed by pieces on AI coding and general productivity apps.
                Each article took genuine effort, yet the site lacked a unified topical center.
              </p>
              <p className="dd-p">
                Search engines do not reward isolated effort on scattered topics; they reward clear
                entity classification and semantic depth. When a new domain covers five unrelated
                categories simultaneously, Google struggles to decide which queries that domain
                deserves to represent. Recognizing that structural bottleneck took real patience and
                research into <strong>topical authority</strong> and{" "}
                <strong>pillar-cluster architecture</strong>.
              </p>
              <p className="dd-p">
                I made a decisive strategic pivot: instead of competing as a generic AI news or
                productivity blog, I anchored the entire domain around one durable, high-intent
                pillar—<strong>AI SEO</strong>. Every supporting guide, every internal link, and
                eventually every free browser tool and prompt workflow was mapped back to that
                central entity, creating a tight semantic graph that both Google and AI retrieval
                engines could immediately classify and trust.
              </p>

              <div className="dd-compare-grid">
                <div className="dd-compare-card">
                  <span className="dd-compare-badge">Before · Diluted Entity Signal</span>
                  <h3>Scattered General AI Blogging</h3>
                  <ul className="dd-bullet-list">
                    <li>
                      <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                      <span>
                        Unconnected posts spanning AI earning, coding tips, and general productivity
                        tools with no shared search intent.
                      </span>
                    </li>
                    <li>
                      <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                      <span>
                        Weak internal linking with no clear parent pillar or semantic cluster
                        boundaries.
                      </span>
                    </li>
                    <li>
                      <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                      <span>
                        Difficult for search crawlers to establish domain expertise or topical
                        relevance.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="dd-compare-card dd-compare-card--after">
                  <span className="dd-compare-badge">After · Compounding Entity Graph</span>
                  <h3>Focused AI SEO Pillar + Tool Spokes</h3>
                  <ul className="dd-bullet-list">
                    <li>
                      <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                      <span>
                        One cornerstone pillar (&ldquo;What is AI SEO?&rdquo;) reinforced by tightly
                        scoped on-page, technical, and schema guides.
                      </span>
                    </li>
                    <li>
                      <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                      <span>
                        Every editorial guide links naturally into matching interactive SEO tools
                        and structured prompt libraries.
                      </span>
                    </li>
                    <li>
                      <CheckCircle2 size={14} className="dd-bullet-icon" aria-hidden="true" />
                      <span>
                        Consistent JSON-LD entity relationships connecting author expertise, guides,
                        and software utilities.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Chapter 4 */}
            <section id="content-craft" className="dd-chapter">
              <div className="dd-eyebrow">
                <span>Chapter 04 · Content Craft &amp; GSC Launch Discipline</span>
              </div>
              <h2 className="dd-h2">
                The 10-article GSC launch rule and two months of cornerstone research
              </h2>
              <p className="dd-p">
                Most new websites are submitted to Google Search Console the moment a homepage and
                one thin blog post go live. I chose a much more disciplined approach. Before
                submitting <code>doitwithai.tools</code> to Google Search Console for indexing, I
                planned and wrote <strong>10 cohesive, deeply original AI SEO articles</strong> so
                that Google&apos;s very first crawl encountered a rich, unmistakable topical cluster
                rather than an empty shell.
              </p>
              <p className="dd-p">
                My editorial bar was intentionally slow and practitioner-driven. Standard articles
                regularly took 10 to 12 days of research, outlining, custom visual design, and
                human editing—ensuring every guide offered real workflows, before-and-after
                rewrites, and actionable checklists instead of surface-level summaries.
              </p>
              <p className="dd-p">
                That commitment peaked with my flagship pillar guide,{" "}
                <em>&ldquo;What is AI SEO?&rdquo;</em>, which took nearly{" "}
                <strong>two full months</strong> to research, structure, illustrate, and refine.
                Doing that work manually taught me what separates forgettable AI-generated text from
                content that genuinely earns trust—and those exact editorial principles later shaped
                every workflow inside the Authority Content Writer Studio.
              </p>

              <EditorialFigure asset={R2_ASSETS.seoHub} />
            </section>

            {/* Chapter 5 */}
            <section id="seo-architecture" className="dd-chapter">
              <div className="dd-eyebrow">
                <span>Chapter 05 · Production SEO Engineering</span>
              </div>
              <h2 className="dd-h2">
                Technical, on-page, and white-hat off-page SEO built into the stack
              </h2>
              <p className="dd-p">
                Rather than treating SEO as a post-launch checklist, I engineered{" "}
                <code>DoItWithAI.tools</code> as a live technical SEO laboratory. Every layer of the
                codebase—from routing and edge caching to structured data and utility-led outreach—is
                built to perform cleanly in both traditional Google Search and modern AI answer
                engines.
              </p>
              <p className="dd-p">
                On the technical side, the site runs on Next.js and TypeScript deployed to
                Cloudflare Workers with multi-layer caching, webhook-driven invalidation, automated
                IndexNow notifications, dynamic OpenGraph card generation, and clean canonical
                category routes. On the semantic side, over seven distinct JSON-LD schema types link
                the brand entity, author credentials, articles, FAQs, and software tools into one
                machine-readable graph.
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
                <span className="dd-callout-label">Google + AI Search Readiness</span>
                <p>
                  Modern search visibility requires serving both Google&apos;s crawl graph and LLM
                  retrieval engines (ChatGPT Search, Gemini AI Overviews, Perplexity, Claude).
                  Pairing fast server-rendered HTML with clean heading hierarchies, verifiable
                  practitioner workflows, and complete JSON-LD graphs keeps pages citation-ready
                  across both worlds.
                </p>
              </div>
            </section>

            {/* Chapter 6 */}
            <section id="consolidation" className="dd-chapter">
              <div className="dd-eyebrow">
                <span>Chapter 06 · Strategic Consolidation</span>
              </div>
              <h2 className="dd-h2">
                Navigating pauses, parallel AI builds, and returning to the compounding asset
              </h2>
              <p className="dd-p">
                Building a multi-year product independently is rarely linear. Full-time engineering
                and SEO commitments required temporary pauses on the platform, and between major
                cycles my curiosity pulled me into building separate applied AI systems—local-first
                desktop voice agents, custom chatbots, and workflow automation prototypes.
              </p>
              <p className="dd-p">
                Those parallel builds dramatically accelerated my understanding of LLM orchestration,
                structured tool calling, prompt architecture, and systems reliability. Yet splitting
                focus across multiple unconnected repositories had a clear opportunity cost: every
                new experiment started from zero organic distribution.
              </p>
              <p className="dd-p">
                Stepping back to audit where my time produced the highest long-term leverage led to
                a decisive turning point. <code>DoItWithAI.tools</code> already had indexed topical
                authority and real organic search clicks. Consolidating all of my accumulated skills—
                technical SEO, editorial craft, full-stack web architecture, and applied AI systems
                engineering—back into this single domain turned every new feature into compounding
                product equity.
              </p>

              <div className="dd-callout">
                <span className="dd-callout-label">Strategic Turning Point</span>
                <p>
                  New side projects reset distribution back to zero. Pouring applied AI engineering
                  into a domain that already holds search equity turns every code release into
                  compounding organic growth.
                </p>
              </div>
            </section>

            {/* Chapter 7 */}
            <section id="tools-prompts" className="dd-chapter">
              <div className="dd-eyebrow">
                <span>Chapter 07 · Utility-First Product Expansion</span>
              </div>
              <h2 className="dd-h2">
                Expanding beyond blogs: 109 free browser SEO tools and 960+ prompts
              </h2>
              <p className="dd-p">
                As AI Overviews and conversational search engines began answering simple
                informational queries directly on the results page, I made a deliberate strategic
                shift. Pure informational blog posts face growing click compression, whereas{" "}
                <strong>interactive browser utilities</strong> remain genuinely irreplaceable.
                Practitioners still need fast, reliable interfaces to inspect schema markup, audit
                heading hierarchies, analyze SERP snippets, check keyword density, evaluate E-E-A-T
                evidence, and build visual infographics.
              </p>
              <p className="dd-p">
                To capture that durable demand, I designed and shipped{" "}
                <strong>109 free browser-based SEO and content tools</strong> spanning On-Page SEO,
                Technical SEO, Keyword Research, AI Search &amp; GEO, Social Media, Content Writing,
                Off-Page SEO, and Content Conversion. Alongside the live web tools, I engineered
                portable offline HTML5 tool kits and a companion Chrome extension so users can run
                core checks directly in their daily browser workflow.
              </p>

              <EditorialFigure asset={R2_ASSETS.toolsHub} />

              <p className="dd-p">
                Tools solve execution, while structured workflows solve thinking. To connect the
                two, I curated and structured <strong>960+ copyable prompts</strong> grouped into
                real practitioner workflows—covering Local SEO &amp; Google Business Profiles,
                On-Page E-E-A-T &amp; Readability, Technical SEO, and YouTube, Shorts, Reels, and
                TikTok video scripting. Each prompt collection links directly to its companion
                interactive tool so visitors can move seamlessly from strategy to output.
              </p>

              <EditorialFigure asset={R2_ASSETS.promptsLibrary} />
            </section>

            {/* Chapter 8 */}
            <section id="studio-architecture" className="dd-chapter">
              <div className="dd-eyebrow">
                <Cpu size={13} aria-hidden="true" />
                <span>Chapter 08 · The Flagship Release</span>
              </div>
              <h2 className="dd-h2">
                Engineering the commercial Authority Content Writer Studio
              </h2>
              <p className="dd-p">
                The culmination of more than two and a half years of SEO practice, editorial
                standards, UI design, and applied AI engineering is the{" "}
                <strong>Authority Content Writer Studio</strong>. Every flaw I had personally
                experienced while testing mainstream AI writing tools became a concrete engineering
                requirement for this workspace.
              </p>
              <p className="dd-p">
                Most AI content generators operate blind. They know nothing about your actual
                website, invent broken or irrelevant internal links, ignore your visual brand
                identity, omit calls to action, and hand you a generic wall of text disconnected
                from live search competitors. The Studio was architected from the ground up to solve
                those exact gaps in one unified workflow.
              </p>

              <EditorialFigure asset={R2_ASSETS.writerLanding} />

              <p className="dd-p">
                Inside <strong>DoItWithAI Studio</strong>, you connect your website once and the
                platform crawls and indexes your live XML sitemap (handling hundreds of URLs per
                domain). From that point forward, every article is grounded in your real site
                architecture:
              </p>

              <ul className="dd-bullet-list" style={{ marginBottom: "18px" }}>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Website-Aware Semantic Internal Linking:</strong> Uses vector retrieval
                    over your synced sitemap inventory to place contextually relevant internal links
                    pointing to real live pages on your domain.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Automated Brand Visuals &amp; Infographic Studio:</strong> Automatically
                    fetches your connected site&apos;s brand logo and embeds it directly inside
                    generated 1200×630 featured headers and section infographics, paired with
                    natural contextual calls to action.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Live Google SERP Benchmarking &amp; 1-Click NLP Fixes:</strong> Scores
                    drafts live against competing search results across word depth, heading
                    structure, NLP term coverage, and visuals—with 1-click WordPress publishing and
                    inline editorial controls so human authors stay in charge of final quality.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="dd-bullet-icon" aria-hidden="true" />
                  <span>
                    <strong>Unified Growth Workbenches:</strong> Connects the Content Writer
                    directly to On-Page, Technical, and Off-Page SEO Workbenches, an Editorial
                    Planner, Email Newsletter drafting, and 10 social distribution channels.
                  </span>
                </li>
              </ul>

              <EditorialFigure asset={R2_ASSETS.studioEditor} />
            </section>

            {/* Chapter 9 */}
            <section id="saas-backend" className="dd-chapter">
              <div className="dd-eyebrow">
                <ShieldCheck size={13} aria-hidden="true" />
                <span>Chapter 09 · Multi-Tenant SaaS Backend &amp; Operations</span>
              </div>
              <h2 className="dd-h2">
                Production database architecture, transactional metering, billing, and admin ops
              </h2>
              <p className="dd-p">
                Transitioning an organic publishing and utility site into a commercial multi-tenant
                SaaS required re-architecting the backend with production-grade reliability. Every
                connected website runs inside an isolated tenant workspace backed by{" "}
                <strong>37+ versioned PostgreSQL migrations</strong> on Supabase, global edge
                execution on Cloudflare Workers, Durable Object job coordination, and live Creem
                Merchant-of-Record billing.
              </p>
              <p className="dd-p">
                Equally important was building a dedicated internal operations console alongside the
                customer app—giving me clean operational visibility into subscriber accounts, AI
                provider routing health, quota diagnostics, and living product documentation without
                bloating the public user interface.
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
              <h2 className="dd-h2">
                Running an organic distribution and AI video production system solo
              </h2>
              <p className="dd-p">
                Great software without distribution stays invisible. Alongside full-stack
                engineering and SEO, I built a complete multi-platform marketing and content
                distribution engine covering{" "}
                <strong>Medium, Dev.to, Pinterest, Instagram, Facebook, TikTok, and YouTube</strong>.
                Rather than posting ad-hoc links, each channel was studied for its native discovery
                mechanics and visual format.
              </p>
              <p className="dd-p">
                A major part of that system has been mastering{" "}
                <strong>AI-assisted video creation</strong>—producing both long-form product
                walkthroughs and short-form vertical Reels, TikToks, and Shorts using structured
                hooks, worked SEO examples, kinetic captions, and automated multi-slide carousel
                video pipelines for visual search platforms like Pinterest.
              </p>

              <div className="dd-table-wrap">
                <table className="dd-table">
                  <thead>
                    <tr>
                      <th>Platform</th>
                      <th>Content Format</th>
                      <th>Strategic Role</th>
                      <th>Execution System</th>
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
            </section>

            {/* Chapter 11 */}
            <section id="solo-founder" className="dd-chapter">
              <div className="dd-eyebrow">
                <Layers size={13} aria-hidden="true" />
                <span>Chapter 11 · End-to-End Solo Execution</span>
              </div>
              <h2 className="dd-h2">Six core disciplines owned end-to-end by one builder</h2>
              <p className="dd-p">
                Every layer of <code>DoItWithAI.tools</code>—brand identity, responsive UI design,
                109 browser tools, the commercial Writer Studio, 37+ database migrations, live
                billing, technical SEO, editorial research, video production, and multi-channel
                marketing—was built and operated solo with zero external funding, no agency team,
                and no public-relations machinery behind it.
              </p>
              <p className="dd-p">
                Operating quietly and independently turned out to be an asymmetric engineering
                advantage. There is zero handoff friction between disciplines: when a search crawl
                audit reveals a structural weakness, or when a real workflow exposes UX friction,
                the exact same person who diagnosed the issue designs and ships the production fix
                the very same day.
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
                <span>Chapter 12 · Next Horizon &amp; FAQs</span>
              </div>
              <h2 className="dd-h2">
                Preparing the upcoming Content Authority &amp; Proof OS evolution
              </h2>
              <p className="dd-p">
                As AI-generated content floods search results, the long-term advantage shifts away
                from simply generating more words toward{" "}
                <strong>proving authentic authority, research depth, and verifiable provenance</strong>.
                Everything already running in production on <code>DoItWithAI.tools</code>—live
                sitemap indexing, semantic internal linking, brand-aware visual generation, 109
                practical utilities, and multi-tenant SaaS infrastructure—is laying the direct
                foundation for{" "}
                <strong>the upcoming Content Authority &amp; Proof OS evolution</strong>.
              </p>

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
                  <h3>Want to explore the platform or build an AI SEO system together?</h3>
                  <p>
                    Try all 109 free SEO tools and the Writer Studio live, or reach out if you need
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
            <ProjectAdjacentNav prevProject={prevProject} nextProject={nextProject} />
          </main>
        </div>
      </div>
    </div>
  );
}
