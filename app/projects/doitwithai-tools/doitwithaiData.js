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
      "Live DoItWithAI.tools homepage uniting Brand DNA sync, live sitemaps, and search optimization across Google and AI engines.",
  },
  domainProof: {
    src: `${R2_BASE}/doitwithai-domain-registration-proof-2024-2026.webp`,
    width: 2000,
    height: 713,
    alt: "Namecheap billing history proving doitwithai.tools domain registration on July 3, 2024 and consecutive renewals in July 2025 and July 2026",
    caption:
      "Verified Namecheap registration and renewal ledger: registered July 3, 2024 and renewed consecutively through 2026–2027.",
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
      "109 free interactive SEO and content utilities engineered as a bookmarkable, link-worthy organic distribution moat.",
  },
  promptsLibrary: {
    src: `${R2_BASE}/doitwithai-960-curated-seo-prompts-library.webp`,
    width: 2064,
    height: 1235,
    alt: "DoItWithAI.tools library of 960+ structured AI SEO, Local SEO, On-Page E-E-A-T, and short-form video script prompts",
    caption:
      "960+ workflow-grouped SEO, editorial, and video script prompt systems paired directly with Studio tools.",
  },
  writerLanding: {
    src: `${R2_BASE}/doitwithai-content-writer-landing-page.webp`,
    width: 2064,
    height: 1235,
    alt: "DoItWithAI.tools AI SEO Content Writer landing page highlighting brand voice calibration, natural internal linking, and live workspace preview",
    caption:
      "Commercial AI SEO Content Writer landing page built around one principle: connect your real website once so every draft reflects your brand.",
  },
  workspaceHub: {
    src: `${R2_BASE}/doitwithai-studio-multi-domain-workspace-hub.webp`,
    width: 2064,
    height: 1235,
    alt: "DoItWithAI Studio Workspace Hub displaying multiple connected domains with synced sitemap URL counts, article ideas, and SEO Pulse scores",
    caption:
      "Multi-tenant Studio Workspace Hub indexing live sitemaps (171–413+ URLs per domain) with isolated SEO Pulse telemetry.",
  },
  studioEditor: {
    src: `${R2_BASE}/doitwithai-studio-live-editor-brand-visuals-serp.webp`,
    width: 2064,
    height: 1235,
    alt: "DoItWithAI Studio live editor showing a 4,082-word article, auto-fetched brand logo inside the generated 1200x630 featured image, 82/100 live SERP score, NLP term benchmark, WordPress publishing, and agency quota meter",
    caption:
      "Inside the live Writer Studio: auto-fetched brand logo embedded in generated 1200×630 visuals, 82/100 live Google SERP score, 1-click NLP fixes, WordPress publishing, and real-time quota metering.",
  },
};

export const TOC_CHAPTERS = [
  { num: "01", id: "snapshot", shortLabel: "Snapshot", title: "Executive Snapshot" },
  { num: "02", id: "origin", shortLabel: "Origin", title: "The Origin Story" },
  { num: "03", id: "topical-authority", shortLabel: "Authority", title: "Topical Authority Pivot" },
  { num: "04", id: "content-craft", shortLabel: "Content", title: "10-Blog GSC Rule & Pillar" },
  { num: "05", id: "seo-architecture", shortLabel: "SEO Stack", title: "Technical, On-Page & Off-Page" },
  { num: "06", id: "consolidation", shortLabel: "Focus", title: "Pauses & Compounding Focus" },
  { num: "07", id: "tools-prompts", shortLabel: "109 Tools", title: "109 Tools & 960+ Prompts" },
  { num: "08", id: "studio-breakthrough", shortLabel: "Studio", title: "1-Month Studio Breakthrough" },
  { num: "09", id: "saas-backend", shortLabel: "Backend", title: "Zero-Trust SaaS & Admin" },
  { num: "10", id: "distribution", shortLabel: "Growth", title: "Social & AI Video Engine" },
  { num: "11", id: "solo-founder", shortLabel: "Solo Build", title: "Solo Introvert Execution" },
  { num: "12", id: "whats-next", shortLabel: "Next & FAQ", title: "What’s Next & FAQs" },
];

export const HERO_METRICS = [
  { value: "2.5+ Yrs", label: "Jul 2024 – Present" },
  { value: "109", label: "Free SEO & AI Tools" },
  { value: "960+", label: "Curated Prompts" },
  { value: "37+", label: "Production SQL Migrations" },
];

