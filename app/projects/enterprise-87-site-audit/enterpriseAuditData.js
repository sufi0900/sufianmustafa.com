// app/projects/enterprise-87-site-audit/enterpriseAuditData.js
// Single source of truth for the flagship /projects/enterprise-87-site-audit deep-dive page

export const AUDIT_R2_BASE =
  "https://assets.sufianmustafa.com/projects/enterprise-87-site-audit";

export const AUDIT_ASSETS = {
  logo: {
    src: "/images/projects/logos/enterprise-audit-logo.svg",
    width: 128,
    height: 128,
    alt: "87-Site Enterprise SEO Audit emblem — fragmented nodes converging into a golden authority core",
  },
  heroArchitecture: {
    src: `${AUDIT_R2_BASE}/enterprise-audit-hero-architecture.webp?v=3`,
    width: 1344,
    height: 756,
    alt: "Side-by-side comparison of the audited 87-site doorway network (226,200+ URLs, 72/400 LIONXE score) versus a clean-slate single authority brand",
    caption:
      "Audited state (0/4 LIONXE™ gates, 72/400) contrasted against the clean-slate Single Authority Brand target architecture.",
  },
  urlMultiplication: {
    src: `${AUDIT_R2_BASE}/enterprise-audit-url-multiplication.webp?v=2`,
    width: 1248,
    height: 832,
    alt: "Programmatic URL multiplication model showing 87 microsites times 25 base pages times 104 location swaps equaling 226,200+ indexed URLs and projecting to 5.2M+ URLs",
    caption:
      "The programmatic URL explosion curve: how 25 base templates across 87 domains multiply into 226,200+ duplicate URLs (and 5.2M+ if left unchecked).",
  },
  orgHeatMatrix: {
    src: `${AUDIT_R2_BASE}/enterprise-audit-org-heat-matrix.webp?v=2`,
    width: 1248,
    height: 832,
    alt: "Five-lens organizational systems heat matrix diagnosing Upstream-Downstream Split, Load Inversion, and the Structural Hiring Fallacy across Content, SEO, Social, and Executive Strategy",
    caption:
      "Chapter 10 five-lens organizational model illustrating why adding headcount to a doorway architecture accelerates waste instead of authority.",
  },
  sixPhaseRoadmap: {
    src: `${AUDIT_R2_BASE}/enterprise-audit-6-phase-roadmap.webp?v=3`,
    width: 1248,
    height: 832,
    alt: "Six-phase dependency-ordered consolidation roadmap transitioning existing teams from 87 microsites to a clean-slate authority domain without toxic 301 redirect chains",
    caption:
      "Chapter 15 dependency-ordered roadmap: redirecting existing departments into a clean-slate authority brand without toxic 301 redirects or layoffs.",
  },
};

export const AUDIT_TOC = [
  { num: "01", id: "snapshot", shortLabel: "Snapshot", title: "Executive Snapshot" },
  { num: "02", id: "methodology", shortLabel: "Methodology", title: "16-Chapter Structure & Rigor" },
  { num: "03", id: "url-multiplication", shortLabel: "226K URLs", title: "The 87-Site URL Multiplier" },
  { num: "04", id: "content-theater", shortLabel: "Content", title: "Stuffing & AI-Detection Theater" },
  { num: "05", id: "flat-seo-social", shortLabel: "SEO & Social", title: "Flat SEO & 261 Social Accounts" },
  { num: "06", id: "org-systems", shortLabel: "Org Model", title: "5-Lens Organizational Diagnosis" },
  { num: "07", id: "lionxe-verdict", shortLabel: "Verdict", title: "LIONXE™ 0/4 vs. 4/4 Verdict" },
  { num: "08", id: "clean-slate", shortLabel: "Clean Slate", title: "Why Zero Legacy 301 Redirects" },
  { num: "09", id: "six-phase-roadmap", shortLabel: "Roadmap", title: "6-Phase Consolidation Roadmap" },
  { num: "10", id: "lessons-faq", shortLabel: "Impact & FAQ", title: "Impact & FAQs" },
];

export const AUDIT_METRICS = [
  { value: "87 Sites", label: "Duplicated Domains Audited" },
  { value: "226,200+", label: "Indexed Duplicate URLs" },
  { value: "190 Pages", label: "16 Chapters Across 3 Parts" },
  { value: "261", label: "Fragmented Social Accounts" },
];

