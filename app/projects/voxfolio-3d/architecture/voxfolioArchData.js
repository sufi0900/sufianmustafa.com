// app/projects/voxfolio-3d/architecture/voxfolioArchData.js
// Grounded technical specification data for Voxfolio 3D (sufi0900/voice-directed-3d-portfolio-builder)
// Source of truth: sufi0900/voice-directed-3d-portfolio-builder audit & app/projects/voxfolio-3d/voxfolioData.js

export const ARCH_TOC = [
  { id: "overview", num: "01", shortLabel: "Overview" },
  { id: "product-map", num: "02", shortLabel: "Product Map" },
  { id: "system-overview", num: "03", shortLabel: "System" },
  { id: "voice-gateway-pipeline", num: "04", shortLabel: "Voice & AI" },
  { id: "snapshot-safety-states", num: "05", shortLabel: "State Flows" },
  { id: "capabilities", num: "06", shortLabel: "Capabilities" },
  { id: "guardrails", num: "07", shortLabel: "Guardrails" },
  { id: "tech-map", num: "08", shortLabel: "Tech Map" },
  { id: "config-routes", num: "09", shortLabel: "Config & API" },
  { id: "project-structure", num: "10", shortLabel: "Structure" },
  { id: "verification-roadmap", num: "11", shortLabel: "Verification" },
];

export const ARCH_BADGES = [
  { key: "Release", val: "v27+ · Hackathon", tone: "amber" },
  { key: "Codebase", val: "193 Files · ~11.9k LOC", tone: "emerald" },
  { key: "Voice Tools", val: "27 Studio + 8 Onboard", tone: "purple" },
  { key: "3D Engine", val: "4 WebGL + 2D Fallback", tone: "blue" },
  { key: "AI Gateway", val: "4-Provider Cascade", tone: "amber" },
  { key: "Database", val: "17 Supabase RLS Migrations", tone: "purple" },
  { key: "Tests", val: "177 Vitest (38 Files)", tone: "emerald" },
  { key: "API Surface", val: "29 Next.js Routes", tone: "blue" },
];

export const ARCH_OVERVIEW_ROWS = [
  {
    key: "Project Identity",
    value:
      'Voxfolio 3D ("Build your story. Speak it into shape.") — Voice-directed 3D portfolio studio built for the AssemblyAI Voice Agent Hackathon on lablab.ai and iterated through 27+ releases into a full-stack Next.js 15, React Three Fiber, and Supabase platform.',
  },
  {
    key: "Stack & Footprint",
    value:
      "Next.js 15.5 App Router, React 19.1, TypeScript 5.9 (strict), pnpm, Three.js 0.180 + @react-three/fiber + @react-three/drei, TipTap, Zod 4, pdf-parse + mammoth CV ingestion, spanning 193 strict TypeScript files (~11.9k LOC) and 29 API routes.",
  },
  {
    key: "Unified Command Bus",
    value:
      "Single Zod discriminatedUnion command bus (src/domain/commands.ts) with 50+ atomic SiteCommand types shared across manual Studio UI, text assistant, and AssemblyAI voice tools—enforcing uniform validation, optimistic revisions, and 1-click undo.",
  },
  {
    key: "24 kHz Real-Time Voice",
    value:
      "AudioWorkletNode streams 24 kHz PCM audio over WebSocket (src/features/voice/use-assemblyai-agent.ts) using server-minted single-use ephemeral AssemblyAI tokens, 27 allowlisted Studio voice tools (8 in onboarding), and two-turn review_*/confirm_* safety gates.",
  },
  {
    key: "4-Provider AI Gateway",
    value:
      "Server-side failover cascade (src/lib/agent-provider.ts): Nebius Token Factory -> OpenRouter -> Google Gemini -> OpenAI within a strict 20-second total budget (<=8s per provider), code-fence stripping, zero PII/key logging, and deterministic offline local commands.",
  },
  {
    key: "3D Scene Engine & Budget",
    value:
      "Four lazy-loaded 3D WebGL scene families (Orbital Showcase, Constellation Field, Kinetic Gallery, Velocity Roadster) via next/dynamic({ ssr: false }) plus Professional 2D fallback, prefers-reduced-motion hooks, and CI bundle-budget caps (<=800 KB chunk / <=4 MB total JS).",
  },
  {
    key: "Publishing & Variants",
    value:
      "Atomic Postgres RPC (Migration 016) writes immutable /p/[slug] publication snapshots while Opportunity Variants run as isolated cloud projects with field-by-field diffing, noindex guards (Migration 007), and 7-day revocable share links.",
  },
  {
    key: "Join the Vox Visitor AI",
    value:
      "Opt-in voice and text visitor agent on published canonical portfolios answering strictly from frozen public snapshots and owner-approved evidence excerpts (raw PDF/DOCX/TXT files never retained), backed by server-side PostgreSQL rate limits.",
  },
  {
    key: "Database & Isolation",
    value:
      "17 ordered Supabase SQL migrations enforcing owner-only Row-Level Security (RLS), optimistic revision locks against cross-tab overwrites, and pseudonymous rate-limit hashing.",
  },
  {
    key: "Verification & Repo",
    value:
      "177 automated Vitest unit and integration tests across 38 test files plus scripts/check-bundle-budget.mjs in public repo github.com/sufi0900/voice-directed-3d-portfolio-builder.",
  },
];

