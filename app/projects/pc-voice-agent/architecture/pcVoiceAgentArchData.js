// app/projects/pc-voice-agent/architecture/pcVoiceAgentArchData.js
// Technical Architecture Specification data for /projects/pc-voice-agent/architecture
// Grounded strictly in verified v5.13.0 engineering audit; proprietary prompts & secrets redacted.

export const ARCH_TOC = [
  { id: "overview", num: "01", title: "Overview & Design Thesis", shortLabel: "Overview" },
  { id: "product-map", num: "02", title: "Product Map (Interactive)", shortLabel: "Product Map" },
  { id: "system-overview", num: "03", title: "5-Layer System Overview", shortLabel: "System" },
  { id: "turn-pipeline", num: "04", title: "One Turn Pipeline (3–5s)", shortLabel: "Pipeline" },
  { id: "handoff-research", num: "05", title: "Handoff & Crash Recovery", shortLabel: "State Flow" },
  { id: "capabilities", num: "06", title: "Subsystems & Capabilities", shortLabel: "Capabilities" },
  { id: "guardrails", num: "07", title: "Safety & Grounding Guardrails", shortLabel: "Guardrails" },
  { id: "tech-map", num: "08", title: "Technology Map & Coverage", shortLabel: "Tech Map" },
  { id: "config-routes", num: "09", title: "Config & Loopback Surface", shortLabel: "Config & API" },
  { id: "project-structure", num: "10", title: "Project Structure", shortLabel: "Structure" },
  { id: "verification-roadmap", num: "11", title: "Verification & Roadmap", shortLabel: "Verification" },
];

export const ARCH_BADGES = [
  { key: "Release", val: "v5.13.0", tone: "violet" },
  { key: "Iterations", val: "100+ Versions (v0.1 → v5.13)", tone: "amber" },
  { key: "Runtime", val: "Electron 41 · Node CJS · FastAPI", tone: "blue" },
  { key: "Local Brain", val: "Ollama Qwen 3.5 9B (Q4_K_M)", tone: "emerald" },
  { key: "Warm Turn", val: "3–5s on 8 GB VRAM", tone: "emerald" },
  { key: "Codebase", val: "54,000+ LOC · 82 Core Modules", tone: "blue" },
  { key: "Verification", val: "1,000+ Automated Tests", tone: "amber" },
  { key: "Distribution", val: "Public Release In Preparation", tone: "violet" },
];

export const ARCH_OVERVIEW_ROWS = [
  {
    key: "The problem",
    value:
      "Cloud-only agent wrappers mask hard systems realities—GPU contention, 20s+ prefill stalls on 8 GB GPUs, quiet close-mic speech dropouts, Whisper silence hallucinations, hallucinated desktop confirmations, and mid-research crashes.",
  },
  {
    key: "The approach",
    value:
      "A custom-built, framework-free local Windows 11 Agent OS: an 82-module Node conversation and 4-tier memory core coordinating a serialized 9B local model, a loopback Python FastAPI execution service, a multi-profile MV3 browser bridge, and a unified 3-input React workspace.",
  },
  {
    key: "Hardware target",
    value:
      "Validated on real consumer desktop hardware (Intel Core i7 + AMD RX 580 8 GB VRAM) using quantized qwen3.5:9b-q4_K_M inside a disciplined 4,096-token context window with warm VRAM residency (OLLAMA_KEEP_ALIVE=2h).",
  },
  {
    key: "Grounding contract",
    value:
      "Zero-lie execution: every desktop or browser confirmation is checked deterministically by unverifiedDesktopClaim() against real turn receipts before streaming to chat or local neural TTS.",
  },
  {
    key: "Disclosure scope",
    value:
      "Architecture topology, module boundaries, loopback contracts, and safety invariants are documented in full. Proprietary system prompts, whisper-VAD tuning constants, and private runtime tokens are intentionally excluded.",
  },
];

