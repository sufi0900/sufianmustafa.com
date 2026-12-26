// app/projects/lionxe-framework/lionxeData.js
// Single source of truth for the flagship /projects/lionxe-framework deep-dive page

export const LIONXE_R2_BASE =
  "https://assets.sufianmustafa.com/projects/lionxe-framework";

export const LIONXE_ASSETS = {
  logo: {
    src: `${LIONXE_R2_BASE}/lionxe-brand-logo.png`,
    width: 500,
    height: 500,
    alt: "LIONXE Quality Framework official brand mark — geometric blue and white lion crest",
  },
  platformHero: {
    src: `${LIONXE_R2_BASE}/lionxe-platform-hero-overview.webp`,
    width: 1610,
    height: 937,
    alt: "LIONXE web platform interface showing the Four-Gate Standard Test across Long-Term Logic, Internal Optimization, Non-Negotiable Integrity, and Exceptional Distinction",
    caption:
      "The LIONXE™ interactive web prototype (lionxe.com) showcasing the Four-Gate Standard Test and sequential decision evaluation.",
  },
  gate1: {
    src: `${LIONXE_R2_BASE}/lionxe-gate1-long-term-logic.webp?v=2`,
    width: 1248,
    height: 832,
    alt: "Gate 1 Long-Term Logic diagram illustrating The Post-Flood Collapse Rule contrasting temporary volatility against compounding capital",
    caption:
      "Gate 1 — Long-Term Logic (The Post-Flood Collapse Rule): contrasting short-term traffic spikes that collapse against durable compounding equity.",
  },
  gate2: {
    src: `${LIONXE_R2_BASE}/lionxe-gate2-internal-optimization.webp?v=2`,
    width: 1248,
    height: 832,
    alt: "Gate 2 Internal Optimization diagram illustrating The Weakest Link Axiom showing how the lowest internal execution layer caps overall system quality",
    caption:
      "Gate 2 — Internal Optimization (The Weakest Link Axiom): system quality is permanently capped by its weakest neglected internal layer.",
  },
  gate3: {
    src: `${LIONXE_R2_BASE}/lionxe-gate3-non-negotiable-integrity.webp?v=2`,
    width: 1248,
    height: 832,
    alt: "Gate 3 Non-Negotiable Integrity diagram illustrating The Cost-Indifferent Mandate contrasting manufactured metrics against structural transparency",
    caption:
      "Gate 3 — Non-Negotiable Integrity (The Cost-Indifferent Mandate): separating manufactured short-term metrics from transparent, compliant systems.",
  },
  gate4: {
    src: `${LIONXE_R2_BASE}/lionxe-gate4-exceptional-distinction.webp?v=2`,
    width: 1248,
    height: 832,
    alt: "Gate 4 Exceptional Distinction visual metaphor illustrating The Commodity Threshold Law contrasting generic commodity blocks against an engineered distinctive artifact",
    caption:
      "Gate 4 — eXceptional Distinction (The Commodity Threshold Law): standing unmistakably apart from generic, easily replicated commodity output.",
  },
};

export const LIONXE_TOC = [
  { num: "01", id: "snapshot", shortLabel: "Snapshot", title: "Executive Snapshot" },
  { num: "02", id: "origin", shortLabel: "Origin", title: "Born From an 87-Site Audit" },
  { num: "03", id: "four-gates", shortLabel: "4 Gates", title: "4 Gates & Governing Laws" },
  { num: "04", id: "sixteen-criteria", shortLabel: "16 Criteria", title: "16 Criteria & Anchor Scale" },
  { num: "05", id: "epistemology", shortLabel: "Rules", title: "Scoring Rules & Filing Laws" },
  { num: "06", id: "interactive-simulator", shortLabel: "Simulator", title: "Interactive Score Simulator" },
  { num: "07", id: "field-proof", shortLabel: "Validation", title: "Anonymized Field Validation" },
  { num: "08", id: "three-modes", shortLabel: "Modes", title: "3 Modes & 6 Sector Lenses" },
  { num: "09", id: "prototype-architecture", shortLabel: "Web App", title: "Interactive Prototype Stack" },
  { num: "10", id: "horizon-faq", shortLabel: "Next & FAQ", title: "Platform Synergy & FAQs" },
];

