// app/projects/lionxe-framework/architecture/lionxeArchData.js
// Grounded technical architecture specification for LIONXE™ Quality Framework (sufi0900/lionxe)

export const ARCH_TOC = [
  { num: "01", id: "overview", label: "Overview" },
  { num: "02", id: "product-map", label: "Architecture Map" },
  { num: "03", id: "cascade-engine", label: "Cascade Engine" },
  { num: "04", id: "evidence-pipeline", label: "Evidence Pipeline" },
  { num: "05", id: "prototype-runtime", label: "Prototype Runtime" },
  { num: "06", id: "capabilities", label: "4-Gate Matrix" },
  { num: "07", id: "guardrails", label: "Epistemic Rules" },
  { num: "08", id: "tech-stack", label: "Prototype Stack" },
  { num: "09", id: "governance-contracts", label: "APIs & Contracts" },
  { num: "10", id: "repo-structure", label: "Repo Structure" },
  { num: "11", id: "verification-roadmap", label: "Audit & Roadmap" },
];

export const ARCH_BADGES = [
  { key: "Rubric", val: "v1.0 · 4 Gates / 16 Criteria", tone: "blue" },
  { key: "Scale", val: "400 Pts (0·6·12·18·25)", tone: "purple" },
  { key: "Baseline", val: "96/400 No-Evidence Default", tone: "amber" },
  { key: "Prototype", val: "Next.js 14.1.4 + Sanity 3", tone: "green" },
  { key: "Visual Kit", val: "33 Custom Report Components", tone: "cyan" },
  { key: "Status", val: "Proprietary Blueprint & Preview", tone: "slate" },
];

export const ARCH_OVERVIEW_ROWS = [
  {
    key: "Framework Identity",
    value:
      "LIONXE™ (pronounced lee-ohn-zay) — a sequential 4-gate, 16-criterion, 400-point quality and diagnostic standard born directly out of the 190-page, 87-site forensic SEO & organizational audit.",
  },
  {
    key: "Sequential 4-Gate Doctrine",
    value:
      "Gate 1: L (Long-Term Logic · Post-Flood Collapse Rule) → Gate 2: IO (Internal Optimization · Weakest Link Axiom) → Gate 3: N (Non-Negotiable Integrity · Cost-Indifferent Mandate) → Gate 4: XE (eXceptional Distinction · Commodity Threshold Law).",
  },
  {
    key: "Discrete Anchor Math",
    value:
      "5-point non-linear anchor scale: 0 (Absent/Contradicted — requires affirmative failure proof), 6 (Minimal / No-Evidence Default -> 96/400 neutral baseline), 12 (Partial), 18 (Substantial), 25 (Complete -> 400/400 Platinum).",
  },
  {
    key: "Hard Disqualification Law",
    value:
      "Any single criterion scored 0 OR any pillar total below 15/100 immediately triggers DISQUALIFIED status regardless of surface speed, design polish, or high scores in downstream pillars.",
  },
  {
    key: "Operating Modes & Sector Lenses",
    value:
      "3 operating modes (Audit Mode, Architect Mode, Lens Mode) calibrated across 6 sector lenses: Websites & Digital Platforms, Software & SaaS, Businesses, Content & Media, Physical Infrastructure, and Strategic Decisions.",
  },
  {
    key: "Interactive Web Prototype",
    value:
      "Public prototype repository (sufi0900/lionxe, lionxe.com) built on Next.js 14.1.4 App Router, React 18.2, TypeScript, Sanity CMS 3, TanStack React Query + IndexedDB offline cache, Upstash Redis, 33 diagnostic visuals, and Puppeteer PDF export.",
  },
  {
    key: "Governance & Commercial Posture",
    value:
      "Intentionally operated as a proprietary audit methodology, interactive blueprint, and active Architect Mode lens across DoItWithAI.tools—parked prior to public certification launch pending specialist panels, Right-of-Reply governance, and timestamped evidence archives.",
  },
];