export const VELOCITY_ERAS = [
  {
    era: "Phase 1 · Jul 2024 – Mid 2025",
    duration: "~12 Months",
    title: "Hand-Coded First Prototype",
    detail:
      "Domain selection, brand mark, Next.js foundation, custom styling, visuals, and technical SEO built manually before modern AI coding assistants matured.",
    barPercent: 100,
    tone: "muted",
  },
  {
    era: "Phase 2 · Late 2025 – Early 2026",
    duration: "2 Months",
    title: "Flagship Master Pillar Guide",
    detail:
      "Deep research, custom diagrams, and editorial refinement for the cornerstone 'What is AI SEO?' guide after locking the 10-blog GSC launch rule.",
    barPercent: 34,
    tone: "blue",
  },
  {
    era: "Phase 3 · Nov – Dec 2026",
    duration: "~1 Month",
    title: "Commercial AI Writer Studio & SaaS",
    detail:
      "The largest release in platform history—RAG internal linking, brand-logo visuals, 3-in-1 SEO workbenches, Creem billing, and Admin Studio—shipped in ~30 days via compounded skill.",
    barPercent: 18,
    tone: "amber",
  },
];

export const SEO_PILLARS = [
  {
    tag: "Technical SEO",
    title: "Edge Infrastructure & Crawl Clarity",
    points: [
      "Next.js + TypeScript deployed on Cloudflare Workers via OpenNext with multi-layer caching (unified-cache + webhook invalidation).",
      "7+ JSON-LD schema types connecting Organization, Person, Article, SoftwareApplication, FAQPage, and BreadcrumbList.",
      "Automated IndexNow submission, dynamic /api/og cards, clean canonical category routing, and Core Web Vitals tuning.",
    ],
  },
  {
    tag: "On-Page & GEO/AEO",
    title: "Structured for Google & AI Citations",
    points: [
      "Question-led H1–H3 hierarchies engineered for direct answer extraction in Google AI Overviews, ChatGPT, and Perplexity.",
      "Practitioner-first examples, real before-and-after edits, and tight paragraph pacing with zero filler fluff.",
      "Tight internal linking connecting every pillar guide directly to its matching free browser tools and prompt packs.",
    ],
  },
  {
    tag: "Off-Page SEO",
    title: "White-Hat, Utility-Led Distribution",
    points: [
      "Tool-led outreach pitching standalone /tools/* utilities with descriptive anchors rather than spammy link exchanges.",
      "Offline-first portable .ZIP starter kits (25 free HTML5 validation tools) packaged for organic discovery and backlinks.",
      "Owner-controlled distribution across GitHub micro-repos, Medium, Dev.to, and niche SEO communities.",
    ],
  },
];

export const ARCH_TABS = [
  {
    id: "data-rag",
    label: "Multi-Tenant Data & RAG",
    headline: "37+ Supabase Migrations, Strict Isolation & pgvector Site Retrieval",
    summary:
      "Every connected domain lives in an isolated workspace backed by live sitemap crawling and vector search—so internal links and brand context come from real indexed pages instead of hallucinated guesses.",
    bullets: [
      "37+ versioned PostgreSQL migrations covering workspaces, brand profiles, keyword intelligence, SEO audits, cloud writer drafts, and trash retention.",
      "Dedicated studio_site_pages_inventory and studio_site_pages_rag_retrieval tables power real internal link matching over crawled site URLs.",
      "Practitioner pgvector knowledge base (agency_practitioner_pgvector_kb) grounds SEO rules and editorial checks inside the writing pipeline.",
      "Strict JWT auth.uid() verification on every API route—never trusting client-supplied userId or planTier fields.",
    ],
  },
  {
    id: "billing-quotas",
    label: "Zero-Trust Billing & Quotas",
    headline: "Live Creem MoR Billing, Atomic Entitlements & Anti-Abuse Rails",
    summary:
      "Commercial metering was engineered from day one to survive race conditions, free-tier abuse, and partial generation failures without leaking paid compute.",
    bullets: [
      "Live Creem Merchant-of-Record integration with HMAC-SHA256 webhook signature verification, refund handling, and scheduled cancellation states.",
      "Atomic PostgreSQL consume_studio_entitlement using SELECT ... FOR UPDATE locks plus append-only usage ledgers.",
      "Cloudflare Durable Objects (WRITER_JOBS) enforce single-flight locks on long-running generation jobs, with deterministic 50%-progress quota rules.",
      "Anti-domain-recycling guard (studio_domain_free_usage), Turnstile + hashed-IP/ASN velocity caps, and server-side redaction (partitionVisibleAndLocked) before responses leave the worker.",
    ],
  },
  {
    id: "key-vault",
    label: "Pooled AI Key Vault & Safety",
    headline: "AES-256-GCM Encrypted Key Lanes, Multi-Provider Fallback & 4-Layer Safety",
    summary:
      "Instead of hardcoding a single API key in environment variables, provider traffic is isolated by billing tier with encrypted key storage and automatic failover.",
    bullets: [
      "AES-256-GCM encrypted studio_ai_provider_keys vault separating free_lane vs. paid_lane traffic plus automatic fallback routing.",
      "Per-action token ceilings and silent Green/Amber/Red cost-guardrail telemetry to protect SaaS unit economics.",
      "4-layer content safety pipeline (lib/safety) and GDPR-aligned AI data governance built into the request lifecycle.",
      "Multi-layer edge cache invalidation via STUDIO_CACHE_KV so plan changes and overrides take effect immediately.",
    ],
  },
  {
    id: "admin-studio",
    label: "Standalone Admin Studio",
    headline: "Dedicated Operations Control Plane & Internal Founder Hub",
    summary:
      "Rather than cluttering the public app with admin flags, operational controls and founder documentation live in a standalone Admin Studio branch.",
    bullets: [
      "Dedicated views for Free Users, Paid Subscribers, AI Key Pool health, and Abuse Queue moderation.",
      "1-click Plan Override (free, starter, pro, agency, internal unlimited) with source = 'admin_override' protected from billing webhook overwrites.",
      "Instant monthly quota resets, bonus credit grants, and immediate KV cache purge from a single interface.",
      "Integrated Founder Hub documentation dashboard tracking SEO audits, growth playbooks, and engineering handoffs in one workspace.",
    ],
  },
];