export const LIONXE_METRICS = [
  { value: "4 Gates", label: "Sequential Pass/Fail Pillars" },
  { value: "16", label: "Defined Evaluation Criteria" },
  { value: "400 Pts", label: "Discrete Anchor Scoring Scale" },
  { value: "6 Lenses", label: "Cross-Sector Applicability" },
];

export const LIONXE_GATES = [
  {
    code: "L",
    name: "Long-Term Logic",
    law: "The Post-Flood Collapse Rule",
    altitude: "Model & Strategy Altitude Only",
    description:
      "Tests whether an asset is built on durable, compounding value rather than temporary, concentrated, or receding conditions. Any advantage built on a receding flood collapses the moment the water withdraws.",
    assetKey: "gate1",
    criteria: [
      {
        id: "L1",
        name: "Directional Clarity",
        question:
          "Does an articulated multi-year direction exist—proportionate to the entity's natural cycle—that observably filters real decisions?",
      },
      {
        id: "L2",
        name: "Foundational Durability",
        question:
          "Is the entity's model built on a sustainable basis that creates real value—or on concentrated, extractive, or receding conditions?",
      },
      {
        id: "L3",
        name: "Decision Discipline",
        question:
          "Do observable decisions show research, patience, and deliberate acceptance of short-term cost where it purchases durable benefit—calibrated to real constraints?",
      },
      {
        id: "L4",
        name: "Resilience & Forward Risk",
        question:
          "Are the entity's principal shocks and its exposure to obsolescence identified, with proportionate buffers and evidence of renewal?",
      },
    ],
  },
  {
    code: "IO",
    name: "Internal Optimization",
    law: "The Weakest Link Axiom",
    altitude: "Execution Altitude Only",
    description:
      "Evaluates whether every internal layer—technical architecture, content and presentation quality, visibility systems, and ongoing upkeep—is executed without neglected weak links capping the whole.",
    assetKey: "gate2",
    criteria: [
      {
        id: "IO1",
        name: "Technical Foundation & Integrity",
        question:
          "Is the underlying build sound, secure, performant, and functionally intact throughout—not only on its principal surfaces?",
      },
      {
        id: "IO2",
        name: "Output & Presentation Quality",
        question:
          "Is everything the entity produces and presents—in every format and on every surface it controls—substantive, accurate, and made for the audience receiving it?",
      },
      {
        id: "IO3",
        name: "Visibility & Reach Systems",
        question:
          "Are the systems that make the entity findable and reachable by its intended audience implemented competently—and are they producing measurable reach?",
      },
      {
        id: "IO4",
        name: "Operational Completeness & Upkeep",
        question:
          "Is the supporting layer complete across every surface the entity operates, and is the whole actively maintained rather than left to decay?",
      },
    ],
  },
  {
    code: "N",
    name: "Non-Negotiable Integrity",
    law: "The Cost-Indifferent Mandate",
    altitude: "Strategy & Execution",
    description:
      "Enforces verifiable claims, compliance with governing laws and platform policies, clear transparency, and zero deceptive patterns—even when upholding integrity sacrifices immediate short-term revenue.",
    assetKey: "gate3",
    criteria: [
      {
        id: "N1",
        name: "Claim Accuracy",
        question:
          "Can every significant claim the entity makes—quantitative, credential, historical, and social proof—be verified against real evidence?",
      },
      {
        id: "N2",
        name: "Compliance With Governing Rules",
        question:
          "Does the entity comply with the written laws, regulations, and platform policies that govern its arena—even where violation is cheaper or widely practised?",
      },
      {
        id: "N3",
        name: "Transparency",
        question:
          "Can the audience see who it is dealing with, on what terms, and what interests shape what it is being shown?",
      },
      {
        id: "N4",
        name: "Absence of Manipulation",
        question:
          "Is the entity free of patterns engineered to deceive—whether the target is a person or a system, and whether or not a written rule names it?",
      },
    ],
  },
  {
    code: "XE",
    name: "eXceptional Distinction",
    law: "The Commodity Threshold Law",
    altitude: "Strategy & Execution",
    description:
      "Measures whether an asset holds a specific, recognizable, defensible advantage that cannot be trivially replicated by generic competitors or commodity AI generation.",
    assetKey: "gate4",
    criteria: [
      {
        id: "XE1",
        name: "Articulated Distinction",
        question:
          "Does the entity state a specific, defensible difference—or only claims every peer in its category could also make?",
      },
      {
        id: "XE2",
        name: "Recognizable Identity",
        question:
          "Would the entity be recognised by its audience with its name removed—and is there measurable demand for it by name?",
      },
      {
        id: "XE3",
        name: "Distinction in Practice",
        question:
          "Does a verifiable advantage exist that a competitor could not trivially replicate—in access, economics, method, or expertise?",
      },
      {
        id: "XE4",
        name: "Enduring Relevance",
        question:
          "Is the distinction being actively renewed as the environment shifts—or is it a past advantage decaying in place?",
      },
    ],
  },
];

