// app/projects/doitwithai-tools/architecture/doitwithaiArchData.js
// Technical Architecture Specification data for /projects/doitwithai-tools/architecture
// Grounded strictly in verified production architecture; proprietary prompts & secrets redacted.

export const ARCH_TOC = [
  { id: "overview", num: "01", title: "Overview & Design Thesis", shortLabel: "Overview" },
  { id: "product-map", num: "02", title: "Product Map (Interactive)", shortLabel: "Product Map" },
  { id: "system-overview", num: "03", title: "5-Layer Edge & SaaS System", shortLabel: "System" },
  { id: "studio-pipeline", num: "04", title: "Studio RAG & Visual Pipeline", shortLabel: "Pipeline" },
  { id: "state-flow", num: "05", title: "Billing, Metering & Continuity", shortLabel: "State Flow" },
  { id: "capabilities", num: "06", title: "Subsystems & Capabilities", shortLabel: "Capabilities" },
  { id: "guardrails", num: "07", title: "Security & Billing Guardrails", shortLabel: "Guardrails" },
  { id: "tech-map", num: "08", title: "Technology Map & Coverage", shortLabel: "Tech Map" },
  { id: "config-routes", num: "09", title: "Config & API Surface", shortLabel: "Config & API" },
  { id: "project-structure", num: "10", title: "Project Structure", shortLabel: "Structure" },
  { id: "verification-roadmap", num: "11", title: "Reliability & ContentGrit Path", shortLabel: "Roadmap" },
];

export const ARCH_BADGES = [
  { key: "Active Build", val: "2.5+ Years (Since Jul 2024)", tone: "violet" },
  { key: "Runtime", val: "Next.js · TypeScript · Cloudflare Workers", tone: "blue" },
  { key: "Database", val: "Supabase PostgreSQL · 37+ Migrations · pgvector", tone: "emerald" },
  { key: "Utility Moat", val: "109 Free Tools · 960+ Prompts", tone: "amber" },
  { key: "Commercial", val: "Authority Content Writer Studio", tone: "violet" },
  { key: "Billing", val: "Live Creem MoR ($0 / $9 / $19 / $49)", tone: "emerald" },
  { key: "SEO Layer", val: "7+ JSON-LD · IndexNow · Edge KV", tone: "blue" },
  { key: "Evolution", val: "ContentGrit Unified OS Path", tone: "amber" },
];

export const ARCH_OVERVIEW_ROWS = [
  {
    key: "The problem",
    value:
      "Generic AI writing wrappers output ungrounded prose with hallucinated internal links, mismatched visuals, weak topical depth, and client-side paywalls—failing both Google Search and AI answer engines (ChatGPT, Gemini, Perplexity, Claude).",
  },
  {
    key: "The approach",
    value:
      "A full-stack AI SEO & Authority Content platform uniting 109 free browser SEO tools and 960+ structured prompts (organic utility moat) with a website-aware multi-tenant Content Writer Studio, 3-in-1 SEO Workbenches, Infographic Studio V5, and live Creem SaaS billing.",
  },
  {
    key: "Edge & data topology",
    value:
      "Next.js and TypeScript deployed globally to Cloudflare Workers via OpenNext, paired with multi-layer Edge KV caching, Cloudflare Durable Objects for long-running generation coordination, and Supabase PostgreSQL with 37+ versioned migrations and pgvector semantic site retrieval.",
  },
  {
    key: "Commercial integrity",
    value:
      "Server-verified JWT auth on every API route, transactional PostgreSQL row-locked quota metering with append-only usage ledgers, AES-256-GCM encrypted multi-provider AI routing with automatic failover, and edge-side tier filtering.",
  },
  {
    key: "Disclosure scope",
    value:
      "Platform topology, RAG retrieval flow, multi-tenant database boundaries, Creem webhook metering, and operational guardrails are documented in full. Proprietary prompt templates, internal provider keys, and private admin routes are intentionally excluded.",
  },
];