export const ARCH_CAPABILITY_TABLES = [
  {
    title: "Four Sequential Quality Gates & Altitude Separation",
    columns: ["Gate & Governing Law", "Altitude & 4 Criteria", "Failure & Cascade Mechanic"],
    rows: [
      [
        "Gate 1 · L — Long-Term Logic (Post-Flood Collapse Rule)",
        "Model & Strategy Altitude Only: L1 Directional Clarity, L2 Foundational Durability, L3 Decision Discipline, L4 Resilience & Forward Risk.",
        "Tests whether equity compounds when temporary tailwinds recede. Fast page speed or clean HTML in IO can never rescue an extractive doorway model in L.",
      ],
      [
        "Gate 2 · IO — Internal Optimization (Weakest Link Axiom)",
        "Execution Altitude Only: IO1 Technical Foundation, IO2 Output & Presentation, IO3 Visibility & Reach Systems, IO4 Operational Upkeep.",
        "System quality is permanently capped by its weakest neglected internal layer. Composite Scoring credits strong metrics honestly without masking structural decay.",
      ],
      [
        "Gate 3 · N — Non-Negotiable Integrity (Cost-Indifferent Mandate)",
        "Strategy & Execution: N1 Claim Accuracy, N2 Compliance With Governing Rules, N3 Transparency, N4 Absence of Manipulation.",
        "Exclusive home for all policy breaches, fabricated proof, and deceptive patterns (Violation Homing Law). Any confirmed N=0 triggers immediate disqualification.",
      ],
      [
        "Gate 4 · XE — eXceptional Distinction (Commodity Threshold Law)",
        "Strategy & Execution: XE1 Articulated Distinction, XE2 Recognizable Identity, XE3 Distinction in Practice, XE4 Enduring Relevance.",
        "Separates defensible, recognizable authority assets from generic commodity output that competitors or AI wrappers can replicate overnight.",
      ],
    ],
  },
  {
    title: "Discrete 5-Point Anchor Scale & 6 Certification Tiers",
    columns: ["Anchor / Tier", "Point Range", "Verification Contract"],
    rows: [
      [
        "0 · Absent / Contradicted",
        "0 pts (Auto-Disqualify)",
        "Requires affirmative evidence of violation or structural absence. Never assigned merely because public evidence is unavailable.",
      ],
      [
        "6 · Minimal (No-Evidence Default)",
        "6 pts (96/400 neutral baseline)",
        "Default anchor when public evidence cannot confirm a criterion—prevents unfair zeros while capping public scores under the Evidence Ceiling Rule.",
      ],
      [
        "12 · Partial · 18 · Substantial · 25 · Complete",
        "12 / 18 / 25 pts per criterion",
        "Measures consistency across all reviewed surfaces; sixteen 25s achieve LIONXE™ Platinum (400/400) with zero blocking defects.",
      ],
      [
        "Does Not Pass / Below Threshold / Conditional",
        "0–199 · 200–299 · 300–349",
        "Diagnostic tiers separating collapsed architectures (e.g., 72/400 87-site audit, 60/400 prototype) from remediable mid-stage assets.",
      ],
      [
        "Certified / Gold / Platinum",
        "350–379 · 380–399 · 400",
        "Requires passing all 4 sequential gates (every pillar >= 15/100 and zero 0-score criteria) alongside verified primary evidence.",
      ],
    ],
  },
  {
    title: "Prototype Web Application & Diagnostic Engine (sufi0900/lionxe)",
    columns: ["Subsystem", "Implementation", "Architectural Role"],
    rows: [
      [
        "Interactive Rubric & Gate Pages",
        "app/rubric/RubricPageClient.tsx + 4 dedicated gate routes (/long-term-logic, /internal-optimization, /non-negotiable-integrity, /exceptional-distinction)",
        "Exposes all 16 criteria, anchor definitions, sector lenses, and sequential gate explanations with dedicated pillar SEO metadata (lib/pillarSEO.ts).",
      ],
      [
        "33 Custom Report Visual Components",
        "components/report/ (LionxeGateDiagram, LionxeScorecard, MultiplicationChainDiagram, ShrinkingClickWindowChart, TrustGapInfographic, etc.)",
        "Renders structured forensic diagrams, comparison matrices, and scorecards directly in React/TypeScript without brittle static screenshots.",
      ],
      [
        "Multi-Layer Caching & Offline Sync",
        "Sanity CMS 3 + Upstash Redis (/api/unified-cache, /api/sanity-cache) + TanStack React Query with IndexedDB persistence",
        "Delivers fast repeat reads and offline-resilient audit browsing while invalidating cleanly via /api/sanity-update-webhook.",
      ],
      [
        "Export, Discovery & AI-Readiness",
        "/api/export-pdf (Puppeteer + lib/chrome-path.ts), /api/og, /llms.txt, /sitemap.js, /image-sitemap.xml, /audits/[slug].md",
        "Supports printable PDF dossiers, dynamic Open Graph cards, Markdown audit twins, and LLM-readable framework documentation.",
      ],
    ],
  },
];

