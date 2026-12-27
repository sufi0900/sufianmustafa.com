// app/projects/pc-voice-agent/pcVoiceAgentData.js
// Single source of truth for /projects/pc-voice-agent deep dive (definitive client-facing edition)

const R2_BASE = "https://assets.sufianmustafa.com/projects/pc-voice-agent";
const ASSET_VER = "v=10";

export const PC_VOICE_ASSETS = {
  logo: {
    src: "/images/projects/logos/pc-voice-agent-logo.svg",
    width: 128,
    height: 128,
    alt: "PC Voice Agent brand emblem — obsidian and cobalt microphone capsule with acoustic wave arcs",
  },
  heroWorkspace: {
    src: `${R2_BASE}/pc-voice-agent-hero-workspace.webp?${ASSET_VER}`,
    width: 1344,
    height: 756,
    alt: "PC Voice Agent v5.13.0 local-first Windows desktop AI Agent OS showcase featuring unified voice and chat controls, interleaved action receipts, and 3.8s local 9B warm turns",
    caption:
      "PC Voice Agent (v5.13.0): A local-first Windows desktop AI Agent OS powered by a quantized 9B model delivering 3–5 second warm turns, quiet close-mic voice control, and receipt-verified execution.",
  },
  intentRouting: {
    src: `${R2_BASE}/pc-voice-agent-intent-routing.webp?${ASSET_VER}`,
    width: 1248,
    height: 832,
    alt: "Universal Intent Router visual showing spoken English commands passing through structured decision routing, live window matching, and confidence gating into verified desktop actions or natural chat",
    caption:
      "Universal Intent Router: Natural spoken commands pass through structured decision routing, live window/tab matching, and confidence gating so desktop tools fire accurately while conversational questions stay in chat.",
  },
  deepResearch: {
    src: `${R2_BASE}/pc-voice-agent-deep-research.webp?${ASSET_VER}`,
    width: 1248,
    height: 832,
    alt: "Autonomous Multi-Wave Web Research Engine showing credit-protected search gating, 20-page crash-safe checkpointing, claim-by-claim fact auditing, and grounded research briefs",
    caption:
      "Autonomous Multi-Wave Research Engine: Gates web search to genuine knowledge gaps, checkpoints up to 20 crawled pages for crash recovery, and audits factual claims against source passages before streaming cited briefs.",
  },
  voiceOsControl: {
    src: `${R2_BASE}/pc-voice-agent-voice-os-control.webp?${ASSET_VER}`,
    width: 1248,
    height: 832,
    alt: "Three-module architectural showcase of Quiet Close-Mic Voice & Unified 3-Input Pipeline, Multi-Profile Windows & Browser Control with Human Handoff, and Receipt-Verified Execution",
    caption:
      "End-to-end local execution architecture: whisper-sensitive close-mic voice capture and Speak-Short/Show-Rich delivery connected to multi-profile browser/Windows automation, human handoff gates, and receipt-verified replies.",
  },
  docsDashboard: {
    src: `${R2_BASE}/pc-voice-agent-docs-dashboard.webp?${ASSET_VER}`,
    width: 1248,
    height: 832,
    alt: "Ascending engineering milestone timeline from v0.1 to v5.13.0 representing 100+ iterative versions, research-first engineering logs, 1,000+ automated tests, and 54,000+ lines of code",
    caption:
      "Disciplined solo engineering from v0.1 to v5.13.0: 100+ iterative versions guided by research-first documentation, 1,000+ automated tests, and 54,000+ lines of production code.",
  },
};

export const PC_VOICE_TOC = [
  { id: "overview", num: "01", title: "The 9B Local-First Thesis", shortLabel: "Overview" },
  { id: "local-9b-orchestration", num: "02", title: "3–5s Warm Turns on a 9B Model", shortLabel: "9B Engine" },
  { id: "intent-classifier", num: "03", title: "Universal Intent Routing", shortLabel: "Intent Router" },
  { id: "conversation-memory", num: "04", title: "Unified 3-Input Chat & 4-Tier Memory", shortLabel: "Chat & Memory" },
  { id: "deep-research-engine", num: "05", title: "Smart Search & 20-Page Research", shortLabel: "Research" },
  { id: "os-voice-execution", num: "06", title: "Whisper-Ready Voice & OS Control", shortLabel: "Voice & OS" },
  { id: "evolution-documentation", num: "07", title: "100+ Versions & Research-First Craft", shortLabel: "100+ Versions" },
  { id: "hurdles-audit", num: "08", title: "6 Hard Engineering Hurdles Solved", shortLabel: "Hurdles" },
  { id: "faq", num: "09", title: "Architecture FAQ", shortLabel: "FAQ" },
];