export const ARCH_CAPABILITY_TABLES = [
  {
    id: "voice-audio",
    title: "Voice & Close-Mic Audio Pipeline",
    rows: [
      {
        area: "3-Input Unification",
        detail:
          "Text Chat, Recorded Voice Notes, and Direct Live Voice Calls share one reasoning core, one memory graph, and one interleaved action stream.",
      },
      {
        area: "Whisper-Ready VAD",
        detail:
          "Processed-signal gain/compression into Silero neural VAD with whisper-formant close-mic sensitivity and an energy fallback—hearing soft speech without fan noise holding the mic open.",
      },
      {
        area: "Anti-Hallucination Decode",
        detail:
          "Deterministic temperature-0 full-recording final decoding with acoustic speech-evidence gating eliminates Whisper phantom apology loops and invented silence paragraphs.",
      },
      {
        area: "Unlimited Call Ergonomics",
        detail:
          "Removes rigid 55-second call caps; supports 3.5s normal pause, 6s patient thinking pause, or manual finish with half-duplex echo protection and barge-in.",
      },
      {
        area: "Speak-Short / Show-Rich",
        detail:
          "Dual presentation layer speaks crisp 1–2 sentence voice summaries aloud via local neural TTS while rendering full structured tables, receipts, and saved-file links in the workspace.",
      },
    ],
  },
  {
    id: "brain-memory",
    title: "9B Orchestration, Routing & 4-Tier Memory",
    rows: [
      {
        area: "Universal Intent Router",
        detail:
          "v5.13.0 universal-intent-classifier.cjs maps natural English/Hinglish/Urdu-mixed phrasing into structured JSON (temperature: 0, think: false), validates live [B#]/[N#]/[W#] targets, and rejects confidence < 0.65.",
      },
      {
        area: "2–5 Tool Shortlister",
        detail:
          "buildActiveToolsForTurn() dynamically narrows exposed schemas per turn so the 9B model avoids schema overload and sustains 3–5s warm turns on 8 GB VRAM.",
      },
      {
        area: "4-Tier Cognitive Memory",
        detail:
          "Custom Turn Memory Graph (pronoun/focus resolution), Persistent Work Memory (cross-session tasks & page notes), Procedural Skill Memory (reusable workflows), and Ranked Archive Retrieval.",
      },
      {
        area: "20-Page Deep Research",
        detail:
          "Credit-protected Smart Search Gate with caching, multi-wave crawling up to 20 pages, disk manifest.json checkpointing for crash recovery, negation-safe follow-ups, and claim-by-claim auditing.",
      },
      {
        area: "Durable Scheduler",
        detail:
          "Occurrence-tracked background jobs (<job_id>@<slot_ms>) prevent duplicate runs across desktop restarts and surface results in the right-side Scheduled / Outputs / Sources drawer.",
      },
    ],
  },
  {
    id: "os-browser",
    title: "Windows 11 OS & Multi-Profile Browser Execution",
    rows: [
      {
        area: "Multi-Profile MV3 Bridge",
        detail:
          "Custom Manifest V3 extension across Chrome, Edge, and Brave enumerating live profile, window, tab index, and host targets ([B#]) before switching, reading, or capturing screenshots.",
      },
      {
        area: "Per-Chat Isolated Pools",
        detail:
          "Dedicated Playwright browser pools isolated per chat session prevent cookie bleed, tab collisions, or cross-task navigation interference.",
      },
      {
        area: "Windows 11 UI Automation",
        detail:
          "Native pywinauto desktop inspection, open-window enumeration ([W#]), targeted screenshots, and atomic workspace file I/O governed by adapter-capability-contracts.cjs.",
      },
      {
        area: "Mid-Turn Recovery & Handoff",
        detail:
          "Dynamic mid-turn rethinking re-probes newly connected accounts in-turn, while CAPTCHA, login, and 2FA barriers trigger pause_for_handoff until the user completes verification.",
      },
    ],
  },
];

export const ARCH_GUARDRAILS = [
  {
    guardrail: "Loopback-Only Transport",
    enforcement:
      "Python FastAPI execution service binds strictly to 127.0.0.1:8776—never exposed on LAN or external interfaces.",
  },
  {
    guardrail: "Timing-Safe Local Auth",
    enforcement:
      "Every Electron-to-FastAPI request is authenticated with a per-session x-agent-token verified using constant-time comparison.",
  },
  {
    guardrail: "Zero-Lie Receipt Grounding",
    enforcement:
      "unverifiedDesktopClaim() inspects model output against actual turn execution receipts and intercepts fabricated confirmations ('Done', 'Closed') before delivery.",
  },
  {
    guardrail: "Strict Target Verification",
    enforcement:
      "Intent router validates every target_id verbatim against live [B#] browser tabs, [N#] saved notes, and [W#] Windows apps—never guessing nonexistent targets.",
  },
  {
    guardrail: "Confidence Gate (≥ 0.65)",
    enforcement:
      "Low-confidence structured routing outputs (< 0.65) fall back cleanly to natural conversation instead of firing speculative desktop commands.",
  },
  {
    guardrail: "Conceptual & Negative Bypass",
    enforcement:
      "Explanatory questions, math, hypotheticals ('what if...'), and negative instructions ('do not close...') bypass OS tools automatically.",
  },
  {
    guardrail: "Adapter Capability Contracts",
    enforcement:
      "adapter-capability-contracts.cjs enforces explicit per-adapter allowlists defining which OS, file, or browser primitives each module may invoke.",
  },
  {
    guardrail: "Contextual Approval Dialogs",
    enforcement:
      "Destructive file operations, external system changes, and sensitive actions pause for explicit desktop user approval before execution.",
  },
  {
    guardrail: "Unsaved-Form & Handoff Gates",
    enforcement:
      "Browser bridge checks for unsaved forms before tab close/navigation and triggers pause_for_handoff on CAPTCHA, login, or 2FA screens.",
  },
  {
    guardrail: "Crash-Safe Checkpointing",
    enforcement:
      "Atomic file writes and disk manifest.json checkpoints ensure 20-page deep research waves and scheduled jobs recover cleanly after unexpected exits.",
  },
];

