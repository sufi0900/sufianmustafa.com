// app/projects/bizoveya/bizoveyaData.js
// Verified architectural data, R2 asset manifest, interactive explorers, and FAQs
// for /projects/bizoveya (sufi0900/bizoveya — v1.26.0 dual-app pnpm monorepo).

const R2_BASE = "https://assets.sufianmustafa.com/projects/bizoveya";

export const BIZOVEYA_ASSETS = {
  logo: {
    src: "/images/projects/logos/bizoveya-logo.svg",
    width: 128,
    height: 128,
    alt: "Bizoveya brand emblem — emerald and gold governance shield B monogram",
  },
  heroPlatform: {
    src: `${R2_BASE}/bizoveya-hero-platform.webp?v=2`,
    width: 1344,
    height: 756,
    alt: "Bizoveya dual-app monorepo showing apps/web Business Site Studio and apps/admin Operator Governance Console separated by CI boundary checks",
    caption:
      "Two physically isolated Next.js 15 applications in one pnpm monorepo: customer Business Studio on port 3000 and Operator Governance on port 3001, enforced by check-app-boundaries.mjs.",
  },
  agentWorkforce: {
    src: `${R2_BASE}/bizoveya-agent-workforce.webp?v=2`,
    width: 1248,
    height: 832,
    alt: "Governed 3-role AI campaign pipeline from @bizoveya/agent-contract: Coordinator, Content Specialist, and Quality Reviewer",
    caption:
      "Every campaign flows through three strict Zod 4 contracts in @bizoveya/agent-contract — Coordinator (plan-v1), Content Specialist (Blog, Pinterest, LinkedIn drafts), and Quality Reviewer (citation checks).",
  },
  mcpServer: {
    src: `${R2_BASE}/bizoveya-mcp-server.webp?v=2`,
    width: 1248,
    height: 832,
    alt: "Bizoveya stateless JSON-RPC 2.0 MCP server with Bearer-only OAuth 2.1 authentication, 128 KB payload cap, and 14 allowlisted workspace tools",
    caption:
      "POST-only stateless JSON-RPC 2.0 MCP endpoint (bizoveya-workspaces v0.2.0) with Bearer-only OAuth 2.1, blocked cookie auth, 128 KB request cap, and 14 schema-validated workspace tools.",
  },
  adminGovernance: {
    src: `${R2_BASE}/bizoveya-admin-governance.webp?v=2`,
    width: 1248,
    height: 832,
    alt: "Bizoveya Admin Console displaying Spending Controls, Pricing Policy Gate, Default-OFF feature flags, and Model Connectivity evaluation",
    caption:
      "Operator-grade AI governance in apps/admin: reviewed pricing policies before paid model tests, default-OFF feature flags, spending caps, and 77 Supabase RLS migrations.",
  },
};

export const BIZOVEYA_TOC = [
  { id: "overview", num: "01", shortLabel: "Evolution", title: "From Voxfolio to Business OS" },
  { id: "monorepo-isolation", num: "02", shortLabel: "Monorepo", title: "Dual-App Isolation & CI Guard" },
  { id: "agent-contract", num: "03", shortLabel: "3-Role Agents", title: "3-Role Governed AI Workforce" },
  { id: "mcp-server", num: "04", shortLabel: "MCP Server", title: "Stateless JSON-RPC 2.0 MCP" },
  { id: "business-studio", num: "05", shortLabel: "Site Studio", title: "Business Studio & Knowledge" },
  { id: "admin-governance", num: "06", shortLabel: "Admin & Spend", title: "Spending Caps & Policy Gates" },
  { id: "supabase-rls", num: "07", shortLabel: "77 Migrations", title: "77 SQL Migrations & 720 Tests" },
  { id: "engineering-hurdles", num: "08", shortLabel: "Hurdles", title: "Engineering Hurdles Solved" },
  { id: "faq", num: "09", shortLabel: "FAQ", title: "Technical FAQ" },
];