export const PC_VOICE_METRICS = [
  { value: "v5.13.0", label: "Active Agent OS Release" },
  { value: "100+", label: "Iterative Versions (v0.1 → v5.13)" },
  { value: "54,000+", label: "Lines of Production Code" },
  { value: "1,000+", label: "Automated Verification Tests" },
  { value: "3–5s", label: "Warm Local 9B Turn Time" },
  { value: "3-in-1", label: "Text · Voice Note · Live Call" },
];

export const TURN_PIPELINE_STAGES = [
  {
    id: "vad",
    label: "1. Whisper-Ready Voice",
    kicker: "Quiet Close-Mic Detection & Anti-Hallucination",
    badge: "Unlimited Voice Pipeline",
    summary:
      "Engineered to capture even very soft or whispered close-mic speech cleanly without false cutoffs or background fan hiss holding the mic open. Full-recording final decoding at deterministic temperature 0 eliminates phantom apology loops and invented silence paragraphs.",
    invariants: [
      "Processed-signal gain and compression feed neural VAD with whisper-formant sensitivity",
      "Unlimited-duration voice notes and live calls with selectable pause modes (3.5s, 6s patient, or manual finish)",
      "Zero-temperature final decoding ensures provisional captions never overwrite the real spoken instruction",
    ],
    latencyBudget: "Sub-second local voice gating with half-duplex echo protection and barge-in support.",
  },
  {
    id: "router",
    label: "2. Intent Router",
    kicker: "Fast Rules → Structured Decision Routing",
    badge: "Structured JSON Gate",
    summary:
      "High-confidence fast paths handle clear direct commands immediately, while nuanced or conversational phrasings route through a strict structured-output decision layer (temperature 0, zero reasoning-token overhead) validated against live desktop state.",
    invariants: [
      "Every action target is verified verbatim against live open Chrome/Edge/Brave tabs, notes, and Windows apps",
      "Strict confidence gating (≥ 0.65) falls back safely to conversation—zero guessed targets",
      "Conceptual questions, math, hypotheticals, and negative requests ('don't close that') bypass tools automatically",
    ],
    latencyBudget: "Under 1 second warm structured routing with reasoning overhead disabled.",
  },
  {
    id: "shortlist",
    label: "3. Smart Tool Shortlisting",
    kicker: "Protecting a 9B Context Window on 8 GB VRAM",
    badge: "2–5 Active Tools / Turn",
    summary:
      "Handing dozens of tool schemas to a local 9B model degrades accuracy and stalls prefill on consumer GPUs. A dynamic per-turn shortlister exposes only the 2–5 most relevant tools inside a disciplined 4K context budget, backed by a serialized local GPU queue.",
    invariants: [
      "Serialized local inference queue eliminates GPU contention across overlapping requests",
      "Warm VRAM residency keeps the quantized 9B model ready without cold reload stalls",
      "Optional multi-provider failover switcher supports cloud models while defaulting to strict local Ollama mode",
    ],
    latencyBudget: "3–5 second end-to-end warm turns on Intel Core i7 + AMD RX 580 8 GB VRAM.",
  },
  {
    id: "execution",
    label: "4. Live Execution & Recovery",
    kicker: "Interleaved Action Streams & Mid-Turn Rethinking",
    badge: "Per-Chat Isolated Execution",
    summary:
      "Approved actions run across an authenticated loopback bridge with ChatGPT/Gemini-style collapsible step-by-step action timelines, per-chat isolated browser profiles, and a dynamic mid-turn recovery engine that adapts if channels connect mid-task.",
    invariants: [
      "Dynamic mid-turn rethinking re-probes newly connected accounts or channels to finish inside the same turn",
      "CAPTCHA, login, and 2FA barriers pause automatically for clean human handoff",
      "Unsaved-form checks protect open browser tabs before any close or navigation action",
    ],
    latencyBudget: "Millisecond-level OS and DOM actions with live elapsed-time step tracking.",
  },
  {
    id: "grounding",
    label: "5. Speak-Short / Show-Rich",
    kicker: "Receipt-Verified Zero-Lie Dual Delivery",
    badge: "Verified Output Engine",
    summary:
      "Before a single word reaches chat or local neural TTS, a deterministic grounding layer verifies every desktop claim against actual turn receipts—then speaks a crisp summary aloud while rendering rich tables, receipts, and saved-file links on screen.",
    invariants: [
      "Unbacked desktop confirmations ('I've done that') are intercepted and corrected automatically",
      "Dual presentation engine keeps spoken replies concise while preserving rich structured visual output",
      "Right-side Scheduled / Outputs / Sources drawer keeps long-running work inspectable at a glance",
    ],
    latencyBudget: "Instant deterministic post-check with smooth word-by-word token streaming.",
  },
];