export const ARCH_CAPABILITY_TABLES = [
  {
    id: "command-bus",
    title: "Unified Zod Command Bus & Studio Authoring",
    rows: [
      {
        area: "50+ Typed SiteCommands",
        detail:
          "src/domain/commands.ts defines a single Zod 4 discriminatedUnion shared by manual Studio controls, text chat, and AssemblyAI voice tools so arbitrary DOM or Three.js mutation is impossible by construction.",
      },
      {
        area: "Content-Preserving Templates",
        detail:
          "applyTemplatePresentation() swaps visual layouts and WebGL scene families (Cinematic Orbit, Kinetic Gallery, Velocity Atelier, Midnight Bento, Olive Journal) without touching case studies, blog posts, or publication state.",
      },
      {
        area: "CV & Document Ingestion",
        detail:
          "Parses uploaded PDF (pdf-parse) and DOCX (mammoth) resumes—plus optional store: false layout-aware extraction—into draft portfolio fields without auto-publishing.",
      },
      {
        area: "Optimistic Revisions & Undo",
        detail:
          "Every command increments an expectedRevision counter to block cross-tab overwrites and records an immutable revision entry supporting instant 1-click undo_last_change.",
      },
    ],
  },
  {
    id: "voice-pipeline",
    title: "24 kHz AssemblyAI Voice & Two-Turn Safety Gates",
    rows: [
      {
        area: "AudioWorkletNode PCM Stream",
        detail:
          "src/features/voice/use-assemblyai-agent.ts offloads 24 kHz PCM microphone capture and playback to an AudioWorkletNode WebSocket pipeline, preserving smooth 60 FPS WebGL rendering and clean barge-in cleanup.",
      },
      {
        area: "35 Allowlisted Voice Tools",
        detail:
          "src/features/voice/voice-tools.ts exposes 27 Studio voice tools (8 in guided onboarding) that compile strictly into typed SiteCommands at safe turn boundaries.",
      },
      {
        area: "Two-Turn review_* / confirm_*",
        detail:
          "Sensitive mutations—identity spellings (confirm_exact_edit), site-wide replacements (review_site_replace -> confirm_site_replace), and live publishes (review_publication -> confirm_publication)—require spoken read-back and confirmation on a separate turn.",
      },
      {
        area: "Ephemeral Token Lifecycle",
        detail:
          "Next.js backend mints single-use AssemblyAI session tokens (API key never leaves server), closes sessions with session.end to avoid billable grace periods, and soft-deletes provider sessions.",
      },
    ],
  },
  {
    id: "gateway-scenes",
    title: "4-Provider AI Gateway & 3D WebGL Scene Engine",
    rows: [
      {
        area: "Multi-Provider Failover Cascade",
        detail:
          "src/lib/agent-provider.ts cascades Nebius Token Factory -> OpenRouter -> Google Gemini -> OpenAI inside a 20-second total deadline (<=8s/provider), stripping markdown JSON fences and logging zero PII or keys.",
      },
      {
        area: "Deterministic Offline Fallback",
        detail:
          "Even if all four cloud LLM providers time out or fail, deterministic local commands (navigation, undo, exact text replace, skills, social links) remain fully operational.",
      },
      {
        area: "4 3D WebGL Families + 2D",
        detail:
          "src/features/scene/scene-renderer.tsx lazy-loads Orbital Showcase, Constellation Field, Kinetic Gallery, and Velocity Roadster via next/dynamic({ ssr: false }) with single-context WebGL safety and Professional 2D fallback.",
      },
      {
        area: "CI Bundle-Budget Gate",
        detail:
          "scripts/check-bundle-budget.mjs enforces a hard production ceiling of <=800 KB largest JS chunk and <=4 MB total static JS while honoring prefers-reduced-motion hooks.",
      },
    ],
  },
  {
    id: "snapshots-vox",
    title: "Immutable Snapshots, Opportunity Variants & Join the Vox",
    rows: [
      {
        area: "Atomic Publication RPC (Mig 016)",
        detail:
          "Migration 016 runs an atomic PostgreSQL RPC to lock, verify expectedRevision, supersede the prior release, and write a frozen snapshot served on /p/[slug] while drafts stay private.",
      },
      {
        area: "Opportunity Variants & 7-Day Links",
        detail:
          "Spawns role-specific portfolio forks anchored to a source revision with compare_opportunity_source diffing, noindex privacy guards (Migration 007), voice-publish blocking, and 7-day revocable share links.",
      },
      {
        area: "Join the Vox Evidence Agent",
        detail:
          "Opt-in recruiter-facing voice/text agent on canonical published sites answering strictly from published snapshots + owner-approved evidence excerpts (raw uploads never stored) with explicit 'no approved answer' fallback.",
      },
      {
        area: "PostgreSQL Public Rate Limits",
        detail:
          "Fail-closed server-side PostgreSQL rate limiting caps onboarding voice sessions (20/account/day) and public Join the Vox visitor sessions using pseudonymous hashing.",
      },
    ],
  },
];