export const ENGINEERING_DRAWERS = [
  {
    id: "quota-lock",
    title: "How atomic quota consumption prevents double-spend & free-tier abuse",
    tag: "PostgreSQL + Durable Objects",
    body: "Every billable action passes through a server-verified JWT check, a Cloudflare Turnstile + hashed-IP velocity gate, and an atomic PostgreSQL transaction using SELECT ... FOR UPDATE on studio_monthly_quotas. For multi-step article generation, a Cloudflare Durable Object (WRITER_JOBS) holds a single-flight lock per job, and articles stopped past 50% progress are strictly metered while early failures never penalize the user. Free accounts are also checked against studio_domain_free_usage so the same domain cannot be endlessly recycled across disposable signups.",
  },
  {
    id: "rag-links",
    title: "How RAG internal linking & Brand Profile v2 visual embedding work",
    tag: "pgvector + Infographic V5",
    body: "When a user connects a domain, the Studio crawls and stores its sitemap URLs in studio_site_pages_inventory and indexes them for semantic retrieval via studio_site_pages_rag_retrieval. During drafting, the writer queries relevant internal pages rather than fabricating slugs. In parallel, Brand Profile v2 fetches the site's real brand identity and logo, allowing the visual pipeline to embed the connected site's logo directly inside generated 1200×630 featured headers and section infographics alongside natural CTAs.",
  },
  {
    id: "redaction",
    title: "Why locked tier previews are redacted on the server—never hidden with CSS",
    tag: "Zero-Trust API Design",
    body: "Many SaaS prototypes blur gated rows in the browser while still sending the full JSON payload in DevTools. DoItWithAI Studio routes gated responses (keyword tables past row 5, prompt vault previews, and locked SEO audit fixes) through a server-side partitionVisibleAndLocked helper so restricted rows never cross the network boundary for unentitled tiers.",
  },
];

export const DISTRIBUTION_CHANNELS = [
  {
    platform: "Pinterest",
    format: "3D static hooks + 100% silent micro-motion & 4-slide FFmpeg carousel MP4s",
    role: "Evergreen visual search discovery across 5 topic boards",
    system: "4 daily slots, distinct URLs, 7–14 day cooldown rotation",
  },
  {
    platform: "TikTok, Reels & Shorts",
    format: "Vertical 9:16 motion graphics, worked examples & kinetic captions",
    role: "Top-of-funnel product awareness without hard-selling",
    system: "Repeatable hook engineering, SFX pacing & QA checklists",
  },
  {
    platform: "YouTube",
    format: "Long-form walkthroughs & short-form SEO workflow breakdowns",
    role: "Deep product trust & searchable video authority",
    system: "Scripted directly from live Studio & tool workflows",
  },
  {
    platform: "Medium & Dev.to",
    format: "Technical case studies & practitioner AI SEO essays",
    role: "Developer/founder authority & canonical discovery",
    system: "Platform-native rewrites linking to live /tools/* utilities",
  },
  {
    platform: "Instagram & Facebook",
    format: "Visual carousels, tool spotlights & short workflow clips",
    role: "Multi-touch brand recall across founder communities",
    system: "Repurposed directly from the core Studio content pipeline",
  },
];

