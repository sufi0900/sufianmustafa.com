// app/projects/bizoveya/architecture/bizoveyaArchData.js
// Grounded technical specification data for Bizoveya (v1.26.0)
// Source of truth: sufi0900/bizoveya monorepo audit & app/projects/bizoveya/bizoveyaData.js

export const ARCH_TOC = [
  { id: "overview", num: "01", shortLabel: "Overview" },
  { id: "product-map", num: "02", shortLabel: "Product Map" },
  { id: "system-overview", num: "03", shortLabel: "System" },
  { id: "workforce-pipeline", num: "04", shortLabel: "Workforce" },
  { id: "mcp-oauth-state", num: "05", shortLabel: "MCP & Locks" },
  { id: "capabilities", num: "06", shortLabel: "Capabilities" },
  { id: "guardrails", num: "07", shortLabel: "Guardrails" },
  { id: "tech-map", num: "08", shortLabel: "Tech Map" },
  { id: "config-routes", num: "09", shortLabel: "Config & API" },
  { id: "project-structure", num: "10", shortLabel: "Structure" },
  { id: "verification-roadmap", num: "11", shortLabel: "Verification" },
];

export const ARCH_BADGES = [
  { key: "Version", val: "v1.26.0", tone: "amber" },
  { key: "Architecture", val: "Dual-App Monorepo", tone: "blue" },
  { key: "Codebase", val: "573 Files · 23.4k LOC", tone: "emerald" },
  { key: "Database", val: "77 Supabase RLS Migrations", tone: "purple" },
  { key: "Tests", val: "720 Vitest (127 Files)", tone: "emerald" },
  { key: "API Surface", val: "95 Next.js Routes", tone: "blue" },
  { key: "MCP Server", val: "14 Allowlisted Tools", tone: "purple" },
  { key: "AI Engine", val: "Vercel AI SDK v7 + Zod 4", tone: "amber" },
];

export const ARCH_OVERVIEW_ROWS = [
  {
    key: "Project Identity",
    value:
      "Bizoveya (v1.26.0) — Dual-app pnpm monorepo uniting a modular business site builder, private approved site knowledge, a 3-role governed AI campaign workforce, 14 operator governance consoles, and a stateless Bearer-only JSON-RPC 2.0 MCP server.",
  },
  {
    key: "Monorepo & Runtime",
    value:
      "pnpm@11.19.0 workspace on Node >= 22 with Next.js 15.5, React 19.1, TypeScript 5.9, Zod 4, Supabase SSR, and Vercel AI SDK v7 across 573 strict TypeScript source files (23.4k LOC).",
  },
  {
    key: "Dual-App Isolation",
    value:
      "Two independently deployed Next.js 15 applications—customer apps/web (port 3000) and operator apps/admin (port 3001) with dedicated adminCookieOptions—enforced in CI by scripts/check-app-boundaries.mjs.",
  },
  {
    key: "3-Role AI Workforce",
    value:
      "Typed @bizoveya/agent-contract (Zod 4) pipeline: Coordinator (plan-v1) -> Content Specialist (content-proposal-v1 for Blog/Pinterest/LinkedIn) -> Quality Reviewer (quality-review-v1) reading strictly human-approved site knowledge.",
  },
  {
    key: "Stateless MCP Server",
    value:
      "POST-only JSON-RPC 2.0 server (bizoveya-workspaces v0.2.0) supporting protocol versions 2026-07-28, 2025-11-25, and 2025-06-18 with OAuth 2.1 Bearer-only auth (cookies blocked), 128 KB payload cap, 10 read-only tools, and 4 draft-only writes.",
  },
  {
    key: "Operator Governance",
    value:
      "14 dedicated /admin consoles (/admin/models, /admin/model-tests, /admin/bindings, /admin/spending, /admin/deliberations, /admin/audit) with default-OFF BIZOVEYA_ENABLE_* flags, reviewed pricing gates, and >=10-char audit reasons.",
  },
  {
    key: "Data & Isolation Layer",
    value:
      "77 ordered Supabase SQL migrations (001_projects.sql through 077_local_rehearsal_snapshot.sql) enforcing workspace RBAC, owner-scoped Row-Level Security (RLS), and optimistic concurrency expectedVersion locks.",
  },
  {
    key: "API & Tooling Surface",
    value:
      "95 Next.js App Router API routes (75 customer/platform routes in apps/web + 20 operator governance routes in apps/admin) plus 14 allowlisted MCP tools and a packaged plugin bundle in plugins/bizoveya/.",
  },
  {
    key: "Verification Baseline",
    value:
      "720 automated Vitest unit and integration tests across 127 test files covering Zod 4 contracts, MCP JSON-RPC authorization, boundary enforcement, pricing policy gates, and optimistic draft locks.",
  },
  {
    key: "Repository & Ownership",
    value:
      "Public monorepo at github.com/sufi0900/bizoveya engineered end-to-end as a production-grade AI platform and governance architecture.",
  },
];