export const LIONXE_ANCHOR_SCALE = [
  {
    score: 0,
    label: "Absent / Contradicted",
    tone: "fail",
    definition:
      "Affirmative evidence shows the standard is violated or absent. Never assigned merely because data is missing. Automatically triggers disqualification.",
  },
  {
    score: 6,
    label: "Minimal (No-Evidence Default)",
    tone: "orange",
    definition:
      "Minimal confirmation found, or no public evidence exists. Under the No-Evidence Rule, an unverified entity defaults to 96/400 (16 × 6) rather than 0/400.",
  },
  {
    score: 12,
    label: "Partial / Inconsistent",
    tone: "slate",
    definition:
      "Standard is met in roughly half of reviewed surfaces or decisions, while weak or absent across the remainder.",
  },
  {
    score: 18,
    label: "Substantial",
    tone: "pass",
    definition:
      "Clearly met across the majority of reviewed surfaces with isolated, documented minor exceptions.",
  },
  {
    score: 25,
    label: "Complete",
    tone: "brand",
    definition:
      "Consistently verified across every factor in the criterion within the applicable review track—sixteen 25s equal LIONXE™ Platinum (400/400).",
  },
];

export const LIONXE_EPISTEMIC_TABS = [
  {
    id: "principles",
    label: "3 Epistemic Principles",
    headline: "Separating Real Entity States From What Public Evidence Can Confirm",
    summary:
      "Most scoring frameworks blur missing data with failure. LIONXE™ builds explicit epistemic boundaries directly into its scoring math.",
    items: [
      {
        title: "Entity States, Not Verification Methods",
        body: "Every anchor describes what the entity's actual condition looks like—whether confirmed via a public crawl, a submitted board memo, or a physical inspection.",
      },
      {
        title: "Track-Dependent Review Scope",
        body: "Independent public assessments evaluate only observable external records; formal certification audits expand scope by incorporating submitted internal documentation.",
      },
      {
        title: "The No-Evidence Rule (6, Never 0, Never Blank)",
        body: "A score of 0 requires affirmative proof of failure or violation. When evidence simply cannot be found, the criterion scores 6 (unconfirmed)—preventing unfair zeros while creating a transparent ceiling.",
      },
    ],
  },
  {
    id: "scoring-rules",
    label: "5 Governing Scoring Rules",
    headline: "Eliminating Gut-Feel Inflation & Single-Metric Bias",
    summary:
      "Five explicit scoring rules govern how observations translate into discrete points across every sector.",
    items: [
      {
        title: "Altitude Rule",
        body: "Pillar L evaluates strictly at model and strategy altitude; Pillar IO strictly at execution altitude; N and XE span both. Fast page speed can never rescue a broken business model in L.",
      },
      {
        title: "Fast-Fail Clause",
        body: "If an entity cannot be evaluated at all—such as a broken site that refuses to load or an unidentifiable operator—the audit terminates immediately at Gate 1.",
      },
      {
        title: "Proportionality Rule",
        body: "Discipline and buffers are measured against real means and natural sector cycles—a well-researched modest build outscores a careless, overfunded project.",
      },
      {
        title: "Composite Scoring Rule",
        body: "Each criterion scores across all of its defined factors rather than its strongest single metric. Strong speed metrics are credited honestly without overriding broken site architecture.",
      },
      {
        title: "Evidence Ceiling Rule",
        body: "Unverifiable factors cap a criterion at the 6-level, and every public assessment discloses that structural ceiling openly.",
      },
    ],
  },
  {
    id: "filing-laws",
    label: "4 Evidence Filing Laws",
    headline: "Preventing Double-Counting and Editorial Bias",
    summary:
      "Four filing laws ensure each piece of evidence is recorded cleanly in one home without emotional cross-talk.",
    items: [
      {
        title: "Law 1 · Domain Purity",
        body: "Each criterion evaluates strictly its own domain with zero 'however, elsewhere' hedging. Genuine strengths are recorded fairly even on failing assets.",
      },
      {
        title: "Law 2 · Violation Homing",
        body: "Every policy breach, false statistic, or manipulative pattern is assessed exclusively in Pillar N—never re-penalized as a compliance violation in L, IO, or XE.",
      },
      {
        title: "Law 3 · The Facet Rule",
        body: "A single real-world defect (such as 100 doorway pages) can have distinct facets across criteria—model fragility in L2, index dilution in IO1, policy breach in N2—each evaluated in its own domain language.",
      },
      {
        title: "Law 4 · Primary Evidence",
        body: "Every piece of evidence has one primary home whose question it answers most directly, preventing any single flaw from being counted twice.",
      },
    ],
  },
];