export const ARCH_GUARDRAILS = [
  {
    id: "E-01",
    title: "No-Evidence Rule (6, Never 0, Never Blank)",
    detail:
      "Missing public data defaults to 6 (unconfirmed) rather than 0, creating a transparent 96/400 neutral baseline. Assigning 0 requires affirmative proof of failure or violation.",
  },
  {
    id: "E-02",
    title: "Strict Altitude Separation",
    detail:
      "Gate L evaluates exclusively at model and strategy altitude; Gate IO evaluates exclusively at execution altitude. High PageSpeed (91/89) can never inflate a broken L2 durability score.",
  },
  {
    id: "E-03",
    title: "Domain Purity (Zero Cross-Talk Hedging)",
    detail:
      "Each criterion evaluates strictly its own domain without emotional spillover. Genuine technical strengths are credited fairly even on failing 60/400 or 72/400 assets.",
  },
  {
    id: "E-04",
    title: "Violation Homing Exclusively in Pillar N",
    detail:
      "Policy breaches, false quantitative claims, and deceptive patterns are scored exclusively inside Pillar N—never double-penalized as compliance violations in L, IO, or XE.",
  },
  {
    id: "E-05",
    title: "The Facet Rule & Primary Evidence Home",
    detail:
      "One real-world defect (such as 100 doorway pages) may have distinct facets across L2 (model fragility), IO1 (index dilution), and N2 (policy breach), but each evidence artifact has one primary home.",
  },
  {
    id: "E-06",
    title: "Dynamic Blocking-Issue Computation",
    detail:
      "Disqualification flags must always be computed deterministically from (score === 0 || pillarTotal < 15) rather than hardcoded lists—catching every zero-score blocker automatically.",
  },
  {
    id: "E-07",
    title: "Evidence Ceiling Disclosure",
    detail:
      "Public-only independent assessments cannot verify internal financial or operational records; unverified factors cap at 6 and every public report discloses that ceiling explicitly.",
  },
  {
    id: "E-08",
    title: "Right-of-Reply & Legal Governance Gate",
    detail:
      "Publishing named commercial audits with N1=0 or N4=0 findings requires timestamped evidence archives, formal Right-of-Reply windows, and specialist review before any certification launch.",
  },
];