export const ARCH_CAPABILITY_TABLES = [
  {
    id: "dual-app",
    title: "Dual-App Monorepo Isolation & Customer Workspace",
    rows: [
      {
        area: "CI Boundary Enforcement",
        detail:
          "scripts/check-app-boundaries.mjs scans every source file in apps/web and apps/admin and fails CI on any cross-app import or leaked route reference (/admin inside customer code or customer routes inside admin).",
      },
      {
        area: "Split Deployment & Cookies",
        detail:
          "apps/web (port 3000) and apps/admin (port 3001) deploy to separate Vercel project roots with isolated adminCookieOptions enforced in apps/admin/src/middleware.ts so customer cookies can never elevate to operator routes.",
      },
      {
        area: "Business Site Builder & Drafts",
        detail:
          "Modular business site workspace with TipTap rich editing, Three.js/R3F visual modules, Mermaid rendering, sharp image processing, and strict draft-first persistence before any live site publish.",
      },
      {
        area: "Private Approved Knowledge",
        detail:
          "Ingests PDF (pdf-parse) and DOCX (mammoth) business files into versioned workspace facts that require explicit human approval before any AI agent role is permitted to cite them.",
      },
    ],
  },
  {
    id: "workforce",
    title: "3-Role Governed AI Workforce (@bizoveya/agent-contract)",
    rows: [
      {
        area: "Role 1 · Coordinator",
        detail:
          "Schema: campaignPlanSchema (plan-v1). Tools: knowledge.read_approved, plan.prepare. Reads only approved site facts and emits campaign-plan-v1 with explicit sourceId, sourceVersion, and factId citations; cannot publish or call external URLs.",
      },
      {
        area: "Role 2 · Content Specialist",
        detail:
          "Schema: campaignDraftBundleSchema (content-proposal-v1). Tools: knowledge.read_approved, content.prepare_proposal. Produces private drafts for Blog (up to 24k chars, 40 citations), Pinterest (Title/Desc/Alt, 20 citations), and LinkedIn (30 citations).",
      },
      {
        area: "Role 3 · Quality Reviewer",
        detail:
          "Schema: campaignQualitySchema (quality-review-v1). Tools: knowledge.read_approved, proposal.review. Audits drafts against approved facts, returning an approved boolean, up to 50 typed blocker/warning issues, and up to 80 checkedCitations.",
      },
      {
        area: "Data-Only Prompt Hygiene",
        detail:
          "Uploaded customer documents are serialized strictly as untrusted data payloads rather than executable instructions, preventing indirect prompt injection from altering role boundaries or tool scopes.",
      },
    ],
  },
  {
    id: "mcp",
    title: "Stateless JSON-RPC 2.0 MCP Server (bizoveya-workspaces v0.2.0)",
    rows: [
      {
        area: "Protocol & Transport",
        detail:
          "POST-only stateless JSON-RPC 2.0 endpoint in apps/web/src/features/mcp/handler.ts supporting MCP protocol versions 2026-07-28, 2025-11-25, and 2025-06-18 with Origin allowlist matching and a hard 128 KB request body ceiling.",
      },
      {
        area: "OAuth 2.1 Bearer-Only Auth",
        detail:
          "Publishes /.well-known/oauth-protected-resource/mcp and oauth/consent metadata. Strictly requires OAuth 2.1 Bearer tokens and rejects browser session cookies to eliminate cross-site request forgery on MCP calls.",
      },
      {
        area: "10 Read-Only MCP Tools",
        detail:
          "list_workspaces, list_sites, get_site, read_site_knowledge, read_campaigns, read_agent_readiness, read_setup_status, read_agent_team, preview_agent_context (zero AI spend), and read_business_draft (native sites only).",
      },
      {
        area: "4 Draft-Only Write Tools",
        detail:
          "save_campaign_draft (expectedVersion lock), save_knowledge_draft (invalidates approval and forces human re-approval), save_agent_preferences (expectedVersion lock), and save_business_draft (draft-only, zero live publish).",
      },
    ],
  },
  {
    id: "governance",
    title: "Operator AI Governance, Pricing Policy & Audit Consoles",
    rows: [
      {
        area: "14 Operator Admin Consoles",
        detail:
          "Dedicated control planes across /admin/models, /admin/model-tests, /admin/bindings, /admin/spending, /admin/deliberations, and /admin/audit giving operators deterministic visibility into every model binding and run.",
      },
      {
        area: "Single-Step SDK v7 Execution",
        detail:
          "generateStage wraps Vercel AI SDK v7 (@ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible) with restrictedFetch, 20-second hard timeout, maxRetries: 0, and per-call token accounting.",
      },
      {
        area: "Reviewed Pricing Gate",
        detail:
          "Paid model connectivity tests and live AI generation stages fail closed until an operator records a reviewed pricing policy in /admin/spending, preventing unbudgeted provider spend.",
      },
      {
        area: "Mandatory Mutation Audit Trail",
        detail:
          "agentAdminMutationSchema requires a >=10-character human-written audit reason on every configuration save, connectivity test, preview approval, or revocation written to immutable audit logs.",
      },
    ],
  },
];

