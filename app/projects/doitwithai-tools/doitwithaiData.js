// app/projects/doitwithai-tools/doitwithaiData.js
// Single source of truth for the flagship /projects/doitwithai-tools deep-dive build log

export const R2_BASE =
  "https://assets.sufianmustafa.com/projects/doitwithai-tools";

export const R2_ASSETS = {
  logo: {
    src: `${R2_BASE}/doitwithai-brand-logo.png`,
    width: 500,
    height: 500,
    alt: "DoItWithAI.tools brand logo — circular blue AI chip monogram",
  },
  homepageHero: {
    src: `${R2_BASE}/doitwithai-homepage-hero-studio-2027.webp`,
    width: 2064,
    height: 1235,
    alt: "DoItWithAI.tools homepage hero showcasing the Authority-First AI SEO & Content Studio for Google, ChatGPT, Gemini, Perplexity, and Claude",
    caption:
      "Live DoItWithAI.tools homepage uniting brand voice calibration, live sitemap indexing, and search optimization across Google and AI engines.",
  },
  seoHub: {
    src: `${R2_BASE}/doitwithai-ai-seo-hub-pillar-guides.webp`,
    width: 2064,
    height: 1235,
    alt: "DoItWithAI.tools AI SEO Hub showing pillar guides including What is AI SEO, Meta Descriptions, Blog Introductions, H1 Optimization, and Schema Markup",
    caption:
      "The AI SEO pillar-cluster hub built after pivoting away from scattered general AI blogging toward one coherent topical entity.",
  },
  toolsHub: {
    src: `${R2_BASE}/doitwithai-109-free-seo-tools-hub.webp`,
    width: 2064,
    height: 1235,
    alt: "DoItWithAI.tools directory of 109 free browser-based AI SEO, Technical SEO, On-Page, GEO, Content Writing, and Off-Page tools",
    caption:
      "109 free interactive SEO and content utilities engineered as a practical, bookmarkable organic distribution engine.",
  },
  promptsLibrary: {
    src: `${R2_BASE}/doitwithai-960-curated-seo-prompts-library.webp`,
    width: 2064,
    height: 1235,
    alt: "DoItWithAI.tools library of 960+ structured AI SEO, Local SEO, On-Page E-E-A-T, and short-form video script prompts",
    caption:
      "960+ workflow-grouped SEO, editorial, and video script prompt systems paired directly with browser tools and Studio workflows.",
  },
  writerLanding: {
    src: `${R2_BASE}/doitwithai-content-writer-landing-page.webp`,
    width: 2064,
    height: 1235,
    alt: "DoItWithAI.tools AI SEO Content Writer landing page highlighting brand voice calibration, natural internal linking, and live workspace preview",
    caption:
      "Commercial AI SEO Content Writer entry point designed around connecting a real website once so every draft reflects your brand and sitemap.",
  },
  workspaceHub: {
    src: `${R2_BASE}/doitwithai-studio-multi-domain-workspace-hub.webp`,
    width: 2064,
    height: 1235,
    alt: "DoItWithAI Studio Workspace Hub displaying multiple connected domains with synced sitemap URL counts, article ideas, and SEO Pulse scores",
    caption:
      "Multi-tenant Studio Workspace Hub indexing live sitemaps (171–413+ URLs per domain) with isolated SEO Pulse telemetry per site.",
  },
  studioEditor: {
    src: `${R2_BASE}/doitwithai-studio-live-editor-brand-visuals-serp.webp`,
    width: 2064,
    height: 1235,
    alt: "DoItWithAI Studio live editor showing a 4,082-word article, auto-fetched brand logo inside the generated 1200x630 featured image, 82/100 live SERP score, NLP term benchmark, WordPress publishing, and agency quota meter",
    caption:
      "Inside the live Content Writer Studio: auto-fetched brand logo embedded into generated 1200×630 visuals, 82/100 live Google SERP scoring, 1-click NLP coverage fixes, WordPress publishing, and live usage metering.",
  },
};