export const ARCH_CAPABILITY_TABLES = [
  {
    id: "studio-rag",
    title: "Authority Content Writer Studio & Website-Aware RAG",
    rows: [
      {
        area: "Multi-Domain Workspace Hub",
        detail:
          "Connects multiple domains inside isolated workspaces, crawling live XML sitemaps (171–413+ URLs per domain) with isolated SEO Pulse telemetry and brand profiles per site.",
      },
      {
        area: "pgvector Internal Linking",
        detail:
          "Indexes live site pages into Supabase pgvector embeddings so every generated section links to real, contextually relevant URLs on the user's domain instead of inventing broken links.",
      },
      {
        area: "Live SERP & NLP Scoring",
        detail:
          "Real-time Google SERP benchmarking (e.g., 82/100 live score), NLP term coverage diagnostics, 1-click coverage patches, and direct WordPress publishing from the cloud editor.",
      },
      {
        area: "Brand Visuals & Infographic V5",
        detail:
          "Auto-fetches the connected domain's logo and brand palette to generate 1200×630 featured visuals and section infographics carrying the real brand mark alongside contextual CTAs.",
      },
      {
        area: "10+ Social & Email Pack",
        detail:
          "Repurposes published long-form authority guides into channel-ready LinkedIn, X, newsletter, and short-form social distributions inside the same Studio workspace.",
      },
    ],
  },
  {
    id: "seo-workbenches",
    title: "3-in-1 Studio SEO Workbenches & Organic Utility Moat",
    rows: [
      {
        area: "On-Page SEO Workbench",
        detail:
          "Reuses and extends the deep page analyzer for title/meta/H1–H3 structure, entity density, AEO/GEO answer extraction readiness, and actionable priority fixes.",
      },
      {
        area: "Technical SEO Workbench",
        detail:
          "Unifies 7 technical diagnostic utilities plus Core Web Vitals checks with same-domain lock, auto-restore state, and historical audit cards.",
      },
      {
        area: "Off-Page SEO Workbench",
        detail:
          "Unites 10 white-hat authority, outreach, and link-opportunity utilities built around practical asset-led distribution rather than paid link schemes.",
      },
      {
        area: "109 Free Browser SEO Tools",
        detail:
          "Client-first interactive calculators, schema builders, SERP simulators, and offline downloadable .ZIP HTML5 starter tool packs engineered as a bookmarkable acquisition engine.",
      },
      {
        area: "960+ Workflow Prompts",
        detail:
          "Structured AI SEO, Local SEO, On-Page E-E-A-T, and short-form video script prompt systems paired directly with matching free tools and Studio workflows.",
      },
    ],
  },
  {
    id: "saas-ops",
    title: "Multi-Tenant SaaS Infrastructure, Billing & Admin Ops",
    rows: [
      {
        area: "Live Creem MoR Billing",
        detail:
          "Production Merchant-of-Record subscriptions across Free ($0), Starter ($9/mo), Pro ($19/mo), and Agency ($49/mo) tiers with cryptographically verified webhooks, refunds, and scheduled cancellations.",
      },
      {
        area: "Durable Object Job Coordination",
        detail:
          "Coordinates multi-step long-form generation jobs on Cloudflare Durable Objects so duplicate clicks cannot double-bill and early technical interruptions never deduct monthly credits.",
      },
      {
        area: "Encrypted Provider Routing",
        detail:
          "AES-256-GCM encrypted credential store separating free and paid AI routing pools with automatic provider failover and per-action token ceilings.",
      },
      {
        area: "Dedicated Operations Console",
        detail:
          "Separate internal console for account diagnostics, webhook-protected plan overrides, monthly quota resets, bonus credit grants, and instant global Edge KV cache purges.",
      },
    ],
  },
];