export const ARCH_GUARDRAILS = [
  {
    guardrail: "Zero Cross-App Boundary Leakage",
    enforcement:
      "scripts/check-app-boundaries.mjs statically audits every TypeScript and route file in apps/web and apps/admin, failing CI immediately if customer code imports admin internals or references /admin routes.",
  },
  {
    guardrail: "Isolated Admin Session Cookies",
    enforcement:
      "apps/admin runs on its own deployment root (port 3001) and enforces dedicated adminCookieOptions in apps/admin/src/middleware.ts—customer auth sessions cannot cross into operator consoles.",
  },
  {
    guardrail: "Default-OFF AI Feature Flags",
    enforcement:
      "Every live model execution and MCP write capability sits behind default-OFF BIZOVEYA_ENABLE_* environment flags so fresh deployments boot in a safe, zero-spend posture.",
  },
  {
    guardrail: "Reviewed Pricing Gate Before Spend",
    enforcement:
      "Connectivity checks and generateStage runs verify an active, operator-reviewed pricing policy in /admin/spending before dispatching any paid Vercel AI SDK v7 provider request.",
  },
  {
    guardrail: "Strict 20s Timeout & Zero Retries",
    enforcement:
      "generateStage enforces restrictedFetch, a 20-second abort timeout, and maxRetries: 0 so failing upstream model APIs never trigger runaway retry loops or hidden token multiplication.",
  },
  {
    guardrail: "Bearer-Only MCP Auth (Cookies Blocked)",
    enforcement:
      "apps/web/src/features/mcp/handler.ts rejects cookie authentication outright, accepting only verified OAuth 2.1 Bearer tokens paired with strict Origin validation and a 128 KB payload cap.",
  },
  {
    guardrail: "Draft-Only AI & MCP Write Ceiling",
    enforcement:
      "Neither the 3-role AI workforce nor the 4 MCP write tools can publish a live site or campaign; every mutation lands in a private draft state awaiting explicit human review.",
  },
  {
    guardrail: "Knowledge Approval Invalidation",
    enforcement:
      "Calling save_knowledge_draft automatically invalidates the prior approval stamp on that knowledge document, blocking AI agents from citing modified facts until a human re-approves them.",
  },
  {
    guardrail: "Optimistic Concurrency Locks",
    enforcement:
      "save_campaign_draft and save_agent_preferences require a matching expectedVersion token, rejecting stale concurrent writes cleanly before silent overwrite can occur.",
  },
  {
    guardrail: "Mandatory >=10-Char Operator Audit Reason",
    enforcement:
      "agentAdminMutationSchema validates a non-trivial (>=10-character) audit reason on every operator save, model test, binding update, preview approval, or revocation.",
  },
];

