// components/Hero/tabletData.js
// Content for the interactive tablet mockup only. This file is imported
// exclusively from TabletMockup.jsx, so it — and all these arrays of
// FAQ/gallery/timeline/manifesto copy — ship only in that lazy chunk,
// never in the initial bundle mobile visitors download.

import {
  Activity, BarChart2, BookOpen, BrainCircuit, Code2, Cpu, FileText,
  Github, Globe, HelpCircle, ImageIcon, Info, Layers, Lightbulb,
  Linkedin, Mail, Palette, PenTool, SearchCheck, Settings, Shield,
  Smartphone, Sparkles, Target, Terminal, TrendingUp, Twitter, Users,
  Youtube,
} from "lucide-react";
import { GOLD } from "./heroData";

export const WALLPAPERS = [
  {
    id: "royal-navy",
    name: "Royal Navy",
    accent: GOLD,
    gradient:
      "radial-gradient(circle at 22% 18%, rgba(227,179,65,0.30) 0%, transparent 36%), radial-gradient(circle at 82% 78%, rgba(201,149,44,0.16) 0%, transparent 40%), linear-gradient(145deg, #081020 0%, #0d1730 48%, #040810 100%)",
  },
  {
    id: "obsidian",
    name: "Obsidian",
    accent: GOLD,
    gradient:
      "radial-gradient(circle at 50% 0%, rgba(227,179,65,0.12) 0%, transparent 42%), linear-gradient(160deg, #05070d 0%, #0a0d16 55%, #030408 100%)",
  },
];

export const QUOTES = [
  { text: "Temporary wins and shallow shortcuts are recipes for structural collapse.", tag: "LIONXE™ Doctrine" },
  { text: "Authority is built in layers, not in spikes.", tag: "Content Strategy" },
  { text: "Fix the system, not the symptom.", tag: "Systems Thinking" },
  { text: "Don't chase the algorithm. Build what the algorithm is forced to reward.", tag: "AI SEO" },
  { text: "Depth is the only moat that compounds.", tag: "Brand Building" },
  { text: "The weakest internal layer permanently caps the value of the whole.", tag: "LIONXE™ · IO Pillar" },
  { text: "Surface-level wins are just delayed failures with a good opening act.", tag: "LIONXE™ · L Pillar" },
  { text: "If a competitor can replicate your work in a week, it was never an asset.", tag: "LIONXE™ · XE Pillar" },
  { text: "80% optimized is 100% vulnerable. Complete the work.", tag: "LIONXE™ · IO Pillar" },
  { text: "A slow-building asset that compounds beats a fast spike every decade.", tag: "Logic & Longevity" },
  { text: "Integrity that costs you nothing was never integrity.", tag: "LIONXE™ · N Pillar" },
  { text: "In the AI search era, you don't rank for answers — you become the answer.", tag: "AI SEO" },
  { text: "Traffic metrics are vanity. Authority metrics are the only ones worth engineering toward.", tag: "Systems Thinking" },
  { text: "A single system that compounds outperforms 100 isolated tactics.", tag: "LIONXE™ Doctrine" },
];

export const BUILDING_STATUS = [
  "Scaling DoItWithAI.tools AI Content & SEO Studio",
  "Architecting ContentGrit — next-gen Content OS",
  "Building autonomous AI voice & task agents",
  "Writing deep-dive build logs on sufianmustafa.com",
];

export const SHOWCASE_SLIDES = [
  { eyebrow: "Live AI SaaS",        title: "DoItWithAI.tools Studio", body: "Full-stack AI Content Writer & SEO Studio with 100+ free tools, credit-metered workflows, and editorial scoring.", color: "#00D9FF", icon: Globe        },
  { eyebrow: "AI Agents & Lab",     title: "Autonomous AI Agents",    body: "Local PC voice agents, mobile task assistants, MCP servers (Bizoveya), and custom AI chatbots built from scratch.", color: "#f97316", icon: Cpu          },
  { eyebrow: "Deep Research",       title: "Forensic System Audits",  body: "190-page, 15-chapter architectural audit across an 87-website network covering 226,200+ URLs.",                    color: GOLD,      icon: BrainCircuit },
  { eyebrow: "Research Blueprint",  title: "LIONXE™ Standard",        body: "A four-gate quality and integrity framework distilled from enterprise auditing — documented as a blueprint.",      color: "#4D7BFF", icon: Shield       },
];

