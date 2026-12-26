// app/projects/pc-voice-agent/pcVoiceAgentData.js
// Single source of truth for /projects/pc-voice-agent deep dive (v5.13.0 audited codebase)

const R2_BASE = "https://assets.sufianmustafa.com/projects/pc-voice-agent";

export const PC_VOICE_ASSETS = {
  heroWorkspace: {
    src: `${R2_BASE}/pc-voice-agent-hero-workspace.webp`,
    width: 1344,
    height: 756,
    alt: "PC Voice Agent v5.13.0 Electron 41 Windows desktop AI Agent OS showing local qwen3.5:9b-q4_K_M telemetry, verified activity receipts, and Silero VAD live waveform",
    caption:
      "PC Voice Agent (v5.13.0): Electron 41 + Python FastAPI local-first Windows Agent OS running qwen3.5:9b-q4_K_M in 3–5s warm turns with verified execution receipts and Silero VAD.",
  },
  intentRouting: {
    src: `${R2_BASE}/pc-voice-agent-intent-routing.webp`,
    width: 1248,
    height: 832,
    alt: "v5.13.0 Universal Multilingual Intent Classifier routing Hinglish and Urdu-mixed voice commands into structured JSON validated against live [B#], [N#], and [W#] desktop candidates",
    caption:
      "v5.13.0 Universal Multilingual Intent Classifier: structured JSON routing (temperature: 0, think: false, num_predict: 90) validated verbatim against live [B#]/[N#]/[W#] candidates and unverifiedDesktopClaim().",
  },
  deepResearch: {
    src: `${R2_BASE}/pc-voice-agent-deep-research.webp`,
    width: 1248,
    height: 832,
    alt: "Multi-Wave Deep Web Research Engine with 20-page manifest.json crash recovery, negation-safe query parsing, MiniCheck and FActScore claim verification, and word-by-word streaming",
    caption:
      "Multi-Wave Deep Web Research Engine (deep-research-engine.cjs): 20-page crash-recoverable manifest.json checkpointing, line-numbered passage extraction, and claim-by-claim auditing.",
  },
  voiceOsControl: {
    src: `${R2_BASE}/pc-voice-agent-voice-os-control.webp`,
    width: 1248,
    height: 832,
    alt: "Dual-runtime Windows OS control triptych showing Silero close-mic VAD, Whisper STT, Piper TTS, FastAPI 127.0.0.1:8776 with Playwright and pywinauto, CAPTCHA pause_for_handoff, and durable occurrence-tracked scheduler",
    caption:
      "Dual-runtime Windows OS execution: Silero + Whisper-formant VAD & Piper TTS paired with FastAPI (127.0.0.1:8776), Playwright + Chrome MV3 Tab Bridge, CAPTCHA pause_for_handoff, and durable <job_id>@<slot_ms> scheduling.",
  },
  docsDashboard: {
    src: `${R2_BASE}/pc-voice-agent-docs-dashboard.webp`,
    width: 1248,
    height: 832,
    alt: "PC Voice Agent in-app Engineering Documentation and Progress Ledger dashboard tracking 415 indexed documents, 1,068 automated tests, 277 source files, and v0.2 to v5.13.0 milestone velocity",
    caption:
      "In-app Documentation & Project Progress Ledger (ui/documentation.generated.json): 415 indexed engineering docs, 1,068 automated tests, milestone velocity chart, and severity-coded issue register.",
  },
};

