// Technical Architecture Specification data for Project 06:
// Enterprise 87-Site SEO & Organizational Forensic Audit (/projects/enterprise-87-site-audit/architecture)
// Strictly anonymized — zero private client names, domain lists, or internal employee identifiers.

export const ARCH_TOC = [
  { id: "overview", num: "01", label: "Executive Overview" },
  { id: "product-map", num: "02", label: "Audit Architecture Map" },
  { id: "system-architecture", num: "03", label: "URL & 8-Layer System" },
  { id: "lionxe-pipeline", num: "04", label: "LIONXE™ 4-Gate Pipeline" },
  { id: "migration-state", num: "05", label: "6-Phase Migration State" },
  { id: "capabilities", num: "06", label: "Diagnostic Systems" },
  { id: "guardrails", num: "07", label: "Methodological Guardrails" },
  { id: "tech-stack", num: "08", label: "Framework & Telemetry" },
  { id: "governance-contracts", num: "09", label: "Evidence & Contracts" },
  { id: "report-structure", num: "10", label: "190-Page Report Tree" },
  { id: "verification-roadmap", num: "11", label: "Verification & Roadmap" },
];

export const ARCH_BADGES = [
  { key: "Footprint", val: "87 Domains · 226.2k+ URLs", tone: "amber" },
  { key: "Report", val: "190 Pages · 16 Chapters", tone: "blue" },
  { key: "Rigor", val: "4-Track · Scope & Confidence", tone: "green" },
  { key: "Diagnosis", val: "8 Root-Cause Layers", tone: "purple" },
  { key: "Verdict", val: "LIONXE 72/400 · 0/4 Gates", tone: "amber" },
  { key: "Target", val: "1 Domain · ~450 URLs · 0 301s", tone: "green" },
  { key: "Roadmap", val: "6 Dependency-Ordered Phases", tone: "blue" },
  { key: "Hygiene", val: "100% Anonymized Public Spec", tone: "purple" },
];

export const ARCH_OVERVIEW_ROWS = [
  {
    key: "Engagement Class",
    value:
      "Independent 190-page, 16-chapter enterprise forensic SEO, content operations, and organizational systems audit built over 2–3 months",
  },
  {
    key: "Audited Footprint",
    value:
      "Anonymized US-facing carpet & rug cleaning / home services network operating 87 active location microsites and 261 social accounts",
  },
  {
    key: "Core Execution Team",
    value:
      "4-person operational core (2 writers + 2 SEO specialists) trapped inside an asymmetric maintenance load (Load Inversion)",
  },
  {
    key: "URL Multiplication Math",
    value:
      "87 domains × 25 base pages × 104 location swaps = 226,200+ indexed duplicate URLs (including 45,240 identical 6-stage blog clones)",
  },
  {
    key: "Unchecked Expansion Risk",
    value:
      "Planned rollout to ~2,000 location domains projects to 5,200,000+ duplicate URLs, 1,040,000+ blog clones, and 6,000 social accounts",
  },
  {
    key: "Content & AI-Detection Loop",
    value:
      "1,200-word ceilings, 13.7% exact-match keyword saturation (20–28×/article), and paraphraser loops while SERP leaders triggered 83% AI flags",
  },
  {
    key: "Organizational Diagnostics",
    value:
      "5-lens departmental model (Workflow Health, Skill Growth, Output Delivery, Business Return, Budget Efficiency) exposing the Upstream–Downstream Split",
  },
  {
    key: "LIONXE™ 4-Gate Verdict",
    value:
      "72 / 400 total score (0 / 4 gates passed): L = 6/100, IO = 24/100, N = 18/100, XE = 24/100 — directly birthing the LIONXE™ Quality Framework",
  },
  {
    key: "Clean-Slate Target State",
    value:
      "1 national authority domain, ~450 curated URLs (45 base × 10 hubs), 0 blog clones, 3 unified social channels, and zero legacy 301 redirects",
  },
  {
    key: "Confidentiality & Evidence",
    value:
      "Every chapter closes with a mandatory Scope & Confidence disclosure; all private client brands, domains, and staff names are strictly anonymized",
  },
];