export const AUDIT_REPORT_PARTS = [
  {
    id: "part-1",
    label: "Part I · Baseline & Rigor (Ch 1–2)",
    headline: "Enterprise Baseline, 4-Track Methodology & Epistemic Safeguards",
    summary:
      "Established strict evidence boundaries before diagnosing a single page so executive readers could distinguish direct observation from directional projections.",
    chapters: [
      {
        num: "Ch 01",
        title: "Enterprise Footprint & Operating Context",
        detail:
          "Mapped the full US-facing carpet and rug cleaning network operated remotely across 87 active location domains and documented the four-person core execution team (two writers, two SEO specialists).",
      },
      {
        num: "Ch 02",
        title: "4-Track Methodology & Scope-and-Confidence Protocol",
        detail:
          "Instituted a mandatory Scope and Confidence disclosure at the end of every chapter separating direct internal observation, published platform documentation, and modeled risk projections.",
      },
    ],
  },
  {
    id: "part-2",
    label: "Part II · 8-Layer Diagnosis (Ch 3–10)",
    headline: "Connecting Technical, Content, Social & Organizational Symptoms to One Root Cause",
    summary:
      "Rather than listing isolated SEO errors, Part II traced eight operational layers back to a single upstream architectural choice: multi-domain doorway expansion.",
    chapters: [
      {
        num: "Ch 03",
        title: "Infrastructure & Programmatic URL Explosion",
        detail:
          "Quantified the 87 × 25 × 104 = 226,200 URL multiplier—including 45,240 identical 6-stage blog clones—and modeled the projected 5.2M+ URL sprawl if expansion reached ~2,000 domains.",
      },
      {
        num: "Ch 04–05",
        title: "Content Quality Ceilings & AI-Detection Theater",
        detail:
          "Documented rigid 1,200-word ceilings, 30+ exact-match keyword repetitions consuming 13.7% of total word count, and counterproductive LLM → paraphraser loops banning standard punctuation.",
      },
      {
        num: "Ch 06–08",
        title: "Template Uniformity, Flat SEO Sheets & Compliance Exposure",
        detail:
          "Audited 720–809-row flat keyword spreadsheets with zero pillar-cluster linking, live placeholder text on published URLs, inconsistent NAP records, and unverified promotional claims.",
      },
      {
        num: "Ch 09–10",
        title: "261 Social Accounts & 5-Lens Organizational Systems Model",
        detail:
          "Exposed 261 unmanaged social profiles (87 × 3 platforms) and diagnosed the Upstream–Downstream Split, Load Inversion, and the Structural Hiring Fallacy across all four operating functions.",
      },
    ],
  },
  {
    id: "part-3",
    label: "Part III · Strategy & Roadmap (Ch 11–16)",
    headline: "2026 AI Search Economics, LIONXE™ Verdict & 6-Phase Consolidation",
    summary:
      "Translated forensic findings into a clean-slate brand architecture and a dependency-ordered execution plan built around retraining existing staff.",
    chapters: [
      {
        num: "Ch 11",
        title: "2026 AI Search & Zero-Click Economics",
        detail:
          "Benchmarked AI Overviews, CTR compression, and shrinking click windows to demonstrate why thin city-swap pages lose both organic clicks and AI citations simultaneously.",
      },
      {
        num: "Ch 12",
        title: "Introducing the LIONXE™ 4-Gate Diagnostic Standard",
        detail:
          "Formalized the four sequential pass/fail gates—Long-Term Logic, Internal Optimization, Non-Negotiable Integrity, and eXceptional Distinction—scoring the network at 72/400 (0/4 gates).",
      },
      {
        num: "Ch 13–14",
        title: "Clean-Slate Single Authority Brand & 0/4 vs. 4/4 Verdict",
        detail:
          "Designed a clean-slate national brand without toxic 301 redirects from doorway domains, defensive domain moats, pillar-cluster hierarchy, and a 5-stage insight-led content pipeline.",
      },
      {
        num: "Ch 15–16",
        title: "6-Phase Dependency Roadmap & Executive Transition",
        detail:
          "Sequenced six dependency-ordered phases redirecting existing writers, SEOs, and social operators into compounding authority work while protecting near-term lead flow.",
      },
    ],
  },
];