export const LIONXE_TIERS = [
  { level: "Does Not Pass", range: "0–199", tone: "fail" },
  { level: "Below Threshold", range: "200–299", tone: "slate" },
  { level: "Conditional Pass", range: "300–349", tone: "orange" },
  { level: "LIONXE Certified", range: "350–379", tone: "pass" },
  { level: "LIONXE Gold Certified", range: "380–399", tone: "gold" },
  { level: "LIONXE Platinum", range: "400", tone: "brand" },
];

export const LIONXE_SIMULATOR_PRESETS = [
  {
    id: "doorway-agency",
    label: "72/400 · Doorway Network (Case Study 01)",
    note: "Anonymized multi-site doorway network: fails immediately at Gate 1 (L: 6/100) with multiple zero-score blockers.",
    scores: {
      L1: 6, L2: 0, L3: 0, L4: 0,
      IO1: 6, IO2: 6, IO3: 6, IO4: 6,
      N1: 6, N2: 6, N3: 6, N4: 0,
      XE1: 6, XE2: 6, XE3: 6, XE4: 6,
    },
  },
  {
    id: "fast-thin-site",
    label: "60/400 · High-Speed Thin Site (PageSpeed 91/89)",
    note: "Demonstrates Domain Purity: fast PageSpeed earns Partial (12) in IO1, yet 0% branded search and doorway templates trigger cascade disqualification.",
    scores: {
      L1: 6, L2: 0, L3: 6, L4: 0,
      IO1: 12, IO2: 6, IO3: 6, IO4: 6,
      N1: 0, N2: 0, N3: 6, N4: 0,
      XE1: 6, XE2: 0, XE3: 0, XE4: 6,
    },
  },
  {
    id: "strong-asset",
    label: "362/400 · Compounding Authority Asset",
    note: "Zero blocking failures, strong durability, transparent claims, and genuine category distinction — clears LIONXE Certified threshold.",
    scores: {
      L1: 25, L2: 25, L3: 18, L4: 18,
      IO1: 25, IO2: 25, IO3: 18, IO4: 18,
      N1: 25, N2: 25, N3: 25, N4: 25,
      XE1: 25, XE2: 18, XE3: 25, XE4: 18,
    },
  },
];