export const ARCH_CAPABILITY_TABLES = [
  {
    title: "Part I & II · Technical Infrastructure & URL Multiplication Forensics (Ch 1–3)",
    columns: ["Subsystem", "Observed Mechanism", "Quantified Failure / Risk"],
    rows: [
      [
        "87-Domain Microsite Fleet",
        "87 near-identical US city/metro domains deployed on cloned templates with location-token swapping",
        "Fragments domain authority across 87 weak root hosts while triggering doorway-network spam heuristics",
      ],
      [
        "URL Multiplier Matrix",
        "87 domains × 25 core service/template pages × 104 programmatic location swaps per domain",
        "226,200+ indexed duplicate URLs competing against one another for crawl budget and local intent",
      ],
      [
        "6-Stage Blog Clone Engine",
        "Identical editorial templates syndicated verbatim across the 87-domain network with swapped city tokens",
        "45,240 near-identical blog clones diluting topical authority and exhausting Googlebot crawl allocation",
      ],
      [
        "Unchecked 2,000-Domain Projection",
        "Modeled expansion trajectory if leadership scaled the legacy blueprint to ~2,000 target markets",
        "5,200,000+ duplicate URLs, 1,040,000+ blog clones, and 6,000 orphaned social profiles",
      ],
    ],
  },
  {
    title: "Part II · Content Quality, AI-Detection Theater & Compliance (Ch 4–8)",
    columns: ["Diagnostic Layer", "Legacy Production Behavior", "Root-Cause Consequence"],
    rows: [
      [
        "Keyword Saturation Ceilings",
        "Rigid 1,200-word article templates mandating 30+ exact-match keyword insertions (20–28× per article)",
        "13.7% of total body copy consumed by robotic keyword repetition instead of verifiable service expertise",
      ],
      [
        "AI-Detection Theater Loop",
        "LLM draft → third-party AI detector → aggressive paraphraser banning em dashes, semicolons, and colons",
        "Destroys editorial clarity while top-ranking SERP leaders still triggered 83% AI-detector flags",
      ],
      [
        "Flat Keyword & Link Architecture",
        "720–809-row flat keyword spreadsheets executed with zero pillar-cluster hierarchy or backlink strategy",
        "Zero internal equity flow, orphaned commercial pages, and cannibalized local search intents",
      ],
      [
        "Template, NAP & FTC Hygiene",
        "Live dummy placeholder text on indexed URLs, inconsistent NAP records, and unverified experience claims",
        "Direct trust erosion, local pack suppression, and avoidable FTC substantiation exposure",
      ],
    ],
  },
  {
    title: "Part II · Social Fragmentation & 5-Lens Organizational Model (Ch 9–10)",
    columns: ["System Lens", "Observed Bottleneck", "Structural Diagnosis"],
    rows: [
      [
        "261 Fragmented Social Accounts",
        "87 location domains × 3 social platforms managed without unified brand entity linking",
        "Zero audience compounding, dormant feeds, and broken brand Knowledge Graph signals",
      ],
      [
        "5-Lens Departmental Evaluation",
        "Scored across Workflow Health, Skill Growth, Output Delivery, Business Return, and Budget Efficiency",
        "Proved execution failure was architectural rather than individual staff underperformance",
      ],
      [
        "Upstream–Downstream Split",
        "Upstream leadership mandated domain volume while downstream teams absorbed maintenance fallout",
        "Load Inversion: 4 specialists spent their capacity maintaining 226,200+ decaying duplicate URLs",
      ],
      [
        "Structural Hiring Fallacy",
        "Proposal to hire additional writers/SEOs into the existing 87-site replication loop",
        "Adding headcount accelerates duplicate sprawl unless the underlying single-brand architecture changes first",
      ],
    ],
  },
  {
    title: "Part III · LIONXE™ 4-Gate Verdict & Clean-Slate Authority Blueprint (Ch 11–16)",
    columns: ["Strategic Layer", "Architectural Specification", "Operational Outcome"],
    rows: [
      [
        "LIONXE™ 4-Gate Scoring (Ch 12 & 14)",
        "4 pillars × 100 points: L (6/100), IO (24/100), N (18/100), XE (24/100) = 72/400 (0/4 gates)",
        "Objective pass/fail gate system proving the legacy fleet cannot be patched incrementally",
      ],
      [
        "Single Authority Brand (Ch 13)",
        "1 national domain, ~450 curated URLs (45 base pages × 10 regional hubs), /state/city/service + GeoCoordinates",
        "99.8% URL footprint reduction concentrating crawl budget, internal links, and brand trust",
      ],
      [
        "Zero Legacy 301 Redirect Isolation",
        "Hard quarantine between the new national authority domain and the 87 legacy doorway domains",
        "Prevents historical scaled-content spam signals and manual-action risk from transferring",
      ],
      [
        "5-Stage Insight-Led Content Pipeline",
        "Field research → structured brief → practitioner drafting → factual/compliance QA → post-publish review",
        "Retrains the existing 4-person team ('fixing the water, not replacing the fish') for AI Search durability",
      ],
    ],
  },
];