export const ARCH_TECH_STACK_LAYERS = [
  {
    layer: "Core Doctrine & Scoring Engine",
    primary: "LIONXE™ Rubric v1.0 · 4 Gates / 16 Criteria / 400 Pts",
    details:
      "Discrete 5-point anchor math (0/6/12/18/25), sequential cascade disqualification, 3 epistemic principles, 5 scoring rules, and 4 evidence filing laws.",
    icon: "brain",
  },
  {
    layer: "Web Prototype Frontend",
    primary: "Next.js 14.1.4 App Router · React 18.2 · TypeScript",
    details:
      "Tailwind CSS, Framer Motion, interactive RubricPageClient, dedicated pillar routes, and 6-sector lens navigation.",
    icon: "monitor",
  },
  {
    layer: "Diagnostic Visualization Kit",
    primary: "33 Custom React & Recharts Report Components",
    details:
      "LionxeGateDiagram, LionxeScorecard, MultiplicationChainDiagram, ShrinkingClickWindowChart, TrustGapInfographic, and PathComparisonModel.",
    icon: "cpu",
  },
  {
    layer: "CMS & Multi-Tier Caching",
    primary: "Sanity CMS 3 · Upstash Redis · TanStack Query + IndexedDB",
    details:
      "Structured audit/content schemas backed by server Redis cache routes (/api/unified-cache, /api/sanity-cache), webhook invalidation, and offline client persistence.",
    icon: "globe",
  },
  {
    layer: "PDF, OG & Machine-Readable Export",
    primary: "Puppeteer PDF Export · Dynamic OG · Markdown & llms.txt",
    details:
      "/api/export-pdf with lib/chrome-path.ts, /api/og social cards, /audits/[slug].md Markdown endpoints, /llms.txt, and image-sitemap.xml.",
    icon: "shield",
  },
  {
    layer: "Cross-Platform Synergy",
    primary: "Architect Mode (DoItWithAI.tools) & ContentGrit CA Rubric",
    details:
      "Guides white-hat SEO architecture in production and transfers No-Evidence Default, Evidence Ceiling, and Domain Purity directly into ContentGrit's CA (0–100) scoring.",
    icon: "brain",
  },
];

export const ARCH_TECH_MAP = `LIONXE™ QUALITY FRAMEWORK — TECHNICAL ARCHITECTURE SPECIFICATION
===========================================================================
Doctrine Version : LIONXE™ Rubric v1.0 (4 Sequential Gates × 4 Criteria = 400 Points)
Anchor Scale     : 0 (Absent/Fail) | 6 (Minimal / No-Evidence Default) | 12 | 18 | 25
Neutral Baseline : 96 / 400 (16 criteria × 6 when no public evidence is confirmed)
Disqualification : ANY criterion === 0 OR ANY pillar total < 15 / 100
Operating Modes  : Audit Mode · Architect Mode · Lens Mode (6 Sector Lenses)
Prototype Repo   : github.com/sufi0900/lionxe (Next.js 14.1.4 + React 18.2 + Sanity 3)
Caching Layer    : TanStack React Query + IndexedDB + Upstash Redis + Webhook Purge
Export Surfaces  : /api/export-pdf (Puppeteer) · /api/og · /llms.txt · /audits/[slug].md
Visual Engine    : 33 custom React/Recharts components in components/report/
Governance Gate  : Proprietary blueprint & preview — commercial cert parked pending
                   domain panels, timestamped archives & Right-of-Reply legal process`;

export const ARCH_RUBRIC_COVERAGE = [
  { label: "Gate 1 · Long-Term Logic (L1–L4)", pct: 25, color: "#38bdf8" },
  { label: "Gate 2 · Internal Optimization (IO1–IO4)", pct: 25, color: "#f59e0b" },
  { label: "Gate 3 · Non-Negotiable Integrity (N1–N4)", pct: 25, color: "#f43f5e" },
  { label: "Gate 4 · eXceptional Distinction (XE1–XE4)", pct: 25, color: "#a855f7" },
];

export const ARCH_PLATFORM_COVERAGE = [
  { label: "33 Report & Diagnostic Visuals", pct: 34, color: "#38bdf8" },
  { label: "4-Gate Rubric & Audit Routes", pct: 24, color: "#a855f7" },
  { label: "Sanity 3 Schemas & Content Layer", pct: 18, color: "#22c55e" },
  { label: "Redis + IndexedDB Cache & Webhooks", pct: 14, color: "#f59e0b" },
  { label: "Puppeteer PDF, OG & llms.txt APIs", pct: 10, color: "#f43f5e" },
];