export const TOC_CHAPTERS = [
  { num: "01", id: "snapshot", shortLabel: "Snapshot", title: "Executive Snapshot" },
  { num: "02", id: "origin", shortLabel: "Origin", title: "The Foundation Era" },
  { num: "03", id: "topical-authority", shortLabel: "Authority", title: "Topical Authority Pivot" },
  { num: "04", id: "content-craft", shortLabel: "Content", title: "10-Blog GSC Rule & Pillar" },
  { num: "05", id: "seo-architecture", shortLabel: "SEO Stack", title: "Technical, On-Page & Off-Page" },
  { num: "06", id: "consolidation", shortLabel: "Focus", title: "Consolidating Into One Asset" },
  { num: "07", id: "tools-prompts", shortLabel: "109 Tools", title: "109 Tools & 960+ Prompts" },
  { num: "08", id: "studio-architecture", shortLabel: "Studio", title: "Authority Content Studio" },
  { num: "09", id: "saas-backend", shortLabel: "Backend", title: "Multi-Tenant SaaS & Billing" },
  { num: "10", id: "distribution", shortLabel: "Growth", title: "Social & AI Video Engine" },
  { num: "11", id: "solo-founder", shortLabel: "Solo Build", title: "End-to-End Solo Execution" },
  { num: "12", id: "whats-next", shortLabel: "Next & FAQ", title: "Next Horizon & FAQs" },
];

export const HERO_METRICS = [
  { value: "2.5+ Yrs", label: "Active Build (Since Jul 2024)" },
  { value: "109", label: "Free Browser SEO Tools" },
  { value: "960+", label: "Workflow-Grouped Prompts" },
  { value: "37+", label: "Production DB Migrations" },
];

export const EVOLUTION_PHASES = [
  {
    era: "Phase 1 · Jul 2024 – Mid 2025",
    milestone: "Foundation & Manual Engineering",
    title: "Brand Identity, Custom Codebase & First-Principles Web Architecture",
    detail:
      "Domain selection, monogram logo design, hand-coded Next.js architecture, custom responsive styling, visual asset creation, and core technical SEO foundations built before modern agentic coding tools matured.",
    barPercent: 100,
    tone: "muted",
  },
  {
    era: "Phase 2 · Late 2025 – Early 2026",
    milestone: "Topical Authority & Editorial Depth",
    title: "AI SEO Pillar Pivot, 10-Article GSC Launch & Cornerstone Research",
    detail:
      "Replaced scattered general AI blogging with a focused AI SEO pillar-cluster architecture, launched with 10 deeply researched guides before GSC submission, and spent two months crafting the flagship 'What is AI SEO?' guide.",
    barPercent: 78,
    tone: "blue",
  },
  {
    era: "Phase 3 · Mid 2026 – Present",
    milestone: "Utility Moat & Commercial SaaS",
    title: "109 Free Browser Tools, 960+ Prompts & Full AI Content Writer Studio",
    detail:
      "Synthesized 2.5+ years of SEO, UX, and applied AI systems knowledge into 109 free interactive tools, 960+ structured prompts, a website-aware commercial Writer Studio, live Creem billing, and a dedicated operations console.",
    barPercent: 92,
    tone: "amber",
  },
];

export const SEO_PILLARS = [
  {
    tag: "Technical SEO",
    title: "Edge Delivery & Crawl Architecture",
    points: [
      "Next.js and TypeScript deployed globally on Cloudflare Workers with multi-layer edge caching and webhook-driven cache invalidation.",
      "7+ structured JSON-LD schema types connecting Organization, Person, Article, SoftwareApplication, FAQPage, and BreadcrumbList entities.",
      "Automated IndexNow submission, dynamic OpenGraph card generation, clean canonical category routes, and Core Web Vitals optimization.",
    ],
  },
  {
    tag: "On-Page & AI Search",
    title: "Built for Google & Answer Engines",
    points: [
      "Question-led H1–H3 hierarchies structured for direct answer extraction across Google AI Overviews, ChatGPT Search, Perplexity, and Claude.",
      "First-hand practitioner workflows, concrete before-and-after revisions, and scannable editorial pacing free of generic filler.",
      "Contextual internal linking connecting every pillar guide directly to matching free browser tools and copyable prompt packs.",
    ],
  },
  {
    tag: "Off-Page SEO",
    title: "White-Hat, Utility-Led Authority",
    points: [
      "Utility-first outreach sharing individual free browser tools with relevant SEO educators and roundups rather than paid link schemes.",
      "Portable offline HTML5 SEO tool starter packs engineered as genuinely useful downloadable resources.",
      "Owner-controlled technical articles across Medium, Dev.to, and open-source GitHub repositories reinforcing topical authority.",
    ],
  },
];