export const ARCH_GUARDRAILS = [
  {
    id: "G1",
    title: "Mandatory Scope & Confidence Disclosures",
    detail:
      "Every single chapter ends with an explicit Scope & Confidence block separating direct internal observation, published platform documentation, and modeled directional projections.",
  },
  {
    id: "G2",
    title: "Zero Legacy 301 Redirect Isolation",
    detail:
      "The clean-slate national authority domain launches with zero 301 redirects from the 87 legacy doorway domains so historical crawl spam and doorway signals never contaminate the new asset.",
  },
  {
    id: "G3",
    title: "Fix the Water, Not the Fish",
    detail:
      "Organizational remediation retrains and elevates the existing 4-person execution core inside a 5-stage insight pipeline instead of firing staff or hiring more headcount into a broken system.",
  },
  {
    id: "G4",
    title: "LIONXE™ 4-Gate Blocking Thresholds",
    detail:
      "All four pillars (L, IO, N, XE) must pass independently; high page volume or keyword output can never override blocking failures in Long-Term Logic or Non-Negotiable Integrity.",
  },
  {
    id: "G5",
    title: "Elimination of AI-Detection Theater",
    detail:
      "Retires counterproductive third-party AI-detector paraphrasing loops and arbitrary punctuation bans (em dashes, semicolons, colons) in favor of field-verified human subject expertise.",
  },
  {
    id: "G6",
    title: "Unified 3-Account Knowledge Graph",
    detail:
      "Collapses 261 fragmented microsite social accounts into 3 authoritative national brand channels (1 per platform) bound to the primary domain via Schema.org sameAs declarations.",
  },
  {
    id: "G7",
    title: "GeoCoordinates Local Hub Architecture",
    detail:
      "Replaces 87 cloned location domains with structured /state/city/service hubs carrying verified NAP data, GeoCoordinates Schema, local service proof, and clean internal cluster links.",
  },
  {
    id: "G8",
    title: "Strict Client Anonymization & Legal Hygiene",
    detail:
      "All private company identifiers, live domain strings, and internal personnel references are stripped from public portfolio artifacts while preserving 100% of verified mathematical mechanics.",
  },
];

export const ARCH_TECH_STACK_LAYERS = [
  {
    layer: "Forensic Methodology",
    icon: "brain",
    primary: "4-Track Evidence Protocol",
    details:
      "Direct crawl/site forensics, content & SERP sampling, organizational workflow interviews, and modeled 2026 AI Search economics",
  },
  {
    layer: "Technical Crawl Audit",
    icon: "globe",
    primary: "87-Domain URL Multiplier Model",
    details:
      "Quantifies 226,200+ duplicate URLs, 45,240 blog clones, canonical/template overlap, and 5.2M-URL expansion exposure",
  },
  {
    layer: "Diagnostic Governance",
    icon: "shield",
    primary: "LIONXE™ 4-Gate Framework (400 pts)",
    details:
      "Long-Term Logic, Internal Optimization, Non-Negotiable Integrity, and eXceptional Distinction with hard blocking criteria",
  },
  {
    layer: "Organizational Systems",
    icon: "cpu",
    primary: "5-Lens Departmental Matrix",
    details:
      "Workflow Health, Skill Growth, Output Delivery, Business Return, and Budget Efficiency diagnosing Load Inversion",
  },
  {
    layer: "Target Entity Architecture",
    icon: "monitor",
    primary: "Clean-Slate Single Authority Brand",
    details:
      "1 national domain, ~450 curated URLs, /state/city/service hubs, GeoCoordinates + Schema.org sameAs, and zero legacy 301s",
  },
  {
    layer: "Rollout Execution",
    icon: "shield",
    primary: "6-Phase Dependency-Ordered Roadmap",
    details:
      "Freeze → Clean-Slate Moat → Pillar Hubs → 5-Stage Content Pipeline → Social Unification → Measured Legacy Sunsetting",
  },
];