/* ═══════════════════════════════════════════════════════════════════════
   CATEGORIES — 14 active apps (Gulf Vision removed; AI Agents view next)
   ═══════════════════════════════════════════════════════════════════════ */
export const PHONE_CATEGORIES = [
  { id: "sufian",     label: "Sufian",     icon: Users,      color: "#5271ff" },
  { id: "doitwithai", label: "DoItWithAI", icon: Globe,      color: "#00D9FF" },
  { id: "lionxe",     label: "LIONXE™",    icon: Shield,     color: "#a78bfa" },
  { id: "terminal",   label: "Terminal",   icon: Terminal,   color: "#facc15" },
  { id: "analytics",  label: "Ecosystem",  icon: BarChart2,  color: "#34d399" },
  { id: "timeline",   label: "Timeline",   icon: Activity,   color: "#fb923c" },
  { id: "manifesto",  label: "Manifesto",  icon: BookOpen,   color: "#a78bfa" },
  { id: "gallery",    label: "Gallery",    icon: ImageIcon,  color: "#f472b6" },
  { id: "faq",        label: "FAQ",        icon: HelpCircle, color: "#facc15" },
  { id: "contact",    label: "Contact",    icon: Mail,       color: "#fb923c" },
  { id: "system",     label: "System Info",icon: Smartphone, color: "#38bdf8" },
  { id: "social",     label: "Social",     icon: Linkedin,   color: "#34d399" },
  { id: "skills",     label: "Skills",     icon: Layers,     color: "#34d399" },
  { id: "settings",   label: "Settings",   icon: Settings,   color: "#94a3b8" },
];

/* ═══════════════════════════════════════════════════════════════════════
   DATA OBJECTS
   ═══════════════════════════════════════════════════════════════════════ */

export const SYSTEM_INFO_DATA = {
  header: {
    title: "About This Interface",
    subtitle: "Interactive portfolio tablet built for SufianMustafa.com",
    badge: "Next.js · React · Tailwind · Custom UI",
  },
  overview:
    "This hero is designed as a self-contained interactive portfolio interface. Instead of using a static profile card, it turns the hero into a live operating-system style experience that demonstrates frontend architecture, animation logic, state management, and brand storytelling.",
  specs: [
    { label: "Framework",   value: "Next.js",                  detail: "Used for modern React architecture, routing, SEO-friendly rendering, and production deployment.",                                                                             icon: Code2,    color: GOLD     },
    { label: "UI Layer",    value: "React",                    detail: "Powers the interactive tablet apps, state changes, role switcher, terminal, audit simulator, and dynamic views.",                                                              icon: Cpu,      color: GOLD     },
    { label: "Styling",     value: "Tailwind CSS + Custom CSS",detail: "Combines utility-first layout with handcrafted animations, glass panels, gradients, spotlight effects, and responsive behavior.",                                              icon: Palette,  color: GOLD     },
    { label: "Icons",       value: "Lucide React",             detail: "Provides the clean icon system used across the navigation, tablet apps, CTA buttons, and feature cards.",                                                                      icon: Layers,   color: GOLD     },
    { label: "Interaction", value: "React State",              detail: "Controls category navigation, phone views, role rotation, wallpaper switching, analytics tabs, FAQ expansion, and audit states.",                                              icon: Activity, color: GOLD     },
    { label: "Animation",   value: "CSS + requestAnimationFrame",detail: "Uses CSS keyframes for interface motion and requestAnimationFrame for optimized mouse spotlight and canvas particles.",                                                      icon: Sparkles, color: GOLD     },
  ],
  architecture: [
    "Single hero component with modular data-driven renderers.",
    "Phone/tablet UI powered by category-based conditional rendering.",
    "Reusable content objects for apps, roles, slides, quotes, FAQ, gallery, and manifesto.",
    "Canvas particle layer separated from the DOM-heavy interface.",
    "Pointer spotlight optimized with requestAnimationFrame.",
    "Responsive layout designed for premium dark-mode presentation.",
  ],
};

