// app/projects/projectsData.js — Single source of truth for flagship projects & /projects/[slug] deep dives

export const PROJECT_CATEGORIES = [
  { id: "all", label: "All Projects" },
  { id: "saas", label: "AI SaaS & SEO" },
  { id: "ai-systems", label: "Applied AI Systems" },
  { id: "research", label: "Research & Blueprint" },
];

export const PROJECTS = [
  {
    slug: "doitwithai-tools",
    num: "01",
    categoryId: "saas",
    category: "Flagship SaaS",
    status: "Live · Commercial",
    featured: true,
    title: "DoItWithAI.tools & AI Content Studio",
    tagline: "Full-stack AI SEO SaaS, 109 free tools, 960+ prompts & commercial Writer Studio.",
    summary:
      "Solo-built from a July 2024 AI SEO hub into a full commercial SaaS platform with a production Writer & SEO Studio backend, RAG internal linking, atomic quota metering, and live Creem billing — preparing the upcoming Content Authority & Proof OS evolution.",
    color: "#E3B341",
    liveUrl: "https://doitwithai.tools",
    liveLabel: "Visit DoItWithAI.tools",
    dateCreated: "2024–2026",
    genre: "AI SEO SaaS Platform",
    whatsInside: [
      {
        name: "AI Content Writer & SEO Studio",
        detail: "Commercial workspace for research-backed, search-engineered long-form content and SEO optimization.",
      },
      {
        name: "SaaS Backend, Credits & Billing",
        detail: "Full-stack Supabase + Cloudflare Workers backend with authentication, AI token/credit metering, and Creem billing.",
      },
      {
        name: "100+ Free SEO & AI Utilities",
        detail: "Browser-based technical SEO, schema, and content utilities engineered for daily organic utility.",
      },
      {
        name: "950+ Curated Prompt Library",
        detail: "Structured, reusable prompt systems organized across SEO, writing, and digital growth workflows.",
      },
    ],
    metrics: [
      { label: "Free SEO tools", value: "109" },
      { label: "Curated prompts", value: "960+" },
      { label: "Commercial engine", value: "Live SaaS" },
    ],
    what:
      "DoItWithAI.tools is my flagship commercial product — uniting an organic AI SEO content platform, 100+ free SEO utilities, 950+ prompts, and the paid AI Content Writer & SEO Studio under one roof. Instead of splitting the site, tools, and Studio backend into disconnected experiments, every layer feeds the same growth engine.",
    why:
      "Writing about AI SEO is easy; building a live commercial SaaS that practices technical SEO, structured content architecture, and AI product engineering in production is proof that compounds.",
    how: [
      "Built on Next.js, TypeScript, Tailwind CSS, and Sanity CMS with multi-layer caching and edge delivery on Cloudflare Workers.",
      "Engineered the commercial Studio backend with Supabase authentication, database migrations, AI credit/token metering, and live Creem Merchant-of-Record billing.",
      "Shipped 100+ free browser-based SEO tools and 950+ structured prompts to build organic search distribution directly into the product funnel.",
      "Deployed 7+ JSON-LD schema types and pillar-cluster content architecture engineered for both Google and AI search citation.",
    ],
    hurdles: [
      "Transitioning a pure content/SEO site into a multi-tenant commercial SaaS without breaking existing organic rankings or Core Web Vitals.",
      "Designing reliable AI credit metering, rate limiting, and webhook-verified billing across edge workers and Supabase.",
      "Handling every layer solo — engineering, SEO, UX, pricing architecture, and distribution — while laying the groundwork for the upcoming Content Authority & Proof OS evolution.",
    ],
    stack: ["Next.js", "TypeScript", "Cloudflare Workers", "Supabase", "Sanity CMS", "Creem Billing", "Tailwind CSS", "JSON-LD"],
    proves:
      "End-to-end founder execution: shipping organic distribution, 100+ utility tools, and a monetized full-stack AI SaaS backend from first principles.",
  },
  {
    slug: "pc-voice-agent",
    num: "02",
    categoryId: "ai-systems",
    category: "Core AI Mega-Project",
    status: "v5.13.0 · Open-Source (DeskPilot)",
    featured: true,
    title: "PC Voice Agent (v5.13.0)",
    tagline:
      "Local-first Windows Electron + Python FastAPI AI Agent OS (released as DeskPilot) engineered around a local 9B model in 3–5s warm turns.",
    summary:
      "My deepest AI systems engineering build — iterated across 100+ versions (v0.1 to v5.13.0) and now packaged as open-source downloadable Windows software (DeskPilot). A 54,000+ LOC local-first desktop Agent OS uniting whisper-sensitive close-mic voice calls, unified 3-input chat, custom 4-tier memory, structured intent routing, 20-page crash-recoverable research, and receipt-verified Windows 11 control.",
    color: "#A78BFA",
    liveUrl: "https://deskpilot-web.vercel.app/",
    liveLabel: "Download DeskPilot (Live Site)",
    githubUrl: "https://github.com/sufi0900/deskpilot",
    dateCreated: "2025–2026",
    genre: "Desktop AI Agent OS",
    whatsInside: [
      {
        name: "Custom Local 9B Reasoning & Memory Core",
        detail:
          "Built from scratch without black-box frameworks—pairing serialized local inference, warm VRAM residency, 2–5 tool shortlisting, and 4-tier memory for 3–5s warm turns.",
      },
      {
        name: "Universal Structured Intent Router",
        detail:
          "Routes natural conversational speech into verified desktop actions or chat using live window/tab matching, confidence gating, and negative-intent guardrails.",
      },
      {
        name: "20-Page Crash-Safe Deep Research Engine",
        detail:
          "Autonomous multi-wave web research with disk checkpointing, negation-aware query parsing, and claim-by-claim fact auditing before streaming cited briefs.",
      },
      {
        name: "Local Voice, Windows OS Control & 1,000+ Tests",
        detail:
          "Whisper-sensitive close-mic VAD, unified Text/Voice Note/Live Call pipeline, Speak-Short/Show-Rich delivery, interleaved action streams, multi-profile browser bridging, and receipt-verified execution backed by 1,000+ tests.",
      },
    ],
    metrics: [
      { label: "Iterative versions", value: "100+" },
      { label: "Production code", value: "54,000+ LOC" },
      { label: "Automated tests", value: "1,000+" },
    ],
    what:
      "PC Voice Agent (v5.13.0) is my core AI systems engineering mega-project: a 54,000+ LOC local-first Windows desktop AI Agent OS evolved across 100+ iterative versions from v0.1 to v5.13.0. It unites natural voice interaction, custom 4-tier conversational memory, structured intent routing, crash-recoverable web research, and receipt-verified Windows task execution on consumer hardware.",
    why:
      "I wanted to move past calling hosted chat APIs and engineer a complete local AI operating system from first principles on consumer hardware (Intel Core i7 + AMD RX 580 8 GB) — solving real latency, context budgeting, tool-schema overload, hallucinated OS actions, and reliability firsthand.",
    how: [
      "Architected a 5-layer local-first system uniting an Electron desktop shell, custom modular conversation core, authenticated loopback Python FastAPI service, React UI, and Manifest V3 browser tab bridge.",
      "Engineered 3–5 second warm turns on a quantized 9B local model via serialized inference queuing, warm VRAM residency, a disciplined 4K context window, and dynamic 2–5 tool shortlisting.",
      "Replaced brittle keyword rules with a structured-output intent router validated verbatim against live browser tabs and Windows state, paired with deterministic receipt grounding.",
      "Built a 20-page crash-recoverable deep web research engine with claim-level auditing, automatic CAPTCHA/2FA human handoff, durable scheduling, and 1,000+ automated tests.",
    ],
    hurdles: [
      "Making a local 9B model execute multi-step desktop tasks reliably in 3–5s without GPU contention or tool-schema confusion on an 8 GB VRAM card.",
      "Eliminating hallucinated desktop confirmations through strict execution receipts and live target validation.",
      "Documenting every architectural decision, benchmark, and failure mode across 100+ iterative versions so lessons compounded cleanly into each release.",
    ],
    stack: [
      "Electron",
      "Python FastAPI",
      "Local 9B LLM (Ollama)",
      "Playwright",
      "Win32 UI Automation",
      "Local Voice (VAD/STT/TTS)",
      "Chrome MV3",
      "1,000+ Automated Tests",
    ],
    proves:
      "End-to-end local AI systems engineering — turning a 9B consumer-hardware model into a verified, 54,000+ LOC desktop Agent OS through 100+ disciplined, research-first iterations.",
  },
  {
    slug: "personal-pc-control-system",
    num: "03",
    categoryId: "ai-systems",
    category: "Applied AI & Systems",
    status: "v3.20 · Open-Source (DeskBridge)",
    featured: false,
    title: "Personal PC Control System",
    tagline: "Zero-trust mobile-to-Windows remote control bridge over Tailscale Serve HTTPS (released as DeskBridge).",
    summary:
      "A deterministic 3-runtime phone-to-PC control system — now packaged as open-source downloadable Windows software (DeskBridge). Combines a loopback-only FastAPI + SQLite companion, static-exported Next.js 16 mobile PWA, and Chrome MV3 extension v0.3.20 featuring direct Win32 SendInput 250ms lease watchdogs, 8-digit terminal-approved pairing, and passive scalar website voice controls—distinct from PC Voice Agent.",
    color: "#34D399",
    liveUrl: "https://deskbridge-web.vercel.app/",
    liveLabel: "Download DeskBridge (Live Site)",
    githubUrl: "https://github.com/sufi0900/deskbridge",
    dateCreated: "2025–2026",
    genre: "Mobile-to-PC Control System",
    whatsInside: [
      {
        name: "Loopback FastAPI Companion & Win32 SendInput",
        detail: "15-file Python daemon on 127.0.0.1:8765 exposing 27 routes, direct ctypes user32 SendInput, and a 250ms control-lease watchdog.",
      },
      {
        name: "Static-Exported Next.js 16 Mobile PWA",
        detail: "6-tab mobile workspace (Control, Keyboard, Files with 256 MiB APK handoff, Apps, Browser, Media) plus automatic Mobile Composer.",
      },
      {
        name: "Chrome Extension MV3 (v0.3.20) & Passive Voice Stage",
        detail: "Per-site opt-in native messaging bridge with 4-tuple profile/document/epoch/focus isolation and zero-MediaRecorder scalar speech metering.",
      },
    ],
    metrics: [
      { label: "Release", value: "v3.20" },
      { label: "Watchdog", value: "250 ms" },
      { label: "Automated tests", value: "98 + 20" },
    ],
    what:
      "Personal PC Control System (PC Assistant v3.20) is a dedicated, deterministic mobile-to-PC remote control bridge over Tailscale Serve HTTPS—intentionally architected as a zero-hallucination control system, completely distinct from PC Voice Agent (v5.13.0).",
    why:
      "Solving a real daily workflow problem—operating Windows 11 from Android Chrome without opening router ports or adding LLM latency—forced deep systems engineering across Win32 APIs, zero-trust pairing, and Chrome MV3 isolation.",
    how: [
      "Bound FastAPI + SQLite strictly to 127.0.0.1:8765 (proxy_headers=False) behind Tailscale Serve private HTTPS with atomic 8-digit terminal-approved pairing and SHA-256 HttpOnly SameSite=Strict cookies.",
      "Implemented direct Win32 ctypes SendInput mouse/keyboard injection under a connection-scoped 250ms lease watchdog and 8-second input_ack timeout.",
      "Retired local companion recording in v3.20 (HTTP 410) in favor of passive scalar speech-level observation and physical Up/Down/Enter/Esc attachment fallbacks.",
    ],
    hurdles: [
      "Preventing cross-tab or stale-focus command leaks across Chrome profiles using profile/document/epoch/focus isolation.",
      "Keeping deterministic remote control cleanly separated from autonomous AI agent architectures.",
      "Tracking Linux CI test coverage (98 pytest + 20 UI + Chromium fake-mic E2E) honestly alongside pending physical Windows/AudioRelay acceptance.",
    ],
    stack: ["FastAPI + SQLite", "Next.js 16 PWA", "Chrome MV3", "Win32 ctypes SendInput", "Tailscale Serve HTTPS", "WebSockets"],
    proves:
      "Pragmatic systems engineering and security discipline — shipping loopback-only zero-trust remote control with honest verification boundaries rather than hype.",
  },
  {
    slug: "bizoveya",
    num: "04",
    categoryId: "ai-systems",
    category: "AI Platform & MCP",
    status: "v1.26 · Dual-App Monorepo",
    featured: false,
    title: "Bizoveya & Custom AI Chatbots",
    tagline: "Dual-app pnpm monorepo business builder, 3-role AI governance platform & stateless MCP server.",
    summary:
      "A 573-file dual-app Next.js 15 pnpm monorepo uniting a modular business site builder, private approved site knowledge, a 3-role governed AI campaign workforce, 14 operator spending/model consoles, 77 Supabase RLS migrations, 720 Vitest tests, and a Bearer-only JSON-RPC 2.0 MCP server.",
    color: "#38BDF8",
    liveUrl: "https://github.com/sufi0900/bizoveya",
    liveLabel: "View Repository",
    dateCreated: "2025–2026",
    genre: "AI Platform & MCP Server",
    whatsInside: [
      {
        name: "CI-Isolated Dual-App pnpm Monorepo",
        detail: "apps/web (:3000) and apps/admin (:3001) with zero cross-imports enforced by check-app-boundaries.mjs.",
      },
      {
        name: "3-Role Governed AI Workforce & Spending Gates",
        detail: "Coordinator, Content Specialist, and Quality Reviewer Zod contracts plus reviewed pricing policies and default-OFF flags.",
      },
      {
        name: "Stateless JSON-RPC 2.0 MCP Server",
        detail: "Bearer-only OAuth 2.1 endpoint (128 KB cap) exposing 14 allowlisted workspace tools with optimistic concurrency.",
      },
      {
        name: "77 Supabase RLS Migrations & 720 Tests",
        detail: "Multi-tenant workspaces, immutable site snapshots, approved knowledge vaults, and full Vitest verification.",
      },
    ],
    metrics: [
      { label: "SQL migrations", value: "77 RLS" },
      { label: "Automated tests", value: "720 Vitest" },
      { label: "MCP tools", value: "14 Tools" },
    ],
    what:
      "Bizoveya (v1.26.0) is a 573-file dual-app pnpm monorepo combining a modular business site builder, private site knowledge governance, a 3-role AI campaign workforce, an isolated operator spending console, and a stateless OAuth 2.1 MCP server.",
    why:
      "Moving AI agents into real business operations requires hard boundaries: physical web/admin isolation, reviewed pricing policies before paid LLM calls, prompt-injection-resistant knowledge approval, and Bearer-only MCP security.",
    how: [
      "Split customer workflows (apps/web) and operator governance (apps/admin) across two Next.js 15 apps sharing strict Zod 4 contracts in @bizoveya/agent-contract.",
      "Implemented a stateless POST-only JSON-RPC 2.0 MCP server with Bearer-only OAuth 2.1 and 14 allowlisted tools (10 read-only + 4 expectedVersion-locked draft writes).",
      "Engineered 14 admin governance consoles, 77 ordered Supabase SQL migrations, and 720 Vitest tests across 127 test files.",
    ],
    hurdles: [
      "Preventing admin routes, cookies, or imports from ever leaking into the public customer bundle via CI boundary checks.",
      "Exposing workspace tools safely over MCP without cookie CSRF risks or silent concurrent overwrites.",
    ],
    stack: ["Next.js 15", "pnpm Monorepo", "Vercel AI SDK v7", "MCP Server", "Zod 4", "Supabase RLS", "TypeScript"],
    proves:
      "Production AI platform architecture — combining monorepo isolation, operator spending governance, OAuth 2.1 MCP servers, and 720-test verification.",
  },
  {
    slug: "voxfolio-3d",
    num: "05",
    categoryId: "ai-systems",
    category: "Applied AI Build",
    status: "v26 · AssemblyAI Hackathon",
    featured: false,
    title: "Voxfolio 3D",
    tagline: "Build your story. Speak it into shape — a voice-directed 3D portfolio builder.",
    summary:
      "Originally built for the AssemblyAI Voice Agent Hackathon and evolved across 27+ releases into a 193-file Next.js 15, React Three Fiber, and Supabase studio with a unified Zod command bus, 35 allowlisted voice tools, 4 3D scene families, Opportunity Variants, and Join the Vox.",
    color: "#F97316",
    liveUrl: "https://github.com/sufi0900/voice-directed-3d-portfolio-builder",
    liveLabel: "View on GitHub",
    dateCreated: "2025–2026",
    genre: "Voice-Directed 3D Web App",
    whatsInside: [
      {
        name: "Unified Zod Command Bus & 35 Voice Tools",
        detail: "Manual UI, text chat, and 24 kHz PCM AssemblyAI voice tools share one typed, reversible command pipeline with two-turn confirmation gates.",
      },
      {
        name: "4 Lazy-Loaded 3D Scene Families + 2D Fallback",
        detail: "Orbital Showcase, Constellation Field, Kinetic Gallery, Velocity Roadster, and Professional 2D — enforced under an 800 KB chunk budget.",
      },
      {
        name: "Opportunity Variants & Join the Vox",
        detail: "17 Supabase RLS migrations powering immutable snapshots, revocable 7-day share links, and an evidence-grounded visitor voice agent.",
      },
    ],
    metrics: [
      { label: "Voice Tools", value: "27 + 8" },
      { label: "3D Families", value: "4 + 2D" },
      { label: "Tests", value: "177 Vitest" },
    ],
    what:
      "Voxfolio is a Voice-Directed 3D Portfolio Builder created for the AssemblyAI Voice Agent Hackathon on lablab.ai and iterated across 27+ releases into a full-stack Next.js 15, React Three Fiber, and Supabase publishing studio.",
    why:
      "Portfolios decay because updating case studies, 3D visuals, and role-specific pitches is heavy manual work. Routing voice, text, and UI edits through one deterministic command bus makes spoken authoring fast and safe.",
    how: [
      "Unified manual controls, text assistant, and 24 kHz PCM AssemblyAI voice tools through one Zod discriminatedUnion command bus.",
      "Built a 4-provider server AI gateway (Nebius → OpenRouter → Gemini → OpenAI) with a 20s deadline and deterministic local fallback.",
      "Engineered 17 Supabase SQL migrations with owner-only RLS, immutable publication snapshots, Opportunity Variants, and Join the Vox visitor Q&A.",
    ],
    hurdles: [
      "Translating messy conversational speech into deterministic 3D UI mutations without hallucinated facts or broken scene state.",
      "Streaming 24 kHz PCM audio via AudioWorkletNode alongside lazy-loaded Three.js scenes under an 800 KB JS chunk budget.",
    ],
    stack: ["Next.js 15", "React 19", "Three.js / R3F", "AssemblyAI", "Supabase RLS", "Zod 4", "TipTap 3"],
    proves:
      "Full-stack AI systems engineering — combining real-time voice agents, deterministic state architecture, 3D WebGL performance budgets, and strict database security.",
  },
  {
    slug: "enterprise-87-site-audit",
    num: "06",
    categoryId: "research",
    category: "Deep Research",
    status: "190 Pages · 16 Chapters",
    featured: false,
    title: "87-Site Enterprise SEO Audit",
    tagline: "87 domains. 226,200+ indexed URLs. 16 chapters. One root-cause diagnosis.",
    summary:
      "An anonymized 190-page, 16-chapter forensic SEO and operations audit of a US home services network — exposing 226,200+ duplicate URLs, 261 fragmented social accounts, organizational load inversion, and a 6-phase clean-slate consolidation roadmap.",
    color: "#F59E0B",
    liveUrl: "/services/lionxe-audit",
    liveLabel: "Book a LIONXE™ Audit",
    dateCreated: "2025–2026",
    genre: "Enterprise Research Report",
    whatsInside: [
      {
        name: "87-Site Network & Crawl Diagnosis",
        detail: "Full architectural mapping across 226,200+ indexed URLs revealing cannibalization and crawl-budget waste.",
      },
      {
        name: "16-Chapter / 190-Page Visual Report",
        detail: "Executive-grade documentation covering content pipelines, 261 social accounts, competitors, and team capacity.",
      },
      {
        name: "6-Phase Clean-Slate Roadmap",
        detail: "Business model comparison (franchise vs. hub-and-spoke vs. single-brand) with a 12-month transition plan.",
      },
    ],
    metrics: [
      { label: "Sites audited", value: "87" },
      { label: "Indexed URLs", value: "226,200+" },
      { label: "Report depth", value: "190 Pages" },
    ],
    what:
      "A 15-chapter, 190-page diagnostic audit of a US-based carpet cleaning and restoration company operating 87 near-identical location websites totaling 226,200+ indexed URLs.",
    why:
      "Everyone was patching surface symptoms — individual keywords and traffic dips — while the underlying multi-site architecture was cannibalizing itself. The audit diagnosed the structural root causes and designed a permanent consolidation path.",
    how: [
      "Chapters 1–3: Mapped the full digital footprint and uncovered the 87-site duplicated network.",
      "Chapters 4–6: Diagnosed automated content-swapping pipelines, thin pages, and duplication patterns.",
      "Chapters 7–10: Audited 261 fragmented social accounts, team capacity, and competitive search trajectories.",
      "Chapters 11–15: Modeled consolidation options, applied LIONXE™ as the diagnostic lens, and delivered a 5-phase 12-month roadmap.",
    ],
    hurdles: [
      "Synthesizing raw crawl, content, social, and operational data across 87 properties into one cohesive executive narrative.",
      "Distinguishing structural architectural causes from surface-level SEO symptoms across 226,200+ URLs.",
    ],
    stack: ["Technical SEO Auditing", "Crawl Budget Analysis", "Competitive Intelligence", "LIONXE™ Lens", "AI-Augmented Research"],
    proves:
      "Enterprise-grade diagnostic thinking — executing a 190-page root-cause research report solo with consultancy-level rigor.",
  },
  {
    slug: "lionxe-framework",
    num: "07",
    categoryId: "research",
    category: "Proprietary Blueprint",
    status: "4-Gate Standard · Documented",
    featured: false,
    title: "LIONXE™ Quality Framework",
    tagline: "A 4-pillar, 16-criterion (400-point) sequential audit & quality blueprint.",
    summary:
      "Born directly out of the 87-site enterprise audit — a documented four-gate quality doctrine (Logic & Longevity, Internal Optimization, Non-Negotiable Integrity, Exceptional Execution) with strict cascade failure logic.",
    color: "#60A5FA",
    liveUrl: "https://lionxe.com",
    liveLabel: "Read Blueprint",
    dateCreated: "2025",
    genre: "Quality & Audit Blueprint",
    whatsInside: [
      {
        name: "4 Sequential Gates & Governing Laws",
        detail: "Binary pass/fail architecture where failing an upstream foundation gate halts the audit.",
      },
      {
        name: "16 Criteria · 400-Point Scoring Model",
        detail: "Repeatable quantitative evaluation matrix separating durable digital assets from fragile shortcuts.",
      },
      {
        name: "Three Operating Modes",
        detail: "Audit Mode (diagnose existing assets), Architect Mode (design new systems), and Lens Mode (decision filter).",
      },
    ],
    metrics: [
      { label: "Sequential gates", value: "4 Pillars" },
      { label: "Evaluation matrix", value: "16 Criteria" },
      { label: "Scoring scale", value: "400 Points" },
    ],
    what:
      "LIONXE™ (pronounced lee-ohn-zay) is a documented four-gate quality blueprint created to evaluate whether a digital asset is structurally engineered to compound over time.",
    why:
      "Standard SEO checklists measure surface symptoms while ignoring whether the foundation can survive algorithm shifts. LIONXE™ codified the exact standards I kept applying mentally during live audits.",
    how: [
      "Defined four sequential gates: Logic & Longevity (L), Internal Optimization (IO), Non-Negotiable Integrity (N), and Exceptional Execution (XE).",
      "Established cascade failure logic so strong surface execution can never mask a broken foundation.",
      "Built a 16-criterion, 400-point evaluation rubric and validated it against real multi-site audit findings.",
    ],
    hurdles: [
      "Distilling instinctive systems judgment into clear, non-ambiguous rules and repeatable scoring criteria.",
      "Keeping the framework grounded as a practical engineering/SEO blueprint rather than abstract theory.",
    ],
    stack: ["Original Methodology", "4-Gate Cascade Logic", "400-Point Scoring Rubric", "Next.js Documentation"],
    proves:
      "First-principles systems thinking — turning real-world diagnostic patterns into a repeatable, documented quality standard.",
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug) || null;
}