export const ARCH_GOVERNANCE_GATES = [
  {
    name: "NO_EVIDENCE_DEFAULT_6",
    required: "Mandatory",
    scope: "epistemic-law",
    purpose:
      "Unverifiable criteria default to 6 (96/400 neutral baseline); 0 is strictly reserved for affirmatively proven failures or violations.",
  },
  {
    name: "CASCADE_DISQUALIFY_GATE",
    required: "Mandatory",
    scope: "scoring-math",
    purpose:
      "Deterministically flags DISQUALIFIED whenever any criterion === 0 or any pillar sum < 15/100—no manual override permitted.",
  },
  {
    name: "TRACK_SCOPE_BOUNDARY",
    required: "Mandatory",
    scope: "epistemic-law",
    purpose:
      "Separates Independent Public Assessment (assessEvidence, capped by Evidence Ceiling) from Formal Certification Audit (certEvidence with internal records).",
  },
  {
    name: "RIGHT_OF_REPLY_ARCHIVE",
    required: "Pre-Launch Gate",
    scope: "legal-governance",
    purpose:
      "Requires timestamped evidence snapshots and formal Right-of-Reply review before publishing named commercial N1=0/N4=0 certifications.",
  },
  {
    name: "SANITY_WEBHOOK_PURGE",
    required: "Runtime",
    scope: "prototype-ops",
    purpose:
      "Invalidates Upstash Redis and client cache layers via /api/sanity-update-webhook when Sanity 3 audit schemas or content update.",
  },
];

export const ARCH_SYSTEM_CONTRACTS = [
  {
    group: "Rubric Engine",
    channel: "L1–L4 (Long-Term Logic)",
    transport: "100 pts max",
    purpose: "Strategy altitude only: directional clarity, durability, decision discipline, and forward risk buffers.",
  },
  {
    group: "Rubric Engine",
    channel: "IO1–IO4 (Internal Optimization)",
    transport: "100 pts max",
    purpose: "Execution altitude only: technical integrity, output quality, reach systems, and operational upkeep.",
  },
  {
    group: "Rubric Engine",
    channel: "N1–N4 (Non-Negotiable Integrity)",
    transport: "100 pts max",
    purpose: "Violation Homing law: claim accuracy, policy compliance, transparency, and absence of manipulation.",
  },
  {
    group: "Rubric Engine",
    channel: "XE1–XE4 (eXceptional Distinction)",
    transport: "100 pts max",
    purpose: "Commodity Threshold law: articulated distinction, recognizable identity, practical moat, and renewal.",
  },
  {
    group: "API Routes",
    channel: "POST /api/export-pdf",
    transport: "Puppeteer",
    purpose: "Renders interactive LIONXE audit reports into print-ready PDF dossiers via lib/chrome-path.ts.",
  },
  {
    group: "API Routes",
    channel: "GET /api/unified-cache · /api/sanity-cache",
    transport: "Upstash Redis",
    purpose: "Serves edge-friendly cached Sanity 3 audit queries with webhook-driven invalidation.",
  },
  {
    group: "API Routes",
    channel: "POST /api/sanity-update-webhook",
    transport: "Webhook",
    purpose: "Triggers targeted cache invalidation and update checks (/api/check-updates) on CMS publish.",
  },
  {
    group: "API Routes",
    channel: "GET /api/og · /llms.txt · /audits/[slug].md",
    transport: "Discovery",
    purpose: "Generates dynamic social preview cards, LLM context files, and clean Markdown audit twins.",
  },
  {
    group: "Field Proof",
    channel: "87-Site Enterprise Audit (Anonymized)",
    transport: "72 / 400 (0/4)",
    purpose: "Origin case study (L 6, IO 24, N 18, XE 24) that crystallized LIONXE's cascade failure logic.",
  },
  {
    group: "Field Proof",
    channel: "Independent Public Assessment Prototype",
    transport: "60 / 400 (0/4)",
    purpose: "Validates Domain Purity by crediting PageSpeed 91/89 (IO1: 12) while failing doorway & claim integrity.",
  },
  {
    group: "Governance",
    channel: "Repo Hygiene & Secrets Audit",
    transport: "Pre-Prod Gate",
    purpose: "Tracks prototype cleanup (rotating/scrubbing committed .env, removing build artifacts, dynamic blocker calc).",
  },
];