export const PC_VOICE_TOC = [
  { id: "overview", num: "01", title: "The 9B Local-First Thesis", shortLabel: "Overview" },
  { id: "local-9b-orchestration", num: "02", title: "3–5s Warm Turns on a 9B Model", shortLabel: "9B Engine" },
  { id: "intent-classifier", num: "03", title: "Multilingual Intent Router", shortLabel: "v5.13 Router" },
  { id: "conversation-memory", num: "04", title: "Chat From Scratch & 4-Tier Memory", shortLabel: "Memory" },
  { id: "deep-research-engine", num: "05", title: "20-Page Deep Web Research", shortLabel: "Research" },
  { id: "os-voice-execution", num: "06", title: "Voice, Windows OS & Handoff", shortLabel: "OS & Voice" },
  { id: "evolution-documentation", num: "07", title: "415 Docs & 1,068 Tests Arc", shortLabel: "415 Docs" },
  { id: "hurdles-audit", num: "08", title: "Honest Audit & Tracked Debt", shortLabel: "Audit" },
  { id: "faq", num: "09", title: "Architecture FAQ", shortLabel: "FAQ" },
];

export const PC_VOICE_METRICS = [
  { value: "v5.13.0", label: "Active Agent OS Release" },
  { value: "277 Files", label: "54,686 LOC Production Code" },
  { value: "82 Modules", label: "Node Conversation Core" },
  { value: "1,068 Tests", label: "410 Pytest + 658 Node Tests" },
  { value: "415 Docs", label: "In-App Engineering Ledger" },
  { value: "3–5s", label: "Warm 9B Turn on RX 580 8 GB" },
];

export const TURN_PIPELINE_STAGES = [
  {
    id: "vad",
    label: "1. Voice & Refiner",
    kicker: "Close-Mic Capture & Transcript Hygiene",
    badge: "agent/audio_turn.py · transcript-normalizer.cjs",
    summary:
      "Spoken turns pass through Silero + whisper-formant close-mic Voice Activity Detection, local Whisper transcription, and deterministic lexical/typo normalization before touching the LLM.",
    invariants: [
      "Silero + whisper-formant close-mic VAD isolates speech cleanly in desktop environments",
      "Typo & Hinglish/Urdu normalization cleans ASR artifacts before intent classification",
      "Buffered playback watchdogs and barge-in handling keep voice sessions responsive",
    ],
    latencyBudget: "Sub-second local VAD gating + streaming Whisper transcription.",
  },
  {
    id: "router",
    label: "2. v5.13 Intent Router",
    kicker: "Fast Bus → Universal Structured-JSON Classifier",
    badge: "clean-tool-bus.cjs · universal-intent-classifier.cjs",
    summary:
      "Deterministic fast paths fire first. Unseen English, Hinglish, Urdu-mixed, or slang phrasings hit Ollama structured JSON (temperature: 0, think: false, num_predict: 90) to classify into 6 canonical actions.",
    invariants: [
      "Validates target_id verbatim against live observed [B#], [N#], and [W#] candidates",
      "Rejects confidence < 0.65 and falls back safely to chat—zero guessed window IDs",
      "Automatically skips pure conceptual, math, hypothetical, or negative ('do not...') queries",
    ],
    latencyBudget: "~400–900ms warm structured JSON classification with think: false.",
  },
  {
    id: "shortlist",
    label: "3. 2–5 Tool Shortlister",
    kicker: "Protecting a 9B Context Window",
    badge: "native-tool-agent.cjs · num_ctx: 4096",
    summary:
      "Dumping 40+ tool schemas into a 9B quantized model destroys accuracy and stalls prefill on an 8 GB GPU. buildActiveToolsForTurn() dynamically shortlists only 2–5 relevant tools per turn inside a unified 4,096-token context budget.",
    invariants: [
      "enqueueOllamaRequest() serializes local GPU calls to eliminate Ollama contention",
      "OLLAMA_KEEP_ALIVE=2h keeps qwen3.5:9b-q4_K_M warm in VRAM on D:\\OllamaModels",
      "Pre-execution deliberation & hypothesis scoring prune redundant tool loops",
    ],
    latencyBudget: "3–5s end-to-end warm turns on Core i7 + AMD RX 580 8 GB.",
  },
  {
    id: "execution",
    label: "4. Verified OS Execution",
    kicker: "Loopback FastAPI + Adapter Capability Contracts",
    badge: "127.0.0.1:8776 · adapter-capability-contracts.cjs",
    summary:
      "Tool calls cross into the Python FastAPI control plane (timing-safe x-agent-token) executing Playwright, Chrome/Edge/Brave MV3 tab-extension bridges, pywinauto, and Win32 UIA—emitting structured action receipts.",
    invariants: [
      "Sensitive CAPTCHA and 2FA barriers trigger pause_for_handoff for safe human takeover",
      "Every browser, file, and window action returns a machine-verifiable execution receipt",
      "Durable background jobs track execution by <job_id>@<slot_ms> occurrence keys",
    ],
    latencyBudget: "Deterministic millisecond-level OS/DOM calls with explicit timeouts.",
  },
  {
    id: "grounding",
    label: "5. Zero-Lie Grounded Reply",
    kicker: "Blocking Hallucinated Desktop Claims",
    badge: "reply-grounding.cjs · unverifiedDesktopClaim()",
    summary:
      "Before a single word reaches the chat stream or Piper TTS speaker, reply-grounding.cjs audits the final response against real turn receipts—blocking any claim of a click, file save, or tab switch that never actually executed.",
    invariants: [
      "unverifiedDesktopClaim() catches and rewrites unbacked action assertions",
      "Collapsible activity-step receipt cards expose exact verified steps to the user",
      "Word-by-word token streaming + Piper neural TTS deliver crisp spoken & visual output",
    ],
    latencyBudget: "Instant deterministic post-check with zero extra LLM round-trip.",
  },
];