export const ARCH_TECH_MAP = `PC Voice Agent (v5.13.0) — Technology Map
├── Desktop Shell & Workspace UI
│   ├── Electron 41 (CommonJS) ......... Native desktop window, IPC bridge, tray & lifecycle
│   ├── React Desktop Workspace ........ Unified 3-input chat, collapsible action streams
│   └── Right-Side Inspector Drawer .... Live Scheduled jobs, Outputs & Research Sources
├── Conversation & Cognitive Core (Node.js · 82 modules · ~36.2K LOC)
│   ├── Universal Intent Classifier .... Structured JSON routing (temp 0, think: false)
│   ├── Dynamic Tool Shortlister ....... buildActiveToolsForTurn() (2–5 tools / turn)
│   ├── 4-Tier Memory Engine ........... Turn Graph · Work · Procedural Skills · Archive
│   ├── Deep Research Engine ........... Smart Search Gate · 20-page crash recovery
│   ├── Zero-Lie Grounding Layer ....... unverifiedDesktopClaim() receipt verification
│   └── Durable Scheduler .............. Occurrence-tracked jobs (<job_id>@<slot_ms>)
├── Local Inference & Speech Pipeline
│   ├── Ollama (Local GPU Queue) ....... qwen3.5:9b-q4_K_M · num_ctx: 4096 · keep_alive: 2h
│   ├── Silero Neural VAD .............. Close-mic whisper-formant detection + energy fallback
│   ├── Local Whisper STT .............. Full-recording temp-0 anti-hallucination decode
│   ├── Local Neural TTS ............... Speak-Short voice output with half-duplex echo guard
│   └── Optional Cloud Failover ........ Provider switcher when local-only mode is toggled off
├── OS & Browser Execution Service (Python FastAPI · 127.0.0.1:8776 · ~14.1K LOC)
│   ├── FastAPI + Uvicorn .............. Loopback REST/streaming bridge with x-agent-token
│   ├── Playwright Browser Pools ....... Per-chat isolated browser automation & CAPTCHA handoff
│   ├── pywinauto / Win32 UIA .......... Native Windows 11 window inspection & screenshots
│   └── Chrome / Edge / Brave MV3 ...... Multi-profile live tab indexing & page note capture
└── Verification & Quality Assurance
    └── 1,000+ Automated Tests ......... Node & Python unit, router, memory, grounding & E2E checks`;

export const ARCH_CODEBASE_COVERAGE = [
  {
    name: "Conversation & Memory Core",
    shortName: "Node Core",
    value: 36200,
    percent: 66,
    statLabel: "~36.2K LOC",
    detail: "82 CommonJS modules: intent router, 4-tier memory, research, scheduler & grounding.",
    color: "#8b5cf6",
  },
  {
    name: "Python FastAPI Execution Service",
    shortName: "FastAPI Agent",
    value: 14100,
    percent: 26,
    statLabel: "~14.1K LOC",
    detail: "Loopback 127.0.0.1:8776 service: Silero VAD, Whisper, Playwright & Windows UIA.",
    color: "#3b82f6",
  },
  {
    name: "React Desktop Workspace UI",
    shortName: "React UI",
    value: 2600,
    percent: 5,
    statLabel: "~2.6K LOC",
    detail: "Unified 3-input composer, collapsible action timelines & Scheduled/Outputs drawer.",
    color: "#10b981",
  },
  {
    name: "Multi-Profile Browser MV3 Bridge",
    shortName: "MV3 Extension",
    value: 1200,
    percent: 2,
    statLabel: "~1.2K LOC",
    detail: "Chrome, Edge & Brave tab registry, page-note extraction & unsaved-form checks.",
    color: "#f59e0b",
  },
  {
    name: "Electron Shell & IPC Security",
    shortName: "Electron IPC",
    value: 600,
    percent: 1,
    statLabel: "~0.6K LOC",
    detail: "Window lifecycle, approval modals, timing-safe token bootstrap & preload guards.",
    color: "#ec4899",
  },
];

export const ARCH_CAPABILITY_COVERAGE = [
  {
    name: "Browser & Multi-Profile Control",
    shortName: "Browser OS",
    value: 28,
    percent: 28,
    statLabel: "28% of surface",
    detail: "Tab switching, page-note capture, isolated Playwright pools & form/CAPTCHA guards.",
    color: "#3b82f6",
  },
  {
    name: "Deep Research & Search Gate",
    shortName: "Research",
    value: 22,
    percent: 22,
    statLabel: "22% of surface",
    detail: "Credit-protected search gate, 20-page checkpointing, negation parsing & claim audit.",
    color: "#8b5cf6",
  },
  {
    name: "Voice, VAD & Dual Delivery",
    shortName: "Voice",
    value: 18,
    percent: 18,
    statLabel: "18% of surface",
    detail: "Whisper-formant VAD, temp-0 Whisper STT, half-duplex echo guard & Speak-Short TTS.",
    color: "#10b981",
  },
  {
    name: "Windows 11 OS & Atomic Files",
    shortName: "Windows OS",
    value: 16,
    percent: 16,
    statLabel: "16% of surface",
    detail: "Open-window targeting, targeted screenshots, capability contracts & atomic I/O.",
    color: "#f59e0b",
  },
  {
    name: "4-Tier Memory & Durable Jobs",
    shortName: "Memory/Jobs",
    value: 16,
    percent: 16,
    statLabel: "16% of surface",
    detail: "Turn graph, persistent work notes, procedural skills & occurrence-tracked scheduler.",
    color: "#ec4899",
  },
];