export const ARCH_TABS = [
  {
    id: "data-rag",
    label: "Multi-Tenant Data & Retrieval",
    headline: "37+ PostgreSQL Migrations, Strict Tenant Isolation & Semantic Site Retrieval",
    summary:
      "Every connected website runs inside an isolated workspace backed by live sitemap crawling and vector search—ensuring internal links, brand context, and editorial recommendations come from real indexed pages rather than guesses.",
    bullets: [
      "37+ versioned Supabase PostgreSQL migrations covering workspaces, brand profiles, keyword intelligence, SEO audits, cloud writer drafts, and soft-delete recovery.",
      "Dedicated site-page indexing paired with pgvector semantic retrieval matches each draft section to relevant live internal URLs on the user's domain.",
      "Structured practitioner knowledge base grounds SEO guidelines and on-page quality checks directly inside the drafting workflow.",
      "Strict server-verified JWT authentication on every API route—never trusting client-supplied user IDs or subscription tiers.",
    ],
  },
  {
    id: "billing-quotas",
    label: "Commercial Billing & Metering",
    headline: "Live Creem Merchant-of-Record Billing & Transactional Quota Integrity",
    summary:
      "Commercial usage metering was engineered to handle concurrent requests, multi-step AI generation, and subscription lifecycle changes cleanly without double-charging users or leaking compute.",
    bullets: [
      "Live Creem Merchant-of-Record billing supporting Free, Starter, Pro, and Agency plans with cryptographically verified webhooks, refunds, and scheduled cancellations.",
      "Transactional PostgreSQL row locking prevents race conditions during quota consumption, backed by an append-only usage ledger for full auditability.",
      "Cloudflare Durable Objects coordinate long-running generation jobs cleanly so interrupted early runs never unfairly deduct user credits.",
      "Server-enforced tier gating filters restricted preview data on the edge worker before responses ever reach the browser, paired with Cloudflare Turnstile verification.",
    ],
  },
  {
    id: "provider-routing",
    label: "AI Provider Routing & Safety",
    headline: "Encrypted Provider Credentials, Automatic Failover & Content Governance",
    summary:
      "Rather than relying on a single hardcoded API key, AI inference is routed through an encrypted credential layer with tier-aware isolation and automatic fallback.",
    bullets: [
      "AES-256-GCM encrypted AI provider credential storage with separate routing pools for free and paid tiers plus automatic fallback if a primary provider degrades.",
      "Per-action token ceilings and usage monitoring keep unit economics predictable across long-form writing, visual generation, and SEO audits.",
      "Multi-layer content safety checks and GDPR-aligned data handling built directly into the request lifecycle.",
      "Edge KV cache invalidation ensures plan upgrades, renewals, and quota updates reflect immediately across sessions.",
    ],
  },
  {
    id: "admin-ops",
    label: "Operations & Admin Console",
    headline: "Dedicated Internal Operations Console & Documentation Hub",
    summary:
      "Operational controls, billing diagnostics, and living product documentation live in a separate internal console rather than cluttering the customer-facing application.",
    bullets: [
      "Dedicated operational views for managing free and paid accounts, monitoring AI provider pool health, and reviewing edge-case usage anomalies.",
      "Instant account plan overrides (protected from accidental billing webhook overwrites), monthly quota resets, and bonus credit grants.",
      "Immediate edge cache clearing so support and testing changes propagate globally in seconds.",
      "Built-in documentation hub recording architectural decisions, SEO audits, and distribution playbooks alongside the live product.",
    ],
  },
];

export const ENGINEERING_DRAWERS = [
  {
    id: "quota-integrity",
    title: "How transactional quota metering prevents race conditions and protects users",
    tag: "PostgreSQL + Edge Workers",
    body: "Every metered action passes through server-verified authentication, bot protection, and an atomic PostgreSQL transaction with row-level locking on monthly usage balances. Long-running article generation jobs are coordinated via Cloudflare Durable Objects so duplicate clicks cannot trigger parallel double-billing, and early technical interruptions never penalize the user's monthly allowance.",
  },
  {
    id: "rag-brand",
    title: "How website-aware internal linking and automated brand visuals work together",
    tag: "pgvector + Visual Pipeline",
    body: "When a user connects a domain, the Studio crawls its live XML sitemap and indexes page metadata for vector retrieval. During article generation, the drafting pipeline queries real pages from that domain to place contextually relevant internal links instead of inventing broken URLs. In parallel, the Brand Profile pipeline fetches the site's visual identity and logo so generated 1200×630 featured graphics and section infographics automatically carry the real brand mark alongside contextual calls to action.",
  },
  {
    id: "server-gating",
    title: "Why tier previews are filtered on the server instead of blurred in CSS",
    tag: "API Security Design",
    body: "Many early SaaS tools hide gated data with client-side CSS blur while still returning the full dataset in the network payload. DoItWithAI Studio partitions visible and restricted records inside the edge worker before serialization—ensuring locked keyword rows, prompt previews, and paid SEO fix patches never cross the network boundary unless the account holds an active entitlement.",
  },
];