export const ARCH_GUARDRAILS = [
  {
    guardrail: "Server-Verified JWT Auth",
    enforcement:
      "Every Studio and billing API route verifies Supabase JWTs on the edge worker—never trusting client-supplied user IDs, workspace IDs, or subscription tiers.",
  },
  {
    guardrail: "Transactional Row-Locked Metering",
    enforcement:
      "PostgreSQL row-level locking on monthly usage balances plus an append-only usage ledger prevents concurrent-request race conditions and double-charging.",
  },
  {
    guardrail: "Server-Side Tier Filtering",
    enforcement:
      "Locked keyword rows, prompt previews, and paid SEO fix patches are stripped inside the edge worker before JSON serialization rather than hidden with client-side CSS blur.",
  },
  {
    guardrail: "Cryptographic Webhook Verification",
    enforcement:
      "All incoming Creem billing webhooks (upgrades, renewals, refunds, cancellations) undergo strict signature verification and idempotency checks before mutating entitlements.",
  },
  {
    guardrail: "Durable Object Failure Protection",
    enforcement:
      "Long-running generation jobs execute under Durable Object coordination so early upstream failures abort cleanly without deducting the user's monthly quota.",
  },
  {
    guardrail: "AES-256-GCM Provider Isolation",
    enforcement:
      "AI provider credentials are stored encrypted at rest with strict pool isolation between free and paid tiers and automatic fallback if a primary provider degrades.",
  },
  {
    guardrail: "Per-Action Token Ceilings",
    enforcement:
      "Hard token and output-size bounds per Studio operation keep SaaS unit economics predictable across 4,000+ word articles, visual generation, and SEO audits.",
  },
  {
    guardrail: "Cloudflare Turnstile & Rate Limits",
    enforcement:
      "Public tool endpoints and auth flows enforce Turnstile bot protection and edge rate limits to prevent automated scraping and compute abuse.",
  },
  {
    guardrail: "Multi-Tenant Workspace Isolation",
    enforcement:
      "Supabase Row-Level Security (RLS) and scoped workspace queries guarantee sitemaps, drafts, brand profiles, and audit histories never bleed across customer accounts.",
  },
  {
    guardrail: "Webhook-Safe Admin Overrides",
    enforcement:
      "Manual support plan overrides and bonus credit grants carry explicit protection flags so routine billing webhooks cannot accidentally clobber custom grants.",
  },
];

export const ARCH_TECH_STACK_LAYERS = [
  {
    layer: "Frontend & App Shell",
    primary: "Next.js App Router · TypeScript · Tailwind CSS",
    details: "109 interactive browser tools, 960+ prompts directory, AI SEO pillar hub, and multi-domain Studio workspace.",
    icon: "monitor",
  },
  {
    layer: "Global Edge Runtime",
    primary: "Cloudflare Workers (@opennextjs/cloudflare)",
    details: "Multi-layer Edge KV caching, Cloudflare Durable Objects for long jobs, Turnstile verification, and webhook-driven purges.",
    icon: "globe",
  },
  {
    layer: "Data & Semantic Retrieval",
    primary: "Supabase PostgreSQL · 37+ Migrations · pgvector",
    details: "Multi-tenant RLS tables for workspaces, brand profiles, indexed sitemap URLs, cloud drafts, SEO audits, and usage ledgers.",
    icon: "cpu",
  },
  {
    layer: "AI & Visual Pipeline",
    primary: "Encrypted Multi-Provider Routing · Infographic V5",
    details: "AES-256-GCM key vault, free/paid tier pools, automatic failover, and logo-aware 1200×630 featured graphic generation.",
    icon: "brain",
  },
  {
    layer: "Commercial Billing",
    primary: "Creem Merchant-of-Record (Free / $9 / $19 / $49)",
    details: "Signed webhook lifecycle handling, transactional row-locked quota metering, and instant KV entitlement invalidation.",
    icon: "shield",
  },
  {
    layer: "Crawl & Search Discovery",
    primary: "7+ JSON-LD Schemas · IndexNow · Dynamic OG",
    details: "Automated IndexNow pings, Organization/Person/Article/SoftwareApplication/FAQPage schemas, and offline .ZIP tool packs.",
    icon: "globe",
  },
];

export const ARCH_TECH_MAP = `┌────────────────────────────────────────────────────────────────────────────┐
│                    DOITWITHAI.TOOLS — PRODUCTION STACK                     │
├──────────────────────┬─────────────────────────────────────────────────────┤
│ Web & Studio UI      │ Next.js (App Router) · TypeScript · Tailwind CSS    │
│ Package Manager      │ pnpm · Strict TypeScript build checks               │
│ Edge Deployment      │ Cloudflare Workers via OpenNext (@opennextjs/cf)    │
│ Edge State & Cache   │ Cloudflare KV · Durable Objects · Turnstile         │
│ Primary Database     │ Supabase PostgreSQL (37+ SQL migrations + RLS)      │
│ Semantic Retrieval   │ pgvector live sitemap indexing & URL matching       │
│ AI Inference Layer   │ AES-256-GCM encrypted multi-provider pool + failover│
│ Visual Generation    │ Brand-logo sync + 1200x630 featured & Infographic V5│
│ Commercial Billing   │ Creem Merchant-of-Record ($0 / $9 / $19 / $49 tiers)│
│ Search & Indexing    │ 7+ JSON-LD schemas · IndexNow · Dynamic OG cards    │
│ Extensions & Packs   │ Companion Chrome extension · Offline .ZIP tool packs│
└──────────────────────┴─────────────────────────────────────────────────────┘`;

