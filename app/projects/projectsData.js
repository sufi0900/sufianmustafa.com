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
    status: "v5.13.0 · Local-First",
    featured: true,
    title: "PC Voice Agent (v5.13.0)",
    tagline: "Local-first Windows Electron + Python desktop AI Agent OS with voice, chat & OS control.",
    summary:
      "My deepest AI engineering build — a local-first desktop Agent OS uniting natural voice control, a full chat UI, local LLM routing, autonomous research, and real Windows execution.",
    color: "#A78BFA",
    liveUrl: null,
    liveLabel: null,
    dateCreated: "2025–2026",
    genre: "Desktop AI Agent OS",
    whatsInside: [
      {
        name: "Electron + Python Dual Runtime",
        detail: "Responsive desktop shell bridged cleanly to a Python AI orchestration and OS-execution backend.",
      },
      {
        name: "Voice Pipeline & Full Chat UI",
        detail: "Hands-free speech-to-action control paired with a persistent, inspectable desktop chat workspace.",
      },
      {
        name: "Local LLM & Autonomous Research",
        detail: "Local-first model orchestration with structured tool calling and multi-step autonomous web research.",
      },
      {
        name: "Safe Windows OS Execution",
        detail: "Direct desktop automation, file workflows, and system task execution designed with explicit guardrails.",
      },
    ],
    metrics: [
      { label: "Current release", value: "v5.13.0" },
      { label: "Runtime stack", value: "Electron + Py" },
      { label: "Architecture", value: "Local-First OS" },
    ],
    what:
      "PC Voice Agent (v5.13.0) is my core AI engineering mega-project: a local-first Windows desktop AI Agent OS. It goes far beyond a simple voice wrapper by combining real-time voice interaction, a full desktop chat interface, local LLM orchestration, autonomous research, and direct Windows task execution.",
    why:
      "I wanted to move past calling hosted chat APIs and genuinely understand how real-world AI agents work under the hood — latency, local inference, IPC reliability, tool execution, and desktop UX.",
    how: [
      "Architected a dual-runtime system pairing an Electron desktop interface with a Python agent core for model orchestration and OS-level tools.",
      "Integrated voice capture, transcription, and intent routing alongside a full chat interface so complex tasks stay inspectable.",
      "Built autonomous research and multi-step execution loops capable of reading context, invoking local tools, and completing desktop workflows.",
      "Iterated through dozens of versions up to v5.13.0, refining stability, memory handling, and execution safety at every step.",
    ],
    hurdles: [
      "Keeping Electron-to-Python IPC fast, resilient, and free of zombie processes or race conditions across long sessions.",
      "Balancing local LLM latency and memory constraints on consumer Windows hardware while maintaining reliable tool calling.",
      "Designing safe OS-level execution boundaries so autonomous actions remain predictable and recoverable.",
    ],
    stack: ["Electron", "Python", "Local LLMs", "Voice Pipeline", "IPC Architecture", "Windows Automation", "Agent Tooling"],
    proves:
      "Deep, persistent AI systems engineering — pushing a complex local-first desktop Agent OS through real technical struggles to v5.13.0.",
  },
  {
    slug: "personal-pc-control-system",
    num: "03",
    categoryId: "ai-systems",
    category: "Applied AI & Systems",
    status: "Active · Mobile-to-PC",
    featured: false,
    title: "Personal PC Control System",
    tagline: "Dedicated mobile-to-PC remote control system built with AI engineering & systems learning.",
    summary:
      "A practical mobile-to-desktop remote control bridge that lets me operate and command my Windows PC directly from my phone — engineered cleanly as a control system, distinct from PC Voice Agent.",
    color: "#34D399",
    liveUrl: null,
    liveLabel: null,
    dateCreated: "2025–2026",
    genre: "Mobile-to-PC Control System",
    whatsInside: [
      {
        name: "Mobile Control Interface",
        detail: "Lightweight mobile frontend designed for fast, reliable one-handed desktop command execution.",
      },
      {
        name: "Desktop Bridge & Command Layer",
        detail: "Local PC receiver translating mobile actions into responsive desktop and browser controls.",
      },
      {
        name: "Companion Modules & Extensions",
        detail: "Supporting browser/desktop helper modules unified under one coherent control architecture.",
      },
    ],
    metrics: [
      { label: "Direction", value: "Mobile → PC" },
      { label: "Category", value: "Control System" },
      { label: "Built with", value: "AI Engineering" },
    ],
    what:
      "Personal PC Control System is a dedicated mobile-to-PC remote control system built to operate my desktop directly from my phone. It is intentionally framed as a control system — not an autonomous agent — and kept completely distinct from PC Voice Agent.",
    why:
      "Solving a real daily workflow problem (controlling a desktop remotely from mobile) was one of the fastest ways to deepen my practical systems programming, networking, and AI-assisted engineering skills.",
    how: [
      "Designed a clean client-host bridge connecting a mobile control interface to a local Windows receiver.",
      "Structured modular command handlers and companion browser/desktop utilities so new controls can be added without rewriting the core.",
      "Used AI engineering workflows to rapidly prototype, test, and harden cross-device communication and error recovery.",
    ],
    hurdles: [
      "Ensuring low-latency, dependable command execution across mobile and desktop environments.",
      "Keeping the architecture cleanly modularized across companion helpers and extensions without over-engineering.",
      "Separating deterministic remote control cleanly from autonomous AI agent behavior.",
    ],
    stack: ["Mobile Web / App UI", "Desktop Command Bridge", "WebSockets / Local API", "Browser Extensions", "AI-Assisted Engineering"],
    proves:
      "Pragmatic systems engineering and technical clarity — naming and architecting tools for what they actually do rather than wrapping everything in hype.",
  },
  {
    slug: "bizoveya",
    num: "04",
    categoryId: "ai-systems",
    category: "AI Platform & MCP",
    status: "Monorepo · Shipped",
    featured: false,
    title: "Bizoveya & Custom AI Chatbots",
    tagline: "Dual-app pnpm monorepo business builder, AI agent governance platform & MCP server.",
    summary:
      "An ambitious multi-app AI platform combining a business site builder, AI campaign/agent governance controls, a Model Context Protocol (MCP) server, and custom AI chatbots.",
    color: "#38BDF8",
    liveUrl: "https://github.com/sufi0900/bizoveya",
    liveLabel: "View Repository",
    dateCreated: "2025",
    genre: "AI Platform & MCP Server",
    whatsInside: [
      {
        name: "Dual-App pnpm Monorepo",
        detail: "Shared packages and cleanly separated workspaces built on Next.js 15 and TypeScript.",
      },
      {
        name: "AI Agent Governance Layer",
        detail: "Structured oversight and workflow orchestration for business AI campaigns and agent actions.",
      },
      {
        name: "Model Context Protocol (MCP) Server",
        detail: "Custom MCP server implementation exposing structured tools and context to AI clients.",
      },
      {
        name: "Custom AI Chatbots",
        detail: "Domain-tuned conversational assistants built with Vercel AI SDK and Supabase.",
      },
    ],
    metrics: [
      { label: "Architecture", value: "pnpm Monorepo" },
      { label: "Core stack", value: "Next.js 15" },
      { label: "Protocol", value: "MCP Server" },
    ],
    what:
      "Bizoveya is a dual-app pnpm monorepo combining a business site builder, an AI agent governance platform, and a custom MCP server, built alongside my custom AI chatbot systems.",
    why:
      "As AI agents moved into business workflows, I wanted hands-on experience architecting monorepos, multi-app auth/data boundaries, and Model Context Protocol (MCP) tooling.",
    how: [
      "Structured a dual-app pnpm monorepo with shared UI/config packages on Next.js 15 and Supabase.",
      "Integrated Vercel AI SDK for streaming responses, structured tool calling, and custom chatbot workflows.",
      "Implemented an MCP server layer so external AI clients can interact with platform capabilities safely.",
    ],
    hurdles: [
      "Managing shared TypeScript types, build pipelines, and environment boundaries across a dual-app pnpm monorepo.",
      "Designing clean governance and tool-execution contracts for MCP and Vercel AI SDK.",
    ],
    stack: ["Next.js 15", "pnpm Monorepo", "Vercel AI SDK", "MCP Server", "Supabase", "TypeScript"],
    proves:
      "Modern full-stack AI platform architecture — from monorepo engineering to MCP servers and agent governance.",
  },
  {
    slug: "voxfolio-3d",
    num: "05",
    categoryId: "ai-systems",
    category: "Applied AI Build",
    status: "Hackathon · First AI Build",
    featured: false,
    title: "Voxfolio 3D",
    tagline: "Voice-directed 3D portfolio builder — my first standalone AI build.",
    summary:
      "Built for the AssemblyAI Voice Agent Hackathon: speak your background and design preferences, and watch an interactive 3D portfolio take shape in real time.",
    color: "#F97316",
    liveUrl: "https://github.com/sufi0900",
    liveLabel: "View on GitHub",
    dateCreated: "2025",
    genre: "Voice-Directed 3D Web App",
    whatsInside: [
      {
        name: "AssemblyAI Voice Agent Pipeline",
        detail: "Real-time voice capture and intent extraction turning spoken instructions into structured portfolio state.",
      },
      {
        name: "Interactive 3D Portfolio Canvas",
        detail: "Dynamic 3D scene rendering updated live from voice-directed commands.",
      },
    ],
    metrics: [
      { label: "Milestone", value: "1st AI Build" },
      { label: "Event", value: "AssemblyAI" },
      { label: "Interface", value: "Voice → 3D" },
    ],
    what:
      "Voxfolio is a Voice-Directed 3D Portfolio Builder created for the AssemblyAI Voice Agent Hackathon — marking my transition from pure web/SEO development into building interactive AI-native software.",
    why:
      "Shipping under hackathon constraints forced me to connect real-time speech pipelines directly to interactive 3D frontend state for the very first time.",
    how: [
      "Connected AssemblyAI real-time speech transcription to structured state updates.",
      "Mapped spoken user commands directly into interactive 3D portfolio layout and content changes.",
      "Shipped an end-to-end working prototype under strict hackathon deadlines.",
    ],
    hurdles: [
      "Translating messy, conversational spoken input into deterministic 3D UI mutations without breaking scene state.",
      "Managing real-time audio streaming latency alongside interactive 3D rendering in the browser.",
    ],
    stack: ["AssemblyAI", "Voice Agents", "3D Web UI", "Next.js", "React"],
    proves:
      "Fast first-principles execution in unfamiliar territory — going from zero voice-agent experience to a working voice-to-3D application.",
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