export const ARCH_TECH_MAP = `ENTERPRISE 87-SITE FORENSIC AUDIT — SYSTEMS & METHODOLOGY SPEC
==============================================================
Scope:            Anonymized US Home Services Network (87 Active Domains)
Report Volume:    190 Pages · 16 Chapters · 3 Parts (2–3 Months Research)
Execution Team:   4 Specialists (2 Writers + 2 SEO) under Load Inversion

Legacy State (Diagnosed)
  Domains:        87 near-identical location microsites
  Indexed URLs:   226,200+ (87 × 25 base × 104 location swaps)
  Blog Clones:    45,240 identical 6-stage templated posts
  Social Fleet:   261 fragmented accounts (87 × 3 platforms)
  Copy Density:   1,200-word cap · 13.7% exact-match keyword saturation
  AI Theater:     LLM → Detector → Paraphraser (SERP leaders hit 83% AI flag)
  Expansion Risk: ~2,000 domains → 5,200,000+ URLs · 1,040,000+ clones

LIONXE™ 4-Gate Diagnostic Verdict (Chapter 12 & 14)
  L  (Long-Term Logic):         6 / 100  — FAIL (2 blocking criteria)
  IO (Internal Optimization):  24 / 100  — FAIL (critical execution gaps)
  N  (Non-Negotiable Integrity): 18 / 100 — FAIL (1 blocking criterion)
  XE (eXceptional Distinction): 24 / 100 — FAIL (zero brand moat)
  TOTAL SCORE:                 72 / 400  — 0 / 4 GATES PASSED

Clean-Slate Target Architecture (Chapter 13 & 15–16)
  Domain Model:   1 National Authority Domain + Defensive Brand Moat
  URL Budget:     ~450 curated URLs (45 base pages × 10 regional hubs)
  Blog Clones:    0 (replaced by 5-stage insight-led content pipeline)
  Redirect Rule:  ZERO legacy 301 redirects (hard toxic-signal quarantine)
  Local Schema:   /state/city/service hubs + GeoCoordinates + verified NAP
  Social Graph:   3 unified brand accounts (1/platform) via Schema.org sameAs`;

export const ARCH_REPORT_COVERAGE = [
  { label: "Part II: 8-Layer Diagnosis (Ch 3–10)", value: 50, color: "#f59e0b" },
  { label: "Part III: Strategy, LIONXE & Roadmap (Ch 11–16)", value: 38, color: "#10b981" },
  { label: "Part I: Baseline & 4-Track Rigor (Ch 1–2)", value: 12, color: "#38bdf8" },
];

export const ARCH_DIAGNOSTIC_COVERAGE = [
  { label: "Infrastructure & URL Sprawl", value: 28, color: "#38bdf8" },
  { label: "Content, AI Theater & Compliance", value: 26, color: "#f43f5e" },
  { label: "Org 5-Lens & Social Fragmentation", value: 22, color: "#a78bfa" },
  { label: "LIONXE™ & Clean-Slate Blueprint", value: 24, color: "#10b981" },
];