export const OS_SUBSYSTEMS = [
  {
    id: "voice",
    tab: "Voice & VAD",
    heading: "Local Voice Pipeline (Silero + Whisper + Piper)",
    files: "agent/audio_turn.py · desktop/piper-output.cjs · ui/pcm-worklet.js",
    summary:
      "End-to-end local speech loop engineered for consumer Windows microphones: Silero + whisper-formant close-mic VAD, local Whisper STT, transcript refinement, and local Piper neural TTS with playback watchdogs.",
    highlights: [
      "Zero cloud audio dependency required for core desktop voice turns",
      "Handles long voice notes, reviewed voice instructions, and live-call handoffs",
      "Explicit speech-qualification and playback-watchdog diagnostics prevent stuck audio",
    ],
  },
  {
    id: "browser",
    tab: "Browser & MV3",
    heading: "Multi-Browser Control & MV3 Tab Extension",
    files: "agent/browser_control.py · tab-extension/ · desktop/conversation-core/scoped-tabs.cjs",
    summary:
      "Coordinates Playwright automation alongside an unpacked Manifest V3 tab extension installed in Chrome, Edge, or Brave—giving the 9B agent live [B#] tab awareness, page-note capture, and controlled form interaction.",
    highlights: [
      "Live tab inventory maps open HTTP/HTTPS pages to verifiable [B#] candidate IDs",
      "Browser-page notes save clean extracted document text with clickable file & folder links",
      "Automatic pause_for_handoff stops cleanly when CAPTCHAs or 2FA gates appear",
    ],
  },
  {
    id: "windows",
    tab: "Win32 & Vision",
    heading: "Windows UIA, Desktop Control & Continuous Vision",
    files: "agent/desktop_control.py · app-uia-vision-controller.cjs · continuous-vision-engine.cjs",
    summary:
      "Bridges pywinauto, Win32 UI Automation, Notepad state parsing ([N#]), open desktop windows ([W#]), and targeted screenshot capture with explicit adapter capability contracts.",
    highlights: [
      "adapter-capability-contracts.cjs defines exact allowed actions per desktop adapter",
      "Supports direct window switching, screenshot capture ('ss le lo'), and file operations",
      "Protected by NTFS atomic writes (desktop/ntfs-atomic.cjs) to prevent corrupted state",
    ],
  },
  {
    id: "research",
    tab: "Deep Research",
    heading: "20-Page Crash-Recoverable Deep Web Research",
    files: "deep-research-engine.cjs (172 KB) · web-search.cjs (113 KB)",
    summary:
      "Multi-wave autonomous web research grounded in Stanford STORM / open_deep_research patterns, line-numbered passage extraction, and MiniCheck/FActScore claim-by-claim auditing.",
    highlights: [
      "Checkpoints up to 20 pages in manifest.json so crashes or restarts never lose progress",
      "stripNegatedClauses() distinguishes user critique ('why did you skip X') from exclusion filters",
      "False-premise verifier flags flawed assumptions before synthesizing word-by-word answers",
    ],
  },
  {
    id: "scheduler",
    tab: "Scheduler & DAG",
    heading: "Multi-Step DAG Orchestrator & Durable Scheduler",
    files: "multi-step-dag-orchestrator.cjs · scheduler-engine.cjs · chunked-task-queue-engine.cjs",
    summary:
      "Executes multi-step workflows across apps and tracks recurring background jobs with durable occurrence keys (<job_id>@<slot_ms>) so missed or restarted runs reconcile cleanly.",
    highlights: [
      "Chunked task queues break complex multi-step requests into recoverable units",
      "Occurrence-tracked scheduling prevents duplicate firing across desktop restarts",
      "Background supervisor monitors active leases and surfaces status cleanly in UI",
    ],
  },
  {
    id: "security",
    tab: "Security & Grounding",
    heading: "Loopback Auth, Consent Gates & Zero-Lie Grounding",
    files: "agent/server.py · desktop/reply-grounding.cjs · desktop/approval.cjs",
    summary:
      "Hardens autonomous desktop execution with loopback-only FastAPI binding (127.0.0.1:8776), timing-safe x-agent-token authentication, contextual approval gates, and receipt-verified replies.",
    highlights: [
      "Timing-safe x-agent-token guards every IPC call between Electron and Python FastAPI",
      "Contextual approval dialogs intercept destructive file, SQL, or external actions",
      "unverifiedDesktopClaim() guarantees the assistant never fabricates completed PC tasks",
    ],
  },
];