export const ARCH_GUARDRAILS = [
  {
    guardrail: "Typed Zod Commands Only (Zero Arbitrary Mutation)",
    enforcement:
      "All 27 Studio voice tools, 8 onboarding tools, text prompts, and UI actions compile into 50+ allowlisted SiteCommands in src/domain/commands.ts; direct DOM or Three.js state mutation is impossible.",
  },
  {
    guardrail: "Two-Turn Exact-Value & Bulk-Replace Gates",
    enforcement:
      "confirm_exact_edit and review_site_replace -> confirm_site_replace require spoken read-back and a separate-turn approval tied to short-lived review IDs before mutating SiteDocument.",
  },
  {
    guardrail: "No Invented Credentials (Fact-Preserving AI)",
    enforcement:
      "AI copy refinement and Join the Vox visitor Q&A strictly cite owner-supplied inputs, published snapshots, and approved excerpts—returning an explicit 'no approved answer' fallback when evidence is absent.",
  },
  {
    guardrail: "Single-Use Ephemeral AssemblyAI Tokens",
    enforcement:
      "AssemblyAI API credentials remain strictly server-side; authenticated clients receive single-use session tokens, send session.end on disconnect, and trigger provider session soft-delete.",
  },
  {
    guardrail: "20s AI Gateway Deadline & Zero PII Logging",
    enforcement:
      "src/lib/agent-provider.ts bounds Nebius -> OpenRouter -> Gemini -> OpenAI failover to <=8s per provider and 20s total, stripping JSON fences and scrubbing all PII/API keys from logs.",
  },
  {
    guardrail: "Atomic Immutable Publication Snapshots",
    enforcement:
      "Migration 016 executes a locked Postgres RPC to publish frozen snapshots on /p/[slug]; private drafts, restored revisions, and Opportunity Variants are blocked from accidental voice publish.",
  },
  {
    guardrail: "Optimistic Concurrency & Owner-Only RLS",
    enforcement:
      "Cross-tab edits validate expectedRevision before commit across 17 ordered Supabase SQL migrations enforcing owner-only Row-Level Security and noindex variant guards (Migration 007).",
  },
  {
    guardrail: "Fail-Closed Rate Limits & 800 KB Bundle Cap",
    enforcement:
      "PostgreSQL rate limits throttle onboarding (20/account/day) and public visitor sessions via pseudonymous hashes while scripts/check-bundle-budget.mjs caps chunks at 800 KB / 4 MB total.",
  },
];