export const LIONXE_OPERATING_MODES = [
  {
    num: "Mode 01",
    name: "Audit Mode",
    detail:
      "Applied to existing websites and digital operations to isolate structural root causes, crawl-budget waste, compliance risk, and cascade failure triggers before teams waste budget patching surface symptoms.",
  },
  {
    num: "Mode 02",
    name: "Architect Mode",
    detail:
      "Applied before writing code or publishing content—as demonstrated across DoItWithAI.tools—so topical focus, technical hygiene, white-hat integrity, and real product distinction are engineered in from day one.",
  },
  {
    num: "Mode 03",
    name: "Lens Mode",
    detail:
      "Used as a fast strategic filter for evaluating product roadmaps, content investments, and partnerships by asking one question at a time in strict L → IO → N → XE sequence.",
  },
];

export const LIONXE_SECTORS = [
  {
    name: "Websites & Digital Platforms",
    detail: "Primary audit arena—evaluating topical architecture, crawl health, trust signals, and compounding search equity.",
  },
  {
    name: "Software Tools & SaaS",
    detail: "Scoring products on real user value, reliability, pricing transparency, and defensible utility rather than marketing copy.",
  },
  {
    name: "Businesses & Organizations",
    detail: "Evaluating revenue durability, client/channel concentration, operational completeness, and strategic renewal.",
  },
  {
    name: "Content & Media Channels",
    detail: "Distinguishing authoritative, practitioner-led publishing from high-volume, easily replaced template output.",
  },
  {
    name: "Physical Projects & Infrastructure",
    detail: "Applying the exact same four sequential gates—longevity, internal build quality, code compliance, and craft—to tangible builds.",
  },
  {
    name: "Personal & Strategic Decisions",
    detail: "Using the four-gate sequence as a disciplined personal framework for major career, product, and capital choices.",
  },
];

export const LIONXE_PROTOTYPE_STACK = [
  {
    layer: "Frontend & Interactive Rubric",
    detail:
      "Next.js 14 App Router, React 18, TypeScript, Tailwind CSS, and Framer Motion powering interactive 16-criterion explorers, sector-lens switchers, and live score simulation.",
  },
  {
    layer: "Custom Diagnostic Visualizations",
    detail:
      "25+ bespoke React and Recharts visual components—including gate cascade diagrams, scorecards, multiplication flows, click-window decay charts, and trust-gap infographics.",
  },
  {
    layer: "Content, Caching & PDF Export",
    detail:
      "Sanity CMS 3 schemas, TanStack React Query with IndexedDB offline persistence, Upstash Redis caching, Puppeteer PDF report export, dynamic OG images, and llms-full.txt endpoints.",
  },
];

export const LIONXE_FAQS = [
  {
    q: "What does LIONXE™ stand for and how is it pronounced?",
    a: "LIONXE™ (pronounced lee-ohn-zay) stands for four sequential quality gates: L (Long-Term Logic), IO (Internal Optimization), N (Non-Negotiable Integrity), and XE (eXceptional Distinction).",
  },
  {
    q: "How is LIONXE™ different from standard SEO or website checklists?",
    a: "Standard checklists treat every item as flat points where strong page speed or meta tags can mask a broken strategy. LIONXE™ enforces sequential cascade disqualification: any single 0-score criterion or any pillar under 15/100 immediately disqualifies the asset regardless of polish elsewhere.",
  },
  {
    q: "Why does missing evidence score 6 instead of 0?",
    a: "Under the No-Evidence Rule, a score of 0 requires affirmative evidence of violation or failure. When evidence simply cannot be verified from public sources, the criterion scores 6 (unconfirmed), giving an unverified entity a neutral 96/400 baseline while transparently capping its public score under the Evidence Ceiling Rule.",
  },
  {
    q: "Is LIONXE™ currently operating as a commercial certification body?",
    a: "No—LIONXE™ is intentionally documented and operated today as a proprietary quality blueprint, interactive web prototype, and the active methodology behind my async technical and AI SEO audits. Launching a full public certification body requires specialist domain panels, formal right-of-reply governance, and dedicated institutional infrastructure.",
  },
  {
    q: "How is LIONXE™ used in practice today?",
    a: "It runs in Architect Mode across DoItWithAI.tools, powers my async technical and AI SEO diagnostic audits for clients, and directly informs the epistemic scoring philosophy behind the upcoming Content Authority & Proof OS evolution.",
  },
];