export const ARCH_TECH_STACK_LAYERS = [
  {
    icon: "globe",
    layer: "Dual Next.js 15 Apps",
    primary: "Next.js 15.5 · React 19.1 · TypeScript 5.9",
    details:
      "Split apps/web (port 3000) and apps/admin (port 3001) workspaces inside a pnpm@11.19.0 monorepo on Node >= 22 with CI boundary verification.",
  },
  {
    icon: "brain",
    layer: "Governed AI Engine",
    primary: "Vercel AI SDK v7 · Zod 4 Contracts",
    details:
      "@bizoveya/agent-contract typed schemas with @ai-sdk/google, @ai-sdk/openai, and @ai-sdk/openai-compatible behind single-step generateStage (20s timeout, maxRetries: 0).",
  },
  {
    icon: "cpu",
    layer: "Stateless MCP Server",
    primary: "JSON-RPC 2.0 · OAuth 2.1 Bearer",
    details:
      "bizoveya-workspaces v0.2.0 exposing 10 read-only tools and 4 draft-only write tools with 128 KB payload cap, Origin checks, and plugins/bizoveya/ bundle.",
  },
  {
    icon: "shield",
    layer: "Database & Isolation",
    primary: "Supabase SSR · 77 SQL RLS Migrations",
    details:
      "Ordered migrations (001_projects.sql to 077_local_rehearsal_snapshot.sql) enforcing workspace RBAC, owner-scoped Row-Level Security, and version locks.",
  },
  {
    icon: "monitor",
    layer: "Rich Editor & Verification",
    primary: "TipTap · Three.js/R3F · 720 Vitest Tests",
    details:
      "Document ingestion via pdf-parse, mammoth, sharp, and Mermaid rendering backed by 720 automated Vitest tests across 127 test files.",
  },
];

export const ARCH_TECH_MAP = `BIZOVEYA (v1.26.0) — DUAL-APP MONOREPO & GOVERNANCE STACK
======================================================================
Monorepo       : pnpm@11.19.0 workspace · Node >= 22 · 573 TS files (23.4k LOC)
Customer App   : apps/web   (Next.js 15.5, React 19.1, port 3000, 75 API routes)
Operator App   : apps/admin (Next.js 15.5, React 19.1, port 3001, 20 API routes, 14 consoles)
Boundary Gate  : scripts/check-app-boundaries.mjs (blocks cross-imports & route leaks in CI)
Shared Schema  : packages/agent-contract (@bizoveya/agent-contract, Zod 4 strict schemas)
AI Providers   : Vercel AI SDK v7 (ai, @ai-sdk/google, @ai-sdk/openai, @ai-sdk/openai-compatible)
AI Guardrails  : generateStage (restrictedFetch, 20s timeout, maxRetries: 0, pricing policy gate)
MCP Protocol   : Stateless POST JSON-RPC 2.0 (2026-07-28 / 2025-11-25 / 2025-06-18)
MCP Security   : OAuth 2.1 Bearer-only (cookies blocked), Origin match, 128 KB cap, 14 tools
Database       : Supabase SSR · 77 ordered SQL migrations (001..077) · Workspace RBAC + RLS
Rich Media     : Three.js/R3F, TipTap, Mermaid, sharp, pdf-parse, mammoth
Verification   : 720 automated Vitest tests across 127 test files`;

export const ARCH_MONOREPO_COVERAGE = [
  { label: "Customer App (apps/web)", value: 334, color: "#38bdf8", detail: "Site builder, knowledge, campaigns, MCP handler & 75 routes" },
  { label: "Operator App (apps/admin)", value: 118, color: "#f59e0b", detail: "14 governance consoles, pricing policy, audit & 20 routes" },
  { label: "Vitest Suites (127 files)", value: 127, color: "#10b981", detail: "720 automated assertions across contracts, MCP & RBAC" },
  { label: "SQL Migrations (supabase/)", value: 77, color: "#a78bfa", detail: "001_projects.sql through 077_local_rehearsal_snapshot.sql" },
  { label: "Contracts & Plugin Bundle", value: 44, color: "#fb7185", detail: "@bizoveya/agent-contract Zod 4 schemas, plugins/ & CI scripts" },
];

export const ARCH_SURFACE_COVERAGE = [
  { label: "Web API Routes (apps/web)", value: 75, color: "#38bdf8", detail: "Sites, knowledge, campaigns, OAuth 2.1 & MCP endpoints" },
  { label: "Admin API Routes (apps/admin)", value: 20, color: "#f59e0b", detail: "Models, bindings, spending policy, deliberations & audit" },
  { label: "MCP Read-Only Tools", value: 10, color: "#10b981", detail: "Zero-mutation inspection + zero-spend preview_agent_context" },
  { label: "MCP Draft-Only Write Tools", value: 4, color: "#a78bfa", detail: "expectedVersion locks & knowledge approval invalidation" },
  { label: "Operator Admin Consoles", value: 14, color: "#fb7185", detail: "Isolated /admin operational dashboards on port 3001" },
];