export const AGENTS_DATA = {
  header: {
    title: "AI Agents & Lab",
    subtitle: "Autonomous Systems, Voice Interfaces & MCP",
    badge: "Applied AI · R&D",
  },
  overview:
    "Beyond SEO SaaS, I build hands-on AI agents and experimental software to explore new domains from first principles — from local desktop voice control to multi-agent MCP workflows.",
  projects: [
    {
      name: "PC Voice Agent (v5.13.0)",
      tag: "Local 9B LLM · Voice OS",
      desc: "Local desktop voice assistant for hands-free OS automation, coding support, and real-time task execution.",
      color: "#f97316",
    },
    {
      name: "PC Assistant Mobile Agent",
      tag: "Mobile-to-Desktop Bridge",
      desc: "Companion mobile interface enabling remote command execution and monitoring of local PC agent workflows.",
      color: "#00D9FF",
    },
    {
      name: "Bizoveya Platform",
      tag: "Next.js 15 · MCP · AI SDK",
      desc: "Dual-app pnpm monorepo business site builder, AI campaign/agent governance engine, and custom MCP server.",
      color: "#a78bfa",
    },
    {
      name: "Voxfolio 3D",
      tag: "AssemblyAI Voice Hackathon",
      desc: "Voice-directed 3D portfolio builder translating spoken natural language into interactive web scenes.",
      color: "#22c55e",
    },
  ],
};

export const LIONXE_DATA = {
  header: { title: "LIONXE™ Framework", subtitle: "Multi-layer Architectural Audit Standard", badge: "Blueprint · Est. 2024" },
  overview: "An elite auditing system engineered to eliminate volatility and anchor digital assets in permanent, compounding value. Built on four non-negotiable pillars.",
  pillars: [
    { code: "L",  name: "Logic & Longevity",          desc: "Long-term structural integrity over short-term gains", color: "#4D7BFF" },
    { code: "IO", name: "Internal Optimization",      desc: "100% completion across every underlying layer",        color: "#4D7BFF" },
    { code: "N",  name: "Non-Negotiable Integrity",   desc: "Absolute ethical clarity and total transparency",      color: "#4D7BFF" },
    { code: "XE", name: "Exceptional Distinction",    desc: "Elite positioning that cannot be replicated",          color: "#4D7BFF" },
  ],
  subcategories: [
    { id: "about",   label: "About LIONXE",     icon: Info     },
    { id: "pillars", label: "4 Pillars",         icon: Layers   },
    { id: "doctrine",label: "Framework Doctrine",icon: BookOpen },
    { id: "audit",   label: "Audit Simulator",   icon: Activity },
    { id: "history", label: "Origin Story",      icon: BookOpen },
  ],
};

export const LIONXE_DOCTRINE = [
  { text: "Temporary wins and shallow shortcuts are recipes for structural collapse.", pillar: "L",  color: "#4D7BFF" },
  { text: "80% optimized is 100% vulnerable. Complete the work.",                     pillar: "IO", color: "#4D7BFF" },
  { text: "The weakest internal layer permanently caps the value of the whole.",       pillar: "IO", color: "#4D7BFF" },
  { text: "Integrity that costs you nothing was never integrity.",                     pillar: "N",  color: "#4D7BFF" },
  { text: "1% deception equals 0% integrity score — no partial honesty.",             pillar: "N",  color: "#4D7BFF" },
  { text: "If a competitor can replicate your work in a week, it was never an asset.",pillar: "XE", color: "#4D7BFF" },
  { text: "Surface-level wins are just delayed failures with a good opening act.",     pillar: "L",  color: "#4D7BFF" },
  { text: "Authority is built in layers, not in spikes.",                              pillar: "XE", color: "#4D7BFF" },
];

