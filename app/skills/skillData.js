// app/skills/skillData.js
import { Layers, Search, Globe, PenTool, Cpu } from "lucide-react";

export const ACCENT = "#E3B341";

export const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const sk = (name, tier, detail, tags) => ({
  id: slug(name),
  name,
  tier,
  detail,
  tags,
});

/* ═══ SKILL EVIDENCE — GROUNDED IN REAL SHIPPED PROJECTS ═══ */
export const SKILL_EVIDENCE = {
  // APEX CROWN
  "ai-seo-systems-building": {
    overview:
      "AI SEO & Systems Building is my core operating discipline: learning deeply from first principles and shipping real software, search architectures, and AI systems that solve concrete problems. Instead of treating SEO, full-stack engineering, AI workflows, and content as disconnected silos, I design them to reinforce one another.",
    whyMatters:
      "Most websites leak organic growth because engineers ignore search architecture and marketers cannot touch the codebase. Combining technical SEO, full-stack product engineering, and applied AI eliminates that gap.",
    howApplied:
      "I anchor product architecture in clean crawlability, structured data, fast edge delivery, and honest research—whether building a commercial AI SEO SaaS, a local-first AI agent, or an enterprise diagnostic report.",
    evidence: (
      <span>
        Proven through solo-building{" "}
        <a href="https://doitwithai.tools" target="_blank" rel="noopener noreferrer">
          DoItWithAI.tools
        </a>{" "}
        (100+ free SEO tools and AI Content Writer Studio), shipping{" "}
        <a href="/projects/pc-voice-agent">PC Voice Agent (v5.13.0)</a>, and publishing the 190-page{" "}
        <a href="/projects/enterprise-87-site-audit">87-Site Enterprise SEO Audit</a>.
      </span>
    ),
    related: [
      "Technical SEO & Crawl Architecture",
      "Next.js, React & TypeScript",
      "Autonomous AI Agents & Voice Systems",
    ],
    tech: ["Next.js", "AI SEO", "Applied AI Systems", "LIONXE™ Standard"],
    philosophy:
      "Learn deeply, build real systems, and let shipped work—not inflated titles—do the talking.",
  },

  // GROUP 1: AI SEARCH & TECHNICAL SEO
  "technical-seo-crawl-architecture": {
    overview:
      "Engineering site mechanics so search engine crawlers discover, render, and index every important page cleanly without redirect loops, duplicate URL traps, or server bottlenecks.",
    whyMatters:
      "Even strong content fails to rank when crawl budget is wasted on broken routes, bloated client-side bundles, or unindexed dynamic paths.",
    howApplied:
      "I build clean XML sitemaps, canonical rules, server-side redirects, SSR/ISR rendering pipelines, and Core Web Vitals optimizations directly in code.",
    evidence: (
      <span>
        Implemented across{" "}
        <a href="https://doitwithai.tools" target="_blank" rel="noopener noreferrer">
          DoItWithAI.tools
        </a>{" "}
        and{" "}
        <a href="https://sufianmustafa.com" target="_blank" rel="noopener noreferrer">
          sufianmustafa.com
        </a>
        , and audited at scale across 226,200+ URLs in the{" "}
        <a href="/projects/enterprise-87-site-audit">87-Site Enterprise SEO Audit</a>.
      </span>
    ),
    related: [
      "On-Page SEO & JSON-LD Entity Graphs",
      "Backend, Databases & Edge Caching",
    ],
    tech: ["XML Sitemaps", "Canonical Strategy", "Core Web Vitals", "SSR / ISR"],
  },
  "ai-search-visibility-aeo-geo": {
    overview:
      "Optimizing web pages and entity profiles so content is accurately parsed, surfaced, and cited inside Google AI Overviews, ChatGPT, Perplexity, and answer engines alongside traditional SERPs.",
    whyMatters:
      "Search is shifting rapidly toward synthesized AI answers. Brands that rely on vague filler disappear from AI citations even when they hold legacy rankings.",
    howApplied:
      "I structure pages with answer-first sections, explicit entity relationships, verifiable facts, clean semantic markup, and machine-readable JSON-LD graphs.",
    evidence: (
      <span>
        Built into the editorial scoring and content architecture of{" "}
        <a href="https://doitwithai.tools" target="_blank" rel="noopener noreferrer">
          DoItWithAI.tools
        </a>{" "}
        and the entity schema layer of{" "}
        <a href="https://sufianmustafa.com" target="_blank" rel="noopener noreferrer">
          sufianmustafa.com
        </a>
        .
      </span>
    ),
    related: [
      "On-Page SEO & JSON-LD Entity Graphs",
      "Human + AI Search Copy Architecture",
    ],
    tech: ["AEO", "GEO", "Google AI Overviews", "Entity Citations"],
  },
  "on-page-seo-json-ld-entity-graphs": {
    overview:
      "Unifying clean on-page hierarchy—headings, internal links, metadata, and rich JSON-LD structured data—into a coherent knowledge graph for both search engines and readers.",
    whyMatters:
      "Structured data removes ambiguity about who built a product, what a page covers, and how pages relate to each other across a domain.",
    howApplied:
      "I hand-craft multi-schema JSON-LD graphs (Person, ProfilePage, SoftwareApplication, CreativeWork, FAQPage, BreadcrumbList, ItemList) and intentional internal link paths.",
    evidence: (
      <span>
        Deployed across 7+ schema types on{" "}
        <a href="https://doitwithai.tools" target="_blank" rel="noopener noreferrer">
          DoItWithAI.tools
        </a>{" "}
        and across every project and profile route on{" "}
        <a href="/projects">sufianmustafa.com/projects</a>.
      </span>
    ),
    related: [
      "Technical SEO & Crawl Architecture",
      "Topical Mapping & Intent Architecture",
    ],
    tech: ["JSON-LD", "Schema.org", "Internal Linking", "Metadata Architecture"],
  },
  "topical-mapping-intent-architecture": {
    overview:
      "Planning site taxonomy, pillar pages, and supporting clusters around real user search intent so pages build cumulative topical authority instead of competing with one another.",
    whyMatters:
      "Publishing disconnected posts creates keyword cannibalization and thin-content drag. Clear topical boundaries make every new page strengthen the whole domain.",
    howApplied:
      "I map search landscapes by intent tier, define parent pillars and sub-clusters, and assign strict URL and linking rules before writing or building.",
    evidence: (
      <span>
        Used to organize 100+ free SEO tools, guides, and prompt libraries on{" "}
        <a href="https://doitwithai.tools" target="_blank" rel="noopener noreferrer">
          DoItWithAI.tools
        </a>{" "}
        and diagnose doorway-page cannibalization in the{" "}
        <a href="/projects/enterprise-87-site-audit">87-Site Enterprise Audit</a>.
      </span>
    ),
    related: [
      "Long-Form SEO & Authority Writing",
      "Enterprise SEO & Network Auditing",
    ],
    tech: ["Pillar-Cluster Topology", "Search Intent Mapping", "Cannibalization Audits"],
  },

  // GROUP 2: FULL-STACK AI SAAS ENGINEERING
  "next-js-react-typescript": {
    overview:
      "Building production full-stack web applications and SaaS tools with Next.js App Router, React, and TypeScript—balancing fast server rendering with rich interactive client workspaces.",
    whyMatters:
      "Modern AI SEO products require both instant, crawlable public pages and complex client-side editors, analyzers, and dashboards.",
    howApplied:
      "I architect modular App Router layouts, Server Components, API routes, credit-metered workflows, and reusable React/TypeScript UI modules.",
    evidence: (
      <span>
        Powers{" "}
        <a href="/projects/doitwithai-tools">DoItWithAI.tools &amp; AI Content Studio</a>,{" "}
        <a href="/projects/bizoveya">Bizoveya</a> (Next.js 15 monorepo), and{" "}
        <a href="https://sufianmustafa.com" target="_blank" rel="noopener noreferrer">
          sufianmustafa.com
        </a>
        .
      </span>
    ),
    related: [
      "Backend, Databases & Edge Caching",
      "Editorial UI/UX & Interactive Interfaces",
    ],
    tech: ["Next.js App Router", "React", "TypeScript", "Tailwind CSS"],
  },
  "backend-databases-edge-caching": {
    overview:
      "Designing resilient backend APIs, relational/CMS data layers, and multi-tier caching so high-traffic tools and content platforms stay fast and protected from database overload.",
    whyMatters:
      "Unprotected database queries slow down pages and break under traffic spikes. Layered caching keeps response times low while keeping infrastructure costs lean.",
    howApplied:
      "I combine client-side SWR caching, server-side Upstash Redis caching, and Cloudflare Workers/CDN edge delivery alongside Supabase, PostgreSQL, and Sanity CMS.",
    evidence: (
      <span>
        Engineered as a 3-tier caching stack on{" "}
        <a href="/projects/doitwithai-tools">DoItWithAI.tools</a> (Cloudflare Workers + Upstash Redis + Supabase/Sanity) with live Creem billing integration.
      </span>
    ),
    related: [
      "Next.js, React & TypeScript",
      "Technical SEO & Crawl Architecture",
    ],
    tech: ["Cloudflare Workers", "Upstash Redis", "Supabase", "Sanity CMS", "Node.js"],
  },
  "ai-augmented-product-engineering": {
    overview:
      "Using structured AI engineering workflows—layered context prompts, verification-first debugging, and manual architectural review—to ship full-stack products solo at team speed.",
    whyMatters:
      "AI coding tools produce brittle code without architectural direction. Grounding AI workflows in manual fundamentals lets a solo builder ship complex, maintainable systems.",
    howApplied:
      "I define data contracts, file boundaries, and edge cases up front, guide AI implementation step by step, and verify every build against real logs and production constraints.",
    evidence: (
      <span>
        Enabled solo delivery of 100+ tools and Studio workbenches on{" "}
        <a href="/projects/doitwithai-tools">DoItWithAI.tools</a>,{" "}
        <a href="/projects/pc-voice-agent">PC Voice Agent</a>, and{" "}
        <a href="/projects/personal-pc-control-system">Personal PC Control System</a>.
      </span>
    ),
    related: [
      "Prompt Engineering & LLM Orchestration",
      "Manual Web Development Foundation",
    ],
    tech: ["Verification-First Debugging", "Context Architecture", "Solo SaaS Velocity"],
  },
  "editorial-ui-ux-interactive-interfaces": {
    overview:
      "Crafting clean, scannable dark and light interfaces with clear visual hierarchy, responsive precision, zero layout shift, and purposeful micro-interactions.",
    whyMatters:
      "Users judge technical credibility within seconds. Cluttered layouts, jumpy transitions, and generic templates undermine trust in otherwise strong engineering.",
    howApplied:
      "I build custom CSS systems and Tailwind components with uniform borders, calibrated typography, smooth GPU-accelerated transitions, and prefers-reduced-motion accessibility.",
    evidence: (
      <span>
        Demonstrated in the interactive tablet hero, 14-chapter About book, and Aspen Leaf Skill Tree on{" "}
        <a href="https://sufianmustafa.com" target="_blank" rel="noopener noreferrer">
          sufianmustafa.com
        </a>{" "}
        as well as the Studio workspace on{" "}
        <a href="/projects/doitwithai-tools">DoItWithAI.tools</a>.
      </span>
    ),
    related: [
      "Next.js, React & TypeScript",
      "AI-Assisted Visual & Media Workflows",
    ],
    tech: ["Design Systems", "Responsive CSS", "Micro-Interactions", "CLS Zero"],
  },

  // GROUP 3: AI AGENTS, CHATBOTS & APPLIED SYSTEMS
  "autonomous-ai-agents-voice-systems": {
    overview:
      "Architecting local-first, voice-driven autonomous desktop agents capable of multi-step reasoning, tool execution, OS interaction, and real-time voice I/O.",
    whyMatters:
      "Moving beyond simple chat wrappers requires solving latency, local state persistence, tool safety, voice pipelines, and cross-process reliability.",
    howApplied:
      "I combine Electron desktop interfaces with Python agent runtimes, local/cloud LLM routing, speech pipelines, and modular tool executors.",
    evidence: (
      <span>
        Core engineering behind{" "}
        <a href="/projects/pc-voice-agent">PC Voice Agent (v5.13.0)</a>—my flagship local-first Windows Electron + Python Agent OS—and{" "}
        <a href="/projects/voxfolio-3d">Voxfolio 3D</a> (AssemblyAI Voice Agent Hackathon).
      </span>
    ),
    related: [
      "Prompt Engineering & LLM Orchestration",
      "Personal Systems & Cross-Device Automation",
    ],
    tech: ["Electron", "Python", "Voice Pipelines", "Tool-Calling Agents"],
  },
  "prompt-engineering-llm-orchestration": {
    overview:
      "Designing multi-step prompt architectures, system instructions, structured JSON output contracts, and quality-scoring pipelines that keep LLM outputs reliable at scale.",
    whyMatters:
      "One-shot prompts produce inconsistent, generic output. Production AI software requires deterministic schemas, role separation, and verification loops.",
    howApplied:
      "I build layered prompt chains with strict editorial constraints, brand-voice controls, fallback logic, and multi-model routing tailored to each task.",
    evidence: (
      <span>
        Powers the Content Writer Studio, editorial scoring workflows, and 950+ curated prompts on{" "}
        <a href="/projects/doitwithai-tools">DoItWithAI.tools</a>, plus the reasoning loops inside{" "}
        <a href="/projects/pc-voice-agent">PC Voice Agent</a>.
      </span>
    ),
    related: [
      "Autonomous AI Agents & Voice Systems",
      "AI-Augmented Product Engineering",
    ],
    tech: ["Structured Prompts", "Multi-Step Pipelines", "LLM Routing", "Output Guardrails"],
  },
  "custom-ai-chatbots-mcp-integrations": {
    overview:
      "Building domain-specific AI chatbots, agent governance interfaces, and Model Context Protocol (MCP) servers that connect LLMs cleanly to real business tools and data.",
    whyMatters:
      "Businesses need AI assistants that respect brand rules, access live structured data safely, and plug into existing workflows instead of hallucinating answers.",
    howApplied:
      "I build multi-app workspaces using Vercel AI SDK, custom MCP tool definitions, and Supabase-backed knowledge and governance layers.",
    evidence: (
      <span>
        Shipped in{" "}
        <a href="/projects/bizoveya">Bizoveya &amp; Custom AI Chatbots</a> (Next.js 15 pnpm monorepo with Vercel AI SDK and MCP server) and{" "}
        <a href="/projects/voxfolio-3d">Voxfolio 3D</a>.
      </span>
    ),
    related: [
      "Autonomous AI Agents & Voice Systems",
      "Next.js, React & TypeScript",
    ],
    tech: ["MCP Servers", "Vercel AI SDK", "Custom Chatbots", "pnpm Monorepos"],
  },
  "personal-systems-cross-device-automation": {
    overview:
      "Designing practical personal control systems that bridge mobile devices, browser extensions, and desktop operating systems for fast, low-friction remote control.",
    whyMatters:
      "Not every automation problem needs a heavy autonomous agent—sometimes a deterministic, responsive remote control system is faster, safer, and far more reliable.",
    howApplied:
      "I build lightweight real-time web dashboards, Chrome extensions, and local PC bridge services with clean command routing and strict scope control.",
    evidence: (
      <span>
        Built and iterated through v3.20 in{" "}
        <a href="/projects/personal-pc-control-system">Personal PC Control System</a>—a dedicated mobile-to-PC remote control web dashboard and Chrome extension, kept strictly distinct from AI agents.
      </span>
    ),
    related: [
      "Autonomous AI Agents & Voice Systems",
      "Backend, Databases & Edge Caching",
    ],
    tech: ["Mobile-to-PC Control", "Chrome Extensions", "Real-Time Web Dashboards", "Desktop Bridges"],
  },

  // GROUP 4: DEEP RESEARCH, AUDITS & FRAMEWORKS
  "enterprise-seo-network-auditing": {
    overview:
      "Conducting forensic, root-cause diagnostics of large multi-site networks—uncovering doorway-page footprints, indexation bloat, compliance gaps, and architectural debt.",
    whyMatters:
      "Automated SEO checklists flag surface symptoms while missing structural risks that can trigger network-wide penalties or waste years of team effort.",
    howApplied:
      "I inspect live URL patterns, Search Console data, content duplication matrices, team workflows, and compliance standards to deliver prioritized consolidation roadmaps.",
    evidence: (
      <span>
        Demonstrated in the 190-page, 15-chapter{" "}
        <a href="/projects/enterprise-87-site-audit">87-Site Enterprise SEO Audit</a> analyzing 226,200+ URLs across architecture, content, operations, and compliance.
      </span>
    ),
    related: [
      "LIONXE™ Quality Framework Design",
      "Technical SEO & Crawl Architecture",
    ],
    tech: ["Forensic Site Audits", "Footprint Analysis", "GSC Diagnostics", "Consolidation Roadmaps"],
  },
  "lionxe-quality-framework-design": {
    overview:
      "Creating structured, repeatable quality standards—exemplified by the LIONXE™ 4-gate, 16-criterion evaluation blueprint—to measure whether digital assets are built to last.",
    whyMatters:
      "Without explicit quality gates, teams optimize surface metrics while shipping structurally fragile work. Sequential gates force integrity and fundamentals first.",
    howApplied:
      "I codify governing principles, weighted scoring rubrics, and failure thresholds across Logic & Longevity, Internal Optimization, Non-Negotiable Integrity, and Exceptional Execution.",
    evidence: (
      <span>
        Documented as a complete evaluation blueprint in{" "}
        <a href="/projects/lionxe-framework">LIONXE™ Quality Framework</a> and applied directly to real commercial site audits.
      </span>
    ),
    related: [
      "Enterprise SEO & Network Auditing",
      "First-Principles Systems Thinking",
    ],
    tech: ["4-Gate Rubric", "16-Criterion Scoring", "Quality Standards", "Audit Blueprints"],
  },
  "first-principles-systems-thinking": {
    overview:
      "Deconstructing unfamiliar technical or strategic domains down to their underlying mechanics, mapping dependencies, and designing coherent systems from scratch.",
    whyMatters:
      "Tools and frameworks change every year. First-principles reasoning lets you enter a new domain—from enterprise SEO to Electron/Python voice agents—and ship working systems quickly.",
    howApplied:
      "I trace root causes instead of copying templates, document system boundaries clearly, and iterate based on real production feedback.",
    evidence: (
      <span>
        Reflected across my entire progression from manual web dev and enterprise SEO research to AI SaaS and local-first AI agents on{" "}
        <a href="/about">sufianmustafa.com/about</a>.
      </span>
    ),
    related: [
      "AI SEO & Systems Building",
      "Zero-to-One Product & Brand Ownership",
    ],
    tech: ["Root-Cause Analysis", "System Modeling", "Cross-Domain Learning"],
  },
  "zero-to-one-product-brand-ownership": {
    overview:
      "Taking a digital product from a blank sheet to live commercial launch—handling positioning, domain architecture, engineering, SEO distribution, and billing solo.",
    whyMatters:
      "Ideas fail in the handoff between strategy, code, and distribution. End-to-end ownership ensures product decisions stay tightly aligned with real user demand.",
    howApplied:
      "I validate user problems, ship lean production MVPs, instrument real analytics and Search Console data, and iterate rapidly toward sustainable monetization.",
    evidence: (
      <span>
        Solo founder execution behind{" "}
        <a href="https://doitwithai.tools" target="_blank" rel="noopener noreferrer">
          DoItWithAI.tools
        </a>{" "}
        and its long-term evolution toward ContentGrit.
      </span>
    ),
    related: [
      "AI SEO & Systems Building",
      "Next.js, React & TypeScript",
    ],
    tech: ["Product Positioning", "Solo Founder Execution", "SaaS Monetization", "Creem Billing"],
  },

  // GROUP 5: CONTENT ENGINEERING & DISTRIBUTION
  "long-form-seo-authority-writing": {
    overview:
      "Researching and writing deep, structured long-form guides, technical breakdowns, and tool reviews built to earn reader trust and long-term organic rankings.",
    whyMatters:
      "Thin AI-generated filler is easy to spot and quick to lose rankings. Depth, original research, and clear structure remain durable moats.",
    howApplied:
      "I research source documentation and real product workflows first, build clear outlines around search intent, and write concise, evidence-backed copy.",
    evidence: (
      <span>
        Published across multi-thousand-word guides and tool breakdowns on{" "}
        <a href="https://doitwithai.tools" target="_blank" rel="noopener noreferrer">
          DoItWithAI.tools
        </a>{" "}
        and the 190-page{" "}
        <a href="/projects/enterprise-87-site-audit">87-Site Enterprise SEO Audit</a>.
      </span>
    ),
    related: [
      "Topical Mapping & Intent Architecture",
      "Human + AI Search Copy Architecture",
    ],
    tech: ["Long-Form Guides", "E-E-A-T Standards", "Technical Writing"],
  },
  "human-ai-search-copy-architecture": {
    overview:
      "Formatting headlines, summaries, comparison tables, and section flows so copy reads naturally for human decision-makers while remaining clean for crawlers and LLMs.",
    whyMatters:
      "Writing solely for bots kills conversions; ignoring search structure hides great insights. Balanced copy architecture serves both without sounding robotic.",
    howApplied:
      "I pair scannable headings, concrete metrics, and clear takeaways with semantic HTML and direct answers to high-intent questions.",
    evidence: (
      <span>
        Applied across landing pages, tool hubs, and editorial guides on{" "}
        <a href="https://doitwithai.tools" target="_blank" rel="noopener noreferrer">
          DoItWithAI.tools
        </a>{" "}
        and{" "}
        <a href="https://sufianmustafa.com" target="_blank" rel="noopener noreferrer">
          sufianmustafa.com
        </a>
        .
      </span>
    ),
    related: [
      "AI Search Visibility (AEO & GEO)",
      "Long-Form SEO & Authority Writing",
    ],
    tech: ["Editorial Structure", "Conversion Copy", "Semantic Formatting"],
  },
  "ai-assisted-visual-media-workflows": {
    overview:
      "Using structured visual prompts, brand-consistent design rules, and Canva/media pipelines to produce clean featured graphics, carousels, and short educational videos.",
    whyMatters:
      "Consistent visual assets improve click-through rates, social retention, and product polish without requiring a full-time design studio.",
    howApplied:
      "I maintain repeatable visual prompt templates, aspect-ratio rules, and script-to-visual workflows tailored for articles, Pinterest pins, and short-form social clips.",
    evidence: (
      <span>
        Drives the visual banners, Pinterest 3D visual system, and educational media assets for{" "}
        <a href="https://doitwithai.tools" target="_blank" rel="noopener noreferrer">
          DoItWithAI.tools
        </a>
        .
      </span>
    ),
    related: [
      "Multi-Platform Content Distribution",
      "Editorial UI/UX & Interactive Interfaces",
    ],
    tech: ["Structured Visual Prompts", "Canva Production", "Short-Form Scripting"],
  },
  "multi-platform-content-distribution": {
    overview:
      "Adapting core research and product insights into native formats across developer, founder, and visual discovery channels to build resilient referral traffic.",
    whyMatters:
      "Relying on a single traffic source creates platform risk, while copy-pasting identical links across networks fails to engage native communities.",
    howApplied:
      "I reformat core guides into platform-native threads, developer articles, newsletters, and visual pins that funnel interested readers back to owned properties.",
    evidence: (
      <span>
        Active distribution across LinkedIn, X, Dev.to, Medium, Substack, Pinterest, and YouTube supporting{" "}
        <a href="https://doitwithai.tools" target="_blank" rel="noopener noreferrer">
          DoItWithAI.tools
        </a>
        .
      </span>
    ),
    related: [
      "AI-Assisted Visual & Media Workflows",
      "Zero-to-One Product & Brand Ownership",
    ],
    tech: ["LinkedIn & X", "Dev.to & Medium", "Substack", "Pinterest & YouTube"],
  },

  // FOUNDATIONAL ROOTS
  "manual-web-development-foundation": {
    overview:
      "Hands-on grounding in HTML5, CSS3, core JavaScript, and full-stack MERN development—learned manually before AI coding tools became mainstream.",
    whyMatters:
      "Knowing how the DOM, HTTP, state, and databases actually work is what separates reliable AI-augmented engineering from fragile copy-paste code.",
    howApplied:
      "Serves as the daily verification layer when reviewing AI-generated code, debugging production builds, and designing clean architectures.",
    evidence: (
      <span>
        Documented in my early engineering chapters on{" "}
        <a href="/about">sufianmustafa.com/about</a> and reflected across my GitHub repositories at{" "}
        <a href="https://github.com/sufi0900" target="_blank" rel="noopener noreferrer">
          github.com/sufi0900
        </a>
        .
      </span>
    ),
    related: ["Next.js, React & TypeScript", "AI-Augmented Product Engineering"],
    tech: ["HTML5 & CSS3", "JavaScript (ES6+)", "MERN Baseline", "Git & Debugging"],
  },
  "computer-science-analytical-logic": {
    overview:
      "Formal postgraduate training in Computer Science—algorithms, data structures, software engineering fundamentals, and structured analytical problem-solving.",
    whyMatters:
      "Strong CS fundamentals provide the mental models needed to reason about performance, caching, state machines, and system trade-offs.",
    howApplied:
      "Guides how I decompose complex systems, debug subtle race conditions, and evaluate architectural decisions objectively.",
    evidence: (
      <span>
        Master of Computer Science (MSc) from Abdul Wali Khan University Mardan (AWKUM), featured in my{" "}
        <a href="/success-journey">Journey</a> and <a href="/about">About</a> story.
      </span>
    ),
    related: [
      "First-Principles Systems Thinking",
      "Manual Web Development Foundation",
    ],
    tech: ["MSc Computer Science", "Algorithms & Data Structures", "Systems Logic"],
  },
};

