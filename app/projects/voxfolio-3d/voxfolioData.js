// app/projects/voxfolio-3d/voxfolioData.js
// Verified architectural data, R2 asset manifest, interactive simulators, and FAQs
// for /projects/voxfolio-3d (sufi0900/voice-directed-3d-portfolio-builder).

const R2_BASE = "https://assets.sufianmustafa.com/projects/voxfolio-3d";

export const VOXFOLIO_ASSETS = {
  logo: {
    src: "/images/projects/logos/voxfolio-3d-logo.svg",
    width: 128,
    height: 128,
    alt: "Voxfolio 3D brand emblem — isometric violet-and-gold 3D cube with orbiting voice ring",
  },
  heroStudio: {
    src: `${R2_BASE}/voxfolio-hero-studio.webp?v=3`,
    width: 1344,
    height: 756,
    alt: "Voxfolio 3D Studio workspace showing the live Cinematic Orbit 3D canvas alongside the Speak to direct Voice Assistant panel",
    caption:
      "Voxfolio Studio pairs a live React Three Fiber canvas (Cinematic Orbit) with the docked Speak-to-Direct Voice Assistant panel, routing voice and text through one typed command bus.",
  },
  commandBus: {
    src: `${R2_BASE}/voxfolio-command-bus.webp?v=3`,
    width: 1248,
    height: 832,
    alt: "Voxfolio Guided Onboarding exact-value confirmation UI connected to the Zod-validated Command Bus and immutable Revision Timeline",
    caption:
      "Two-turn exact-value confirmation ('Yes, this is exact' vs. 'Correct spelling') feeds the Zod-validated Command Bus, immutable snapshots, and 1-click undo timeline.",
  },
  sceneFamilies: {
    src: `${R2_BASE}/voxfolio-scene-families.webp?v=3`,
    width: 1248,
    height: 832,
    alt: "Voxfolio template gallery showcasing Cinematic Orbit, Kinetic Gallery, Velocity Atelier, and Olive Journal",
    caption:
      "Content-preserving template architecture spanning Cinematic Orbit, Kinetic Gallery, Velocity Atelier, and warm editorial 2D layouts like Olive Journal.",
  },
  joinTheVox: {
    src: `${R2_BASE}/voxfolio-join-the-vox.webp?v=2`,
    width: 1248,
    height: 832,
    alt: "Published Midnight Bento portfolio immutable snapshot with an Opportunity Variant 7-day link and the Join the Vox visitor voice agent",
    caption:
      "Published portfolios serve immutable snapshots (Midnight Bento), spawn revocable 7-day Opportunity Variants, and answer visitor questions via Join the Vox strictly from verified evidence.",
  },
};

export const VOXFOLIO_TOC = [
  { id: "overview", num: "01", shortLabel: "Origin", title: "Why Voice-Directed 3D" },
  { id: "command-pipeline", num: "02", shortLabel: "Command Bus", title: "Unified Zod Command Bus" },
  { id: "voice-architecture", num: "03", shortLabel: "24 kHz Voice", title: "24 kHz Voice & 35 Tools" },
  { id: "ai-gateway", num: "04", shortLabel: "AI Gateway", title: "4-Provider AI Gateway" },
  { id: "3d-scenes", num: "05", shortLabel: "3D Scenes", title: "3D Scene Engine & Budget" },
  { id: "studio-cv", num: "06", shortLabel: "Studio & CV", title: "Studio, TipTap & CV Intake" },
  { id: "opportunity-variants", num: "07", shortLabel: "Variants & RLS", title: "Opportunity Variants & RLS" },
  { id: "join-the-vox", num: "08", shortLabel: "Join the Vox", title: "Join the Vox Visitor Agent" },
  { id: "engineering-hurdles", num: "09", shortLabel: "Hurdles", title: "Engineering Hurdles Solved" },
  { id: "faq", num: "10", shortLabel: "FAQ", title: "Technical FAQ" },
];

export const VOXFOLIO_METRICS = [
  { value: "193", label: "Strict TypeScript files (~11.9k LOC)" },
  { value: "27 + 8", label: "Allowlisted Studio & onboarding voice tools" },
  { value: "4 + 1", label: "3D WebGL scene families + 2D fallback" },
  { value: "17", label: "Supabase SQL migrations with owner RLS" },
  { value: "177", label: "Automated Vitest tests across 38 files" },
  { value: "29", label: "Next.js App Router server API routes" },
];