export const ARCH_ENV_VARS = [
  {
    name: "OLLAMA_MODELS",
    required: "Local mode",
    scope: "local-only",
    purpose: "Dedicated local model storage directory (e.g. local SSD path for qwen3.5:9b-q4_K_M).",
  },
  {
    name: "OLLAMA_KEEP_ALIVE",
    required: "Recommended",
    scope: "local-only",
    purpose: "Keeps the quantized 9B model resident in 8 GB VRAM (default 2h) to eliminate cold reload stalls.",
  },
  {
    name: "OLLAMA_NUM_CTX",
    required: "Local mode",
    scope: "local-only",
    purpose: "Locks unified context window at 4096 tokens so KV cache stays fast on consumer GPUs.",
  },
  {
    name: "AGENT_HOST / AGENT_PORT",
    required: "Always",
    scope: "local-only",
    purpose: "Binds the Python FastAPI execution service strictly to 127.0.0.1:8776 (loopback only).",
  },
  {
    name: "X_AGENT_TOKEN",
    required: "Always",
    scope: "secret-ephemeral",
    purpose: "Per-session loopback secret generated at boot and verified with timing-safe equality.",
  },
  {
    name: "SEARCH_GATE_CACHE_TTL",
    required: "Optional",
    scope: "optional",
    purpose: "Controls response cache window for the credit-protected Smart Search Gate.",
  },
  {
    name: "CLOUD_FAILOVER_PROVIDER",
    required: "Optional",
    scope: "optional",
    purpose: "Optional cloud model switcher key (disabled by default in strict offline/local-first mode).",
  },
];

export const ARCH_IPC_ROUTES = [
  {
    group: "Voice & Audio",
    channel: "POST /audio/turn/start",
    transport: "Loopback HTTP",
    purpose: "Initializes whisper-sensitive Silero VAD capture with selected pause mode (3.5s / 6s / manual).",
  },
  {
    group: "Voice & Audio",
    channel: "POST /audio/transcribe",
    transport: "Loopback HTTP",
    purpose: "Runs full-recording temperature-0 Whisper decode with acoustic speech-evidence gating.",
  },
  {
    group: "Voice & Audio",
    channel: "POST /audio/speak",
    transport: "Loopback HTTP",
    purpose: "Streams Speak-Short local neural TTS while enforcing half-duplex mic pause and barge-in.",
  },
  {
    group: "Browser & MV3",
    channel: "GET /browser/tabs/live",
    transport: "MV3 + Loopback",
    purpose: "Returns live multi-profile Chrome/Edge/Brave tab inventory indexed as verifiable [B#] targets.",
  },
  {
    group: "Browser & MV3",
    channel: "POST /browser/action",
    transport: "Loopback HTTP",
    purpose: "Executes tab focus, clean page-note extraction, or opt-in screenshot with unsaved-form checks.",
  },
  {
    group: "Browser & MV3",
    channel: "POST /browser/pool/task",
    transport: "Playwright Pool",
    purpose: "Runs per-chat isolated Playwright automation with automatic pause_for_handoff on CAPTCHA/2FA.",
  },
  {
    group: "Windows OS",
    channel: "GET /os/windows",
    transport: "pywinauto UIA",
    purpose: "Enumerates live desktop windows as [W#] targets for deterministic intent validation.",
  },
  {
    group: "Windows OS",
    channel: "POST /os/execute",
    transport: "Capability Gate",
    purpose: "Executes allowlisted UIA actions, targeted screenshots, and atomic file writes with receipts.",
  },
  {
    group: "Research & Jobs",
    channel: "ipc://research/run",
    transport: "Electron IPC",
    purpose: "Launches Smart Search Gate or 20-page multi-wave research with disk manifest.json checkpoints.",
  },
  {
    group: "Research & Jobs",
    channel: "ipc://scheduler/upsert",
    transport: "Electron IPC",
    purpose: "Registers durable occurrence-tracked background jobs (<job_id>@<slot_ms>) across restarts.",
  },
  {
    group: "Diagnostics",
    channel: "GET /health",
    transport: "Loopback HTTP",
    purpose: "Reports Ollama VRAM warmth, FastAPI readiness, MV3 extension link, and audio device status.",
  },
];

