// app/projects/pc-voice-agent/pcVoiceAgentData.js
// Single source of truth for /projects/pc-voice-agent deep dive (public executive edition)

const R2_BASE = "https://assets.sufianmustafa.com/projects/pc-voice-agent";

export const PC_VOICE_ASSETS = {
  heroWorkspace: {
    src: `${R2_BASE}/pc-voice-agent-hero-workspace.webp`,
    width: 1344,
    height: 756,
    alt: "PC Voice Agent v5.13.0 local-first Windows desktop AI Agent OS showcase featuring a 3D acoustic voice orb, verified desktop action cards, and 3.8s local 9B warm turns",
    caption:
      "PC Voice Agent (v5.13.0): A local-first Windows desktop AI Agent OS powered by a quantized 9B model delivering 3–5 second warm turns, natural voice control, and receipt-verified execution.",
  },
  intentRouting: {
    src: `${R2_BASE}/pc-voice-agent-intent-routing.webp`,
    width: 1248,
    height: 832,
    alt: "Universal Intent Router visual showing spoken English commands passing through structured decision, live window matching, and confidence gating into verified desktop actions or natural chat",
    caption:
      "Universal Intent Router: Natural spoken commands pass through structured decision routing, live window matching, and confidence gating so desktop tools fire accurately while conversational questions stay in chat.",
  },
  deepResearch: {
    src: `${R2_BASE}/pc-voice-agent-deep-research.webp`,
    width: 1248,
    height: 832,
    alt: "Autonomous Multi-Wave Web Research Engine showing web pages streaming into a 20-page crash-safe checkpoint, claim-by-claim fact audit prism, and grounded research brief",
    caption:
      "Autonomous Multi-Wave Research Engine: Checkpoints up to 20 crawled pages for crash recovery and audits factual claims against source passages before delivering a cited synthesis.",
  },
  voiceOsControl: {
    src: `${R2_BASE}/pc-voice-agent-voice-os-control.webp`,
    width: 1248,
    height: 832,
    alt: "Three-module architectural showcase of the Local Voice Pipeline, Windows Control with Human Handoff, and Receipt-Verified Execution",
    caption:
      "End-to-end local execution architecture: close-mic voice capture and neural speech synthesis connected to controlled Windows/browser automation, human handoff gates, and receipt-verified replies.",
  },
  docsDashboard: {
    src: `${R2_BASE}/pc-voice-agent-docs-dashboard.webp`,
    width: 1248,
    height: 832,
    alt: "Ascending 3D engineering milestone timeline from v0.1 to v5.13.0 representing 100+ iterative versions, research-first engineering logs, 1,000+ automated tests, and 54,000+ lines of code",
    caption:
      "Disciplined solo engineering from v0.1 to v5.13.0: 100+ iterative versions guided by research-first documentation, 1,000+ automated tests, and 54,000+ lines of production code.",
  },
};

export const PC_VOICE_TOC = [
  { id: "overview", num: "01", title: "The 9B Local-First Thesis", shortLabel: "Overview" },
  { id: "local-9b-orchestration", num: "02", title: "3–5s Warm Turns on a 9B Model", shortLabel: "9B Engine" },
  { id: "intent-classifier", num: "03", title: "Universal Intent Routing", shortLabel: "Intent Router" },
  { id: "conversation-memory", num: "04", title: "Chat From Scratch & 4-Tier Memory", shortLabel: "Memory" },
  { id: "deep-research-engine", num: "05", title: "20-Page Crash-Safe Research", shortLabel: "Research" },
  { id: "os-voice-execution", num: "06", title: "Voice, Windows OS & Handoff", shortLabel: "OS & Voice" },
  { id: "evolution-documentation", num: "07", title: "100+ Versions & Research-First Craft", shortLabel: "100+ Versions" },
  { id: "hurdles-audit", num: "08", title: "Hard Engineering Hurdles Solved", shortLabel: "Hurdles" },
  { id: "faq", num: "09", title: "Architecture FAQ", shortLabel: "FAQ" },
];