export const ARCH_ENV_VARS = [
  {
    name: "NEXT_PUBLIC_SUPABASE_URL",
    required: "Yes",
    scope: "shared-public",
    purpose: "Supabase project endpoint shared across SSR session clients in apps/web and apps/admin.",
  },
  {
    name: "SUPABASE_SERVICE_ROLE_KEY",
    required: "Yes",
    scope: "server-secret",
    purpose: "Server-only privileged key scoped strictly to audited backend routes and never bundled to clients.",
  },
  {
    name: "BIZOVEYA_ENABLE_AGENT_RUNS",
    required: "Default OFF",
    scope: "feature-gate",
    purpose: "Master kill switch for live 3-role AI workforce execution; fails closed unless explicitly enabled.",
  },
  {
    name: "BIZOVEYA_ENABLE_MCP_SERVER",
    required: "Default OFF",
    scope: "feature-gate",
    purpose: "Controls activation of the stateless JSON-RPC 2.0 MCP endpoint in apps/web/src/features/mcp/handler.ts.",
  },
  {
    name: "adminCookieOptions (middleware)",
    required: "Yes",
    scope: "admin-only",
    purpose: "Dedicated HttpOnly cookie namespace in apps/admin/src/middleware.ts isolating operator sessions from apps/web.",
  },
  {
    name: "BIZOVEYA_MCP_ALLOWED_ORIGINS",
    required: "Yes (MCP)",
    scope: "mcp-security",
    purpose: "Explicit Origin allowlist verified on every POST JSON-RPC 2.0 MCP call alongside OAuth 2.1 Bearer tokens.",
  },
  {
    name: "AI Provider Keys (Google/OpenAI)",
    required: "Conditional",
    scope: "server-secret",
    purpose: "Provider credentials consumed exclusively by generateStage via Vercel AI SDK v7 after pricing policy approval.",
  },
  {
    name: "Reviewed Pricing Policy Record",
    required: "Before Spend",
    scope: "admin-only",
    purpose: "Operator-approved cost policy stored via /admin/spending that gates paid model tests and campaign generation.",
  },
];

export const ARCH_API_ROUTES = [
  {
    group: "MCP Server",
    channel: "POST /api/mcp (bizoveya-workspaces)",
    transport: "JSON-RPC 2.0 · Bearer",
    purpose: "Stateless MCP dispatcher (10 read tools + 4 draft-only writes, 128 KB cap, cookies blocked).",
  },
  {
    group: "Auth & OAuth",
    channel: "GET /.well-known/oauth-protected-resource/mcp",
    transport: "HTTPS · OAuth 2.1",
    purpose: "Publishes MCP protected resource metadata for compliant OAuth 2.1 client discovery.",
  },
  {
    group: "Auth & OAuth",
    channel: "POST /oauth/consent",
    transport: "HTTPS · OAuth 2.1",
    purpose: "User consent handoff minting scoped Bearer tokens for external MCP clients.",
  },
  {
    group: "AI Workforce",
    channel: "POST /api/campaigns/[id]/plan",
    transport: "REST · Zod 4",
    purpose: "Runs Coordinator (plan-v1) against approved site facts to emit cited campaign-plan-v1.",
  },
  {
    group: "AI Workforce",
    channel: "POST /api/campaigns/[id]/proposals",
    transport: "REST · Zod 4",
    purpose: "Runs Content Specialist (content-proposal-v1) for private Blog, Pinterest, and LinkedIn drafts.",
  },
  {
    group: "AI Workforce",
    channel: "POST /api/campaigns/[id]/quality-review",
    transport: "REST · Zod 4",
    purpose: "Runs Quality Reviewer (quality-review-v1) returning approved verdict, blocker/warning list, and checkedCitations.",
  },
  {
    group: "Site & Knowledge",
    channel: "POST /api/sites/[id]/knowledge/ingest",
    transport: "REST · Multipart",
    purpose: "Parses PDF/DOCX uploads via pdf-parse and mammoth into versioned draft facts awaiting human approval.",
  },
  {
    group: "Site & Knowledge",
    channel: "PATCH /api/sites/[id]/knowledge/approve",
    transport: "REST · RBAC",
    purpose: "Human approval gate promoting verified site knowledge facts into the agent-readable corpus.",
  },
  {
    group: "Site & Knowledge",
    channel: "PATCH /api/sites/[id]/business-draft",
    transport: "REST · RLS",
    purpose: "Persists native business site drafts with TipTap/R3F blocks without triggering public deployment.",
  },
  {
    group: "Admin Governance",
    channel: "POST /admin/api/model-tests",
    transport: "Admin REST · Audited",
    purpose: "Executes single-step generateStage connectivity probe gated by reviewed /admin/spending policy.",
  },
  {
    group: "Admin Governance",
    channel: "PATCH /admin/api/bindings",
    transport: "Admin REST · Audited",
    purpose: "Updates role-to-model bindings; enforces agentAdminMutationSchema with >=10-char audit reason.",
  },
  {
    group: "Admin Governance",
    channel: "PATCH /admin/api/spending",
    transport: "Admin REST · Audited",
    purpose: "Records operator-reviewed model pricing tables required before paid AI generation unlocks.",
  },
  {
    group: "Admin Governance",
    channel: "GET /admin/api/audit",
    transport: "Admin REST · RBAC",
    purpose: "Streams immutable operator mutation history, deliberation traces, and token spend records.",
  },
];