export const DOITWITHAI_DATA = {
  header: { title: "DoItWithAI.tools", subtitle: "Live AI Content & SEO Studio · Evolving into ContentGrit", badge: "Live SaaS · Est. 2025" },
  overview: "A solo-built AI Content Writer & SEO Studio SaaS combining 100+ free SEO tools, credit-metered AI workflows, and search-engineered editorial systems — laying the foundation for ContentGrit.",
  stats: [
    { label: "Free SEO Tools", value: "100+" },
    { label: "Flagship",       value: "AI Studio" },
    { label: "Edge Stack",     value: "Cloudflare" },
    { label: "Monetization",   value: "Credits SaaS" },
  ],
  subcategories: [
    { id: "what",       label: "What is it?",         icon: Info       },
    { id: "stack",      label: "Tech Stack",           icon: Code2      },
    { id: "content",    label: "Content Strategy",     icon: FileText   },
    { id: "seo",        label: "SEO Architecture",     icon: SearchCheck},
    { id: "why",        label: "Why It Exists",        icon: Lightbulb  },
    { id: "philosophy", label: "Content Philosophy",   icon: PenTool    },
  ],
};

export const SUFIAN_DATA = {
  header: { title: "Sufian Mustafa", subtitle: "Founder & AI SEO Builder · First-Principles Technologist", badge: "Founder · DoItWithAI.tools" },
  overview: "Primary craft: AI SEO and full-stack content software — founder of DoItWithAI.tools. Beyond search, I use AI and first-principles thinking to explore new domains from scratch, shipping autonomous agents, research frameworks, and whatever comes next.",
  expertise: [
    { label: "AI SEO Strategy",     icon: SearchCheck, color: GOLD, detail: "GEO, AEO, technical SEO, and entity schema architecture — building search authority through AI-native workflows and structured data systems.",                                                tags: ["GEO Alignment", "AEO Indexing", "Entity SEO", "E-E-A-T Optimization"] },
    { label: "Full-Stack AI SaaS",  icon: Globe,       color: GOLD, detail: "Founder of DoItWithAI.tools — built end-to-end on Next.js, TypeScript, Cloudflare Workers, Supabase, Sanity CMS, and Creem credit billing.",                                                 tags: ["Next.js", "Cloudflare Workers", "Supabase", "Credit Metering"] },
    { label: "AI Agents & Chatbots",icon: Cpu,         color: GOLD, detail: "Designs and ships local voice agents, mobile task bridges, custom chatbots, and MCP servers using modern LLM SDKs.",                                                                         tags: ["PC Voice Agent", "MCP Servers", "Vercel AI SDK", "Custom Chatbots"] },
    { label: "Content Architecture",icon: PenTool,     color: GOLD, detail: "8,000+ word deep-dive articles, semantic keyword clustering, content gap analysis, pillar-cluster models, and editorial scoring workflows.",                                                 tags: ["Content Studio", "Pillar-Cluster Model", "Editorial Scoring", "Organic Growth"] },
    { label: "Deep Research",       icon: BrainCircuit,color: GOLD, detail: "Comprehensive organizational audits, competitive analysis, multi-factor diagnostic reporting, and research synthesis for strategic decisions.",                                               tags: ["190-Page Audit", "87-Site Network", "Strategic Synthesis", "Root-Cause Analysis"] },
    { label: "Prompt Architecture", icon: Terminal,    color: GOLD, detail: "Designs reusable, layered prompt systems for content generation, research, and auditing — engineering AI workflows with deterministic output control.",                                       tags: ["Layered Prompts", "Workflow Systems", "Evaluation", "Output Control"] },
    { label: "Framework Design",    icon: Layers,      color: GOLD, detail: "Creator of LIONXE™ — a four-pillar auditing methodology for evaluating digital asset longevity, integrity, and market authority.",                                                          tags: ["LIONXE™ Creator", "4-Pillar Methodology", "Systems Doctrine", "Long-Term Design"] },
  ],
  methodology: [
    { title: "Diagnose First",       body: "Every build or audit begins with first-principles diagnosis, not guesswork.",                          icon: SearchCheck, color: GOLD },
    { title: "Systems Over Tactics", body: "A single system that compounds outperforms 100 isolated tactics.",                                     icon: Layers,      color: GOLD },
    { title: "Ship Real Proof",      body: "Ideas are cheap — live software, audits, and working agents are the only real proof.",                icon: TrendingUp,  color: GOLD },
  ],
  availableFor: [
    "Async Technical & AI SEO Audits",
    "AI Agent & Workflow Prototyping",
    "Growth Engineering & Advisory",
    "AI Product & SaaS Collaboration",
  ],
};