export const SOLO_DISCIPLINES = [
  {
    name: "Brand & Product Design",
    detail: "Domain selection, monogram logo, dark-mode UI systems, and 109+ tool interfaces.",
  },
  {
    name: "Full-Stack & Edge Engineering",
    detail: "Next.js, TypeScript, Cloudflare Workers, Durable Objects, KV caching, and Chrome extension.",
  },
  {
    name: "Database, Security & Billing",
    detail: "37+ Supabase SQL migrations, pgvector RAG, AES-256-GCM key vault, and live Creem webhooks.",
  },
  {
    name: "Technical & Topical SEO",
    detail: "Pillar-cluster architecture, 10-blog GSC launch rule, 7+ JSON-LD schemas, and IndexNow.",
  },
  {
    name: "Editorial Content Craft",
    detail: "2-month master pillar research, 960+ structured prompts, and E-E-A-T review workflows.",
  },
  {
    name: "Distribution & AI Video",
    detail: "Multi-platform social ops, FFmpeg silent carousel pipelines, vertical Reels, and white-hat outreach.",
  },
];

export const BLOG_SPOKES = [
  {
    chapter: "Ch. 03",
    title: "Topical Authority & Pillar Clustering: From Scattered AI Blogs to One Search Entity",
    status: "Planned Deep Dive",
    href: "/blogs",
  },
  {
    chapter: "Ch. 04",
    title: "How I Write High-Authority AI SEO Content (My Exact Editorial & Research Process)",
    status: "Planned Deep Dive",
    href: "/blogs",
  },
  {
    chapter: "Ch. 05",
    title: "Technical SEO Architecture on Next.js & Cloudflare Workers (Caching, Schema & IndexNow)",
    status: "Planned Deep Dive",
    href: "/blogs",
  },
  {
    chapter: "Ch. 08",
    title: "RAG-Powered Internal Linking & Auto-Fetched Brand Visuals Inside an AI Writer Studio",
    status: "Planned Deep Dive",
    href: "/blogs",
  },
  {
    chapter: "Ch. 09",
    title: "Building a Zero-Trust AI SaaS Backend: Atomic Quotas, Creem Billing & Encrypted Key Pools",
    status: "Planned Deep Dive",
    href: "/blogs",
  },
  {
    chapter: "Ch. 10",
    title: "Solo Founder Distribution: Multi-Platform Social Ops & AI Video Systems",
    status: "Planned Deep Dive",
    href: "/blogs",
  },
];

export const DOITWITHAI_FAQS = [
  {
    q: "How long did it take to build DoItWithAI.tools and the AI Content Writer Studio?",
    a: "The domain doitwithai.tools was registered on July 3, 2024, and the first hand-coded prototype took roughly 12 months of solo iteration across design, technical SEO, and early content. By late 2026, after compounding full-stack, SEO, and AI-agent skills, the full commercial Authority Content Writer Studio and SaaS backend were architected and shipped in approximately 1 month.",
  },
  {
    q: "How does the AI Content Writer Studio handle internal linking and brand visuals?",
    a: "When you connect a website once, the Studio crawls and stores its live sitemap URLs in Supabase (studio_site_pages_inventory) and uses pgvector RAG retrieval (studio_site_pages_rag_retrieval) to match real internal links during drafting. Brand Profile v2 also fetches your site's brand logo and embeds it automatically into generated 1200×630 featured headers and infographic visuals alongside contextual CTAs.",
  },
  {
    q: "What tech stack powers DoItWithAI.tools in production?",
    a: "The platform runs on Next.js, TypeScript, and Tailwind CSS deployed to Cloudflare Workers via OpenNext, backed by Supabase PostgreSQL (37+ migrations + pgvector), Cloudflare Durable Objects for single-flight job locks, KV caching, AES-256-GCM encrypted AI provider key pools, and live Creem Merchant-of-Record billing.",
  },
  {
    q: "Why build 109 free browser SEO tools and 960+ prompts alongside a paid Studio?",
    a: "In an AI-summary search landscape, passive reading traffic fluctuates while interactive utilities remain bookmarkable, practical, and naturally link-worthy. The 109 free browser tools and 960+ workflow prompts act as a self-serve organic distribution engine that proves product craft before a user ever signs up for the Studio.",
  },
  {
    q: "Was DoItWithAI.tools built by a team or a solo developer?",
    a: "Every layer—brand identity, frontend UI, 109 free tools, the commercial Writer Studio, 37+ database migrations, Zero-Trust billing and quota rails, technical SEO, content writing, and multi-platform social/video distribution—was built solo by Sufian Mustafa with zero external funding or agency team.",
  },
];