export const ARCH_EVIDENCE_GATES = [
  {
    name: "Direct Internal Observation",
    required: "Primary",
    scope: "verified-fact",
    purpose:
      "First-hand inventory of 87 domains, URL templates, 720–809-row keyword sheets, live dummy copy, and 4-person workflow mechanics",
  },
  {
    name: "Published Platform Documentation",
    required: "Primary",
    scope: "policy-anchor",
    purpose:
      "Google Search spam policies (scaled content abuse, doorway abuse), Schema.org entity specs, and FTC endorsement/substantiation rules",
  },
  {
    name: "Modeled Directional Projections",
    required: "Labeled",
    scope: "modeled-est",
    purpose:
      "2,000-domain sprawl forecast (5.2M+ URLs), 2026 AI Overview CTR compression scenarios, and clean-slate crawl consolidation math",
  },
  {
    name: "Chapter Scope & Confidence Block",
    required: "Mandatory",
    scope: "ci-gate",
    purpose:
      "Appended to all 16 chapters so executives distinguish hard forensic measurements from strategic projections without ambiguity",
  },
  {
    name: "Public Anonymization Scrub",
    required: "Mandatory",
    scope: "legal-hygiene",
    purpose:
      "Strips all private brand names, domain lists, and staff identities before public case-study or architecture publication",
  },
];

export const ARCH_DIAGNOSTIC_CONTRACTS = [
  {
    group: "Technical SEO",
    channel: "URL Multiplier · Ch 03",
    transport: "87 × 25 × 104",
    purpose: "Proves 226,200+ duplicate URLs and 45,240 6-stage blog clones across the microsite fleet",
  },
  {
    group: "Technical SEO",
    channel: "Expansion Stress Test · Ch 03",
    transport: "~2,000 Domains",
    purpose: "Projects 5,200,000+ URLs, 1,040,000+ clones, and 6,000 social profiles under legacy scaling",
  },
  {
    group: "Content & AI",
    channel: "Keyword Saturation Audit · Ch 04",
    transport: "13.7% Density",
    purpose: "Documents 1,200-word caps with 20–28× exact-match keyword insertions degrading readability",
  },
  {
    group: "Content & AI",
    channel: "AI-Detection Theater · Ch 05",
    transport: "83% SERP Flag",
    purpose: "Exposes paraphraser loops and punctuation bans while top-ranking competitors trigger 83% AI flags",
  },
  {
    group: "Content & AI",
    channel: "Flat SEO & Compliance · Ch 06–08",
    transport: "720–809 Rows",
    purpose: "Audits flat keyword sheets, missing internal links, live dummy text, inconsistent NAP, and FTC gaps",
  },
  {
    group: "Org & Social",
    channel: "Social Fragmentation · Ch 09",
    transport: "261 Accounts",
    purpose: "Maps 87 × 3 orphaned social profiles diluting brand signals and wasting execution cycles",
  },
  {
    group: "Org & Social",
    channel: "5-Lens Org Matrix · Ch 10",
    transport: "4 Staff / 226k URLs",
    purpose: "Diagnoses Upstream–Downstream Split, Load Inversion, and the Structural Hiring Fallacy",
  },
  {
    group: "LIONXE Verdict",
    channel: "4-Gate Scoring Engine · Ch 12 & 14",
    transport: "72 / 400 (0/4)",
    purpose: "Evaluates L (6), IO (24), N (18), XE (24) with hard blocking criteria preventing partial patches",
  },
  {
    group: "Clean-Slate",
    channel: "Single Authority Brand · Ch 13",
    transport: "1 Domain / ~450 URLs",
    purpose: "Specifies 45 base pages × 10 regional hubs, /state/city/service + GeoCoordinates, and 0 legacy 301s",
  },
  {
    group: "Clean-Slate",
    channel: "6-Phase Rollout · Ch 15–16",
    transport: "Dependency-Ordered",
    purpose: "Sequences Freeze → Moat → Hubs → 5-Stage Pipeline → 3 Social Channels → Measured Sunsetting",
  },
];