export const ARCH_FILE_TREE_NODES = [
  {
    name: "apps/",
    type: "folder",
    note: "CI-isolated dual Next.js 15 applications (95 total API routes)",
    children: [
      {
        name: "web/",
        type: "folder",
        note: "Customer platform (port 3000 · 75 API routes)",
        children: [
          {
            name: "src/app/",
            type: "folder",
            note: "Customer site builder, knowledge approval, campaigns & OAuth consent routes",
          },
          {
            name: "src/features/mcp/handler.ts",
            type: "file",
            note: "Stateless POST JSON-RPC 2.0 MCP server (14 tools, Bearer-only, 128 KB cap)",
          },
          {
            name: "src/features/agents/",
            type: "folder",
            note: "3-role workforce orchestration + Vercel AI SDK v7 generateStage wrapper",
          },
          {
            name: "src/features/knowledge/",
            type: "folder",
            note: "PDF/DOCX ingestion (pdf-parse, mammoth) & human approval state",
          },
        ],
      },
      {
        name: "admin/",
        type: "folder",
        note: "Operator governance app (port 3001 · 20 API routes · 14 consoles)",
        children: [
          {
            name: "src/middleware.ts",
            type: "file",
            note: "Enforces dedicated adminCookieOptions & operator session isolation",
          },
          {
            name: "src/app/admin/",
            type: "folder",
            note: "/models, /model-tests, /bindings, /spending, /deliberations, /audit",
          },
        ],
      },
    ],
  },
  {
    name: "packages/",
    type: "folder",
    note: "Shared workspace packages",
    children: [
      {
        name: "agent-contract/",
        type: "folder",
        note: "@bizoveya/agent-contract — Zod 4 schemas (plan-v1, content-proposal-v1, quality-review-v1, agentAdminMutationSchema)",
      },
    ],
  },
  {
    name: "plugins/bizoveya/",
    type: "folder",
    note: "Packaged MCP plugin manifest & client integration bundle (v0.2.0)",
  },
  {
    name: "supabase/migrations/",
    type: "folder",
    note: "77 ordered SQL migrations (001_projects.sql .. 077_local_rehearsal_snapshot.sql) with workspace RBAC & RLS",
  },
  {
    name: "scripts/",
    type: "folder",
    note: "CI verification & architecture hygiene scripts",
    children: [
      {
        name: "check-app-boundaries.mjs",
        type: "file",
        note: "Static analyzer failing CI on any cross-import or route leak between apps/web and apps/admin",
      },
    ],
  },
];