export const ARCH_PROJECT_TREE = `pc-voice-agent/
├── desktop/                              # Electron 41 main shell & IPC security layer
│   ├── main.cjs                          # Window lifecycle, tray, loopback bootstrap
│   ├── preload.cjs                       # Context-isolated renderer IPC bridge
│   ├── approval.cjs                      # Contextual user-consent gate for sensitive ops
│   ├── conversation-controller.cjs       # Unified turn dispatcher (Text · Voice Note · Call)
│   └── conversation-core/                # 82 modular CommonJS files (~36.2K LOC)
│       ├── universal-intent-classifier.cjs # Temp-0 structured JSON router + >=0.65 gate
│       ├── tool-shortlister.cjs          # buildActiveToolsForTurn() (2-5 tools / turn)
│       ├── task-controller.cjs           # Multi-step execution & mid-turn recovery
│       ├── native-tool-agent.cjs         # Serialized 9B GPU queue & tool dispatch
│       ├── text-session.cjs              # 4-tier cognitive memory & 4K context packing
│       ├── deep-research-engine.cjs      # 20-page crash-safe research & claim auditing
│       ├── web-search.cjs                # Credit-protected Smart Search Gate + cache
│       ├── adapter-capability-contracts.cjs # Per-adapter OS & browser permission bounds
│       ├── receipt-grounding.cjs         # unverifiedDesktopClaim() zero-lie verifier
│       └── durable-scheduler.cjs         # Occurrence-tracked (<job_id>@<slot_ms>) jobs
├── agent/                                # Python FastAPI execution service (~14.1K LOC)
│   ├── server.py                         # 127.0.0.1:8776 server + timing-safe x-agent-token
│   ├── audio_turn.py                     # Silero + whisper-formant VAD & temp-0 Whisper STT
│   ├── browser_control.py                # Per-chat Playwright pools & CAPTCHA handoff
│   ├── windows_uia.py                    # Native Windows 11 UIA inspection & screenshots
│   └── page_text.js                      # Clean DOM extraction for browser-page notes
├── ui/                                   # React desktop workspace
│   ├── components/                       # Unified 3-input bar, collapsible action timelines
│   └── drawers/                          # Right-side Scheduled / Outputs / Sources drawer
├── tab-extension/                        # Manifest V3 extension (Chrome, Edge, Brave)
│   ├── manifest.json                     # Scoped tab & active-window permissions
│   └── bridge.js                         # Live [B#] tab registry & unsaved-form checks
└── tests/                                # 1,000+ automated verification checks
    ├── router/                           # Natural phrasing, negative & conceptual bypass tests
    ├── grounding/                        # Zero-lie receipt & target-ID validation tests
    ├── research/                         # Crash-checkpoint resume & negation-parsing tests
    └── voice/                            # Whisper-VAD & anti-hallucination regression tests`;

export const ARCH_VERIFICATION_CARDS = [
  {
    title: "Intent Router & Target Validation Suite",
    badge: "Deterministic Gate",
    detail:
      "Verifies English, Hinglish, and Urdu-mixed natural commands against live [B#]/[N#]/[W#] candidate lists—asserting < 0.65 fallback to chat and zero tool firing on conceptual or negative turns.",
  },
  {
    title: "Zero-Lie Receipt & Capability Tests",
    badge: "unverifiedDesktopClaim()",
    detail:
      "Injects simulated model hallucinations ('I closed the tab') without backing execution receipts and asserts automatic interception plus adapter-capability contract enforcement.",
  },
  {
    title: "20-Page Crash Recovery & Negation Suite",
    badge: "manifest.json",
    detail:
      "Simulates mid-wave network drops and app restarts during multi-wave research, verifying exact checkpoint resume and distinguishing user critique from exclusion filters.",
  },
  {
    title: "Real Hardware Latency & Voice Acceptance",
    badge: "Core i7 · RX 580 8 GB",
    detail:
      "Benchmarked end-to-end on consumer hardware: 3–5s warm 9B turns under a serialized Ollama queue, whisper-volume close-mic capture, and unlimited-duration live call stability.",
  },
];

export const ARCH_ROADMAP = [
  {
    stage: "Foundation (v0.1 – v0.13)",
    status: "Shipped",
    milestones:
      "Local model diagnostics, initial voice pipeline prototypes, audio playback watchdogs, and core Electron desktop chat stability.",
  },
  {
    stage: "Quiet Voice & Unified Calls (v0.30 – v0.36)",
    status: "Shipped",
    milestones:
      "Unified 3-input architecture (Text, Voice Note, Live Call), whisper-formant close-mic VAD, temp-0 anti-hallucination decoding, unlimited call length, and Speak-Short / Show-Rich delivery.",
  },
  {
    stage: "Action Streams & Recovery (v0.41 – v0.45)",
    status: "Shipped",
    milestones:
      "Collapsible interleaved action timelines, dynamic mid-turn channel recovery, per-chat isolated Playwright pools, and receipt-verified execution.",
  },
  {
    stage: "Autonomous Research Era (v0.62 – v0.98)",
    status: "Shipped",
    milestones:
      "Credit-protected Smart Search Gate, 20-page crash-safe deep research with manifest.json checkpoints, negation-safe follow-ups, and claim-by-claim auditing.",
  },
  {
    stage: "Agent OS & 9B Mastery (v1.3 – v5.13.0)",
    status: "Active",
    milestones:
      "4-tier custom cognitive memory, multi-profile Chrome/Edge/Brave MV3 bridge, 3–5s warm 9B tuning on 8 GB VRAM, and the Universal Structured-Output Intent Router.",
  },
  {
    stage: "Public Release & Installer (Next)",
    status: "In Progress",
    milestones:
      "Decomposing >100 KB core modules, lazy-loading the documentation bundle over IPC, hardening public packaging, and launching the dedicated Windows installer & download landing page.",
  },
];