export const ARCH_PLATFORM_COVERAGE = [
  {
    name: "Free Browser SEO Tools",
    value: 109,
    color: "#f59e0b",
    statLabel: "109 live utilities",
    detail: "Technical, On-Page, GEO, Content & Off-Page tools",
  },
  {
    name: "Authority Content Studio",
    value: 45,
    color: "#10b981",
    statLabel: "Core SaaS suite",
    detail: "Writer, Infographic V5, 3 SEO Workbenches & Planner",
  },
  {
    name: "Database & Billing Core",
    value: 37,
    color: "#38bdf8",
    statLabel: "37+ SQL migrations",
    detail: "Multi-tenant RLS, pgvector RAG, Creem & ledger",
  },
  {
    name: "AI SEO Pillar & Prompts",
    value: 32,
    color: "#a78bfa",
    statLabel: "960+ prompts & hubs",
    detail: "Pillar-cluster guides, schema & prompt libraries",
  },
  {
    name: "Admin Ops & Distribution",
    value: 18,
    color: "#fb7185",
    statLabel: "Ops + Channels",
    detail: "Internal console, KV purge, IndexNow & .ZIP packs",
  },
];

export const ARCH_TIER_SURFACE = [
  {
    name: "Free Tier ($0/mo)",
    value: 109,
    color: "#f59e0b",
    statLabel: "109 tools + 960+ prompts",
    detail: "Open utility moat + free Studio onboarding tier",
  },
  {
    name: "Starter ($9/mo)",
    value: 35,
    color: "#38bdf8",
    statLabel: "Solo creator tier",
    detail: "Website-aware Studio drafts, brand sync & workbenches",
  },
  {
    name: "Pro ($19/mo)",
    value: 50,
    color: "#10b981",
    statLabel: "Growth publisher tier",
    detail: "Higher monthly quotas, Infographic V5 & 10-Ch social pack",
  },
  {
    name: "Agency ($49/mo)",
    value: 65,
    color: "#a78bfa",
    statLabel: "Multi-domain agency",
    detail: "Multi-domain Workspace Hub, WordPress sync & priority pool",
  },
];

export const ARCH_ENV_VARS = [
  {
    name: "NEXT_PUBLIC_SUPABASE_URL",
    required: "Yes",
    scope: "public-safe",
    purpose: "Project endpoint for authenticated browser and server Supabase clients.",
  },
  {
    name: "SUPABASE_SERVICE_ROLE_KEY",
    required: "Yes",
    scope: "secret-edge",
    purpose: "Edge-only privileged key for verified webhook writes, atomic quota locks, and admin ops.",
  },
  {
    name: "AI_VAULT_ENCRYPTION_KEY",
    required: "Yes",
    scope: "secret-edge",
    purpose: "AES-256-GCM master key decrypting stored multi-provider AI credentials inside Workers.",
  },
  {
    name: "CREEM_WEBHOOK_SECRET",
    required: "Yes",
    scope: "secret-edge",
    purpose: "Cryptographic HMAC verification for live Creem subscription, refund, and renewal events.",
  },
  {
    name: "CLOUDFLARE_KV_NAMESPACE",
    required: "Yes",
    scope: "edge-binding",
    purpose: "Low-latency edge cache for entitlements, public hubs, and instant webhook invalidation.",
  },
  {
    name: "STUDIO_JOB_DO_BINDING",
    required: "Yes",
    scope: "edge-binding",
    purpose: "Cloudflare Durable Object binding coordinating long-running Studio generation jobs.",
  },
  {
    name: "TURNSTILE_SECRET_KEY",
    required: "Yes",
    scope: "secret-edge",
    purpose: "Server-side Cloudflare Turnstile verification protecting public tools and auth routes.",
  },
  {
    name: "INDEXNOW_API_KEY",
    required: "Optional",
    scope: "edge-binding",
    purpose: "Automated IndexNow search-engine ping submission for new guides, tools, and prompts.",
  },
];