export const DISTRIBUTION_CHANNELS = [
  {
    platform: "Pinterest",
    format: "3D visual hooks, micro-motion clips & multi-slide carousel videos",
    role: "Evergreen visual search discovery across core AI SEO and tool boards",
    system: "Structured multi-board publishing with varied landing URLs and visual testing",
  },
  {
    platform: "TikTok, Reels & Shorts",
    format: "Vertical 9:16 motion graphics, worked SEO examples & kinetic captions",
    role: "Top-of-funnel product awareness built around real practitioner workflows",
    system: "Repeatable scripting, retention-focused pacing, and visual quality checks",
  },
  {
    platform: "YouTube",
    format: "In-depth tool walkthroughs & short-form AI SEO workflow demonstrations",
    role: "Searchable video authority and live proof of product depth",
    system: "Produced directly from real Studio workflows and live browser tools",
  },
  {
    platform: "Medium & Dev.to",
    format: "Technical case studies & long-form practitioner AI SEO essays",
    role: "Developer and founder credibility with organic referral traffic",
    system: "Platform-native articles linking naturally to live free browser tools",
  },
  {
    platform: "Instagram & Facebook",
    format: "Visual breakdowns, tool spotlights & short workflow clips",
    role: "Consistent brand recall across marketer and founder audiences",
    system: "Repurposed cleanly from core editorial guides and Studio outputs",
  },
];

export const SOLO_DISCIPLINES = [
  {
    name: "Brand & Interface Design",
    detail: "Domain positioning, brand mark, dark/light UI systems, and 109+ interactive browser tool interfaces.",
  },
  {
    name: "Full-Stack & Edge Engineering",
    detail: "Next.js, TypeScript, Cloudflare Workers, Durable Objects, multi-layer caching, and Chrome extension.",
  },
  {
    name: "Database, Security & Billing",
    detail: "37+ Supabase SQL migrations, pgvector semantic retrieval, encrypted AI routing, and live Creem billing.",
  },
  {
    name: "Technical & Topical SEO",
    detail: "Pillar-cluster architecture, 10-article GSC launch discipline, 7+ JSON-LD schemas, and IndexNow.",
  },
  {
    name: "Editorial Content Craft",
    detail: "2-month flagship pillar research, 960+ workflow prompts, and practitioner-grade editorial review.",
  },
  {
    name: "Distribution & AI Video",
    detail: "Multi-platform social operations, automated video packaging, vertical Reels, and white-hat outreach.",
  },
];

export const DOITWITHAI_FAQS = [
  {
    q: "How long has DoItWithAI.tools been in active development?",
    a: "DoItWithAI.tools has been built and evolved continuously since July 2024—spanning over 2.5 years of hands-on full-stack engineering, technical SEO experimentation, editorial publishing, 109 browser utilities, and the commercial Authority Content Writer Studio.",
  },
  {
    q: "How does the AI Content Writer Studio handle internal linking and brand visuals?",
    a: "When you connect a website once, the Studio crawls and indexes its live sitemap URLs using PostgreSQL and pgvector semantic retrieval so internal links point to real pages on your site. Its Brand Profile system also fetches your site's logo and embeds it directly into generated 1200×630 featured images and section infographics alongside contextual calls to action.",
  },
  {
    q: "What tech stack powers DoItWithAI.tools in production?",
    a: "The platform runs on Next.js, TypeScript, and Tailwind CSS deployed to Cloudflare Workers via OpenNext, backed by Supabase PostgreSQL (37+ migrations and pgvector), Cloudflare Durable Objects, edge KV caching, encrypted multi-provider AI routing, and live Creem Merchant-of-Record billing.",
  },
  {
    q: "Why build 109 free browser SEO tools and 960+ prompts alongside a paid Studio?",
    a: "In an AI-summary search landscape, passive reading traffic fluctuates while interactive utilities remain practical, bookmarkable, and naturally link-worthy. The 109 free browser tools and 960+ workflow prompts serve as a self-serve organic distribution engine that demonstrates product craft before a visitor ever signs up.",
  },
  {
    q: "Was DoItWithAI.tools built by an agency or a solo developer?",
    a: "Every layer—brand design, frontend engineering, 109 browser tools, the commercial Writer Studio, 37+ database migrations, live billing and metering, technical SEO, editorial research, and multi-platform distribution—was architected and shipped solo by Sufian Mustafa.",
  },
];