export const ARCH_MERMAID_DIAGRAMS = {
  productMap: `mindmap
  root((PC Voice Agent))
    Voice & Audio
      Whisper-Formant VAD
      3-Input Unified Chat
      Temp-0 Whisper STT
      Speak-Short / Show-Rich
    9B Brain
      Universal Intent Router
      2-5 Tool Shortlist
      4K Context Budget
      Serialized GPU Queue
    Memory & Web
      4-Tier Memory Engine
      Smart Search Gate
      20-Page Crash Resume
      Claim-by-Claim Audit
    Windows & Tabs
      Chrome / Edge / Brave MV3
      Per-Chat Playwright Pools
      Win32 UIA & Screenshots
      Atomic File I/O
    Safety & Proof
      Zero-Lie Receipt Guard
      Loopback 127.0.0.1:8776
      Timing-Safe Token Auth
      CAPTCHA / 2FA Handoff`,

  systemOverview: `flowchart TB
  subgraph L1["Desktop Shell & React Workspace (Electron 41)"]
    direction LR
    UI1["3-Input Composer<br/>Text · Voice Note · Live Call"]
    UI2["Live Action Streams<br/>Collapsible Steps & Receipts"]
    UI3["Inspector Drawer<br/>Scheduled · Outputs · Sources"]
  end

  subgraph L2["Node.js Conversation & Memory Core (82 Modules · 36.2K LOC)"]
    direction LR
    CORE1["Universal Intent Router<br/>temp: 0 · conf ≥ 0.65"]
    CORE2["4-Tier Cognitive Memory<br/>Turn · Work · Skills · Archive"]
    CORE3["Research & Scheduler<br/>20-Page Resume · Durable Jobs"]
    CORE4["Zero-Lie Receipt Guard<br/>2-5 Active Tools / Turn"]
  end

  subgraph L3A["Local Inference (Ollama)"]
    direction TB
    LLM1["qwen3.5:9b-q4_K_M<br/>4K Context · Keep-Alive 2h"]
    LLM2["Optional Cloud Switcher<br/>OFF by Default"]
  end

  subgraph L3B["Python FastAPI Execution Service (127.0.0.1:8776 · 14.1K LOC)"]
    direction LR
    PY1["Audio & Speech<br/>Silero VAD · Whisper · TTS"]
    PY2["Browser Pools<br/>Playwright · CAPTCHA Handoff"]
    PY3["Windows 11 OS<br/>pywinauto UIA · Atomic Files"]
  end

  subgraph L4["Windows 11 Desktop & Multi-Profile Browsers"]
    direction LR
    OS1["Chrome · Edge · Brave MV3 Tabs [B#]"]
    OS2["Open Windows [W#] & Saved Notes [N#]"]
  end

  L1 -->|"Context-Isolated Preload IPC"| L2
  CORE1 -->|"Serialized GPU Queue"| L3A
  CORE4 -->|"Loopback HTTP + x-agent-token"| L3B
  PY2 --> OS1
  PY3 --> OS2`,

  turnPipeline: `flowchart LR
  IN1["Text Chat"] --> GATE{"Universal<br/>Intent Router"}
  IN2["Voice Note<br/>(Temp-0 STT)"] --> GATE
  IN3["Live Call<br/>(Whisper VAD)"] --> GATE

  GATE -->|"Action ≥ 0.65<br/>Valid [B#]/[W#]"| SHORT["Shortlist<br/>2-5 Tools"]
  GATE -.->|"Conceptual / Math<br/>Negation / < 0.65"| CHAT["Direct 9B<br/>Chat Reply"]

  SHORT --> EXEC["Loopback FastAPI<br/>OS / Browser Run"]
  EXEC --> GUARD["Zero-Lie Receipt<br/>Verifier"]
  GUARD --> OUT["Speak-Short TTS +<br/>Show-Rich Workspace"]
  CHAT --> OUT`,

  handoffAndResearch: `stateDiagram-v2
  [*] --> ActiveTask: User Request (Browser or Research)

  state "Isolated Browser Handoff" as HandoffFlow {
    [*] --> PlaywrightRun: Per-Chat Browser Pool
    PlaywrightRun --> BarrierHit: CAPTCHA / Login / 2FA
    BarrierHit --> HumanPause: pause_for_handoff()
    HumanPause --> MidTurnResume: User Solves Challenge
    MidTurnResume --> VerifiedDone: Receipts Confirmed
  }

  state "20-Page Crash-Safe Research" as ResearchFlow {
    [*] --> SearchGate: Credit-Protected Cache Check
    SearchGate --> WaveCrawl: Multi-Wave Page Crawl
    WaveCrawl --> Checkpoint: Write Atomic manifest.json
    Checkpoint --> WaveCrawl: Next Wave or Crash Resume
    Checkpoint --> ClaimAudit: Verify Claims vs Passages
    ClaimAudit --> StreamBrief: Cited Token Stream
  }

  ActiveTask --> HandoffFlow: Authenticated Web Action
  ActiveTask --> ResearchFlow: External Knowledge Gap
  HandoffFlow --> [*]
  ResearchFlow --> [*]`,
};