export const PC_VOICE_HURDLES = [
  {
    title: "Making a 9B Local Model Fast & Reliable on an 8 GB RX 580",
    problem:
      "Running a 9-billion-parameter model locally on consumer hardware (Core i7 + RX 580 8 GB) initially suffered from 20s+ prefill delays, VRAM thrashing from overlapping calls, and tool-schema confusion when too many tools were exposed.",
    solution:
      "Engineered a serialized Ollama request queue (enqueueOllamaRequest), locked OLLAMA_KEEP_ALIVE=2h with unified num_ctx: 4096, and added dynamic 2–5 tool shortlisting (buildActiveToolsForTurn)—bringing warm turns down to 3–5 seconds.",
  },
  {
    title: "Handling Unseen Hinglish, Urdu-Mixed & Typo-Heavy Voice Commands Without Hallucination",
    problem:
      "Regex rules break on natural bilingual speech ('revenue tab ka ss le lo', 'iska status check karo'), while freeform LLM routing invents fake tab IDs or triggers desktop tools on conceptual questions.",
    solution:
      "Built the v5.13.0 Universal Structured-JSON Intent Classifier (temperature: 0, think: false) that validates every target_id verbatim against live [B#]/[N#]/[W#] candidates, rejects confidence < 0.65, and bypasses conceptual/math/negative turns.",
  },
  {
    title: "Stopping Local LLMs From Claiming They Completed Desktop Actions They Never Ran",
    problem:
      "Small local models frequently hallucinate polite confirmations ('I have saved your file and switched tabs') even when a tool call failed or was skipped.",
    solution:
      "Implemented receipt-driven verification (action-receipts.cjs) and reply-grounding.cjs (unverifiedDesktopClaim()) so every claimed desktop action must match a verified execution receipt from the current turn.",
  },
  {
    title: "Honest Architectural Self-Audit: Tracked Engineering Debt",
    problem:
      "Pushing a solo Agent OS across 5+ major versions accumulated real structural debt: dual-brain orchestration split across Node and Python, 6 large files over 100 KB, a 3.0 MB documentation.generated.json bundled into dist/app.js (4.4 MB), and minor manifest version drift (5.7.0 vs 5.13.0).",
    solution:
      "Documented every finding openly inside the engineering ledger and audit backlog: lazy-loading the 415-doc ledger over IPC on tab open, decomposing god-files into smaller domain modules, escaping innerHTML in the coding engine, and aligning release metadata.",
  },
];