export const ARCH_API_ROUTES = [
  {
    group: "Studio & RAG",
    channel: "POST /api/studio/workspaces/crawl-sitemap",
    transport: "Edge Worker + pgvector",
    purpose: "Crawls connected domain XML sitemap, extracts page metadata, and upserts semantic embeddings.",
  },
  {
    group: "Studio & RAG",
    channel: "POST /api/studio/writer/generate",
    transport: "Durable Object + Stream",
    purpose: "Runs multi-pass website-aware article generation with RAG internal link injection and quota lock.",
  },
  {
    group: "Studio & RAG",
    channel: "POST /api/studio/visuals/infographic",
    transport: "Edge Worker + R2",
    purpose: "Fetches domain brand mark and renders 1200×630 featured images or Infographic Studio V5 blocks.",
  },
  {
    group: "SEO Workbenches",
    channel: "POST /api/studio/seo/on-page",
    transport: "Edge Worker (Gated)",
    purpose: "Executes live SERP/NLP benchmark scoring and returns server-filtered fix recommendations.",
  },
  {
    group: "SEO Workbenches",
    channel: "POST /api/studio/seo/technical",
    transport: "Edge Worker (Gated)",
    purpose: "Runs unified 7-tool technical crawl diagnostics and Core Web Vitals checks with history cards.",
  },
  {
    group: "SEO Workbenches",
    channel: "POST /api/studio/seo/off-page",
    transport: "Edge Worker (Gated)",
    purpose: "Aggregates 10 white-hat authority and outreach workflow utilities scoped to the active domain.",
  },
  {
    group: "Billing & Quotas",
    channel: "POST /api/billing/creem/webhook",
    transport: "Signed Webhook",
    purpose: "Verifies Creem signature, updates tier entitlements idempotently, and purges Edge KV cache.",
  },
  {
    group: "Billing & Quotas",
    channel: "POST /api/billing/quota/reserve",
    transport: "Postgres Row Lock",
    purpose: "Atomically checks and reserves monthly credits with append-only ledger tracking.",
  },
  {
    group: "Distribution",
    channel: "POST /api/seo/indexnow",
    transport: "Edge Worker",
    purpose: "Submits newly published pillar guides, tools, and prompt pages to IndexNow endpoints.",
  },
  {
    group: "Admin Ops",
    channel: "POST /api/ops/cache/purge",
    transport: "Admin JWT",
    purpose: "Triggers immediate global Edge KV invalidation after plan overrides or catalog releases.",
  },
];

export const ARCH_PROJECT_TREE = `doitwithai.tools/
├── app/
│   ├── ai-seo/                  # Pillar-cluster AI SEO guides & hub
│   ├── tools/                   # 109 free browser SEO & content utilities
│   ├── prompts/                 # 960+ workflow-grouped SEO & video prompts
│   ├── studio/                  # Multi-domain Authority Content Writer Studio
│   │   ├── workspace/           # Connected domains, sitemap sync & SEO Pulse
│   │   ├── writer/              # Cloud editor, live SERP score & WP publish
│   │   ├── infographics/        # Infographic Studio V5 & 1200x630 brand art
│   │   ├── seo/                 # On-Page, Technical & Off-Page Workbenches
│   │   └── planner/             # Editorial calendar & 10-channel social pack
│   └── api/                     # Server-verified JWT, RAG, Creem & ops routes
├── lib/
│   ├── ai-routing/              # AES-256-GCM key vault & tier-pool failover
│   ├── rag/                     # Sitemap crawler, chunker & pgvector lookup
│   ├── billing/                 # Creem webhook verifier & atomic quota ledger
│   └── seo/                     # 7+ JSON-LD builders, IndexNow & dynamic OG
├── supabase/
│   └── migrations/              # 37+ versioned PostgreSQL & pgvector schemas
├── workers/
│   └── durable-objects/         # Long-running Studio generation coordinators
├── offline-packs/               # Portable offline HTML5 .ZIP SEO tool bundles
└── open-next.config.ts          # Cloudflare Workers OpenNext edge configuration`;