export const OS_SUBSYSTEMS = [
  {
    id: "voice",
    tab: "Quiet Voice & Calls",
    heading: "Unified 3-Input Voice Pipeline & Close-Mic Whisper Detection",
    files: "Text Chat · Voice Notes · Live Voice Calls",
    summary:
      "Unifies Text Chat, Recorded Voice Notes, and Direct Live Voice Calls under one reasoning brain—engineered specifically to hear soft/whispered close-mic speech accurately while blocking room noise and Whisper silence hallucinations.",
    highlights: [
      "Whisper-sensitive neural VAD with energy fallback captures quiet speech without premature cutoffs",
      "Unlimited-duration voice notes and live calls with 3.5s normal, 6s patient thinking pause, or manual finish",
      "Half-duplex echo protection pauses the mic while speaking, paired with Speak-Short / Show-Rich dual delivery",
    ],
  },
  {
    id: "browser",
    tab: "Multi-Profile Browser",
    heading: "Multi-Profile Browser Bridge & Per-Chat Isolated Pools",
    files: "Chrome · Edge · Brave · Per-Chat Profiles",
    summary:
      "Combines per-chat isolated browser automation profiles with a custom Manifest V3 extension across Chrome, Edge, and Brave—identifying exact profile, window, tab position, and host before reading, capturing, or navigating.",
    highlights: [
      "Maps open browser tabs across multiple profiles into verifiable live targets before any switch or read",
      "Captures clean extracted page notes with direct saved-file links and opt-in tab screenshots",
      "Checks site permissions and unsaved forms before closing tabs, and pauses automatically on CAPTCHAs/2FA",
    ],
  },
  {
    id: "windows",
    tab: "Windows 11 OS",
    heading: "Native Windows 11 UI Automation & Scoped File Workflows",
    files: "Win32 UI Automation · Capability Contracts",
    summary:
      "Bridges native Windows 11 UI automation, open-window inspection, targeted screenshot capture, and atomic file operations across local drives and workspace folders under strict per-adapter capability boundaries.",
    highlights: [
      "Explicit capability contracts define exactly which OS actions each adapter is permitted to execute",
      "Inspects real open desktop windows and executes verified file I/O with progressive byte checks",
      "Atomic file writes protect workspace state and saved outputs against corruption on unexpected exits",
    ],
  },
  {
    id: "research",
    tab: "Deep Research",
    heading: "Credit-Protected Search Gate & 20-Page Crash-Safe Research",
    files: "Smart Search Gate · Multi-Wave Auditing",
    summary:
      "Compensates for a 9B model's smaller parametric memory with a credit-protected search gate (preventing unnecessary web queries on personal turns) and a multi-wave deep research engine with 20-page crash recovery.",
    highlights: [
      "Smart search gating with caching triggers web lookup only on genuine knowledge gaps",
      "Checkpoints up to 20 crawled pages to disk so network drops or restarts resume without lost progress",
      "Negation-safe follow-up parsing, false-premise checks, and claim-by-claim auditing before word-by-word streaming",
    ],
  },
  {
    id: "scheduler",
    tab: "Streams & Scheduler",
    heading: "Interleaved Action Streams, Mid-Turn Recovery & Durable Jobs",
    files: "Collapsible Timelines · Durable Scheduling",
    summary:
      "Renders frontier collapsible step-by-step action timelines alongside a right-side Scheduled / Outputs / Sources drawer, paired with dynamic mid-turn recovery and occurrence-tracked background scheduling.",
    highlights: [
      "Collapsible action dropdowns show real elapsed time and every verified file, browser, and wait step",
      "Dynamic mid-turn rethinking detects newly connected accounts mid-execution and completes the workflow in-turn",
      "Occurrence-tracked durable scheduling prevents duplicate background runs after desktop restarts",
    ],
  },
  {
    id: "security",
    tab: "Safety & Grounding",
    heading: "Loopback Isolation, Consent Gates & Zero-Lie Replies",
    files: "Authenticated Local Control · Receipt Verification",
    summary:
      "Hardens autonomous desktop execution with loopback-only service binding, authenticated local IPC, contextual approval dialogs for sensitive operations, and deterministic receipt-verified responses.",
    highlights: [
      "Loopback-only local architecture keeps desktop control strictly off external networks",
      "Contextual approval prompts intercept destructive file or external system actions before execution",
      "Receipt-grounded reply checking guarantees the assistant never fabricates completed tasks",
    ],
  },
];