export const AUDIT_SCALE_SCENARIOS = [
  {
    id: "current-87",
    label: "Audited State · 87 Domains",
    domains: 87,
    basePages: 25,
    locationSwaps: 104,
    totalUrls: "226,200+",
    blogClones: "45,240",
    socialAccounts: "261",
    riskLevel: "CRITICAL · 72/400 (0/4 Gates)",
    tone: "fail",
    note: "Four full-time staff (2 writers, 2 SEOs) maintaining 226,200+ near-duplicate URLs and 261 social profiles—guaranteeing load inversion and self-cannibalization.",
  },
  {
    id: "projected-2000",
    label: "Unchecked Plan · ~2,000 Domains",
    domains: 2000,
    basePages: 25,
    locationSwaps: 104,
    totalUrls: "5,200,000+",
    blogClones: "1,040,000+",
    socialAccounts: "6,000",
    riskLevel: "CATASTROPHIC · Manual Penalty Exposure",
    tone: "fail",
    note: "Continuing the planned microsite expansion scales doorway templates past 5.2 million URLs—amplifying shared footprints and domain renewal burn without building brand equity.",
  },
  {
    id: "target-single",
    label: "Target State · 1 Authority Brand",
    domains: 1,
    basePages: 45,
    locationSwaps: 10,
    totalUrls: "~450",
    blogClones: "0",
    socialAccounts: "3 (1 / platform)",
    riskLevel: "DURABLE · 4/4 LIONXE™ Architecture",
    tone: "pass",
    note: "A clean-slate national domain with curated /state/city/service hubs, zero cloned blog templates, consolidated social channels, and 100% of team effort compounding into one asset.",
  },
];

export const AUDIT_CONTENT_FAILURES = [
  {
    title: "13.7% Keyword Consumption",
    detail:
      "Strict 1,200-word ceilings paired with 30+ exact-match keyword repetitions (20–28× per article against natural baselines) consumed 13.7% of total copy with unnatural phrasing.",
  },
  {
    title: "AI-Detection Theater",
    detail:
      "Writers drafted with LLMs, ran outputs through third-party AI detectors and paraphrasers, and banned standard punctuation (em dashes, semicolons, colons)—degrading clarity while top-ranking SERP leaders still triggered 83% AI flags.",
  },
  {
    title: "45,240 Identical Blog Clones",
    detail:
      "Six-stage blog templates were replicated across 87 domains with only geographic tokens swapped, creating massive index bloat with zero original information gain.",
  },
  {
    title: "Compliance & Placeholder Leaks",
    detail:
      "Live published URLs contained unresolved dummy placeholder text, unverified experience counters, and restricted promotional phrasing lacking a centralized compliance checklist.",
  },
];

export const AUDIT_ORG_LENSES = [
  {
    lens: "Workflow Health",
    finding:
      "Fragmented across 87 CMS instances and flat 720–809-row spreadsheets with no pre-publish QA gate, causing repeated manual rework loops.",
  },
  {
    lens: "Skill Growth",
    finding:
      "Stalled—talented writers and SEO specialists spent their weeks fighting paraphrasers and swapping city names instead of developing research, UX, or technical SEO mastery.",
  },
  {
    lens: "Output Delivery",
    finding:
      "High raw page volume (226,200+ URLs) paired with low net editorial quality—classic activity mistaken for compounding progress.",
  },
  {
    lens: "Business Return",
    finding:
      "Fragile lead flow entirely dependent on algorithmic tolerance for doorway networks, with zero branded search moat or repeat-audience equity.",
  },
  {
    lens: "Budget Efficiency",
    finding:
      "Capital leaked across 87 domain renewals, hosting overhead, and repetitive maintenance hours that produced diminishing marginal visibility.",
  },
];

export const AUDIT_LIONXE_PILLARS = [
  {
    code: "L",
    name: "Long-Term Logic",
    score: 6,
    law: "The Post-Flood Collapse Rule",
    verdict: "FAIL · 2 Blocking Criteria",
    evidence:
      "Core strategy depended on hundreds of location-swapped doorway microsites with zero documented 5–10 year vision and no contingency plan for core or manual spam actions.",
  },
  {
    code: "IO",
    name: "Internal Optimization",
    score: 24,
    law: "The Weakest Link Axiom",
    verdict: "FAIL · Critical Execution Gaps",
    evidence:
      "Live placeholder text on published URLs, 20–28× keyword stuffing, inconsistent NAP records across overlapping areas, and 4 people stretched across 226,200+ URLs.",
  },
  {
    code: "N",
    name: "Non-Negotiable Integrity",
    score: 18,
    law: "The Cost-Indifferent Mandate",
    verdict: "FAIL · 1 Blocking Criterion",
    evidence:
      "Multi-domain SERP duplication engineered to appear as unrelated local businesses, paired with unverified customer-count claims and missing FTC compliance rules.",
  },
  {
    code: "XE",
    name: "eXceptional Distinction",
    score: 24,
    law: "The Commodity Threshold Law",
    verdict: "FAIL · Zero Brand Moat",
    evidence:
      "Identical templates across 87 domains with generic claims any competitor could copy overnight—leaving zero recognizable brand identity or defensible edge.",
  },
];