export const PC_VOICE_METRICS = [
  { value: "v5.13.0", label: "Active Agent OS Release" },
  { value: "100+", label: "Iterative Versions (v0.1 → v5.13)" },
  { value: "54,000+", label: "Lines of Production Code" },
  { value: "1,000+", label: "Automated Verification Tests" },
  { value: "3–5s", label: "Warm Local 9B Turn Time" },
  { value: "Zero Cloud", label: "Core Local Inference & Voice" },
];

export const TURN_PIPELINE_STAGES = [
  {
    id: "vad",
    label: "1. Voice & Cleanup",
    kicker: "Close-Mic Capture & Transcript Hygiene",
    badge: "Local Speech Pipeline",
    summary:
      "Spoken commands pass through close-mic voice activity detection, local speech-to-text transcription, and fast transcript cleanup so speech recognition artifacts never confuse downstream reasoning.",
    invariants: [
      "Close-mic voice activity detection isolates speech cleanly in real desktop rooms",
      "Deterministic transcript cleanup normalizes typos and phrasing before routing",
      "Playback watchdogs and barge-in handling keep live voice sessions responsive",
    ],
    latencyBudget: "Sub-second local voice gating paired with streaming transcription.",
  },
  {
    id: "router",
    label: "2. Intent Router",
    kicker: "Fast Rules → Structured Decision Routing",
    badge: "Structured JSON Gate",
    summary:
      "High-confidence fast paths handle clear direct commands immediately, while nuanced or conversational phrasings route through a strict structured-output decision layer that classifies intent into bounded actions.",
    invariants: [
      "Every action target is validated verbatim against live observed browser tabs and desktop windows",
      "Low-confidence classifications fall back safely to conversation—zero guessed targets",
      "Purely conceptual, math, hypothetical, or negative requests bypass desktop tools automatically",
    ],
    latencyBudget: "Under 1 second warm structured routing with reasoning overhead disabled.",
  },
  {
    id: "shortlist",
    label: "3. Smart Tool Shortlisting",
    kicker: "Protecting a 9B Context Window",
    badge: "2–5 Active Tools / Turn",
    summary:
      "Feeding dozens of tool schemas into a local 9B model degrades accuracy and stalls prefill on consumer GPUs. A dynamic per-turn shortlister exposes only the 2–5 most relevant tools inside a disciplined 4K context window.",
    invariants: [
      "Serialized local inference queue eliminates GPU contention across overlapping requests",
      "Warm VRAM residency keeps the quantized 9B model ready without cold reload stalls",
      "Pre-execution planning prunes redundant tool loops before they waste tokens",
    ],
    latencyBudget: "3–5 second end-to-end warm turns on consumer 8 GB VRAM hardware.",
  },
  {
    id: "execution",
    label: "4. Controlled OS Execution",
    kicker: "Loopback Control Plane & Capability Contracts",
    badge: "Authenticated Local Bridge",
    summary:
      "Approved tool calls cross an authenticated loopback bridge to execute browser automation, tab-extension inspection, Windows UI automation, and file workflows—returning structured execution receipts for every step.",
    invariants: [
      "CAPTCHA, login, and 2FA barriers pause automatically for clean human handoff",
      "Every browser, file, and window operation produces a verifiable execution receipt",
      "Durable background scheduling tracks recurring jobs safely across desktop restarts",
    ],
    latencyBudget: "Millisecond-level OS and DOM actions bounded by explicit timeouts.",
  },
  {
    id: "grounding",
    label: "5. Zero-Lie Grounded Reply",
    kicker: "Blocking Hallucinated Desktop Claims",
    badge: "Receipt-Verified Output",
    summary:
      "Before a single word reaches the chat stream or local voice synthesizer, a deterministic grounding layer verifies the reply against real turn receipts—preventing the model from ever claiming it completed an action that did not run.",
    invariants: [
      "Unbacked desktop action assertions are intercepted and corrected automatically",
      "Collapsible activity receipt cards let users inspect every verified step",
      "Token-by-token streaming paired with local neural TTS delivers crisp visual and spoken output",
    ],
    latencyBudget: "Instant deterministic post-check with zero extra model round-trip.",
  },
];

