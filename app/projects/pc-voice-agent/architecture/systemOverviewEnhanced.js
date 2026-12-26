// app/projects/pc-voice-agent/architecture/systemOverviewEnhanced.js
// Preserves the exact original Mermaid flowchart TB layout & hierarchy for Diagram #2,
// adding strategic 5-tier color styling and hover-tooltip metadata for all 14 components.

export const SYSTEM_OVERVIEW_MERMAID = `flowchart TB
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
  PY3 --> OS2

  style L1 fill:#07241e,stroke:#10b981,stroke-width:1.6px,color:#a7f3d0
  style L2 fill:#1a1338,stroke:#8b5cf6,stroke-width:1.6px,color:#ddd6fe
  style L3A fill:#241a08,stroke:#f59e0b,stroke-width:1.6px,color:#fde68a
  style L3B fill:#071e30,stroke:#0ea5e9,stroke-width:1.6px,color:#bae6fd
  style L4 fill:#260c18,stroke:#f43f5e,stroke-width:1.6px,color:#fecdd3

  classDef l1Node fill:#0b2b25,stroke:#10b981,stroke-width:1.5px,color:#f8fafc
  classDef l2Node fill:#211847,stroke:#a78bfa,stroke-width:1.5px,color:#f8fafc
  classDef l3aNode fill:#2d200a,stroke:#f59e0b,stroke-width:1.5px,color:#f8fafc
  classDef l3bNode fill:#0b2840,stroke:#38bdf8,stroke-width:1.5px,color:#f8fafc
  classDef l4Node fill:#331120,stroke:#fb7185,stroke-width:1.5px,color:#f8fafc

  class UI1,UI2,UI3 l1Node
  class CORE1,CORE2,CORE3,CORE4 l2Node
  class LLM1,LLM2 l3aNode
  class PY1,PY2,PY3 l3bNode
  class OS1,OS2 l4Node

  linkStyle 0 stroke:#10b981,stroke-width:2.6px
  linkStyle 1 stroke:#f59e0b,stroke-width:2.6px
  linkStyle 2 stroke:#38bdf8,stroke-width:2.6px
  linkStyle 3 stroke:#fb7185,stroke-width:2.6px
  linkStyle 4 stroke:#fb7185,stroke-width:2.6px`;

export const SYSTEM_OVERVIEW_NODE_META = {
  UI1: {
    badge: "Layer 01 · Electron 41 UI",
    accent: "#10b981",
    title: "3-Input Composer",
    description:
      "Unifies Text Chat, Recorded Voice Notes, and Live Voice Calls into one shared conversation core and 4-tier memory graph.",
  },
  UI2: {
    badge: "Layer 01 · Electron 41 UI",
    accent: "#10b981",
    title: "Live Action Streams",
    description:
      "Streams collapsible real-time tool steps, deterministic receipts, and structured tables while local TTS speaks concise 1–2 sentence summaries.",
  },
  UI3: {
    badge: "Layer 01 · Electron 41 UI",
    accent: "#10b981",
    title: "Inspector Drawer",
    description:
      "Right-side workspace drawer surfacing occurrence-tracked scheduled runs, exported workspace files, and audited 20-page research sources.",
  },
  CORE1: {
    badge: "Layer 02 · Node.js Core",
    accent: "#a78bfa",
    title: "Universal Intent Router",
    description:
      "universal-intent-classifier.cjs maps natural English/Hinglish/Urdu phrasing into structured JSON (temp: 0), validates live [B#]/[N#]/[W#] targets, and enforces >= 0.65 confidence.",
  },
  CORE2: {
    badge: "Layer 02 · Node.js Core",
    accent: "#a78bfa",
    title: "4-Tier Cognitive Memory",
    description:
      "Turn Memory Graph (pronoun/focus resolution), Persistent Work Memory, Procedural Skill Memory, and Ranked Archive Retrieval packed into a 4K context budget.",
  },
  CORE3: {
    badge: "Layer 02 · Node.js Core",
    accent: "#a78bfa",
    title: "Research & Scheduler",
    description:
      "Credit-protected Smart Search Gate, multi-wave 20-page research with atomic manifest.json crash checkpoints, claim-by-claim auditing, and durable jobs.",
  },
  CORE4: {
    badge: "Layer 02 · Node.js Core",
    accent: "#a78bfa",
    title: "Zero-Lie Receipt Guard",
    description:
      "buildActiveToolsForTurn() narrows tool schemas to 2–5 per turn while unverifiedDesktopClaim() blocks fabricated confirmations unless backed by real turn receipts.",
  },
  LLM1: {
    badge: "Layer 03A · Local Inference",
    accent: "#f59e0b",
    title: "qwen3.5:9b-q4_K_M (Ollama)",
    description:
      "Quantized 9B model held warm in 8 GB VRAM (OLLAMA_KEEP_ALIVE=2h) inside a disciplined 4,096-token budget for 3–5 second warm desktop turns.",
  },
  LLM2: {
    badge: "Layer 03A · Local Inference",
    accent: "#f59e0b",
    title: "Optional Cloud Switcher",
    description:
      "Optional cloud provider failover when local-only mode is explicitly toggled off; stays completely disabled by default.",
  },
  PY1: {
    badge: "Layer 03B · FastAPI Service",
    accent: "#38bdf8",
    title: "Audio & Speech Pipeline",
    description:
      "Processed-signal gain into Silero whisper-formant VAD, deterministic temperature-0 full-recording Whisper STT, and half-duplex local neural TTS.",
  },
  PY2: {
    badge: "Layer 03B · FastAPI Service",
    accent: "#38bdf8",
    title: "Per-Chat Browser Pools",
    description:
      "Isolated Playwright browser pools per chat session prevent cookie bleed and tab collisions, triggering pause_for_handoff() on CAPTCHA or 2FA screens.",
  },
  PY3: {
    badge: "Layer 03B · FastAPI Service",
    accent: "#38bdf8",
    title: "Windows 11 OS Automation",
    description:
      "Native pywinauto Win32 UIA window inspection, targeted screenshots, and crash-safe atomic file I/O governed by adapter capability contracts.",
  },
  OS1: {
    badge: "Layer 04 · Desktop & Browsers",
    accent: "#fb7185",
    title: "Chrome · Edge · Brave MV3 Tabs [B#]",
    description:
      "Custom Manifest V3 extension enumerating live profile, window, and tab targets ([B#]) with unsaved-form protection before navigation or close.",
  },
  OS2: {
    badge: "Layer 04 · Desktop & Browsers",
    accent: "#fb7185",
    title: "Open Windows [W#] & Saved Notes [N#]",
    description:
      "Enumerates active Windows 11 desktop windows ([W#]) and structured saved notes ([N#]) for deterministic inspection and user-approved actions.",
  },
};