export const ARCH_FILE_TREE_NODES = [
  {
    name: "app/",
    type: "dir",
    desc: "Next.js 14.1.4 App Router routes for the 4 gates, interactive rubric, scorecard, and APIs",
    defaultOpen: true,
    children: [
      {
        name: "rubric/RubricPageClient.tsx",
        type: "file",
        desc: "Interactive 16-criterion rubric explorer with discrete anchor definitions and sector lenses",
      },
      {
        name: "scorecard-system/",
        type: "dir",
        desc: "400-point scoring matrix, certification tiers, and cascade disqualification explainer",
      },
      {
        name: "long-term-logic/ · internal-optimization/ · non-negotiable-integrity/ · exceptional-distinction/",
        type: "dir",
        desc: "Dedicated pillar architecture routes backed by lib/pillarSEO.ts metadata",
      },
      {
        name: "audits/",
        type: "dir",
        desc: "AuditsIndexClient, [slug] interactive reports, [slug].md Markdown twins, and prototype assessment",
      },
      {
        name: "api/",
        type: "dir",
        desc: "export-pdf (Puppeteer), unified-cache, sanity-cache, sanity-update-webhook, og, sitemap.xml",
      },
      {
        name: "llms.txt/ · review-standards/ · framework/",
        type: "dir",
        desc: "LLM-readable doctrine, epistemic review standards, and framework overview pages",
      },
    ],
  },
  {
    name: "components/report/",
    type: "dir",
    desc: "33 bespoke React & Recharts forensic visualization components",
    defaultOpen: true,
    children: [
      {
        name: "LionxeGateDiagram.tsx · LionxeScorecard.tsx",
        type: "file",
        desc: "Core sequential 4-gate cascade and 400-point pillar scorecard visualizers",
      },
      {
        name: "MultiplicationChainDiagram.tsx · PillarClusterDiagram.tsx",
        type: "file",
        desc: "URL multiplication sprawl vs. single-authority topical cluster diagrams",
      },
      {
        name: "ShrinkingClickWindowChart.tsx · ScaleProjectionChart.tsx",
        type: "file",
        desc: "Recharts quantitative trajectories for organic click decay and domain expansion cliffs",
      },
      {
        name: "TrustGapInfographic.tsx · DownloadPdfButton.tsx",
        type: "file",
        desc: "Claim-vs-evidence trust gap visualizer and Puppeteer PDF export trigger",
      },
    ],
  },
  {
    name: "sanity/ & lib/",
    type: "dir",
    desc: "Sanity CMS 3 schemas, SEO metadata helpers, and Puppeteer Chromium path resolver",
    defaultOpen: false,
    children: [
      {
        name: "sanity/schema.ts · blogs.ts · seo.ts · complextable.ts",
        type: "file",
        desc: "Structured Sanity 3 document and portable-table schemas for audits and research articles",
      },
      {
        name: "lib/pillarSEO.ts · lib/chrome-path.ts",
        type: "file",
        desc: "Structured pillar metadata generator and cross-environment Chromium executable resolver",
      },
      {
        name: "React_Query_Caching/",
        type: "dir",
        desc: "TanStack React Query + IndexedDB persistence layer for offline-resilient audit browsing",
      },
    ],
  },
];

export const ARCH_PROJECT_TREE = `sufi0900/lionxe (Next.js 14.1.4 + React 18.2 + Sanity 3 Prototype)
├── app/
│   ├── rubric/RubricPageClient.tsx          # 16-criterion explorer & anchor matrix
│   ├── scorecard-system/                    # 400-point tiers & cascade rules
│   ├── long-term-logic/                     # Gate 1 (L1–L4) pillar route
│   ├── internal-optimization/               # Gate 2 (IO1–IO4) pillar route
│   ├── non-negotiable-integrity/            # Gate 3 (N1–N4) pillar route
│   ├── exceptional-distinction/             # Gate 4 (XE1–XE4) pillar route
│   ├── audits/                              # Audits index, [slug], [slug].md, prototype audit
│   ├── review-standards/ & framework/       # Epistemic rules & 4 filing laws
│   ├── llms.txt/ & sitemap.js               # Machine-readable doctrine & discovery
│   └── api/                                 # export-pdf, unified-cache, sanity-cache, og, webhook
├── components/report/                       # 33 bespoke diagnostic & Recharts visual components
├── sanity/                                  # Sanity CMS 3 schemas & studio config
├── lib/                                     # pillarSEO.ts, chrome-path.ts
└── React_Query_Caching/                     # TanStack Query + IndexedDB offline persistence`;