export const ARCH_TECH_STACK_LAYERS = [
  {
    icon: "globe",
    layer: "App Router & Domain Bus",
    primary: "Next.js 15.5 · React 19.1 · TypeScript 5.9 · Zod 4",
    details:
      "193 strict TypeScript files (~11.9k LOC), 29 App Router API routes, and 50+ typed SiteCommands in src/domain/commands.ts.",
  },
  {
    icon: "cpu",
    layer: "24 kHz Real-Time Voice",
    primary: "AssemblyAI WebSocket · AudioWorkletNode",
    details:
      "Off-main-thread 24 kHz PCM streaming, ephemeral server tokens, 27 Studio + 8 onboarding voice tools, and two-turn review_*/confirm_* gates.",
  },
  {
    icon: "brain",
    layer: "4-Provider AI Gateway",
    primary: "Nebius · OpenRouter · Gemini · OpenAI",
    details:
      "20s total deadline (<=8s/attempt), strict JSON fence stripping, zero PII logging, and offline deterministic local command fallback.",
  },
  {
    icon: "monitor",
    layer: "3D WebGL & Rich Studio",
    primary: "Three.js 0.180 · R3F · Drei · TipTap",
    details:
      "4 lazy-loaded 3D scene families + Professional 2D fallback, pdf-parse/mammoth CV intake, reducedMotion hooks, and 800 KB chunk budget.",
  },
  {
    icon: "shield",
    layer: "Supabase RLS & Tests",
    primary: "17 SQL Migrations · 177 Vitest (38 Files)",
    details:
      "Owner-only RLS, Migration 016 atomic snapshot RPC, Migration 007 noindex variants, PostgreSQL rate limits, and automated CI test suites.",
  },
];

export const ARCH_TECH_MAP = `VOXFOLIO 3D (v27+) — VOICE-DIRECTED 3D PORTFOLIO ARCHITECTURE
======================================================================
App Runtime    : Next.js 15.5 App Router · React 19.1 · TypeScript 5.9 (strict) · pnpm
Codebase       : 193 strict TypeScript source files (~11.9k LOC) · 29 API routes
Command Bus    : src/domain/commands.ts (Zod 4 discriminatedUnion · 50+ SiteCommands)
Voice Stream   : AssemblyAI WebSocket · 24 kHz PCM AudioWorkletNode · Ephemeral tokens
Voice Tools    : 27 Studio + 8 Onboarding tools · Two-turn review_* / confirm_* gates
AI Gateway     : Nebius -> OpenRouter -> Gemini -> OpenAI (20s total · <=8s/provider)
3D Engine      : Three.js 0.180 + @react-three/fiber + @react-three/drei (4 3D + 2D)
Bundle Budget  : scripts/check-bundle-budget.mjs (<=800 KB max chunk · <=4 MB total JS)
Authoring & CV : TipTap rich editor · pdf-parse + mammoth CV intake · store: false option
Persistence    : Supabase SSR · 17 ordered SQL migrations · Owner RLS · Atomic RPC (016)
Verification   : 177 automated Vitest tests across 38 test files`;

export const ARCH_CODEBASE_COVERAGE = [
  { label: "Voice, Gateway & Domain Bus", value: 64, color: "#f59e0b", detail: "commands.ts, use-assemblyai-agent.ts, voice-tools.ts & agent-provider.ts" },
  { label: "Studio UI, TipTap & 3D Scenes", value: 78, color: "#38bdf8", detail: "4 WebGL scene families, 2D templates, onboarding & CV intake" },
  { label: "Next.js API Routes & Auth", value: 29, color: "#a78bfa", detail: "Ephemeral tokens, AI gateway, publishing RPC, variants & Join the Vox" },
  { label: "Vitest Suites (38 files)", value: 38, color: "#10b981", detail: "177 automated tests covering commands, voice gates, gateway & RLS" },
  { label: "Supabase SQL Migrations", value: 17, color: "#fb7185", detail: "17 ordered migrations including noindex (007) & atomic publish (016)" },
];

export const ARCH_SURFACE_COVERAGE = [
  { label: "Next.js Server API Routes", value: 29, color: "#38bdf8", detail: "Voice token minting, AI gateway, CV parse, snapshots & visitor Q&A" },
  { label: "Studio Voice Tools", value: 27, color: "#f59e0b", detail: "Allowlisted editing, scene, replace & publish tools in Studio" },
  { label: "Onboarding Voice Tools", value: 8, color: "#a78bfa", detail: "Guided first-portfolio setup with exact-value spelling confirmation" },
  { label: "Scene Families (4 3D + 2D)", value: 5, color: "#10b981", detail: "Orbital, Constellation, Kinetic, Velocity Roadster + Professional 2D" },
  { label: "AI Gateway Providers", value: 4, color: "#fb7185", detail: "Nebius Token Factory -> OpenRouter -> Google Gemini -> OpenAI" },
];