export const VOXFOLIO_VOICE_SCENARIOS = [
  {
    id: "exact-edit",
    label: "Exact Identity Edit",
    utterance:
      "Change my hero role to Principal AI Systems Engineer and update my location to Islamabad.",
    toolCall: "update_text_content → confirm_exact_edit",
    commandType: 'identity.set { field: "role" }',
    guardrail: "Exact-Value Read-Back Gate",
    guardrailStatus: "Two-Turn Confirmation Required",
    explanation:
      "Voice transcription can mis-hear proper nouns, titles, and institutions. Vox proposes the exact spelling first, reads it back, and refuses to mutate SiteDocument until the owner confirms or types a spelling correction on a separate turn.",
    result:
      "Confirmed spelling commits a typed identity.set command, increments the optimistic revision counter, and updates Studio + Canvas in sync.",
  },
  {
    id: "site-replace",
    label: "Site-Wide Replace",
    utterance:
      "Replace every mention of 'Frontend Developer' across my portfolio and case studies with 'Full-Stack AI Builder'.",
    toolCall: "review_site_replace → confirm_site_replace",
    commandType: "voice.replaceText { from, to, expectedRevision }",
    guardrail: "Preview-Before-Commit Diff",
    guardrailStatus: "Zero Silent Bulk Edits",
    explanation:
      "review_site_replace performs an exact, case-sensitive scan across Hero, About, projects, standalone pages, and blog drafts without mutating state. Only after the owner approves the returned review_id on a new turn can confirm_site_replace apply a single undoable revision.",
    result:
      "All matching fields update atomically under one revision ID — fully reversible via undo_last_change.",
  },
  {
    id: "template-switch",
    label: "3D Template Switch",
    utterance:
      "Switch my portfolio to Kinetic Gallery with an ink background and calm motion.",
    toolCall: "set_portfolio_template + set_color_theme + set_scene_style",
    commandType: "design.setTemplate + scene.setMotion",
    guardrail: "Content-Preserving Contract",
    guardrailStatus: "Non-Destructive Presentation Swap",
    explanation:
      "Template switches pass through applyTemplatePresentation() inside the command bus, swapping visual layout and WebGL scene family while leaving every project case study, blog post, revision, and publication state completely intact.",
    result:
      "Studio dynamically lazy-loads Kinetic Gallery with reduced-motion hooks preserved and zero content loss.",
  },
  {
    id: "voice-publish",
    label: "Voice Publish",
    utterance: "Publish my updated homepage and the new AI architecture case study live.",
    toolCall: "review_publication → confirm_publication",
    commandType: "Atomic RPC · Migration 016",
    guardrail: "Immutable Snapshot Lock",
    guardrailStatus: "Private Variants Blocked from Voice Publish",
    explanation:
      "review_publication prepares the exact scope (website, post, or page) and public URL for spoken read-back. Private opportunity variants are explicitly blocked from voice publishing. On separate confirmation, Migration 016 runs an atomic Postgres RPC to lock, verify revision, supersede the prior release, and write a new immutable snapshot.",
    result:
      "Public route /p/[slug] serves the frozen snapshot; future drafts and restored revisions remain private until explicitly republished.",
  },
];

export const VOXFOLIO_GATEWAY_PROVIDERS = [
  {
    order: "01",
    name: "Nebius Token Factory",
    role: "Primary JSON Planner",
    budget: "≤ 8s per attempt",
    detail:
      "OpenAI-compatible structured JSON endpoint (temperature 0.2, response_format: json_object) used first when configured for fast, low-cost planning and fact-preserving copy polish.",
  },
  {
    order: "02",
    name: "OpenRouter",
    role: "Secondary Failover",
    budget: "≤ 8s per attempt",
    detail:
      "Automatic failover if Nebius times out, rate-limits, or returns invalid schema JSON — sharing the same strict code-fence stripper and Zod validator.",
  },
  {
    order: "03",
    name: "Google Gemini",
    role: "Tertiary Failover",
    budget: "≤ 8s per attempt",
    detail:
      "Native Gemini JSON generation inside the remaining 20-second total request budget, ensuring continuity during upstream provider outages.",
  },
  {
    order: "04",
    name: "OpenAI",
    role: "Final Cloud Fallback",
    budget: "≤ 8s per attempt",
    detail:
      "Final structured-JSON fallback (also powering optional layout-aware CV extraction with store: false). If all four fail, deterministic local commands (navigation, undo, exact replace, skills, links) keep working offline.",
  },
];

