// app/faq/faqs.ts

export interface FAQItem {
  cat: string;
  question: string;
  answer: string;
}

export const categoriesData = [
  { id: "all", label: "All", iconName: "Search" },
  { id: "identity", label: "Identity & Role", iconName: "Layers" },
  { id: "technical", label: "Technical", iconName: "Cpu" },
  { id: "lionxe", label: "LIONXE™", iconName: "Shield" },
  { id: "career", label: "Projects & Roadmap", iconName: "Globe2" },
  { id: "engagement", label: "Working Together", iconName: "Briefcase" },
];

export const faqsData: FAQItem[] = [
  // ==========================================
  // IDENTITY & ROLE
  // ==========================================
  {
    cat: "identity",
    question: "Who is Sufian Mustafa?",
    answer:
      "Sufian Mustafa is a Founder & AI SEO Builder holding a BCS and an MSc in Computer Science from Abdul Wali Khan University Mardan (AWKUM). He is the solo founder of DoItWithAI.tools (100+ free SEO tools and an AI Content Writer Studio), the builder behind PC Voice Agent (v5.13.0), Personal PC Control System, Bizoveya, and Voxfolio 3D, the author of a 190-page 87-Site Enterprise SEO Audit, and the creator of the LIONXE™ 4-gate quality framework."
  },
  {
    cat: "identity",
    question: "What does 'Founder & AI SEO Builder' mean?",
    answer:
      "It reflects how I actually work: combining technical SEO, AI search visibility (AEO/GEO), and full-stack software engineering into real shipped products instead of operating in disconnected silos. Beyond search, I use AI and first-principles thinking to enter new domains from scratch—shipping autonomous desktop agents, custom chatbots, MCP servers, and research frameworks."
  },
  {
    cat: "identity",
    question: "How does AI-augmented engineering differ from blind 'vibe coding'?",
    answer:
      "I spent years learning web development manually—HTML5, CSS3, core JavaScript, React, the MERN stack, and Next.js—alongside an MSc in Computer Science. That foundation lets me design clean data models, caching layers, and system boundaries up front, use AI to accelerate execution, and verify every build against real logs and edge cases."
  },
  {
    cat: "identity",
    question: "What is DoItWithAI.tools?",
    answer:
      "DoItWithAI.tools is my flagship commercial AI SEO platform—built solo on Next.js, TypeScript, Cloudflare Workers, Upstash Redis, Supabase, and Sanity CMS. It brings together 100+ free SEO and content tools, an AI Content Writer Studio with editorial scoring and credit-metered workflows, 950+ curated prompts, and structured JSON-LD entity architecture."
  },

  // ==========================================
  // THE LIONXE FRAMEWORK
  // ==========================================
  {
    cat: "lionxe",
    question: "What is the LIONXE™ Framework?",
    answer:
      "The LIONXE™ Framework is a proprietary four-gate, 16-criterion digital quality blueprint I designed to evaluate whether a web platform is built for long-term organic resilience. Its four sequential gates—Logic & Longevity (L), Internal Optimization (IO), Non-Negotiable Integrity (N), and Exceptional Execution (XE)—ensure surface-level tweaks never mask deep structural flaws."
  },
  {
    cat: "lionxe",
    question: "How does the LIONXE™ Framework evaluate digital assets?",
    answer:
      "It evaluates sites in strict sequence: Logic & Longevity checks whether the architecture compounds or creates technical debt; Internal Optimization audits crawlability, indexation, caching, and schema; Non-Negotiable Integrity flags doorway pages, cannibalization, and compliance risks; and Exceptional Execution tests whether content and UX stand apart from thin AI commodities."
  },
  {
    cat: "lionxe",
    question: "Why was the LIONXE™ Framework created?",
    answer:
      "It grew directly out of a 190-page, 15-chapter forensic audit I conducted on an 87-website commercial network spanning 226,200+ URLs. Automated SEO checklists missed severe structural fragmentation, doorway-page cannibalization, and operational bottlenecks. LIONXE™ codified the exact diagnostic rules needed to catch root causes early."
  },

  // ==========================================
  // TECHNICAL EXPERTISE
  // ==========================================
  {
    cat: "technical",
    question: "What makes Sufian Mustafa's approach different from traditional SEO?",
    answer:
      "Traditional SEO often stops at keyword spreadsheets and generic blog posts. I treat search visibility as an engineering and information-architecture problem—combining Next.js SSR/ISR, 3-tier edge caching, 7+ JSON-LD entity schemas, and pillar-cluster content hubs designed for both Google rankings and citations inside Google AI Overviews, ChatGPT, and Perplexity."
  },
  {
    cat: "technical",
    question: "How does Sufian Mustafa research complex digital ecosystems?",
    answer:
      "I use an evidence-first diagnostic process: inspecting live URL trees, Search Console data, canonical and redirect behavior, internal link distribution, structured data, and real user workflows. Every recommendation is tied to concrete structural evidence rather than generic tool scores."
  },
  {
    cat: "technical",
    question: "What technologies and stacks do you build with?",
    answer:
      "For web and AI SaaS: Next.js 14/15 (App Router), React, TypeScript, Tailwind CSS, Cloudflare Workers, Upstash Redis, Supabase, Sanity CMS, and Node.js. For applied AI systems: Electron, Python, Vercel AI SDK, Model Context Protocol (MCP) servers, structured prompt pipelines, and Chrome extensions."
  },

  // ==========================================
  // PROJECTS & ROADMAP
  // ==========================================
  {
    cat: "career",
    question: "How do PC Voice Agent and Personal PC Control System differ?",
    answer:
      "They are two distinct projects built for different needs. PC Voice Agent (v5.13.0) is my core applied-AI mega-project: a local-first Windows Electron + Python Agent OS capable of voice-driven multi-step reasoning and tool execution. Personal PC Control System (v3.20) is not an agent—it is a deterministic mobile-to-PC remote control web dashboard and Chrome extension built for fast, reliable remote control from a phone."
  },
  {
    cat: "career",
    question: "What is Sufian Mustafa building next?",
    answer:
      "My primary focus is growing DoItWithAI.tools and evolving its Content Writer Studio toward ContentGrit—a unified Content OS for AI SEO and editorial authority—while continuing to refine PC Voice Agent and publishing deep-dive engineering build logs on sufianmustafa.com."
  },

  // ==========================================
  // WORKING TOGETHER / ENGAGEMENT
  // ==========================================
  {
    cat: "engagement",
    question: "How do client engagements work—and are you open to remote roles?",
    answer:
      "Client engagements are async-first (written diagnostics, clean pull requests, and Loom walkthroughs with minimal meetings) across three core tracks: Async Technical & AI SEO Audits, AI SEO & Next.js Search Architecture Sprints, and Custom AI Systems/Chatbots. Alongside client sprints, I am also open to select remote AI SEO or AI Product Builder roles with product-led teams."
  }
];