export const ARCH_ENV_VARS = [
  {
    name: "ASSEMBLYAI_API_KEY",
    required: "Yes (Voice)",
    scope: "server-secret",
    purpose: "Server-only key used exclusively to mint single-use temporary AssemblyAI WebSocket session tokens.",
  },
  {
    name: "NEBIUS_API_KEY",
    required: "Primary AI",
    scope: "server-secret",
    purpose: "Primary OpenAI-compatible structured JSON planner (temperature 0.2, <=8s timeout) in agent-provider.ts.",
  },
  {
    name: "OPENROUTER_API_KEY",
    required: "Failover #2",
    scope: "server-secret",
    purpose: "Secondary automatic failover provider inside the 20-second AI gateway budget.",
  },
  {
    name: "GEMINI_API_KEY",
    required: "Failover #3",
    scope: "server-secret",
    purpose: "Tertiary native JSON failover provider for uninterrupted voice/text command planning.",
  },
  {
    name: "OPENAI_API_KEY",
    required: "Failover #4",
    scope: "server-secret",
    purpose: "Final structured-JSON fallback and optional layout-aware CV extraction (with store: false).",
  },
  {
    name: "NEXT_PUBLIC_SUPABASE_URL",
    required: "Yes",
    scope: "shared-public",
    purpose: "Supabase project endpoint backing owner-only RLS, revisions, snapshots, and rate-limit tables.",
  },
  {
    name: "SUPABASE_SERVICE_ROLE_KEY",
    required: "Yes",
    scope: "server-secret",
    purpose: "Server-only privileged key scoped to atomic RPC publishing (Migration 016) and public rate-limit checks.",
  },
  {
    name: "Bundle Budget Caps (CI)",
    required: "Enforced",
    scope: "ci-gate",
    purpose: "scripts/check-bundle-budget.mjs fails builds exceeding 800 KB largest chunk or 4 MB total static JS.",
  },
];

export const ARCH_API_ROUTES = [
  {
    group: "Voice & Tokens",
    channel: "POST /api/assemblyai/token & /onboarding-token",
    transport: "REST · Ephemeral",
    purpose: "Mints single-use temporary AssemblyAI WebSocket tokens (20/account/day onboarding cap; key stays server-only).",
  },
  {
    group: "Voice & Tokens",
    channel: "DELETE /api/assemblyai/session/[sessionId]",
    transport: "REST · Cleanup",
    purpose: "Soft-deletes provider sessions after client session.end to eliminate idle billable grace periods.",
  },
  {
    group: "AI Gateway",
    channel: "POST /api/agent/command",
    transport: "REST · Zod 4",
    purpose: "Routes voice/text intents through 4-provider failover (20s cap) into validated SiteCommands.",
  },
  {
    group: "AI Gateway",
    channel: "POST /api/agent/refine-copy",
    transport: "REST · Fact-Safe",
    purpose: "Fact-preserving portfolio copy polish that never invents employers, dates, or metrics.",
  },
  {
    group: "Studio & CV",
    channel: "POST /api/studio/commands/apply",
    transport: "REST · RLS",
    purpose: "Applies typed SiteCommand batches with expectedRevision lock checks and 1-click undo snapshots.",
  },
  {
    group: "Studio & CV",
    channel: "POST /api/cv/extract",
    transport: "REST · Multipart",
    purpose: "Parses PDF (pdf-parse), DOCX (mammoth), and TXT files (<=5 MB) in memory with deterministic local fallback.",
  },
  {
    group: "Publish & Variants",
    channel: "POST /api/publish/snapshot",
    transport: "Postgres RPC · 016",
    purpose: "Executes Migration 016 atomic RPC to verify revision, supersede prior release, and freeze /p/[slug].",
  },
  {
    group: "Publish & Variants",
    channel: "POST /api/variants/create",
    transport: "REST · RLS · 007",
    purpose: "Spawns an isolated Opportunity Variant (noindex Migration 007) anchored to a canonical revision.",
  },
  {
    group: "Publish & Variants",
    channel: "POST /api/variants/[id]/share-link",
    transport: "REST · Mig 008/012",
    purpose: "Issues a revocable 7-day private share token pinned to one immutable variant snapshot.",
  },
  {
    group: "Join the Vox",
    channel: "POST /api/public/[slug]/vox-session",
    transport: "REST · Mig 013",
    purpose: "Starts a PostgreSQL rate-limited public visitor voice/text session with pseudonymous hashing.",
  },
  {
    group: "Join the Vox",
    channel: "POST /api/public/[slug]/vox-answer",
    transport: "REST · Grounded",
    purpose: "Answers recruiter questions strictly from published snapshot + owner-approved evidence excerpts.",
  },
];