export const VOXFOLIO_SCENE_FAMILIES = [
  {
    id: "orbital",
    name: "Orbital Showcase",
    templates: "Cinematic Orbit (Cyan · Midnight)",
    character:
      "Immersive split-screen dark storytelling with glowing cyan orbital capability rings, clickable 3D skill nodes, and voice-controlled focus_skill camera targeting.",
    motionControls: "Presets: cosmic, architect, minimal · Motion: calm, dynamic, still · Intensity 0.4–1.4",
    fallback: "Lazy-loaded via next/dynamic({ ssr: false }) with reducedMotion and static WebGL fallback.",
  },
  {
    id: "constellation",
    name: "Constellation Field",
    templates: "Architectural Grid (Violet · Ink) · Editorial Depth (Coral · Plum)",
    character:
      "Interconnected spatial starfield network supporting both technical grid compositions and restrained centered editorial storytelling.",
    motionControls: "Pointer-responsive parallax with low-GPU particle count tuned for laptop and mobile browsers.",
    fallback: "Degrades cleanly to static spatial layout when prefers-reduced-motion is enabled.",
  },
  {
    id: "kinetic",
    name: "Kinetic Gallery",
    templates: "Kinetic Gallery (Lime · Ink)",
    character:
      "Non-orbital 3D editorial gallery of suspended project panels orbiting a luminous lime monolith with pointer-responsive depth.",
    motionControls: "Smooth camera easing paired with GPU-light CSS depth layers instead of multiple WebGL contexts.",
    fallback: "Single WebGL canvas boundary prevents browser context exhaustion on multi-section pages.",
  },
  {
    id: "velocity",
    name: "Velocity Roadster",
    templates: "Velocity Atelier (Coral · Ink)",
    character:
      "Night-showroom automotive stage built around a sculpted GT coupe, cruising coral light streaks, and cinematic 3D sections.",
    motionControls: "Calibrated studio lighting rig with interactive orbit bounds and dynamic intensity scaling.",
    fallback: "Isolated dynamic chunk kept strictly inside the 800 KB max-chunk CI bundle budget.",
  },
  {
    id: "professional-2d",
    name: "Professional 2D",
    templates: "Professional 2D · Rose Studio · Midnight Bento · Olive Journal",
    character:
      "Zero-WebGL editorial and modular bento presentations spanning warm ivory paper mastheads to midnight-blue developer dashboards.",
    motionControls: "Pure CSS typography and layout rhythm with instant first paint and zero 3D runtime overhead.",
    fallback: "Also serves as the universal safe fallback for devices without hardware WebGL acceleration.",
  },
];

export const VOXFOLIO_GUARDRAILS = [
  {
    title: "No Invented Facts",
    detail:
      "Vox never fabricates ages, years of experience, employers, metrics, or outcomes. AI copy refinement is strictly fact-preserving against owner-supplied inputs.",
  },
  {
    title: "Typed Commands Only",
    detail:
      "All 27 Studio voice tools and 8 onboarding tools compile into allowlisted Zod SiteCommands. Arbitrary DOM, Three.js, or source-code mutation is impossible by construction.",
  },
  {
    title: "Single-Use Ephemeral Tokens",
    detail:
      "The AssemblyAI API key never leaves the Next.js server. Authenticated clients mint short-lived session tokens, close with session.end to avoid billable grace periods, and soft-delete provider sessions.",
  },
  {
    title: "Optimistic Concurrency & RLS",
    detail:
      "Cross-tab edits are revision-checked so one tab cannot silently overwrite another, backed by 17 ordered Supabase SQL migrations with strict owner-only Row-Level Security.",
  },
  {
    title: "Immutable Publication Snapshots",
    detail:
      "Public routes (/p/[slug]) read frozen publication snapshots only. Draft edits, CV imports, and restored historical revisions stay completely private until republished.",
  },
  {
    title: "Fail-Closed Public Rate Limits",
    detail:
      "Onboarding voice sessions (20/account/day) and public Join the Vox visitor sessions enforce server-side PostgreSQL rate limits with pseudonymous hashing.",
  },
];