export const PC_VOICE_FAQS = [
  {
    q: "How does PC Voice Agent run smoothly on a local 9B model (qwen3.5:9b-q4_K_M) with only 8 GB VRAM?",
    a: "Five concrete optimizations make 3–5s warm turns possible on an AMD RX 580 8 GB: serialized Ollama calls (enqueueOllamaRequest) to prevent GPU contention, OLLAMA_KEEP_ALIVE=2h to avoid cold reloads, a unified 4,096-token context window (num_ctx: 4096), dynamic 2–5 tool shortlisting per turn (buildActiveToolsForTurn), and think: false structured JSON mode for intent routing.",
  },
  {
    q: "How is PC Voice Agent (v5.13.0) different from Personal PC Control System (v3.20)?",
    a: "PC Voice Agent (v5.13.0) is a local-first Windows desktop AI Agent OS (Electron 41 + 82-module Node cognitive core + Python FastAPI + Ollama 9B) built for autonomous research, natural conversation, voice commands, and multi-step desktop tasking. Personal PC Control System (v3.20) is a completely separate, deterministic mobile-to-PC remote control bridge over Tailscale Serve HTTPS with zero LLM loop.",
  },
  {
    q: "How does the v5.13.0 Multilingual Intent Classifier handle Hinglish and Urdu-mixed voice commands?",
    a: "It sits behind deterministic fast paths and uses Ollama's structured JSON schema (temperature: 0, think: false, num_predict: 90) to map arbitrary unseen English, Hinglish, Urdu-mixed, or typo-heavy commands into 6 canonical actions. Any returned target_id is strictly verified against live [B#]/[N#]/[W#] candidates, and anything below 0.65 confidence falls back safely to conversation.",
  },
  {
    q: "How does the Deep Web Research Engine avoid losing work or hallucinating facts?",
    a: "deep-research-engine.cjs checkpoints up to 20 crawled pages into manifest.json for crash recovery, extracts line-numbered passages, parses negations carefully so critique phrases ('why did you skip X') aren't treated as exclusions, and runs MiniCheck/FActScore-inspired claim-by-claim auditing before streaming the synthesis.",
  },
  {
    q: "What stops the agent from breaking things or faking completed Windows actions?",
    a: "Four layered guardrails: loopback-only FastAPI (127.0.0.1:8776) with timing-safe x-agent-token auth, adapter-capability-contracts.cjs scoping allowed OS operations, CAPTCHA/2FA pause_for_handoff for human takeover, and unverifiedDesktopClaim() in reply-grounding.cjs blocking any unbacked claim of desktop execution.",
  },
  {
    q: "Why did you build an in-app 415-document Documentation & Progress Dashboard?",
    a: "Iterating a 54,686-line solo Agent OS across dozens of releases (v0.2 through v5.13.0) makes tribal memory impossible to maintain. Indexing all 276 release archives, 109 active plans, architecture specs, and decision registers directly inside the Electron app kept every recovery, benchmark, and audit traceable.",
  },
  {
    q: "Did you use LangChain or CrewAI to build the conversation and memory system?",
    a: "No—everything was built from scratch in Node CommonJS (82 modules in desktop/conversation-core/) and Python FastAPI so every token of the 4,096-token context budget, every 4-tier memory retrieval rank, and every tool receipt stayed transparent and deterministic on local consumer hardware.",
  },
];