export const ARCH_FILE_TREE_NODES = [
  {
    name: "src/",
    type: "folder",
    note: "193 strict TypeScript source files (~11.9k LOC)",
    children: [
      {
        name: "domain/commands.ts",
        type: "file",
        note: "Unified Zod 4 discriminatedUnion command bus (50+ atomic SiteCommands)",
      },
      {
        name: "lib/agent-provider.ts",
        type: "file",
        note: "4-provider AI gateway (Nebius -> OpenRouter -> Gemini -> OpenAI, 20s deadline)",
      },
      {
        name: "features/",
        type: "folder",
        note: "Core feature slices (voice, 3D scenes, studio, CV, variants, Join the Vox)",
        children: [
          {
            name: "voice/use-assemblyai-agent.ts",
            type: "file",
            note: "24 kHz PCM AudioWorkletNode WebSocket client + barge-in & session.end cleanup",
          },
          {
            name: "voice/voice-tools.ts",
            type: "file",
            note: "27 Studio + 8 onboarding allowlisted voice tools & two-turn review_*/confirm_* gates",
          },
          {
            name: "scene/scene-renderer.tsx",
            type: "file",
            note: "Lazy-loaded next/dynamic({ ssr: false }) switcher for 4 3D WebGL families + 2D fallback",
          },
        ],
      },
      {
        name: "app/api/",
        type: "folder",
        note: "29 Next.js App Router server API routes (tokens, gateway, CV, publish RPC, variants, Vox)",
      },
    ],
  },
  {
    name: "supabase/migrations/",
    type: "folder",
    note: "17 ordered SQL migrations (owner-only RLS, Migration 007 noindex, Migration 016 atomic publish RPC)",
  },
  {
    name: "scripts/",
    type: "folder",
    note: "CI performance & quality gates",
    children: [
      {
        name: "check-bundle-budget.mjs",
        type: "file",
        note: "Enforces <=800 KB largest JS chunk and <=4 MB total static JS in CI",
      },
    ],
  },
  {
    name: "tests/",
    type: "folder",
    note: "38 Vitest test files running 177 automated unit & integration assertions",
  },
];

export const ARCH_PROJECT_TREE = `voice-directed-3d-portfolio-builder/ (Voxfolio v27+ · 193 TS files · ~11.9k LOC)
├── src/
│   ├── domain/
│   │   └── commands.ts                       # Unified Zod 4 discriminatedUnion (50+ SiteCommands)
│   ├── lib/
│   │   └── agent-provider.ts                 # 4-provider AI gateway (Nebius->OpenRouter->Gemini->OpenAI)
│   ├── features/
│   │   ├── voice/
│   │   │   ├── use-assemblyai-agent.ts       # 24 kHz PCM AudioWorkletNode WebSocket voice client
│   │   │   └── voice-tools.ts                # 27 Studio + 8 Onboarding tools & two-turn safety gates
│   │   └── scene/
│   │       └── scene-renderer.tsx            # next/dynamic({ ssr: false }) 4 3D WebGL + 2D fallback
│   └── app/
│       ├── api/                              # 29 Next.js App Router server API routes
│       └── p/[slug]/                         # Frozen immutable public portfolio snapshots + Join the Vox
├── supabase/
│   └── migrations/                           # 17 ordered SQL migrations (owner RLS · 007 · 016 RPC)
├── scripts/
│   └── check-bundle-budget.mjs               # CI cap: <=800 KB max chunk · <=4 MB total static JS
└── tests/                                    # 177 automated Vitest tests across 38 test files`;