export const ARCH_VERIFICATION_CARDS = [
  {
    title: "Epistemic & Mathematical Consistency",
    badge: "Verified · v1.0",
    detail:
      "4 gates × 4 criteria × 25 max points = 400 pts; 16 × 6 = 96/400 neutral baseline; deterministic disqualification when any criterion === 0 or any pillar < 15.",
  },
  {
    title: "Dual Real-World Field Validations",
    badge: "72/400 & 60/400",
    detail:
      "Tested against both the anonymized 87-site enterprise audit (72/400, 0/4 gates) and an independent public assessment prototype (60/400, crediting PageSpeed 91/89 under Domain Purity).",
  },
  {
    title: "Prototype Codebase Audit Findings",
    badge: "Transparent Hygiene",
    detail:
      "Honest pre-production engineering audit documented: compute blocking flags dynamically (fixing manual omission of XE3: 0), scrub prototype .env & build artifacts before any public release.",
  },
  {
    title: "Cross-Product Production Adoption",
    badge: "Active Today",
    detail:
      "Running live in Architect Mode across DoItWithAI.tools, guiding async technical & AI SEO client audits, and informing ContentGrit's CA (0–100) authority rubric.",
  },
];

export const ARCH_ROADMAP = [
  {
    stage: "Phase 1 · Doctrine Codification (v1.0)",
    status: "Completed",
    milestones:
      "Codified 4 sequential gates, 16 criteria, 5-point anchor scale, 3 epistemic principles, 5 scoring rules, and 4 filing laws from the 87-site forensic audit.",
  },
  {
    stage: "Phase 2 · Interactive Web Prototype",
    status: "Completed",
    milestones:
      "Shipped Next.js 14.1.4 + Sanity 3 prototype (lionxe.com) with 33 custom diagnostic visuals, multi-tier Redis/IDB caching, Puppeteer PDF export, and llms.txt.",
  },
  {
    stage: "Phase 3 · Architect Mode & ContentGrit Synergy",
    status: "Active",
    milestones:
      "Applied daily in Architect Mode across DoItWithAI.tools and transferring No-Evidence Default, Evidence Ceiling, and Domain Purity into ContentGrit's CA rubric.",
  },
  {
    stage: "Phase 4 · Institutional Certification Body",
    status: "Intentionally Parked",
    milestones:
      "Deferred until specialist domain panels, timestamped evidence archives, formal Right-of-Reply legal governance, and hardened security infrastructure are warranted.",
  },
  {
    stage: "Architecture Spec Diagrams (Turns 1–3)",
    status: "Completed",
    milestones:
      "All 4 bespoke interactive vector diagrams live across 11 sections (Architecture Map, Cascade Engine, Evidence Filing Pipeline, and Prototype Runtime State Machine) with full geometric clearance & ESM QA.",
  },
];