export const OS_SUBSYSTEMS = [
  {
    id: "voice",
    tab: "Local Voice",
    heading: "End-to-End Local Voice Pipeline",
    files: "Close-Mic VAD · Local STT · Neural TTS",
    summary:
      "A complete local speech loop engineered for everyday desktop microphones: close-mic voice activity detection, local Whisper transcription, transcript normalization, and natural local neural text-to-speech.",
    highlights: [
      "Zero cloud audio APIs required for core hands-free desktop voice sessions",
      "Supports quick voice commands, longer spoken instructions, and smooth barge-in",
      "Built-in audio watchdogs prevent stuck playback states during multi-turn sessions",
    ],
  },
  {
    id: "browser",
    tab: "Browser & Tabs",
    heading: "Multi-Browser Automation & Live Tab Bridge",
    files: "Playwright · Manifest V3 Tab Extension",
    summary:
      "Combines headless/headed browser automation with a custom Manifest V3 extension for Chrome, Edge, and Brave—giving the agent live awareness of open tabs, clean page-note extraction, and safe form interaction.",
    highlights: [
      "Maps open browser tabs into verifiable live targets before any switch or read",
      "Captures clean extracted notes from open web pages with direct saved-file links",
      "Automatically pauses for human handoff whenever CAPTCHAs or 2FA gates appear",
    ],
  },
  {
    id: "windows",
    tab: "Windows OS",
    heading: "Native Windows Automation & Screen Context",
    files: "Win32 UI Automation · Capability Contracts",
    summary:
      "Bridges native Windows UI automation, open-window inspection, targeted screenshot capture, and atomic file operations under strict per-adapter capability boundaries.",
    highlights: [
      "Explicit capability contracts define exactly which OS actions each adapter may run",
      "Handles window switching, targeted screen capture, and structured file workflows",
      "Atomic file writes protect workspace state against corruption during unexpected exits",
    ],
  },
  {
    id: "research",
    tab: "Deep Research",
    heading: "20-Page Crash-Recoverable Deep Web Research",
    files: "Multi-Wave Crawling · Claim Auditing",
    summary:
      "A multi-wave autonomous research engine designed to compensate for a 9B model's smaller parametric memory—combining disk-checkpointed crawling, structured passage extraction, and claim-by-claim verification.",
    highlights: [
      "Checkpoints up to 20 crawled pages so network drops or restarts never lose progress",
      "Negation-aware query parsing distinguishes user feedback from exclusion filters",
      "False-premise and claim-level checks verify citations before streaming the final brief",
    ],
  },
  {
    id: "scheduler",
    tab: "Tasks & Scheduler",
    heading: "Multi-Step Task Orchestration & Durable Scheduling",
    files: "Task DAGs · Persistent Job Tracking",
    summary:
      "Coordinates multi-step workflows across desktop applications and manages recurring background tasks with durable occurrence tracking so missed or restarted runs reconcile cleanly.",
    highlights: [
      "Breaks complex multi-step requests into recoverable, inspectable task units",
      "Occurrence-tracked scheduling prevents duplicate execution after app restarts",
      "Background supervision keeps long-running workflows visible in the desktop UI",
    ],
  },
  {
    id: "security",
    tab: "Safety & Grounding",
    heading: "Loopback Isolation, Consent Gates & Zero-Lie Replies",
    files: "Authenticated Local Control · Receipt Verification",
    summary:
      "Hardens autonomous desktop execution with loopback-only service binding, authenticated local IPC, explicit user approval dialogs for sensitive operations, and receipt-verified responses.",
    highlights: [
      "Loopback-only local architecture keeps desktop control strictly off external networks",
      "Contextual approval prompts intercept destructive file or external system actions",
      "Receipt-grounded reply checking guarantees the assistant never fabricates completed tasks",
    ],
  },
];