export const ARCH_FILE_TREE_NODES = [
  {
    name: "enterprise-87-site-forensic-audit/ (190 Pages · 16 Chapters)",
    badge: "Master Dossier",
    children: [
      {
        name: "part-01-baseline-and-rigor/",
        badge: "Ch 01–02",
        children: [
          {
            name: "ch01-enterprise-footprint-and-team-baseline.md",
            note: "87 US domains, 4-person execution core, executive mandate",
          },
          {
            name: "ch02-four-track-methodology-and-confidence-protocol.md",
            note: "Scope & Confidence standard separating facts vs. projections",
          },
        ],
      },
      {
        name: "part-02-eight-layer-root-cause-diagnosis/",
        badge: "Ch 03–10",
        children: [
          {
            name: "ch03-infrastructure-url-multiplication-and-2000-domain-risk.md",
            note: "87 × 25 × 104 = 226,200+ URLs, 45,240 clones, 5.2M projection",
          },
          {
            name: "ch04-content-template-ceilings-and-keyword-saturation.md",
            note: "1,200-word caps, 30+ exact-match insertions, 13.7% copy bloat",
          },
          {
            name: "ch05-ai-detection-theater-and-paraphraser-damage.md",
            note: "Punctuation bans vs. 83% AI-flag rate on top SERP leaders",
          },
          {
            name: "ch06-template-uniformity-and-flat-keyword-sheets.md",
            note: "720–809-row flat sheets, zero pillar-cluster internal links",
          },
          {
            name: "ch07-zero-backlink-strategy-and-authority-dilution.md",
            note: "87 isolated hosts competing with zero off-page compounding",
          },
          {
            name: "ch08-live-dummy-copy-nap-drift-and-ftc-compliance.md",
            note: "Placeholder copy on indexed URLs, NAP & claim substantiation",
          },
          {
            name: "ch09-social-fragmentation-261-accounts.md",
            note: "87 × 3 disconnected profiles starving Knowledge Graph authority",
          },
          {
            name: "ch10-five-lens-organizational-model-and-load-inversion.md",
            note: "Upstream–Downstream Split & Structural Hiring Fallacy",
          },
        ],
      },
      {
        name: "part-03-strategy-lionxe-verdict-and-roadmap/",
        badge: "Ch 11–16",
        children: [
          {
            name: "ch11-2026-ai-search-economics-and-ctr-compression.md",
            note: "AI Overviews, zero-click compression, entity authority moat",
          },
          {
            name: "ch12-lionxe-quality-framework-specification.md",
            note: "Birth of LIONXE™ 4-pillar, 400-point blocking-gate system",
          },
          {
            name: "ch13-clean-slate-single-authority-brand-blueprint.md",
            note: "1 domain, ~450 URLs, GeoCoordinates hubs, zero legacy 301s",
          },
          {
            name: "ch14-legacy-vs-target-lionxe-scorecard.md",
            note: "72/400 (0/4 gates) legacy verdict vs. 4/4 target governance",
          },
          {
            name: "ch15-five-stage-insight-led-content-pipeline.md",
            note: "Retraining the 4-person team ('fixing the water, not the fish')",
          },
          {
            name: "ch16-six-phase-dependency-ordered-roadmap.md",
            note: "Freeze → Moat → Hubs → Pipeline → Social → Sunsetting",
          },
        ],
      },
    ],
  },
];

export const ARCH_PROJECT_TREE = `enterprise-87-site-forensic-audit/ (190 Pages · 16 Chapters · 3 Parts)
├── part-01-baseline-and-rigor/
│   ├── ch01-enterprise-footprint-and-team-baseline.md
│   └── ch02-four-track-methodology-and-confidence-protocol.md
├── part-02-eight-layer-root-cause-diagnosis/
│   ├── ch03-infrastructure-url-multiplication-and-2000-domain-risk.md
│   ├── ch04-content-template-ceilings-and-keyword-saturation.md
│   ├── ch05-ai-detection-theater-and-paraphraser-damage.md
│   ├── ch06-template-uniformity-and-flat-keyword-sheets.md
│   ├── ch07-zero-backlink-strategy-and-authority-dilution.md
│   ├── ch08-live-dummy-copy-nap-drift-and-ftc-compliance.md
│   ├── ch09-social-fragmentation-261-accounts.md
│   └── ch10-five-lens-organizational-model-and-load-inversion.md
└── part-03-strategy-lionxe-verdict-and-roadmap/
    ├── ch11-2026-ai-search-economics-and-ctr-compression.md
    ├── ch12-lionxe-quality-framework-specification.md
    ├── ch13-clean-slate-single-authority-brand-blueprint.md
    ├── ch14-legacy-vs-target-lionxe-scorecard.md
    ├── ch15-five-stage-insight-led-content-pipeline.md
    └── ch16-six-phase-dependency-ordered-roadmap.md`;