export const AUDIT_ROADMAP_PHASES = [
  {
    phase: "Phase 01",
    title: "Immediate Freeze & Single Governance Standard",
    goal: "Stop multiplying structural debt on day one.",
    actions: [
      "Halt all new microsite launches and city-swap template deployments immediately.",
      "Retire AI-detection paraphraser loops and punctuation bans in favor of reader clarity.",
      "Publish a one-page compliance, legal-term, NAP, and pre-publish QA standard.",
    ],
  },
  {
    phase: "Phase 02",
    title: "Clean-Slate Authority Domain & Defensive Moat",
    goal: "Establish an uncontaminated long-term brand asset.",
    actions: [
      "Launch a single authoritative national brand domain with zero 301 redirects from legacy doorway sites so historical spam signals never transfer.",
      "Register defensive brand variations and lock canonical Organization + LocalBusiness identity.",
    ],
  },
  {
    phase: "Phase 03",
    title: "Pillar-Cluster & Local Hub Architecture",
    goal: "Capture national and local search intent cleanly under one roof.",
    actions: [
      "Build hierarchical /state/city/service hubs backed by real service documentation, GeoCoordinates Schema, and intentional internal link graphs.",
      "Replace flat 800-row keyword sheets with topic clusters mapped to real buyer intent.",
    ],
  },
  {
    phase: "Phase 04",
    title: "5-Stage Insight-Led Content Pipeline",
    goal: "Retrain existing writers—fixing the water, not replacing the fish.",
    actions: [
      "Redirect the existing content and SEO team into a 5-stage workflow: field research, structured brief, practitioner drafting, factual/compliance QA, and post-publish performance review.",
    ],
  },
  {
    phase: "Phase 05",
    title: "Social & Knowledge-Graph Unification",
    goal: "Eliminate 261 dead or fragmented profiles.",
    actions: [
      "Consolidate social effort into one verified corporate account per major platform, connected explicitly via Schema.org sameAs arrays.",
    ],
  },
  {
    phase: "Phase 06",
    title: "Measured Legacy Sunsetting",
    goal: "Protect operating cash flow during the transition.",
    actions: [
      "Monitor organic rankings, branded search demand, and AI citations on the clean-slate domain, retiring legacy microsites methodically as authority compounds.",
    ],
  },
];

export const AUDIT_FAQS = [
  {
    q: "Why did the roadmap recommend a clean-slate domain instead of 301-redirecting all 87 sites?",
    a: "Mass 301-redirecting 226,200+ doorway and near-duplicate URLs into a new flagship domain risks transferring negative historical quality signals, doorway-network footprints, and index bloat straight into the clean asset. Building a clean-slate brand lets the new domain earn trust purely on high-craft architecture while legacy sites are sunset safely.",
  },
  {
    q: "Why is the audited company anonymized in this portfolio deep dive?",
    a: "Professional confidentiality and legal hygiene. The diagnostic patterns—doorway networks, AI-detection theater, load inversion, and 261 fragmented social profiles—are widespread across multi-location home services agencies. Publishing the structural methodology and anonymized metrics demonstrates enterprise rigor without exposing private client identities.",
  },
  {
    q: "How did this audit directly lead to the LIONXE™ Quality Framework?",
    a: "While writing the 190-page diagnostic report, I realized every technical, content, social, and organizational failure mapped cleanly to four sequential questions: Long-Term Logic, Internal Optimization, Non-Negotiable Integrity, and eXceptional Distinction. Chapter 12 formalized those four gates into LIONXE™.",
  },
  {
    q: "Did the 6-phase consolidation plan require laying off the existing SEO and content team?",
    a: "No—the opposite. Chapter 10's 5-lens organizational model proved the team wasn't failing; the upstream operating model was trapping four people inside 226,200 URLs of low-value maintenance. The roadmap kept and retrained the existing staff on a 5-stage insight-led workflow.",
  },
  {
    q: "Can I commission a similar root-cause diagnostic for my website or multi-domain portfolio?",
    a: "Yes. I deliver async LIONXE™ technical and AI SEO diagnostics for SaaS products, multi-location brands, and content-heavy sites—complete with root-cause evidence, prioritized 90-day fix roadmaps, and Loom walkthroughs.",
  },
];