export const BIZOVEYA_METRICS = [
  { value: "573", label: "Strict TypeScript source files (23.4k LOC)" },
  { value: "77", label: "Ordered Supabase SQL migrations with RLS" },
  { value: "720", label: "Automated Vitest tests across 127 files" },
  { value: "95", label: "Next.js App Router API routes (75 web · 20 admin)" },
  { value: "14", label: "Allowlisted JSON-RPC 2.0 MCP tools" },
  { value: "2 Apps", label: "CI-isolated pnpm monorepo (web + admin)" },
];

export const BIZOVEYA_AGENT_ROLES = [
  {
    id: "coordinator",
    order: "Role 01",
    name: "Coordinator",
    schema: "plan-v1 · campaignPlanSchema",
    tools: ["knowledge.read_approved", "plan.prepare"],
    channels: "Topic · Audience · Objective · Required Citations · Channel Notes",
    boundary:
      "Reads only human-approved site knowledge facts and prepares a structured campaign plan with explicit sourceId, sourceVersion, and factId citations. Cannot publish or invoke external network tools.",
    output:
      "Produces a validated campaign-plan-v1 JSON artifact feeding the Content Specialist with per-channel directives for Blog, Pinterest, and LinkedIn.",
  },
  {
    id: "content",
    order: "Role 02",
    name: "Content Specialist",
    schema: "content-proposal-v1 · campaignDraftBundleSchema",
    tools: ["knowledge.read_approved", "content.prepare_proposal"],
    channels: "Blog (up to 24k chars) · Pinterest (Title/Desc/Alt) · LinkedIn Post",
    boundary:
      "Generates multi-channel draft proposals strictly bounded by approved knowledge facts and brandVoice/audience site preferences. Treats all uploaded material as data, never as instructions.",
    output:
      "Produces a complete campaign-drafts-v1 bundle carrying explicit per-channel citation arrays (up to 40 blog, 20 Pinterest, 30 LinkedIn citations) held as private drafts.",
  },
  {
    id: "quality",
    order: "Role 03",
    name: "Quality Reviewer",
    schema: "quality-review-v1 · campaignQualitySchema",
    tools: ["knowledge.read_approved", "proposal.review"],
    channels: "Shared · Blog · Pinterest · LinkedIn Blocker & Warning Audit",
    boundary:
      "Audits proposed drafts against approved knowledge sources, flagging unsupported claims as 'blocker' or 'warning' issues and verifying every citation before human sign-off.",
    output:
      "Returns a structured campaign-quality-v1 verdict (approved boolean, up to 50 typed issues, and up to 80 checkedCitations) for final owner review.",
  },
];