export const PC_VOICE_HURDLES = [
  {
    title: "Detecting Soft & Whispered Close-Mic Speech Without Hallucinations or Cutoffs",
    problem:
      "Standard desktop voice pipelines either miss quiet/whispered speech completely, cut the user off mid-thought, stay stuck open on room/fan hiss, or trigger notorious Whisper hallucinations (repetitive apology loops and invented paragraphs on silence or breathing).",
    solution:
      "Engineered processed-signal gain/compression into neural VAD with whisper-formant close-mic sensitivity and an energy fallback, locked deterministic temperature-0 full-recording decoding with acoustic speech-evidence gating, removed the 55-second call cap, and added selectable pause modes (3.5s normal, 6s patient, or manual finish).",
  },
  {
    title: "Achieving 3–5 Second Warm Turns on a Local 9B Model With 8 GB VRAM",
    problem:
      "Running a 9-billion-parameter quantized model locally on consumer hardware (Intel Core i7 + AMD RX 580 8 GB) initially suffered from 20-second prefill stalls, GPU contention from overlapping calls, and tool-selection errors when too many tools were exposed at once.",
    solution:
      "Built a serialized local inference queue, locked warm VRAM residency inside a disciplined 4K context window, and engineered dynamic 2–5 tool shortlisting per turn—cutting warm response times down to 3–5 seconds while adding an optional cloud-provider failover switcher.",
  },
  {
    title: "Breaking the Natural Speech vs. Windows Multi-Tasking Failure Cycle",
    problem:
      "Once conversational dialogue became strong, expanding into live Windows 11 and multi-profile browser tasking exposed a classic brittle-rules cycle: rigid keyword matchers broke on casual phrasing and speech typos, while unconstrained LLM routing risked guessing nonexistent window targets or firing tools during normal Q&A.",
    solution:
      "Engineered the v5.13.0 Universal Intent Router combining deterministic fast paths with a temperature-0 structured-output classifier that validates every target verbatim against live Chrome/Edge/Brave tabs and Windows state, enforces confidence gating (≥ 0.65), and automatically skips conceptual, math, or negative queries.",
  },
  {
    title: "Unifying Text Chat, Voice Notes & Live Calls With Mid-Turn Recovery",
    problem:
      "Treating voice calls, voice notes, and text chat as disconnected modes creates fractured memory, echo feedback loops, walls of unreadable text spoken aloud, and brittle workflows that abort completely whenever a single external account or browser channel is not yet ready.",
    solution:
      "Unified all three input modes into a single reasoning brain with half-duplex echo protection, Speak-Short / Show-Rich dual delivery, collapsible step-by-step action timelines, per-chat isolated browser profiles, and dynamic mid-turn recovery that re-probes newly connected channels before finishing the turn.",
  },
  {
    title: "Eliminating Hallucinated Desktop Confirmations From Small Local Models",
    problem:
      "Compact local models frequently generate polite confirmations claiming they saved a file, clicked a button, or switched a tab even when a tool call failed or was never executed—eroding user trust immediately.",
    solution:
      "Implemented end-to-end execution receipts paired with a deterministic reply-grounding guard so every desktop action claimed in chat or speech must match a verified receipt from that exact turn, backed by automatic human handoff on CAPTCHAs and 2FA screens.",
  },
  {
    title: "Sustaining Credit-Protected Multi-Wave Web Research Without Drift or Data Loss",
    problem:
      "Naïve web-search agents burn search credits on simple personal questions, lose progress when long crawls hit network drops or restarts, misparse follow-up critiques as exclusion filters, and drift factually across multiple sources.",
    solution:
      "Built a credit-protected smart search gate with caching paired with a 20-page crash-recoverable disk-checkpointing pipeline, negation-safe follow-up parsing, false-premise detection, and claim-by-claim passage auditing before streaming the final cited brief word by word.",
  },
];