export const ARCH_TECH_STACK_LAYERS = [
  {
    layer: "Desktop Shell & UI",
    icon: "monitor",
    primary: "Electron 41 · React · Context-Isolated Preload IPC",
    details: "Unified 3-input workspace, collapsible live action streams, Scheduled / Outputs / Sources drawer",
  },
  {
    layer: "Conversation & Memory",
    icon: "brain",
    primary: "Node.js CommonJS (82 modules · ~36.2K LOC)",
    details: "Universal Intent Router, 4-tier cognitive memory, 2–5 tool shortlister, durable scheduler",
  },
  {
    layer: "Local LLM Engine",
    icon: "cpu",
    primary: "Ollama · qwen3.5:9b-q4_K_M · 4K Context",
    details: "Serialized GPU queue, 2h warm keep-alive, 3–5s warm turns on Intel Core i7 + RX 580 8 GB",
  },
  {
    layer: "Speech & Close-Mic Audio",
    icon: "mic",
    primary: "Silero VAD · Whisper-Formant Close-Mic · Temp-0 STT",
    details: "Anti-hallucination full-recording decode, unlimited call duration, local neural TTS",
  },
  {
    layer: "Execution & Browser OS",
    icon: "globe",
    primary: "Python FastAPI (127.0.0.1:8776) · Playwright · pywinauto · MV3",
    details: "Timing-safe x-agent-token, per-chat Playwright pools, Chrome/Edge/Brave multi-profile tabs",
  },
  {
    layer: "Safety & Verification",
    icon: "shield",
    primary: "Zero-Lie Receipt Guard · 1,000+ Automated Tests",
    details: "unverifiedDesktopClaim(), adapter-capability-contracts, manifest.json crash recovery",
  },
];