export const ARCH_MERMAID_DIAGRAMS = {
  productMap: `flowchart TD
  HUB["LIONXE™ QUALITY FRAMEWORK<br/>4 Gates · 16 Criteria · 400 Pts"]
  B1["4-Gate Scoring Doctrine"]
  B2["Epistemology & Filing Laws"]
  B3["Web Prototype (Next.js 14)"]
  B4["Data, Caching & Export"]
  B5["Governance & Synergy"]

  HUB --> B1 & B2 & B3 & B4 & B5
  B1 --> L1A["L · Long-Term Logic"] & L1B["IO · Internal Optimization"] & L1C["N · Non-Negotiable Integrity"] & L1D["XE · eXceptional Distinction"]
  B2 --> L2A["No-Evidence Rule (6)"] & L2B["5 Scoring Rules"] & L2C["4 Filing Laws"] & L2D["6 Sector Lenses"]
  B3 --> L3A["Interactive Rubric UI"] & L3B["400-Pt Score Simulator"] & L3C["33 Report Visuals"] & L3D["Audits & Case Studies"]
  B4 --> L4A["Sanity CMS 3"] & L4B["React Query + IDB"] & L4C["Upstash Redis Cache"] & L4D["Puppeteer PDF + OG"]
  B5 --> L5A["Cascade Disqualifier"] & L5B["Right-of-Reply Gate"] & L5C["3 Operating Modes"] & L5D["ContentGrit CA Synergy"]`,
  cascadeEngine: `flowchart TD
  subgraph T1["Tier 1: Four Sequential Gates (400 Pts Max)"]
    L["Gate 1: L · Long-Term Logic (Strategy Only)"] --> IO["Gate 2: IO · Internal Optimization (Execution Only)"]
    IO --> N["Gate 3: N · Non-Negotiable Integrity (Violation Home)"]
    N --> XE["Gate 4: XE · eXceptional Distinction (Moat & Renewal)"]
  end
  subgraph T2["Tier 2: Discrete Anchor & Cascade Engine"]
    A["5-Point Anchor Scale (0·6·12·18·25)"]
    B["96/400 Neutral Baseline (16 × 6)"]
    P["Altitude & Domain Purity Firewall"]
    D["Dynamic Cascade Gate (score===0 || pillar<15)"]
  end
  subgraph T3["Tier 3: 6-Tier Outcomes"]
    DQ["DISQUALIFIED / Does Not Pass (0-199)"]
    MID["Below Threshold (200-299) & Conditional (300-349)"]
    CERT["Certified (350-379) · Gold (380-399) · Platinum (400)"]
  end
  L --> A
  IO --> B
  N --> P
  XE --> D
  A --> DQ
  B --> MID
  P --> MID
  D --> DQ
  D --> CERT`,
  evidencePipeline: `flowchart LR
  S1["1. Raw Evidence<br/>Public Tools · Track Scope · 6 Lenses"] --> S2["2. Filing Laws<br/>Domain Purity · Violation Homing · Facet + Home"]
  S2 --> S3["3. Scoring Rules<br/>Altitude · Fast-Fail · Proportion · Composite · Ceiling 6"]
  S3 --> S4["4. Cascade Check<br/>Affirmative 0 · Pillar < 15 · Dynamic Blocker Calc"]
  S4 --> S5["5. Tier & Output<br/>6 Tiers · 3 Operating Modes · Right-of-Reply Gate"]`,
  prototypeRuntime: `flowchart TD
  subgraph P1["Phase 1: Content Authoring & Edge Cache"]
    CMS["Sanity CMS 3 Studio"] --> RED["Upstash Redis Layer"]
    RED --> WH["Webhook Cache Purge"]
    WH --> UPD["Update & Cache Probe"]
  end
  subgraph P2["Phase 2: Next.js 14 App Router & Offline Sync"]
    APP["Next.js 14.1.4 + React 18"] --> IDB["React Query + IndexedDB"]
    IDB --> VIS["33 Custom Visual Kit"]
    VIS --> AUD["Interactive Audit Dossier (60/400)"]
  end
  subgraph P3["Phase 3: Export & AI Discovery"]
    PDF["Puppeteer PDF Exporter (/api/export-pdf)"]
    OG["Dynamic Open Graph (/api/og)"]
    MD["Markdown & llms.txt"]
    SM["Sitemaps & Comments"]
  end
  CMS --> APP
  RED --> IDB
  UPD --> IDB
  RED --> VIS
  APP --> PDF
  APP --> OG
  VIS --> PDF
  AUD --> MD
  AUD --> SM`,
};