export const ARCH_VERIFICATION_CARDS = [
  {
    title: "190-Page / 16-Chapter Audit Parity",
    badge: "3 Parts Verified",
    detail:
      "Every chapter across Parts I–III closes with a standardized Scope & Confidence disclosure separating direct internal evidence, platform docs, and modeled projections.",
  },
  {
    title: "URL Multiplier & Clone Accounting",
    badge: "226,200+ URLs",
    detail:
      "Deterministic formula (87 domains × 25 base pages × 104 location swaps) reconciled against 45,240 6-stage blog clones and the 5.2M-URL expansion stress test.",
  },
  {
    title: "LIONXE™ 4-Gate Scorecard",
    badge: "72 / 400 (0/4)",
    detail:
      "Pillar math verified across L (6/100), IO (24/100), N (18/100), and XE (24/100) with explicit blocking-criterion triggers ruling out incremental patching.",
  },
  {
    title: "Client Anonymization & Legal Hygiene",
    badge: "100% Scrubbed",
    detail:
      "Zero private company identifiers, domain names, or staff details appear in public portfolio specs while preserving complete technical and organizational fidelity.",
  },
];

export const ARCH_ROADMAP = [
  {
    stage: "Phase 01 · Immediate Freeze & Governance",
    status: "Blueprint Ready",
    milestones:
      "Halt new microsite launches, stop AI-paraphraser loops, remove live dummy copy, and enforce FTC/NAP claim hygiene.",
  },
  {
    stage: "Phase 02 · Clean-Slate Domain & Defensive Moat",
    status: "Blueprint Ready",
    milestones:
      "Register primary national authority domain + defensive brand moat with strict zero legacy 301 redirect quarantine.",
  },
  {
    stage: "Phase 03 · Pillar-Cluster & Local Hubs",
    status: "Blueprint Ready",
    milestones:
      "Ship ~450 curated URLs (45 base pages × 10 regional hubs) with /state/city/service routes and GeoCoordinates Schema.",
  },
  {
    stage: "Phase 04 · 5-Stage Insight-Led Content Pipeline",
    status: "Blueprint Ready",
    milestones:
      "Retrain the existing 4-person execution team across field research, briefs, practitioner drafting, factual QA, and post-publish review.",
  },
  {
    stage: "Phase 05 · Social & Knowledge-Graph Unification",
    status: "Blueprint Ready",
    milestones:
      "Consolidate 261 fragmented microsite accounts into 3 authoritative brand channels linked via Schema.org sameAs.",
  },
  {
    stage: "Phase 06 · Measured Legacy Sunsetting",
    status: "Blueprint Ready",
    milestones:
      "Decommission the 87 legacy doorway domains cleanly as organic revenue shifts to the Single Authority Brand.",
  },
  {
    stage: "Architecture Spec · 4-Diagram Gold Standard",
    status: "Completed",
    milestones:
      "All 4 bespoke interactive vector SVG diagrams (Product Map, URL & 8-Layer System, LIONXE™ 4-Gate Pipeline, and 6-Phase Clean-Slate Migration State Machine) live and QA-verified across 11 sections.",
  },
];