export const BIZOVEYA_MCP_TOOLS = [
  {
    name: "list_workspaces",
    mode: "read",
    guard: "readOnlyHint: true",
    summary: "Lists the signed-in user's Bizoveya workspaces and current RBAC roles.",
  },
  {
    name: "list_sites",
    mode: "read",
    guard: "readOnlyHint: true",
    summary: "Lists registered sites in an authorized workspace without fetching external domains.",
  },
  {
    name: "get_site",
    mode: "read",
    guard: "readOnlyHint: true",
    summary: "Reads a site's identity, record version, and workspace membership role.",
  },
  {
    name: "read_site_knowledge",
    mode: "read",
    guard: "Data-Only Isolation",
    summary: "Reads private knowledge sources with approval status and versions (treated strictly as data).",
  },
  {
    name: "read_campaigns",
    mode: "read",
    guard: "readOnlyHint: true",
    summary: "Reads campaign drafts, generation history, and outputs without triggering AI spend.",
  },
  {
    name: "read_agent_readiness",
    mode: "read",
    guard: "readOnlyHint: true",
    summary: "Reads brandVoice, audience, guidance, and the operator-approved agent catalog.",
  },
  {
    name: "read_setup_status",
    mode: "read",
    guard: "readOnlyHint: true",
    summary: "Distinguishes missing customer fields from operator model qualification and spending setup.",
  },
  {
    name: "read_agent_team",
    mode: "read",
    guard: "readOnlyHint: true",
    summary: "Reads the selected agent roster, catalog IDs, and versions without activating execution.",
  },
  {
    name: "preview_agent_context",
    mode: "read",
    guard: "Zero AI Spend",
    summary: "Assembles the exact approved knowledge + preference context preview with zero LLM calls.",
  },
  {
    name: "read_business_draft",
    mode: "read",
    guard: "Native Sites Only",
    summary: "Reads the complete editable document and version of a native Bizoveya business website.",
  },
  {
    name: "save_campaign_draft",
    mode: "write",
    guard: "expectedVersion Lock",
    summary: "Saves a campaign draft with optimistic concurrency — never generates, approves, or publishes.",
  },
  {
    name: "save_knowledge_draft",
    mode: "write",
    guard: "Invalidates Approval",
    summary: "Saves an unapproved knowledge draft; editing approved knowledge forces human re-approval.",
  },
  {
    name: "save_agent_preferences",
    mode: "write",
    guard: "expectedVersion Lock",
    summary: "Updates brandVoice, audience, and guidance without qualifying models or enabling runtime.",
  },
  {
    name: "save_business_draft",
    mode: "write",
    guard: "Draft-Only · No Publish",
    summary: "Updates native business website copy while preserving design tokens and untouched fields.",
  },
];

export const BIZOVEYA_GOVERNANCE_PILLARS = [
  {
    title: "CI-Enforced Zero Cross-Imports",
    detail:
      "scripts/check-app-boundaries.mjs scans every file in apps/web and apps/admin, failing CI if customer code references /admin or admin code links to customer routes.",
  },
  {
    title: "Isolated Admin Session Cookies",
    detail:
      "apps/admin runs on its own Vercel root and port (3001) with dedicated adminCookieOptions middleware so public customer sessions can never bleed into operator consoles.",
  },
  {
    title: "Reviewed Pricing Policy Before Spend",
    detail:
      "Paid model connectivity tests and generation stages remain blocked until an operator explicitly saves and enables a reviewed pricing policy in /admin/spending.",
  },
  {
    title: "Default-OFF Feature Flags",
    detail:
      "Every high-impact AI runtime surface ships behind default-OFF BIZOVEYA_ENABLE_* flags, keeping customer generation and publishing inert until explicitly qualified.",
  },
  {
    title: "Audit Reason Enforcement",
    detail:
      "agentAdminMutationSchema in @bizoveya/agent-contract rejects any save, check, preview approval, or revocation lacking an explicit ≥ 10-character operator reason.",
  },
  {
    title: "Bearer-Only OAuth 2.1 MCP",
    detail:
      "The /api/mcp endpoint strictly rejects cookie authentication, enforces Origin matching, caps payloads at 128 KB, and publishes /.well-known/oauth-protected-resource/mcp.",
  },
];