export const ARCH_FILE_TREE_NODES = [
  {
    path: "app",
    name: "app/",
    type: "folder",
    tone: "blue",
    badge: "Next.js App Router",
    note: "Public SEO hubs, 109 free tools, 960+ prompts & commercial Studio",
    children: [
      {
        path: "app/ai-seo",
        name: "ai-seo/",
        type: "folder",
        tone: "violet",
        note: "Cornerstone pillar-cluster guides built for Google & AI answer engines",
      },
      {
        path: "app/tools",
        name: "tools/",
        type: "folder",
        tone: "amber",
        badge: "109 tools",
        note: "Free interactive browser SEO, GEO, technical & content utilities",
      },
      {
        path: "app/prompts",
        name: "prompts/",
        type: "folder",
        tone: "cyan",
        badge: "960+ prompts",
        note: "Workflow-grouped SEO, Local SEO, E-E-A-T & video script prompts",
      },
      {
        path: "app/studio",
        name: "studio/",
        type: "folder",
        tone: "emerald",
        badge: "Commercial SaaS",
        note: "Workspace Hub, Cloud Writer, Infographic V5 & 3 SEO Workbenches",
      },
      {
        path: "app/api",
        name: "api/",
        type: "folder",
        tone: "rose",
        note: "Server-verified JWT, pgvector RAG, Creem webhook & ops endpoints",
      },
    ],
  },
  {
    path: "lib",
    name: "lib/",
    type: "folder",
    tone: "violet",
    note: "Core domain logic shared across edge routes and Studio pipelines",
    children: [
      {
        path: "lib/ai-routing",
        name: "ai-routing/",
        type: "file",
        kind: "security",
        note: "AES-256-GCM encrypted provider credentials, free/paid pools & failover",
      },
      {
        path: "lib/rag",
        name: "rag/",
        type: "file",
        kind: "code",
        note: "XML sitemap crawler, page indexer & pgvector internal-link matching",
      },
      {
        path: "lib/billing",
        name: "billing/",
        type: "file",
        kind: "security",
        note: "Creem MoR webhook signature checks & row-locked quota metering",
      },
      {
        path: "lib/seo",
        name: "seo/",
        type: "file",
        kind: "json",
        note: "7+ JSON-LD graph builders, IndexNow pings & dynamic OG generation",
      },
    ],
  },
  {
    path: "supabase",
    name: "supabase/migrations/",
    type: "folder",
    tone: "emerald",
    badge: "37+ SQL files",
    note: "Versioned PostgreSQL schemas, RLS tenant policies & pgvector indexes",
  },
  {
    path: "workers",
    name: "workers/durable-objects/",
    type: "folder",
    tone: "cyan",
    note: "Cloudflare Durable Objects coordinating long-running Studio jobs",
  },
  {
    path: "offline-packs",
    name: "offline-packs/",
    type: "folder",
    tone: "amber",
    note: "Portable offline HTML5 .ZIP SEO tool starter packs for outreach",
  },
  {
    path: "open-next.config.ts",
    name: "open-next.config.ts",
    type: "file",
    kind: "code",
    note: "OpenNext Cloudflare Workers deployment & Edge KV caching config",
  },
];

export const ARCH_VERIFICATION_CARDS = [
  {
    title: "Atomic Quota Integrity",
    badge: "Postgres Row Lock",
    detail:
      "Concurrent Studio requests serialize on row-level locks backed by an append-only ledger so duplicate clicks cannot double-charge or bypass monthly ceilings.",
  },
  {
    title: "Edge-Filtered Tier Previews",
    badge: "Zero Payload Leaks",
    detail:
      "Restricted keyword rows, prompt previews, and paid SEO patches are stripped in the Cloudflare Worker before response serialization—never hidden solely with CSS.",
  },
  {
    title: "Grounded Sitemap Internal Links",
    badge: "pgvector Verified",
    detail:
      "Internal links are retrieved from indexed live sitemap URLs per workspace (171–413+ pages/domain) rather than letting the LLM hallucinate 404 paths.",
  },
  {
    title: "Multi-Layer Edge Caching",
    badge: "Instant KV Purge",
    detail:
      "Public tool and pillar hubs serve fast from Cloudflare Edge KV while billing webhooks and admin actions trigger immediate cache invalidation.",
  },
];

export const ARCH_ROADMAP = [
  {
    stage: "Phase 1 · Jul 2024 – Mid 2025",
    status: "Completed",
    milestones:
      "Custom hand-coded Next.js foundation, monogram brand identity, responsive UI architecture, and core technical SEO plumbing.",
  },
  {
    stage: "Phase 2 · Late 2025 – Early 2026",
    status: "Completed",
    milestones:
      "Topical authority pivot to AI SEO, 10-article GSC launch discipline, 2-month flagship 'What is AI SEO?' pillar, and 7+ JSON-LD schemas.",
  },
  {
    stage: "Phase 3 · Mid 2026 – Present",
    status: "Active",
    milestones:
      "109 free browser SEO tools, 960+ prompts, multi-domain Authority Content Writer Studio, Infographic Studio V5, 3 SEO Workbenches, 37+ migrations, and live Creem MoR billing.",
  },
  {
    stage: "Phase 4 · ContentGrit Consolidation",
    status: "In Progress",
    milestones:
      "Upgrading and 301-migrating into ContentGrit (contentgrit.com) as one unified flagship Content OS while preserving identical /tools/*, /prompts/*, and /ai-seo/* URL equity.",
  },
];