export const ARCH_MERMAID_DIAGRAMS = {
  productMap: `flowchart TB
  HUB["ENTERPRISE 87-SITE FORENSIC AUDIT\\n190 Pages · 16 Chapters · 226,200+ URLs"]
  B1["Part I: Baseline & Rigor"]
  B2["URL & Crawl Explosion"]
  B3["Content & AI Theater"]
  B4["Org & Social Collapse"]
  B5["LIONXE™ & Clean-Slate"]

  HUB --> B1
  HUB --> B2
  HUB --> B3
  HUB --> B4
  HUB --> B5

  B1 --> L1A["87 US Location Domains"]
  B1 --> L1B["4-Person Core Team"]
  B1 --> L1C["Scope & Confidence"]
  B1 --> L1D["100% Anonymized"]

  B2 --> L2A["226,200+ Indexed URLs"]
  B2 --> L2B["45,240 Blog Clones"]
  B2 --> L2C["104 Location Swaps"]
  B2 --> L2D["5.2M Expansion Risk"]

  B3 --> L3A["13.7% Keyword Bloat"]
  B3 --> L3B["83% SERP AI-Flag Paradox"]
  B3 --> L3C["809-Row Flat Sheets"]
  B3 --> L3D["Dummy Copy & FTC Gaps"]

  B4 --> L4A["261 Social Accounts"]
  B4 --> L4B["5-Lens Org Model"]
  B4 --> L4C["Load Inversion Split"]
  B4 --> L4D["Hiring Fallacy"]

  B5 --> L5A["72/400 · 0/4 Gates"]
  B5 --> L5B["1 Domain · ~450 URLs"]
  B5 --> L5C["Zero Legacy 301s"]
  B5 --> L5D["6-Phase Roadmap"]`,

  systemArchitecture: `flowchart TB
  subgraph T1["Tier 01 · Audited Legacy Footprint"]
    D1["87 US Location Microsites\\n25 base × 104 city swaps"]
    D2["Template & Paraphraser Loop\\n1,200w cap · 13.7% stuffing"]
    D3["261 Fragmented Socials\\n87 sites × 3 platforms"]
    D4["4-Person Specialist Core\\n2 writers + 2 SEO"]
  end
  subgraph T2["Tier 02 · 8-Layer Forensic Diagnostic Engine"]
    E1["L1–L2 · URL Multiplier\\n226,200+ URLs · 45,240 clones"]
    E2["L3–L4 · Copy & AI Theater\\n83% SERP AI-flag paradox"]
    E3["L5–L6 · Flat SEO & FTC\\n809-row sheets · Dummy copy"]
    E4["L7–L8 · 5-Lens Org Matrix\\nUpstream–Downstream Split"]
  end
  subgraph T3["Tier 03 · Systemic Collapse & Executive Mandate"]
    O1["5.2M+ URL Expansion Cliff\\n~2,000 domains · 1.04M clones"]
    O2["Structural Hiring Fallacy\\nFix the water, not the fish"]
    O3["Clean-Slate Single Authority Brand\\n1 domain · ~450 URLs · 0 301s"]
  end
  D1 --> E1
  D2 --> E2
  D3 --> E3
  D4 --> E4
  E1 --> O1
  E2 --> O1
  E3 --> O2
  E4 --> O2
  E3 --> O3
  E4 --> O3`,

  lionxePipeline: `flowchart LR
  S1["1 · Legacy Inputs\\n226.2k URLs · 13.7% bloat · 4 staff"] --> S2["2 · Gate L (6/100 FAIL)\\nPost-Flood Collapse · 2 blockers"]
  S2 --> S3["3 · Gate IO (24/100 FAIL)\\nWeakest Link · 809-row sheets"]
  S3 --> S4["4 · Gates N (18) & XE (24) FAIL\\nDummy copy · FTC · Zero moat"]
  S4 --> S5["5 · 72/400 Verdict (0/4 Gates)\\nZero legacy 301s · Clean-Slate 4/4"]`,

  migrationState: `stateDiagram-v2
  [*] --> Phase01_Freeze: LIONXE 72/400 (0/4)
  Phase01_Freeze --> Phase02_CleanSlateMoat: Halt Microsites & Scrub FTC
  Phase02_CleanSlateMoat --> Phase03_LocalHubs: 0 Legacy 301 Quarantine
  Phase03_LocalHubs --> Phase04_ContentPipeline: ~450 Hubs + GeoCoordinates
  Phase04_ContentPipeline --> Phase05_SocialGraph: 4 Staff Retrained (5-Stage)
  Phase05_SocialGraph --> Phase06_LegacySunset: 261 -> 3 sameAs Channels
  Phase06_LegacySunset --> [*]: 4/4 LIONXE Authority Brand`,
};