export const VOXFOLIO_HURDLES = [
  {
    title: "1. Translating Messy Conversational Speech Into Deterministic 3D State",
    challenge:
      "Letting an LLM directly edit React state or Three.js objects causes broken scenes, hallucinated fields, and irreproducible bugs.",
    solution:
      "Designed a single Zod discriminatedUnion command bus (src/domain/commands.ts) covering 50+ atomic command types. Manual controls, text chat, AssemblyAI voice tools, and private actions all emit identical SiteCommands — giving uniform validation, audit receipts, and 1-click undo across every modality.",
  },
  {
    title: "2. Preventing Voice Mis-Hearings on Names, Employers & Live Publishes",
    challenge:
      "Speech-to-text regularly garbles uncommon names, URLs, or company spellings, and accidental voice triggers could publish unfinished drafts.",
    solution:
      "Implemented two-turn review_*/confirm_* gates (confirm_exact_edit, review_site_replace, review_publication) backed by short-lived review IDs. Vox must read back exact spellings and target URLs and wait for an explicit confirmation on a subsequent user turn.",
  },
  {
    title: "3. Real-Time 24 kHz PCM Audio Streaming Without Blocking 60 FPS WebGL",
    challenge:
      "Running microphone capture, PCM encoding, WebSocket tool callbacks, and Three.js rendering on the main thread causes audio crackle and dropped frames.",
    solution:
      "Moved microphone capture and playback into a dedicated AudioWorkletNode streaming 24 kHz PCM, handled barge-in cleanup cleanly, lazy-loaded every 3D scene via next/dynamic({ ssr: false }), and enforced an automated bundle-budget gate (≤ 800 KB largest chunk, ≤ 4 MB total JS).",
  },
  {
    title: "4. Role-Specific Tailoring Without Forking or Leaking Private Drafts",
    challenge:
      "Builders need tailored portfolios for specific job applications, grants, or freelance pitches without overwriting their canonical public site.",
    solution:
      "Built isolated Opportunity Variants stored as separate cloud projects anchored to a source revision — with field-by-field diffing (compare_opportunity_source), selective change import, noindex privacy guards (Migration 007), and 7-day revocable share links pinned to one immutable snapshot.",
  },
  {
    title: "5. Making Visitor Q&A Honest Instead of Hallucinating Credentials",
    challenge:
      "A recruiter-facing AI widget that invents skills or exaggerates outcomes destroys trust immediately.",
    solution:
      "Built Join the Vox as an opt-in, evidence-grounded visitor agent that answers exclusively from published portfolio snapshots plus owner-approved excerpts (from uploaded PDF/DOCX/TXT notes whose raw files are never retained), returning an explicit 'no approved answer' fallback whenever evidence is missing.",
  },
];

export const VOXFOLIO_FAQS = [
  {
    q: "What is Voxfolio 3D and why was it built?",
    a: "Voxfolio ('Build your story. Speak it into shape.') is a voice-directed 3D portfolio builder originally created for the AssemblyAI Voice Agent Hackathon on lablab.ai and iterated through 27+ releases into a full-stack Next.js 15, React Three Fiber, and Supabase application. It solves the friction of building and maintaining a cinematic, role-tailored developer or creator portfolio by making voice a first-class, deterministic editing interface.",
  },
  {
    q: "How does Voxfolio stop the voice AI from breaking the 3D scene or hallucinating facts?",
    a: "Every mutation — whether from mouse clicks, text chat, or the AssemblyAI voice agent — passes through one shared Zod discriminatedUnion command bus (src/domain/commands.ts). The voice agent can only invoke 27 allowlisted Studio tools (8 in onboarding), never raw DOM or Three.js APIs. Sensitive edits (names, employers, site-wide replacements, publishing) require a two-turn review-and-confirm gate.",
  },
  {
    q: "How does the real-time AssemblyAI voice pipeline work under the hood?",
    a: "The Next.js backend mints a single-use temporary AssemblyAI session token so API keys never touch the browser. The client streams 24 kHz PCM audio over WebSocket using an AudioWorkletNode for low-latency capture and playback, executes allowlisted tool calls through the local command bus at safe turn boundaries, and sends session.end plus soft-deletes the provider session on close.",
  },
  {
    q: "What happens if an AI provider times out or goes down?",
    a: "Voxfolio runs a server-side multi-provider AI gateway (src/lib/agent-provider.ts) that cascades across Nebius Token Factory → OpenRouter → Google Gemini → OpenAI within a strict 20-second total deadline (≤ 8 seconds per provider) and zero PII/key logging. Even if all cloud providers are unavailable, deterministic local commands like navigation, undo, exact text replacement, skills, and social links continue working.",
  },
  {
    q: "How does Voxfolio keep 3D Three.js scenes fast and accessible?",
    a: "All four 3D scene families (Orbital Showcase, Constellation Field, Kinetic Gallery, Velocity Roadster) are lazy-loaded with next/dynamic({ ssr: false }), respect prefers-reduced-motion, and provide a fast Professional 2D fallback. An automated script (scripts/check-bundle-budget.mjs) enforces a hard cap of 800 KB per JS chunk and 4 MB total static JS.",
  },
  {
    q: "What are Opportunity Variants and Join the Vox?",
    a: "Opportunity Variants let you spin up a role-specific version of your portfolio with a tailored brief, selected case studies, field-level diffing against your canonical site, and 7-day revocable share links. Join the Vox is an opt-in voice and text agent on published canonical portfolios that answers visitor questions strictly from published snapshots and owner-approved evidence excerpts.",
  },
  {
    q: "Does Voxfolio require a microphone to use?",
    a: "No. Voice, text chat, keyboard navigation, and manual Studio controls all execute the exact same typed command pipeline, so anyone can complete onboarding, edit 3D scenes, write TipTap blog posts, and publish without ever turning on a microphone.",
  },
];