export const CROWN = [
  sk(
    "AI SEO & Systems Building",
    "core",
    "My core discipline as a Founder & AI SEO Builder — learning deeply from first principles and shipping real software, search architectures, and AI systems.",
    ["Founder Craft", "AI SEO", "Systems Building"]
  ),
];

export const BRANCHES = [
  {
    name: "AI Search & Technical SEO",
    color: "#E3B341",
    tier: "core",
    blurb:
      "Engineering websites for clean crawlability, structured entity graphs, topical authority, and visibility across Google, AI Overviews, ChatGPT, and Perplexity.",
    skills: [
      sk(
        "Technical SEO & Crawl Architecture",
        "expert",
        "Indexation control, XML sitemaps, Core Web Vitals, and clean dynamic routing.",
        ["Crawlability", "Core Web Vitals"]
      ),
      sk(
        "AI Search Visibility (AEO & GEO)",
        "expert",
        "Structuring content for citations in Google AI Overviews, ChatGPT, and Perplexity.",
        ["AEO / GEO", "AI Citations"]
      ),
      sk(
        "On-Page SEO & JSON-LD Entity Graphs",
        "expert",
        "7+ structured data schemas, semantic HTML, and intentional internal linking.",
        ["JSON-LD", "Entity SEO"]
      ),
      sk(
        "Topical Mapping & Intent Architecture",
        "expert",
        "Pillar-cluster content hierarchies and cannibalization prevention.",
        ["Pillar-Cluster", "Search Intent"]
      ),
    ],
  },
  {
    name: "Full-Stack AI SaaS Engineering",
    color: "#E3B341",
    tier: "core",
    blurb:
      "Building and shipping production AI web software solo—from Next.js App Router frontends and 3-tier edge caching to polished, responsive interfaces.",
    skills: [
      sk(
        "Next.js, React & TypeScript",
        "expert",
        "App Router, React Server Components, ISR, and 100+ production tools on DoItWithAI.tools.",
        ["Next.js", "TypeScript"]
      ),
      sk(
        "Backend, Databases & Edge Caching",
        "expert",
        "3-tier caching (SWR + Upstash Redis + Cloudflare Workers/CDN), Supabase, and Sanity CMS.",
        ["Redis", "Cloudflare", "Supabase"]
      ),
      sk(
        "AI-Augmented Product Engineering",
        "core",
        "Shipping and debugging complex full-stack systems using structured AI workflows on manual fundamentals.",
        ["AI Workflows", "Debugging"]
      ),
      sk(
        "Editorial UI/UX & Interactive Interfaces",
        "expert",
        "Responsive dark/light design systems, zero layout shift, and interactive workspaces.",
        ["UI/UX Craft", "Zero CLS"]
      ),
    ],
  },
  {
    name: "AI Agents, Chatbots & Applied Systems",
    color: "#C9952C",
    tier: "core",
    blurb:
      "Shipping real applied AI beyond chat wrappers—from a local-first Windows Electron + Python Voice Agent OS to MCP servers, chatbots, and mobile-to-PC control.",
    skills: [
      sk(
        "Autonomous AI Agents & Voice Systems",
        "core",
        "Local-first Electron + Python Agent OS architecture powering PC Voice Agent (v5.13.0).",
        ["PC Voice Agent", "Electron + Python"]
      ),
      sk(
        "Prompt Engineering & LLM Orchestration",
        "expert",
        "Multi-step prompt systems, structured outputs, editorial scoring, and quality guardrails.",
        ["Prompt Systems", "LLM Pipelines"]
      ),
      sk(
        "Custom AI Chatbots & MCP Integrations",
        "expert",
        "Bizoveya monorepo, Vercel AI SDK, Model Context Protocol servers, and Voxfolio 3D.",
        ["MCP Servers", "AI Chatbots"]
      ),
      sk(
        "Personal Systems & Cross-Device Automation",
        "expert",
        "Personal PC Control System — mobile-to-PC remote control web dashboard and Chrome extension.",
        ["Mobile-to-PC", "Chrome Extension"]
      ),
    ],
  },
  {
    name: "Deep Research, Audits & Frameworks",
    color: "#C9952C",
    tier: "core",
    blurb:
      "Forensic diagnostics and first-principles product ownership—proven by an 87-site enterprise audit, the LIONXE™ 4-gate blueprint, and solo brand building.",
    skills: [
      sk(
        "Enterprise SEO & Network Auditing",
        "expert",
        "190-page, 15-chapter forensic audit of an 87-site (226,200+ URL) network.",
        ["87-Site Audit", "Root-Cause"]
      ),
      sk(
        "LIONXE™ Quality Framework Design",
        "core",
        "Proprietary 4-gate, 16-criterion evaluation blueprint and scoring methodology.",
        ["LIONXE™", "4-Gate Standard"]
      ),
      sk(
        "First-Principles Systems Thinking",
        "core",
        "Deconstructing unfamiliar technical domains from scratch to architect durable solutions.",
        ["First Principles", "System Design"]
      ),
      sk(
        "Zero-to-One Product & Brand Ownership",
        "core",
        "Solo founder execution from positioning and architecture through launch and billing.",
        ["Zero-to-One", "SaaS Ownership"]
      ),
    ],
  },
  {
    name: "Content Engineering & Distribution",
    color: "#9A8B6E",
    tier: "proficient",
    blurb:
      "Research-backed SEO writing, balanced human + AI copy formatting, structured visual workflows, and platform-native distribution across owned and social channels.",
    skills: [
      sk(
        "Long-Form SEO & Authority Writing",
        "expert",
        "Research-backed guides, tool breakdowns, and E-E-A-T editorial standards.",
        ["SEO Writing", "E-E-A-T"]
      ),
      sk(
        "Human + AI Search Copy Architecture",
        "expert",
        "Formatting copy so it converts human readers while remaining clean for crawlers and LLMs.",
        ["Copy Systems", "Search Clarity"]
      ),
      sk(
        "AI-Assisted Visual & Media Workflows",
        "working",
        "Structured visual prompting, Canva production layouts, and short-form video scripting.",
        ["Visual Systems", "Canva / Video"]
      ),
      sk(
        "Multi-Platform Content Distribution",
        "working",
        "Platform-native adaptation across LinkedIn, X, Dev.to, Medium, Substack, Pinterest, and YouTube.",
        ["Distribution", "Multi-Channel"]
      ),
    ],
  },
];