export const ARCH_PROJECT_TREE = `bizoveya/ (v1.26.0 · pnpm@11.19.0 · 573 TS files · 23.4k LOC)
├── apps/
│   ├── web/                          # Customer Next.js 15 app (port 3000 · 75 API routes)
│   │   └── src/
│   │       ├── app/                  # Site builder, campaigns, knowledge, OAuth consent
│   │       └── features/
│   │           ├── mcp/handler.ts    # Stateless JSON-RPC 2.0 MCP server (14 allowlisted tools)
│   │           ├── agents/           # 3-role workforce + Vercel AI SDK v7 generateStage
│   │           └── knowledge/        # pdf-parse / mammoth ingestion & approval workflow
│   └── admin/                        # Operator Next.js 15 app (port 3001 · 20 API routes · 14 consoles)
│       └── src/
│           ├── middleware.ts         # Dedicated adminCookieOptions & operator guard
│           └── app/admin/            # /models, /model-tests, /bindings, /spending, /deliberations, /audit
├── packages/
│   └── agent-contract/               # @bizoveya/agent-contract (Zod 4 strict role & audit schemas)
├── plugins/
│   └── bizoveya/                     # Packaged MCP plugin bundle (bizoveya-workspaces v0.2.0)
├── supabase/
│   └── migrations/                   # 77 ordered SQL migrations (001..077) · Workspace RBAC + RLS
└── scripts/
    └── check-app-boundaries.mjs      # CI boundary enforcer blocking web <-> admin leakage`;

export const ARCH_VERIFICATION_CARDS = [
  {
    title: "720 Automated Vitest Tests",
    badge: "127 Test Files",
    detail:
      "Covers Zod 4 agent contract parsing, MCP JSON-RPC protocol negotiation, OAuth 2.1 Bearer-only rejection of cookies, expectedVersion conflict locking, and pricing policy gates.",
  },
  {
    title: "CI Dual-App Boundary Gate",
    badge: "Zero Leakage",
    detail:
      "scripts/check-app-boundaries.mjs runs in CI to guarantee zero cross-imports or route references between customer apps/web and operator apps/admin.",
  },
  {
    title: "77 Ordered SQL RLS Migrations",
    badge: "001 .. 077",
    detail:
      "Deterministic schema evolution from 001_projects.sql through 077_local_rehearsal_snapshot.sql enforcing owner-scoped Row-Level Security and workspace RBAC.",
  },
  {
    title: "Fail-Closed Spend & Draft Caps",
    badge: "Zero Auto-Publish",
    detail:
      "Default-OFF BIZOVEYA_ENABLE_* flags, mandatory /admin/spending pricing reviews, 20s maxRetries: 0 AI calls, and draft-only writes keep cost and publishing under human control.",
  },
];

export const ARCH_ROADMAP = [
  {
    stage: "Foundation (001–040)",
    status: "Completed",
    milestones:
      "Dual-app pnpm monorepo split, CI boundary enforcer, Supabase workspace RBAC/RLS migrations, and modular business site builder with TipTap/R3F.",
  },
  {
    stage: "Governed AI Workforce (041–062)",
    status: "Completed",
    milestones:
      "Shared @bizoveya/agent-contract (Zod 4), 3-role Coordinator/Specialist/Reviewer pipeline, human-approved site knowledge, and 14 /admin governance consoles.",
  },
  {
    stage: "Stateless MCP & Hardening (063–077)",
    status: "Completed",
    milestones:
      "OAuth 2.1 Bearer-only JSON-RPC 2.0 MCP server (14 allowlisted tools), plugins/bizoveya/ bundle, reviewed pricing gates, and 720 Vitest tests across 127 files.",
  },
  {
    stage: "Architecture Blueprint Specification",
    status: "Completed",
    milestones:
      "All 4 interactive native vector diagrams live (Product Map, Dual-App System Topology, 3-Role AI Workforce Pipeline, and OAuth 2.1 MCP / expectedVersion / Knowledge Invalidation State Flow) across 11 audited sections.",
  },
];