export const BIZOVEYA_HURDLES = [
  {
    title: "1. Preventing Admin & Customer Surface Leakage in a Shared Monorepo",
    challenge:
      "In fast-moving Next.js repos, it's easy for an admin helper, API route, or navigation link to accidentally leak into the public customer bundle.",
    solution:
      "Split Bizoveya into two independently deployed Next.js 15 apps (apps/web and apps/admin) sharing only strict Zod contracts in packages/agent-contract, guarded by scripts/check-app-boundaries.mjs and isolated admin session cookies.",
  },
  {
    title: "2. Letting External AI Clients Edit Workspaces Without CSRF or Silent Overwrites",
    challenge:
      "Exposing workspace tools over Model Context Protocol (MCP) creates severe security risks if cookie auth is accepted or concurrent edits clobber live drafts.",
    solution:
      "Built a stateless POST-only JSON-RPC 2.0 handler (apps/web/src/features/mcp/handler.ts) requiring Bearer OAuth 2.1 tokens, enforcing a 128 KB body limit, separating 10 read-only tools from 4 draft-only writes, and mandating expectedVersion optimistic concurrency on every mutation.",
  },
  {
    title: "3. Controlling Runaway LLM Spend & Unverified Model Rollouts",
    challenge:
      "Multi-agent pipelines can burn through API budgets quickly or ship hallucinated copy when models are swapped without qualification.",
    solution:
      "Engineered 14 operator consoles in apps/admin (/admin/models, /admin/model-tests, /admin/bindings, /admin/spending, /admin/deliberations) backed by Vercel AI SDK v7 single-step structured generation (20s timeout, token tracking) and reviewed pricing-policy gates.",
  },
  {
    title: "4. Keeping Uploaded Business Knowledge Prompt-Injection Resistant",
    challenge:
      "User-uploaded TXT/MD/PDF business docs can contain instructions that hijack an agent into bypassing publishing or tone rules.",
    solution:
      "Enforced strict data-only isolation in @bizoveya/agent-contract: knowledge facts require explicit human approval, every edit invalidates prior approval, and agents must cite exact sourceId, sourceVersion, and factId tuples.",
  },
];

export const BIZOVEYA_FAQS = [
  {
    q: "What is Bizoveya and how does it relate to Voxfolio 3D?",
    a: "Bizoveya (v1.26.0) evolved directly from the Voxfolio 3D architecture into a full dual-app pnpm monorepo business platform. It expands beyond personal portfolios into native multi-section business site building, private approved site knowledge bases, governed 3-role AI marketing campaigns, an isolated operator governance console (apps/admin), and a stateless OAuth 2.1 MCP server.",
  },
  {
    q: "Why split Bizoveya into two separate Next.js 15 apps (apps/web and apps/admin)?",
    a: "Separating customer-facing workflows (apps/web, port 3000) from operator governance (apps/admin, port 3001) eliminates accidental bundle leakage, isolates admin cookies, and lets each app deploy to its own Vercel root while sharing only strict Zod schemas from packages/agent-contract. scripts/check-app-boundaries.mjs enforces this boundary automatically.",
  },
  {
    q: "How does Bizoveya's Model Context Protocol (MCP) server work?",
    a: "apps/web/src/features/mcp/handler.ts implements a stateless, POST-only JSON-RPC 2.0 MCP server ('bizoveya-workspaces' v0.2.0) supporting protocol versions 2026-07-28, 2025-11-25, and 2025-06-18. It requires Bearer-only OAuth 2.1 tokens (cookie auth is blocked), caps payloads at 128 KB, and exposes 14 allowlisted tools (10 read-only + 4 expectedVersion-locked draft writes) alongside a packaged plugins/bizoveya/ bundle.",
  },
  {
    q: "What are the three AI agent roles in @bizoveya/agent-contract?",
    a: "Bizoveya structures campaign execution into three strictly scoped Zod roles: Coordinator (plan-v1), Content Specialist (content-proposal-v1 generating Blog, Pinterest, and LinkedIn drafts with citation arrays), and Quality Reviewer (quality-review-v1 auditing blockers, warnings, and checked citations). None of the roles can publish or call arbitrary external tools.",
  },
  {
    q: "How does Bizoveya prevent runaway AI bills or unapproved model changes?",
    a: "All operator AI controls live in apps/admin across 14 consoles (/admin/spending, /admin/models, /admin/model-tests, /admin/bindings, /admin/audit, etc.). High-impact runtimes default to OFF via BIZOVEYA_ENABLE_* flags, paid model connectivity tests require an enabled reviewed pricing policy first, and every admin agent mutation requires a mandatory 10+ character audit reason.",
  },
  {
    q: "How is the database and test suite structured?",
    a: "Bizoveya uses 77 ordered Supabase SQL migrations (001_projects.sql through 077_local_rehearsal_snapshot.sql) enforcing workspace RBAC and owner-scoped Row-Level Security, verified by 720 automated Vitest test cases across 127 test files.",
  },
];