export const FAQ_DATA = [
  { q: "What does a Founder & AI SEO Builder actually do?",                  a: "Combines hands-on SEO mastery (technical SEO, entity schema, GEO/AEO, content systems) with full-stack AI product building — shipping live software like DoItWithAI.tools alongside autonomous AI agents." },
  { q: "What is the LIONXE™ framework and why was it created?",              a: "LIONXE™ is a proprietary four-gate quality standard (Logic & Longevity → Internal Optimization → Non-Negotiable Integrity → Exceptional Execution). It was created because existing audit tools check surface metrics, not structural integrity." },
  { q: "How does this work differ from typical SEO or web development?",      a: "Most SEO work optimizes pages. Most development builds features. I build the software and search architecture together — proven by shipping DoItWithAI.tools solo and delivering a 190-page, 87-site forensic audit." },
  { q: "What are the core pillars of your work?",                            a: "DoItWithAI.tools (a live AI Content Writer & SEO Studio SaaS with 100+ free tools evolving into ContentGrit), my AI Agents Lab (local voice agents, mobile assistants, Bizoveya MCP, Voxfolio), and deep research blueprints like LIONXE™." },
  { q: "What was the enterprise research report?",                            a: "A 15-chapter, 190-page visual strategic audit of a US carpet cleaning company's 87-website network (226,200+ URLs). It covered site architecture, content quality, automated pipelines, team capacity, and a hub-and-spoke consolidation plan." },
  { q: "What technical stack do you build with?",                            a: "Next.js, React, TypeScript, Tailwind CSS, Cloudflare Workers, Supabase, Sanity CMS, Vercel AI SDK, and MCP servers — combining a real manual coding foundation with AI-native product orchestration." },
  { q: "Is location a constraint for this type of work?",                     a: "No. Everything is digital-first and remote by design. Audits, software builds, AI agents, and advisory are delivered globally through async documentation, code, and live deployments." },
  { q: "How does the LIONXE™ audit differ from standard SEO audits?",        a: "Standard audits check rankings, backlinks, and speed scores. LIONXE™ evaluates vertically across four gates: foundational logic, internal optimization completeness, ethical integrity, and whether the asset achieves exceptional distinction." },
  { q: "What does a typical engagement look like?",                           a: "Every engagement is scoped around clear deliverables — a forensic audit, an AI SEO system, or a working AI workflow/agent — engineered to run cleanly without creating permanent dependency." },
  { q: "Where can I see your code and build logs?",                          a: "Open-source experiments and architecture repos live on GitHub (github.com/sufi0900), technical write-ups on dev.to/sufian, and live commercial tools at doitwithai.tools." },
];

export const CONTACT_DATA = [
  { label: "Async Audits & AI SEO", value: "Inquire about engagement",   icon: Target, href: "/contact" },
  { label: "AI Agents & Builds",    value: "Discuss a custom workflow",  icon: Cpu,    href: "/contact" },
  { label: "Email",                 value: "contact@sufianmustafa.com",  icon: Mail,   href: "mailto:contact@sufianmustafa.com" },
  { label: "DoItWithAI.tools",      value: "Visit the live SaaS studio", icon: Globe,  href: "https://doitwithai.tools" },
];

export const SOCIAL_DATA = [
  { label: "LinkedIn", handle: "/in/sufian-mustafa",    icon: Linkedin, color: "#0a66c2", href: "https://www.linkedin.com/in/sufian-mustafa/" },
  { label: "GitHub",   handle: "/sufi0900",             icon: Github,   color: "#6e7681", href: "https://github.com/sufi0900" },
  { label: "X",        handle: "@SufianWebDev",         icon: Twitter,  color: "#EDE9DC", href: "https://x.com/SufianWebDev" },
  { label: "Dev.to",   handle: "/sufian",               icon: FileText, color: "#38bdf8", href: "https://dev.to/sufian" },
  { label: "YouTube",  handle: "@doitwithaitools",      icon: Youtube,  color: "#ff0000", href: "https://www.youtube.com/@doitwithaitools" },
  { label: "Email",    handle: "contact@sufianmustafa", icon: Mail,     color: GOLD,      href: "mailto:contact@sufianmustafa.com" },
];