export const BRANCH_ICONS = {
  "AI Search & Technical SEO": Search,
  "Full-Stack AI SaaS Engineering": Globe,
  "AI Agents, Chatbots & Applied Systems": Cpu,
  "Deep Research, Audits & Frameworks": Layers,
  "Content Engineering & Distribution": PenTool,
};

export const ROOTS = [
  sk(
    "Manual Web Development Foundation",
    "proficient",
    "Hands-on bedrock in HTML5, CSS3, core JavaScript, and MERN full-stack engineering that makes reliable AI-augmented development possible.",
    ["HTML/CSS/JS", "MERN Baseline"]
  ),
  sk(
    "Computer Science & Analytical Logic",
    "proficient",
    "Master of Computer Science (MSc, AWKUM) foundation — algorithms, data structures, and structured analytical problem-solving.",
    ["MSc CS", "Problem Solving"]
  ),
];

export const BG_BOLTS = [
  "M 150 0 L 188 96 L 146 128 L 214 248 L 178 282 L 236 392 M 188 96 L 256 132 M 178 282 L 120 312",
  "M 832 0 L 792 104 L 842 138 L 774 256 L 820 290 L 762 404 M 792 104 L 724 140 M 820 290 L 880 318",
  "M 498 0 L 534 88 L 486 118 L 544 222 L 508 256 L 566 360 M 534 88 L 600 120",
  "M 250 360 L 286 452 L 244 484 L 300 588 L 266 620 L 318 708 M 286 452 L 350 480 M 266 620 L 214 648",
  "M 740 372 L 704 468 L 752 500 L 690 604 L 732 636 L 678 724 M 704 468 L 640 498",
  "M 470 280 L 504 372 L 458 404 L 516 506 L 480 538 L 534 640 M 504 372 L 562 398 M 480 538 L 424 566",
  "M 556 320 L 524 410 L 570 442 L 510 542 L 550 574 L 500 668 M 524 410 L 462 438",
  "M 432 420 L 462 500 L 420 530 L 472 618 L 440 648 L 484 730 M 462 500 L 518 524",
  "M 320 1000 L 356 912 L 314 880 L 372 786 L 336 754 L 392 662 M 356 912 L 422 892 M 336 754 L 280 732",
  "M 700 1000 L 662 908 L 710 876 L 644 780 L 688 748 L 632 660 M 662 908 L 596 888 M 688 748 L 744 726",
  "M 520 1000 L 556 918 L 510 888 L 566 800 L 532 770 L 588 690 M 556 918 L 620 944",
];