export const ARCH_MERMAID_DIAGRAMS = {
  productMap: `mindmap
  root((Bizoveya v1.26<br/>Dual-App AI Platform))
    Dual-App Isolation
      apps/web Port 3000 (75 Routes)
      apps/admin Port 3001 (20 Routes)
      check-app-boundaries.mjs CI
      adminCookieOptions Middleware
    3-Role AI Workforce
      Coordinator (plan-v1)
      Content Specialist (Blog/Pin/LI)
      Quality Reviewer (quality-review-v1)
      Approved-Fact Citations Only
    Stateless MCP Server
      JSON-RPC 2.0 (3 Versions)
      OAuth 2.1 Bearer (No Cookies)
      10 Read-Only MCP Tools
      4 Draft-Only Write Tools
    Admin Spend Governance
      14 Operator /admin Consoles
      Vercel AI SDK v7 generateStage
      Reviewed Pricing Policy Gate
      >=10-Char Audit Reason Schema
    Supabase RLS & Tests
      77 Ordered SQL Migrations
      Workspace RBAC & Owner RLS
      720 Vitest Tests (127 Files)
      expectedVersion Draft Locks`,

  systemOverview: `flowchart TB
  subgraph L1[Layer 01 · External Clients]
    CLI1[Customer Browser · Port 3000]
    CLI2[External MCP Clients · Bearer OAuth 2.1]
    CLI3[Operator Browser · Port 3001]
  end
  subgraph L2A[Layer 2A · apps/web · 75 Routes]
    WEB1[Business Site Studio]
    WEB2[Knowledge & Campaigns]
    WEB3[Stateless MCP Handler · 14 Tools]
  end
  subgraph L2B[Layer 2B · apps/admin · 20 Routes]
    ADM1[Models & Spending Gate]
    ADM2[Audit & Bindings]
  end
  subgraph L3[Layer 03 · Shared Contracts & CI Perimeter]
    CORE1[@bizoveya/agent-contract · Zod 4]
    CORE2[Vercel AI SDK v7 · generateStage]
    CORE3[plugins/bizoveya v0.2.0]
    CORE4[check-app-boundaries.mjs · 720 Vitest]
  end
  subgraph L4[Layer 04 · Supabase RLS · 77 Migrations]
    DB1[Workspace RBAC & RLS]
    DB2[Approved Knowledge]
    DB3[Drafts & Audit Log]
  end
  CLI1 --> WEB1 & WEB2
  CLI2 -->|POST Bearer 128KB| WEB3
  CLI3 -->|adminCookieOptions| ADM1 & ADM2
  WEB2 & WEB3 --> CORE1 & CORE2
  ADM1 & ADM2 --> CORE2 & CORE4
  CORE1 & CORE2 --> DB1 & DB2 & DB3`,

  workforcePipeline: `flowchart LR
  IN1[Approved Knowledge] --> GATE{Pricing & Flag Policy Gate}
  IN2[Campaign Brief] --> GATE
  IN3[Admin Bindings] --> GATE
  GATE -->|3-Role AI SDK v7| COORD[Coordinator · plan-v1]
  COORD --> SPEC[Content Specialist · Blog/Pin/LI]
  SPEC --> REVIEW[Quality Reviewer · 50 Issues / 80 Cites]
  REVIEW --> OUT[Private Draft State · expectedVersion]
  GATE -->|Zero Spend| PREVIEW[preview_agent_context]
  PREVIEW --> AUDIT[Deliberations & Audit · >=10-Char]
  AUDIT --> OUT`,

  mcpOAuthState: `stateDiagram-v2
  [*] --> McpDiscovery : External MCP Client
  McpDiscovery --> OAuthConsent : Bearer Token Auth
  McpDiscovery --> DraftWriteCall : Draft Write Mutation

  state "Flow 01 · OAuth 2.1 Bearer-Only MCP" as McpAuthFlow {
    OAuthConsent --> CookieOriginGate : POST /api/mcp (JSON-RPC 2.0)
    CookieOriginGate --> FlagVersionCheck : Bearer OK · Cookies Blocked · <= 128 KB
    FlagVersionCheck --> ToolDispatch : BIZOVEYA_ENABLE_MCP_SERVER ON
    ToolDispatch --> StatelessResponse : 10 Read + 4 Draft Tools (RBAC + RLS)
  }

  state "Flow 02 · Draft Locks & Knowledge Invalidation" as DraftLockFlow {
    DraftWriteCall --> VersionLockCheck : Check expectedVersion
    VersionLockCheck --> DraftWriteCall : 409 Stale Conflict · Reload
    VersionLockCheck --> KnowledgeInvalidated : Version Match · save_knowledge_draft
    KnowledgeInvalidated --> HumanReApprove : AI Citation Blocked Until RBAC Approval
    HumanReApprove --> PrivateDraftReady : PATCH /knowledge/approve
  }

  StatelessResponse --> [*] : Zero Cookie / CSRF
  PrivateDraftReady --> [*] : Zero Stale Overwrite · Zero Auto-Publish`,
};