export const ARCH_VERIFICATION_CARDS = [
  {
    title: "177 Automated Vitest Tests",
    badge: "38 Test Files",
    detail:
      "Verifies Zod 4 SiteCommand schemas, two-turn review_*/confirm_* voice gates, 4-provider gateway failover timeouts, optimistic revision checks, and snapshot isolation.",
  },
  {
    title: "Automated CI Bundle Budget",
    badge: "<= 800 KB / 4 MB",
    detail:
      "scripts/check-bundle-budget.mjs verifies every production build stays under 800 KB per JS chunk and 4 MB total static JS across all 4 lazy-loaded 3D WebGL families.",
  },
  {
    title: "17 Ordered SQL RLS Migrations",
    badge: "Owner-Only RLS",
    detail:
      "Deterministic schema history covering owner-scoped Row-Level Security, Migration 007 noindex variant guards, Migration 016 atomic snapshot RPC, and rate-limit tables.",
  },
  {
    title: "Fail-Closed Voice & Snapshot Locks",
    badge: "Zero Silent Publish",
    detail:
      "Ephemeral AssemblyAI tokens, two-turn exact-value read-backs, blocked variant voice-publishing, and frozen /p/[slug] snapshots eliminate accidental live mutations.",
  },
];

export const ARCH_ROADMAP = [
  {
    stage: "Hackathon Core (v1–v12)",
    status: "Completed",
    milestones:
      "Initial AssemblyAI Voice Agent Hackathon build on lablab.ai with real-time 24 kHz PCM voice streaming, Three.js/R3F Orbital Showcase, and unified Zod command bus.",
  },
  {
    stage: "Studio, CV & 4-Provider Gateway (v13–v22)",
    status: "Completed",
    milestones:
      "Added 4-provider AI failover cascade (Nebius/OpenRouter/Gemini/OpenAI), 4 3D scene families + 2D fallback, TipTap authoring, pdf-parse/mammoth CV intake, and CI bundle budgets.",
  },
  {
    stage: "Snapshots, Variants & Join the Vox (v23–v27+)",
    status: "Completed",
    milestones:
      "Shipped Migration 016 atomic immutable snapshots, 7-day revocable Opportunity Variants, evidence-grounded Join the Vox visitor agent, and 177 Vitest tests across 38 files.",
  },
  {
    stage: "Architecture Blueprint Specification",
    status: "Completed",
    milestones:
      "Full 11-section interactive specification live with all 4 bespoke native SVG diagrams: Product Map, 4-Layer System Topology, 24 kHz Voice & 4-Provider AI Gateway Pipeline, and Two-Turn Safety Gates / Migration 016 Snapshot State Flow.",
  },
];