export const ARCH_MERMAID_DIAGRAMS = {
  productMap: `mindmap
  root((DoItWithAI.tools))
    Content Studio
      Brand Voice & Logo Sync
      Sitemap pgvector RAG
      Infographic Studio V5
      WordPress & 10-Ch Pack
    Free Utility Moat
      109 Browser SEO Tools
      960+ Workflow Prompts
      Offline .ZIP Tool Packs
      AI SEO Pillar Hub
    3 SEO Workbenches
      On-Page & Live SERP
      Technical & CWV Audit
      Off-Page Backlink Suite
      Editorial Planner
    Edge & Data Core
      Cloudflare Workers Edge
      37+ Supabase Migrations
      Durable Object Jobs
      7+ JSON-LD & IndexNow
    Billing & Ops
      Live Creem MoR Billing
      Atomic Quota Ledger
      AES-256 Provider Pool
      ContentGrit 301 Path`,
  systemOverview: `flowchart TB
  subgraph L1["Layer 01 · Next.js & TypeScript UI"]
    UI1["109 Free Tools & Hub"]
    UI2["Authority Content Studio"]
    UI3["3-in-1 SEO Workbenches"]
  end
  subgraph L2["Layer 02 · Cloudflare Workers (@opennextjs/cloudflare)"]
    EDGE1["JWT Auth & Tier Gate"]
    EDGE2["Multi-Layer Edge KV"]
    EDGE3["Durable Object Jobs"]
    EDGE4["7+ JSON-LD & IndexNow"]
  end
  subgraph L3A["Layer 3A · Encrypted AI Routing"]
    AI1["Tier-Isolated LLM Pools"]
    AI2["Infographic Studio V5"]
  end
  subgraph L3B["Layer 3B · Supabase PostgreSQL (37+ Migrations)"]
    DB1["Multi-Tenant RLS"]
    DB2["pgvector Site Index"]
    DB3["Atomic Quota Ledger"]
  end
  subgraph L4["Layer 04 · Billing & Ops"]
    OPS1["Live Creem MoR Billing"]
    OPS2["Ops Console & Distribution"]
  end
  L1 -->|"HTTPS · JWT · Turnstile"| L2
  L2 -->|"AES-256 Pool + Failover"| L3A
  L2 -->|"RLS SQL · pgvector · Row Lock"| L3B
  L3B -->|"Signed Creem Webhooks"| L4`,
  studioPipeline: `flowchart LR
  IN1["XML Sitemap Crawl"] --> GATE{"pgvector RAG Core"}
  IN2["Brand Profile Sync"] --> GATE
  IN3["Topic & Keyword"] --> GATE
  GATE -->|"RAG Links + Outline"| DRAFT["Authority Draft"]
  DRAFT --> SERP["Live SERP Score"]
  SERP --> FIX["1-Click NLP Fix"]
  FIX --> OUT["Multi-Channel Pack"]
  GATE -.->|"Parallel Brand Art"| VIS["Infographic Studio V5"]
  VIS -.-> OUT`,
  billingStateFlow: `stateDiagram-v2
  [*] --> EdgeRequest
  EdgeRequest --> QuotaFlow: Webhook / Metered Job
  EdgeRequest --> TenantFlow: Authenticated / Public Route
  state QuotaFlow {
    CreemWebhook --> TierSync: HMAC Signature Verified
    TierSync --> RowLock: Lock Monthly Quota Row
    RowLock --> DurableJob: Coordinate Long Job
    DurableJob --> LedgerCommit: Job Succeeded -> Commit
  }
  state TenantFlow {
    JwtVerify --> WorkspaceRls: Bind Authenticated Tenant
    WorkspaceRls --> TierFilter: Filter Paid Payloads
    TierFilter --> EdgeKvCache: Serve & Cache at Edge
    EdgeKvCache --> WorkspaceRls: Webhook / KV Purge
    EdgeKvCache --> ContentGrit301: Preserve 301 Slug Map
  }
  QuotaFlow --> [*]
  TenantFlow --> [*]`,
};