export const PC_VOICE_HURDLES = [
  {
    title: "Achieving 3–5 Second Warm Turns on a Local 9B Model With 8 GB VRAM",
    problem:
      "Running a 9-billion-parameter quantized model locally on consumer hardware (Intel Core i7 + AMD RX 580 8 GB) initially suffered from 20-second prefill stalls, GPU contention from overlapping calls, and tool-selection errors when too many tools were exposed at once.",
    solution:
      "Built a serialized local inference queue, locked warm VRAM residency inside a disciplined 4K context window, and engineered dynamic 2–5 tool shortlisting per turn—cutting warm response times down to 3–5 seconds.",
  },
  {
    title: "Turning Messy Natural Speech Into Safe, Deterministic Desktop Actions",
    problem:
      "Rigid keyword rules break on everyday conversational phrasing and speech-recognition typos, while unconstrained LLM routing risks inventing nonexistent window targets or firing desktop tools during normal Q&A.",
    solution:
      "Engineered a layered intent router combining deterministic fast paths with a structured-output classifier that validates every target against live desktop/browser state, enforces a strict confidence threshold, and skips purely conceptual or negative queries.",
  },
  {
    title: "Eliminating Hallucinated Desktop Confirmations From Small Local Models",
    problem:
      "Compact local models frequently generate polite confirmations claiming they saved a file, clicked a button, or switched a tab even when a tool call failed or was never executed.",
    solution:
      "Implemented end-to-end execution receipts paired with a deterministic reply-grounding guard so every desktop action claimed in chat or speech must match a verified receipt from that exact turn.",
  },
  {
    title: "Sustaining Multi-Wave Web Research Without Losing Context or Accuracy",
    problem:
      "Long autonomous web research sessions on local hardware are vulnerable to network timeouts, mid-run crashes, noisy page scrapes, and subtle factual drift when synthesizing across many sources.",
    solution:
      "Designed a 20-page crash-recoverable checkpointing pipeline with line-numbered passage extraction, negation-aware follow-up parsing, and claim-by-claim verification before streaming the final research brief.",
  },
];

export const PC_VOICE_FAQS = [
  {
    q: "How does PC Voice Agent achieve 3–5 second warm turns on a local 9B model with only 8 GB VRAM?",
    a: "Five architectural optimizations work together: a serialized local inference queue that eliminates GPU contention, warm VRAM residency to avoid cold reloads, a disciplined 4K context window, dynamic 2–5 tool shortlisting per turn, and fast structured-output intent routing without unnecessary reasoning token overhead.",
  },
  {
    q: "How is PC Voice Agent (v5.13.0) different from Personal PC Control System (v3.20)?",
    a: "PC Voice Agent (v5.13.0) is a local-first Windows desktop AI Agent OS built around a 9B local language model for natural conversation, autonomous multi-page web research, voice commands, and multi-step desktop tasking. Personal PC Control System (v3.20) is a completely separate, deterministic mobile-to-PC remote control bridge over Tailscale Serve HTTPS with zero LLM loop.",
  },
  {
    q: "How does the agent decide when to run a desktop tool versus simply answering in chat?",
    a: "It uses a two-stage intent architecture: deterministic fast paths handle explicit commands, while nuanced natural speech passes through a structured-output classifier validated against live browser tabs and Windows state. Low-confidence intents, math, conceptual questions, and negative instructions ('don't close that') stay safely in conversation.",
  },
  {
    q: "How does the autonomous Deep Web Research Engine stay reliable and grounded?",
    a: "It runs multi-wave web research with crash-safe checkpointing across up to 20 crawled pages, extracts structured source passages, handles follow-up negations accurately, and audits factual claims against retrieved evidence before streaming the final synthesis.",
  },
  {
    q: "What prevents the agent from taking unsafe actions or faking completed Windows tasks?",
    a: "Four layered safeguards: a loopback-only authenticated local control plane, strict per-adapter capability contracts, automatic human handoff pauses for CAPTCHAs and 2FA screens, and deterministic receipt verification that blocks any unbacked claim of desktop execution.",
  },
  {
    q: "Why did this project go through 100+ iterative versions from v0.1 to v5.13.0?",
    a: "Building a reliable local AI Agent OS from scratch means solving real hardware, voice, memory, and reliability edge cases one layer at a time. Researching each bottleneck first, documenting every design decision and failure mode, and validating changes with 1,000+ automated tests turned early prototypes into a dependable desktop system.",
  },
  {
    q: "Did you use LangChain or CrewAI to build the conversation and memory engine?",
    a: "No—the conversation core, 4-tier memory system, tool shortlisting, and receipt grounding were engineered from scratch so every token of the local 4K context budget and every desktop action stayed transparent, fast, and deterministic on consumer hardware.",
  },
];