export const ARCH_MERMAID_DIAGRAMS = {
  productMap: `mindmap
  root((Voxfolio 3D v27<br/>Voice-Directed 3D Studio))
    Unified Zod Command Bus
      50+ Typed SiteCommands
      Manual / Text / Voice Parity
      Optimistic Revision Locks
      1-Click Undo Timeline
    24 kHz AssemblyAI Voice
      AudioWorkletNode PCM Stream
      27 Studio + 8 Onboard Tools
      Two-Turn review/confirm Gates
      Single-Use Ephemeral Tokens
    4-Provider AI Gateway
      Nebius -> OpenRouter
      Gemini -> OpenAI
      20s Cap (<=8s per Provider)
      Zero PII · Offline Local Fallback
    3D WebGL & CV Studio
      4 3D Families + 2D Fallback
      next/dynamic (ssr: false)
      800 KB Chunk CI Budget
      TipTap + PDF/DOCX CV Intake
    Snapshots, Variants & Vox
      Atomic Publish RPC (Mig 016)
      7-Day Opportunity Variants
      Join the Vox Visitor Agent
      17 RLS Migrations · 177 Vitest`,

  systemOverview: `flowchart TB
  subgraph L1[Layer 1: Browser Studio & 3D WebGL Client]
    L1A[24 kHz PCM AudioWorkletNode<br/>use-assemblyai-agent.ts]
    L1B[Next.js 15 Studio & TipTap<br/>Manual + Text + CV Upload]
    L1C[3D Scene Renderer<br/>4 WebGL Families + 2D Fallback]
    L1D[Published /p/slug & Join the Vox<br/>Immutable Snapshot + Visitor UI]
  end

  subgraph L2[Layer 2: Next.js 15 App Router & Voice Gateway (29 API Routes)]
    L2A[Ephemeral Token Minting<br/>/api/assemblyai/token + session.end]
    L2B[4-Provider AI Gateway<br/>Nebius -> OpenRouter -> Gemini -> OpenAI]
    L2C[CV & Evidence Ingestion<br/>pdf-parse + mammoth (<=5 MB in-memory)]
    L2D[Publish RPC & Variant Routes<br/>/api/publish/snapshot + 7-day shares]
  end

  subgraph L3[Layer 3: Unified Zod 4 Command Bus & Safety Engine]
    L3A[src/domain/commands.ts<br/>50+ Atomic SiteCommands]
    L3B[35 Allowlisted Voice Tools<br/>27 Studio + 8 Onboarding]
    L3C[Two-Turn Safety Gates<br/>review_* -> confirm_*]
    L3D[Optimistic Revision & Undo<br/>expectedRevision + 1-Click Undo]
  end

  subgraph L4[Layer 4: Supabase PostgreSQL, RLS & CI Verification]
    L4A[17 Ordered SQL Migrations<br/>Owner-Only RLS Policies]
    L4B[Migration 016 Atomic Snapshot<br/>Frozen /p/slug Releases]
    L4C[Variants (Mig 007/008/012) & Rate Limits<br/>noindex + Mig 013 Pseudonymous Limits]
  end

  L1A --> L2A
  L1B --> L2B
  L1B --> L2C
  L1D --> L2D
  L2A --> L3B
  L2B --> L3A
  L2C --> L3A
  L3B --> L3C
  L3C --> L3A
  L3A --> L3D
  L3D --> L4A
  L2D --> L4B
  L4B --> L4C`,

  voiceGatewayPipeline: `flowchart LR
  S1[1. Mic Capture<br/>24 kHz PCM AudioWorkletNode] --> S2[2. Ephemeral WS<br/>Single-Use Token + Barge-In]
  S2 --> G{Token & 35-Tool Gate<br/>27 Studio + 8 Onboard}
  G -->|AI Planning| A1[3A. 4-Provider Failover<br/>Nebius -> OpenRouter -> Gemini -> OpenAI<br/>20s Total / <=8s Each]
  A1 --> A2[4A. Two-Turn Safety Gate<br/>review_* -> confirm_*]
  G -->|Deterministic / Offline| B1[3B. Zero-LLM Local Fast Path<br/>Nav, Undo, Exact Replace, Skills]
  B1 --> B2[4B. Zod 4 Command Bus<br/>50+ SiteCommands + expectedRevision]
  A2 --> B2
  B2 --> S5[5. SiteDocument & 60 FPS R3F<br/>4 WebGL + 2D · <=800 KB Chunk]
  S5 --> S6[6. Supabase RLS & Snapshot<br/>17 Migrations · Mig 016 RPC]`,

  snapshotSafetyState: `stateDiagram-v2
  [*] --> StudioMutationEntry
  StudioMutationEntry --> TwoTurnVoiceGateFlow: Draft & Voice Mutations
  StudioMutationEntry --> SnapshotVariantVoxFlow: Publish, Variants & Vox

  state TwoTurnVoiceGateFlow {
    [*] --> VoiceToolProposal
    VoiceToolProposal --> SpokenReadBack: Short-Lived reviewId
    SpokenReadBack --> ConfirmTurnGate: Separate-Turn Approval
    ConfirmTurnGate --> RevisionLockCheck: Zod 4 Parse + Lock
    RevisionLockCheck --> SpokenReadBack: 409 Stale Revision (Abort & Reload)
    RevisionLockCheck --> PrivateDraftCommitted: Commit Draft + 1-Click Undo
    PrivateDraftCommitted --> [*]
  }

  state SnapshotVariantVoxFlow {
    [*] --> AtomicPublishRpc
    AtomicPublishRpc --> FrozenPublicSlug: Mig 016 Immutable Freeze
    FrozenPublicSlug --> OpportunityVariant: Mig 007 noindex Fork / Diff
    OpportunityVariant --> RevocableShareLink: Mig 008/012 7-Day Token
    RevocableShareLink --> JoinTheVoxGrounded: Mig 013 Hashed Rate Limits
    JoinTheVoxGrounded --> [*]
  }

  TwoTurnVoiceGateFlow --> [*]
  SnapshotVariantVoxFlow --> [*]`,
};