export const PC_VOICE_FAQS = [
  {
    q: "How does PC Voice Agent achieve 3–5 second warm turns on a local 9B model with only 8 GB VRAM?",
    a: "Five architectural optimizations work together: a serialized local inference queue that eliminates GPU contention, warm VRAM residency to avoid cold reloads, a disciplined 4K context window, dynamic 2–5 tool shortlisting per turn, and fast temperature-0 structured-output intent routing without unnecessary reasoning token overhead.",
  },
  {
    q: "How does the agent detect very quiet or whispered speech without hallucinating on background noise?",
    a: "It feeds gain-conditioned audio into neural voice activity detection tuned for whisper-formant close-mic sensitivity with an energy fallback, uses selectable pause windows (3.5s normal, 6s patient thinking pause, or manual finish) with no 55-second call cap, and decodes the full final recording at deterministic temperature 0 with acoustic speech-evidence gating so room noise or breathing never triggers phantom apology loops or invented paragraphs.",
  },
  {
    q: "How do Text Chat, Voice Notes, and Live Voice Calls work together?",
    a: "All three input modes share one unified reasoning brain, memory system, and desktop execution engine. Live calls use half-duplex echo protection and barge-in handling, while the Speak-Short / Show-Rich delivery engine speaks concise summaries aloud via local neural TTS while rendering rich structured tables, collapsible action timelines, and saved-file links in the workspace.",
  },
  {
    q: "How is PC Voice Agent (v5.13.0) different from Personal PC Control System (v3.20)?",
    a: "PC Voice Agent (v5.13.0) is a local-first Windows desktop AI Agent OS built around a 9B local language model for natural voice and chat conversation, autonomous multi-page web research, and multi-step desktop tasking. Personal PC Control System (v3.20) is a completely separate, deterministic mobile-to-PC remote control bridge over Tailscale Serve HTTPS with zero LLM loop.",
  },
  {
    q: "How does the agent decide when to run a desktop tool versus simply answering in chat?",
    a: "It uses a two-stage intent architecture: deterministic fast paths handle explicit commands, while nuanced natural speech passes through a structured-output classifier validated verbatim against live multi-profile Chrome/Edge/Brave tabs and Windows state. Low-confidence intents, math, conceptual questions, and negative instructions ('don't close that') stay safely in conversation.",
  },
  {
    q: "How does the autonomous Deep Web Research Engine protect search credits and stay grounded?",
    a: "A smart search gate with caching triggers web lookup only on genuine knowledge gaps rather than personal or local questions. When deep research runs, it checkpoints up to 20 crawled pages to disk for crash recovery, parses follow-up negations safely, checks for false premises, and audits factual claims against source passages before streaming the cited synthesis word by word.",
  },
  {
    q: "What prevents the agent from taking unsafe actions or faking completed Windows tasks?",
    a: "Four layered safeguards: a loopback-only authenticated local control plane, strict per-adapter capability contracts (including unsaved-form checks before closing tabs), automatic human handoff pauses for CAPTCHAs and 2FA screens, and deterministic receipt verification that blocks any unbacked claim of desktop execution.",
  },
  {
    q: "Did you use LangChain or CrewAI, and why did this take 100+ iterative versions?",
    a: "No—the conversation core, 4-tier cognitive memory, tool shortlisting, voice pipeline, and receipt grounding were engineered from scratch so every token of the local 4K context budget stayed fast and transparent on consumer hardware. Iterating across 100+ versions (v0.1 → v5.13.0) with research-first engineering logs and 1,000+ automated tests systematically solved real hardware, voice, memory, and OS reliability edge cases.",
  },
];