export const GALLERY_DATA = [
  { title: "DoItWithAI.tools Studio",        subtitle: "Live AI Content & SEO SaaS",       src: "/gallery/doitwithai-01.jpg", alt: "DoItWithAI.tools platform preview",      status: "Live SaaS",           statusColor: "#00D9FF" },
  { title: "LIONXE™ Framework v1.0",        subtitle: "Four-gate audit blueprint",         src: "/do.png",                    alt: "LIONXE framework visual preview",        status: "Documented Blueprint",statusColor: "#4D7BFF" },
  { title: "Organizational Research Report", subtitle: "190-page / 87-site forensic audit", src: "/gallery/research-01.jpg",   alt: "Research workspace preview",             status: "Delivered",           statusColor: GOLD      },
  { title: "sufianmustafa.com",             subtitle: "Founder & AI SEO Builder hub",      src: "/ss.png",                    alt: "Sufian Mustafa portfolio gallery image", status: "Active",              statusColor: GOLD      },
  { title: "LIONXE™ Audit Simulator",      subtitle: "Interactive framework demo",         src: "/gallery/content-system-01.jpg", alt: "Audit simulator preview",            status: "Interactive Demo",    statusColor: "#4D7BFF" },
];

export const TIMELINE_DATA = [
  { year: "Foundation",  text: "Built a core computer science foundation in systems, logic, and structured problem-solving.",                           color: GOLD    },
  { year: "Self-Taught", text: "HTML, CSS, JavaScript, React, MERN stack — manual web development foundation built without AI.",                        color: GOLD    },
  { year: "Architecture",text: "Shifted to Next.js + Sanity CMS for performance, SEO, and structured content.",                                       color: GOLD    },
  { year: "Grind",       text: "18-month solo build phase — DoItWithAI.tools, AI workflows, SEO mastery, full-stack ownership.",                      color: "#00D9FF"},
  { year: "Corporate",   text: "Think Higher Consultants — first professional market entry and SEO/content pressure-test.",                           color: GOLD    },
  { year: "Enterprise",  text: "WAYWE Gaming — 87-site network research, 190-page / 15-chapter enterprise audit, local SEO architecture.",            color: GOLD    },
  { year: "Framework",   text: "LIONXE™ — proprietary four-gate quality standard crystallized from enterprise forensic auditing.",                     color: "#4D7BFF"},
  { year: "AI Lab",      text: "Shipped autonomous AI systems — Voxfolio 3D, local PC Voice Agent, Mobile Assistant Agent, and Bizoveya MCP.",       color: "#f97316"},
  { year: "SaaS Studio", text: "Upgraded DoItWithAI.tools into a full-stack AI Content & SEO Studio SaaS with 100+ tools — evolving into ContentGrit.", color: "#00D9FF", recent: true },
];

export const MANIFESTO_DATA = [
  { code: "L",  color: "#4D7BFF", title: "The Post-Flood Collapse Rule",  body: "Immediate spikes mean nothing if they lead to future obsolescence. If the lifespan projection trends toward zero after a brief surge, the project is a structural failure." },
  { code: "IO", color: "#4D7BFF", title: "The Weakest Link Axiom",        body: "The overall value of any framework is permanently capped by its worst-executed internal layer. Substandard work cannot be hidden behind a few highly optimized features." },
  { code: "N",  color: "#4D7BFF", title: "The Cost-Indifferent Mandate",  body: "True integrity only exists when you stick to it even when it costs you. If compliance requires sacrificing immediate revenue, the sacrifice must be made without hesitation." },
  { code: "XE", color: "#4D7BFF", title: "The Commodity Threshold Law",   body: "If an asset can be easily replaced by a generic alternative, its distinction score is zero. We do not reward basic competence — only exceptional execution that breaks the mold." },
];

export const PILLAR_DEFAULTS = [
  { code: "L",  name: "Logic & Longevity",          color: "#4D7BFF", status: "pass" },
  { code: "IO", name: "Internal Optimization",      color: "#4D7BFF", status: "pass" },
  { code: "N",  name: "Non-Negotiable Integrity",   color: "#4D7BFF", status: "pass" },
  { code: "XE", name: "Exceptional Distinction",    color: "#4D7BFF", status: "pass" },
];