export const ARCH_FILE_TREE_NODES = [
  {
    path: "pc-voice-agent",
    name: "pc-voice-agent/",
    type: "folder",
    tone: "blue",
    badge: "v5.13.0",
    note: "Local-first Windows 11 AI Agent OS monorepo",
    children: [
      {
        path: "pc-voice-agent/desktop",
        name: "desktop/",
        type: "folder",
        tone: "violet",
        badge: "Electron + Node",
        note: "Electron 41 main shell & IPC security boundary",
        children: [
          {
            path: "pc-voice-agent/desktop/main.cjs",
            name: "main.cjs",
            type: "file",
            kind: "code",
            note: "Window lifecycle, system tray, loopback FastAPI bootstrap",
          },
          {
            path: "pc-voice-agent/desktop/preload.cjs",
            name: "preload.cjs",
            type: "file",
            kind: "security",
            note: "Context-isolated renderer IPC bridge (zero raw Node exposure)",
          },
          {
            path: "pc-voice-agent/desktop/approval.cjs",
            name: "approval.cjs",
            type: "file",
            kind: "security",
            note: "Contextual user-consent gate for sensitive desktop operations",
          },
          {
            path: "pc-voice-agent/desktop/conversation-controller.cjs",
            name: "conversation-controller.cjs",
            type: "file",
            kind: "code",
            note: "Unified turn dispatcher for Text Chat, Voice Notes & Live Calls",
          },
          {
            path: "pc-voice-agent/desktop/conversation-core",
            name: "conversation-core/",
            type: "folder",
            tone: "amber",
            badge: "82 modules · ~36.2K LOC",
            note: "Custom framework-free reasoning, routing & 4-tier memory core",
            children: [
              {
                path: "pc-voice-agent/desktop/conversation-core/universal-intent-classifier.cjs",
                name: "universal-intent-classifier.cjs",
                type: "file",
                kind: "code",
                note: "Temp-0 structured JSON router + >= 0.65 confidence gate",
              },
              {
                path: "pc-voice-agent/desktop/conversation-core/tool-shortlister.cjs",
                name: "tool-shortlister.cjs",
                type: "file",
                kind: "code",
                note: "buildActiveToolsForTurn() narrowing to 2–5 tools per turn",
              },
              {
                path: "pc-voice-agent/desktop/conversation-core/task-controller.cjs",
                name: "task-controller.cjs",
                type: "file",
                kind: "code",
                note: "Multi-step execution & dynamic mid-turn channel recovery",
              },
              {
                path: "pc-voice-agent/desktop/conversation-core/native-tool-agent.cjs",
                name: "native-tool-agent.cjs",
                type: "file",
                kind: "code",
                note: "Serialized 9B Ollama GPU queue & deterministic tool dispatch",
              },
              {
                path: "pc-voice-agent/desktop/conversation-core/text-session.cjs",
                name: "text-session.cjs",
                type: "file",
                kind: "code",
                note: "4-tier cognitive memory & 4,096-token context budget packing",
              },
              {
                path: "pc-voice-agent/desktop/conversation-core/deep-research-engine.cjs",
                name: "deep-research-engine.cjs",
                type: "file",
                kind: "code",
                note: "20-page crash-safe web research & claim-by-claim auditing",
              },
              {
                path: "pc-voice-agent/desktop/conversation-core/web-search.cjs",
                name: "web-search.cjs",
                type: "file",
                kind: "code",
                note: "Credit-protected Smart Search Gate + response caching",
              },
              {
                path: "pc-voice-agent/desktop/conversation-core/adapter-capability-contracts.cjs",
                name: "adapter-capability-contracts.cjs",
                type: "file",
                kind: "security",
                note: "Per-adapter OS & browser permission allowlists",
              },
              {
                path: "pc-voice-agent/desktop/conversation-core/receipt-grounding.cjs",
                name: "receipt-grounding.cjs",
                type: "file",
                kind: "security",
                note: "unverifiedDesktopClaim() zero-lie confirmation verifier",
              },
              {
                path: "pc-voice-agent/desktop/conversation-core/durable-scheduler.cjs",
                name: "durable-scheduler.cjs",
                type: "file",
                kind: "code",
                note: "Occurrence-tracked (<job_id>@<slot_ms>) durable job runner",
              },
            ],
          },
        ],
      },
      {
        path: "pc-voice-agent/agent",
        name: "agent/",
        type: "folder",
        tone: "emerald",
        badge: "Python · ~14.1K LOC",
        note: "Loopback FastAPI execution service (127.0.0.1:8776)",
        children: [
          {
            path: "pc-voice-agent/agent/server.py",
            name: "server.py",
            type: "file",
            kind: "python",
            note: "Loopback-only HTTP server + timing-safe x-agent-token auth",
          },
          {
            path: "pc-voice-agent/agent/audio_turn.py",
            name: "audio_turn.py",
            type: "file",
            kind: "python",
            note: "Silero + whisper-formant close-mic VAD & temp-0 Whisper STT",
          },
          {
            path: "pc-voice-agent/agent/browser_control.py",
            name: "browser_control.py",
            type: "file",
            kind: "python",
            note: "Per-chat isolated Playwright pools & CAPTCHA/2FA handoff",
          },
          {
            path: "pc-voice-agent/agent/windows_uia.py",
            name: "windows_uia.py",
            type: "file",
            kind: "python",
            note: "Native Windows 11 UIA inspection & targeted screenshots",
          },
          {
            path: "pc-voice-agent/agent/page_text.js",
            name: "page_text.js",
            type: "file",
            kind: "code",
            note: "Clean DOM reader for structured browser-page notes",
          },
        ],
      },
      {
        path: "pc-voice-agent/ui",
        name: "ui/",
        type: "folder",
        tone: "blue",
        badge: "React",
        note: "Responsive desktop workspace & live action streams",
        children: [
          {
            path: "pc-voice-agent/ui/components",
            name: "components/",
            type: "folder",
            tone: "blue",
            note: "Unified 3-input composer & collapsible step-by-step timelines",
          },
          {
            path: "pc-voice-agent/ui/drawers",
            name: "drawers/",
            type: "folder",
            tone: "blue",
            note: "Right-side Scheduled / Outputs / Sources inspector drawer",
          },
        ],
      },
      {
        path: "pc-voice-agent/tab-extension",
        name: "tab-extension/",
        type: "folder",
        tone: "rose",
        badge: "Manifest V3",
        note: "Multi-profile extension for Chrome, Edge & Brave",
        children: [
          {
            path: "pc-voice-agent/tab-extension/manifest.json",
            name: "manifest.json",
            type: "file",
            kind: "json",
            note: "Scoped tab & active-window permissions",
          },
          {
            path: "pc-voice-agent/tab-extension/bridge.js",
            name: "bridge.js",
            type: "file",
            kind: "extension",
            note: "Live [B#] tab registry & unsaved-form guard checks",
          },
        ],
      },
      {
        path: "pc-voice-agent/tests",
        name: "tests/",
        type: "folder",
        tone: "cyan",
        badge: "1,000+ Tests",
        note: "Automated verification & regression test suites",
        children: [
          {
            path: "pc-voice-agent/tests/router",
            name: "router/",
            type: "folder",
            tone: "cyan",
            note: "Natural phrasing, negative & conceptual chat-bypass checks",
          },
          {
            path: "pc-voice-agent/tests/grounding",
            name: "grounding/",
            type: "folder",
            tone: "cyan",
            note: "Zero-lie receipt & live [B#]/[N#]/[W#] target validation",
          },
          {
            path: "pc-voice-agent/tests/research",
            name: "research/",
            type: "folder",
            tone: "cyan",
            note: "manifest.json crash-checkpoint resume & negation parsing",
          },
          {
            path: "pc-voice-agent/tests/voice",
            name: "voice/",
            type: "folder",
            tone: "cyan",
            note: "Whisper-VAD close-mic sensitivity & anti-hallucination tests",
          },
        ],
      },
    ],
  },
];