export const PILLAR_LAWS = {
  L:  ["Assets must prove compounding value over their projected lifecycle","Short-sighted foundations are an automatic failure","Upstream rejection: stop the audit if longevity fails"],
  IO: ["95% optimized = total failure — no fractional excellence","Weakest-link axiom: one broken layer collapses all","Zero operational friction across every component"],
  N:  ["1% deception = 0% integrity score — no partial honesty","Cost-indifferent mandate: ethics even at revenue sacrifice","Absolute kill-switch: overrides all previous pillar scores"],
  XE: ["Eliminates conformity — commands elite market positioning","Flawless execution that cannot be replicated or diluted","Category authority that stands unmistakably apart"],
};

export const PILLAR_FIX = {
  L:  "Rebuild the foundational logic. The asset has no long-term trajectory.",
  IO: "Complete every internal layer before proceeding. Fractional excellence is not excellence.",
  N:  "An integrity failure overrides all previous passes. The entire audit is void. Eliminate deceptive elements completely.",
  XE: "The asset lacks distinction. Identify the unique angle that makes it irreplaceable.",
};

export const PILLAR_FAILURE_DETAIL = {
  L:  "A longevity failure means the asset was designed for a sprint, not a marathon. Upstream rejection applies — the audit stops here. No further pillar evaluation is meaningful.",
  IO: "One incomplete layer invalidates the whole. The weakest-link axiom is non-negotiable: fix every broken component before resubmission.",
  N:  "An integrity failure overrides all previous passing scores. The entire audit result is void. Ethical clarity is not negotiable — not even at revenue sacrifice.",
  XE: "A distinction score of zero means the asset is indistinguishable from its competition. Being good is not enough. The market only certifies the unreplicable.",
};

export const ANALYTICS_DATA = {
  doitwithai: { name: "DoItWithAI", metrics: [
    { label: "Status",       value: "Live AI SaaS Studio"             },
    { label: "Stack",        value: "Next.js + Cloudflare + Supabase" },
    { label: "Tools",        value: "100+ Free SEO Tools + Writer"    },
    { label: "Billing",      value: "Creem + AI Credit Metering"      },
    { label: "Next Phase",   value: "ContentGrit (Content OS)"        },
  ]},
  lionxe: { name: "AI Lab & LIONXE", metrics: [
    { label: "AI Agents",    value: "Voice, Mobile, Bizoveya MCP" },
    { label: "Research",     value: "190-page / 87-site audit"    },
    { label: "LIONXE™",      value: "4-gate documented blueprint" },
    { label: "Focus",        value: "Applied AI & Systems R&D"    },
    { label: "Next Frontier",value: "Agents, Tools & AI Hardware" },
  ]},
  sufian: { name: "Identity", metrics: [
    { label: "Title",       value: "Founder & AI SEO Builder"     },
    { label: "Ecosystem",   value: "SaaS · AI Agents · Research"  },
    { label: "Stack",       value: "Next.js + Cloudflare Workers" },
    { label: "Reach",       value: "Global · Remote · Open Web"   },
    { label: "GitHub",      value: "github.com/sufi0900"          },
  ]},
};

export const TERMINAL_BOOT = [
  "Loading DoItWithAI_Studio... 100+ tools [OK]",
  "Mounting AI_Agents_Lab... voice + MCP [OK]",
  "Syncing Entity_SEO_Graph... [OK]",
  "Loading LIONXE_Blueprint... [OK]",
  "System ready. sufianmustafa.com v2.0",
  "Type /help to begin.",
];

export const ECOSYSTEM_STATUS = [
  { label: "DoItWithAI.tools",  value: "LIVE SAAS",                state: "live"   },
  { label: "AI Agents Lab",     value: "SHIPPING",                 state: "live"   },
  { label: "Next Evolution",    value: "ContentGrit",              state: "info"   },
  { label: "LIONXE™ Standard",  value: "BLUEPRINT",                state: "info"   },
  { label: "Primary Title",     value: "Founder & AI SEO Builder", state: "locked" },
];
