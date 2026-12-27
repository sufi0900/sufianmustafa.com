// app/projects/personal-pc-control-system/architecture/pcControlArchData.js
// Technical Architecture Specification data for /projects/personal-pc-control-system/architecture
// Grounded strictly in the audited v3.20 codebase (40 files, 3,302 LOC across 3 runtimes).

export const ARCH_TOC = [
  { id: "overview", num: "01", title: "Overview & Design Thesis", shortLabel: "Overview" },
  { id: "product-map", num: "02", title: "Product Map (Interactive)", shortLabel: "Product Map" },
  { id: "system-overview", num: "03", title: "System Overview", shortLabel: "System" },
  { id: "command-pipeline", num: "04", title: "Input & Voice Pipeline", shortLabel: "Pipeline" },
  { id: "state-flow", num: "05", title: "Pairing & Watchdog State Flow", shortLabel: "State Flow" },
  { id: "capabilities", num: "06", title: "Subsystems & Capabilities", shortLabel: "Capabilities" },
  { id: "guardrails", num: "07", title: "Zero-Trust Security Guardrails", shortLabel: "Guardrails" },
  { id: "tech-map", num: "08", title: "Technology Map & Coverage", shortLabel: "Tech Map" },
  { id: "config-routes", num: "09", title: "Config & API Surface", shortLabel: "Config & API" },
  { id: "project-structure", num: "10", title: "Project Structure", shortLabel: "Structure" },
  { id: "verification-roadmap", num: "11", title: "Verification & Honest Limits", shortLabel: "Verification" },
];

export const ARCH_BADGES = [
  { key: "Release", val: "v3.20 · Audited Codebase", tone: "violet" },
  { key: "Runtimes", val: "FastAPI · Next.js 16 PWA · Chrome MV3", tone: "blue" },
  { key: "Source", val: "40 Files · 3,302 LOC", tone: "emerald" },
  { key: "Transport", val: "127.0.0.1:8765 · Tailscale Serve HTTPS", tone: "amber" },
  { key: "API Surface", val: "27 Routes (26 REST + Auth WS)", tone: "blue" },
  { key: "Input Safety", val: "250ms SendInput Watchdog · 8s Ack", tone: "emerald" },
  { key: "Tests", val: "98 Pytest · 20 Mobile UI · Chromium E2E", tone: "violet" },
  { key: "Boundary", val: "Deterministic Control (Zero LLM Loop)", tone: "amber" },
];

export const ARCH_OVERVIEW_ROWS = [
  {
    key: "The problem",
    value:
      "Remote desktop tools often expose router ports, trust wildcard CORS origins, suffer stuck modifier keys on Wi-Fi drops, or wrap deterministic mouse/keyboard/file actions inside high-latency LLM agent loops.",
  },
  {
    key: "The approach",
    value:
      "A deterministic, zero-hallucination mobile-to-Windows remote control bridge (PC Assistant v3.20) uniting three lightweight runtimes (3,302 LOC across 40 source files) with zero API keys, zero Node.js runtime dependency on Windows, and zero open router ports.",
  },
  {
    key: "Zero-trust perimeter",
    value:
      "FastAPI binds strictly to loopback (127.0.0.1:8765, proxy_headers=False) behind Tailscale Serve private HTTPS (never Funnel), enforcing physical Windows terminal approval (Owner.ps1 8-digit 5-min TTL codes), SHA-256 HttpOnly SameSite=Strict cookies, per-session CSRF tokens, and 1-second live WebSocket revocation.",
  },
  {
    key: "v3.20 voice pivot",
    value:
      "Retired local companion voice recording completely (legacy /api/voice/* endpoints return HTTP 410 Gone, eliminating Opus/mic startup coupling). Chrome MV3 (v0.3.20) now passively observes the website's existing mic stream via voice-hook.js and forwards only scalar speech levels to drive the mobile Voice Orb—zero second MediaRecorder.",
  },
  {
    key: "Verification boundary",
    value:
      "Backed by 98 backend pytest checks, 20 mobile viewport UI checks across 4 screen sizes, and a real Chromium fake-microphone E2E test. Physical Windows AudioRelay routing, signed-in multi-profile Chrome, and away-from-home Android 11 Tailscale HTTPS sessions are explicitly tracked as on-device acceptance gates.",
  },
];

export const ARCH_CAPABILITY_TABLES = [
  {
    id: "zero-trust",
    title: "Zero-Trust Transport, Pairing & Live Session Lifecycle",
    rows: [
      {
        area: "Loopback & Tailscale Serve",
        detail:
          "FastAPI binds strictly to 127.0.0.1:8765 with proxy_headers=False. Remote phone access runs exclusively over Tailscale Serve private HTTPS (never Funnel) with strict Origin/Host allowlists in connection.json.",
      },
      {
        area: "Physical Terminal Pairing",
        detail:
          "Owner.ps1 code generates an atomic, one-use 8-digit pairing code stored as a SHA-256 digest (300s TTL). Phone sessions cannot self-enroll or approve other devices; explicit Owner.ps1 approve <REQUEST_ID> is required.",
      },
      {
        area: "Cryptographic Session Hygiene",
        detail:
          "Issues 30-day SHA-256 hashed HttpOnly SameSite=Strict cookies paired with per-session CSRF tokens checked in constant time via secrets.compare_digest on every mutating HTTP call and WebSocket frame.",
      },
      {
        area: "1-Second Live Kill Switch",
        detail:
          "Owner.ps1 revoke invalidates HTTP access immediately and drops active WebSocket sessions on the next 1-second check using close codes 4401/4403 to wipe client session state.",
      },
    ],
  },
  {
    id: "workspace-input",
    title: "6-View Mobile PWA & Direct Win32 SendInput Engine",
    rows: [
      {
        area: "Radial Touchpad & Lease",
        detail:
          "Full-screen mobile touchpad with explicit connection-scoped control lease (control.acquire / control.release) backed by direct Win32 ctypes user32.dll SendInput and a 250ms watchdog timer.",
      },
      {
        area: "Sequenced Keyboard & Ack",
        detail:
          "Layout-aware text and shortcut injection via Win32 VkKeyScanExW and GetKeyboardLayout with monotonic sequence IDs, 8-second input_ack timeout, automatic control.stop, and 4,096-byte socket backpressure cap.",
      },
      {
        area: "Owner-Scoped Files & APK",
        detail:
          "Folder explorer restricted strictly to owner-granted directories with inline text editing, uploads (20 MiB cap), downloads, and specialized Android .apk transfer detection up to 256 MiB.",
      },
      {
        area: "Open Apps Focus Switcher",
        detail:
          "Enumerates ordinary desktop windows via ordinary_window heuristics and coordinates with the active desktop lease to bring target apps cleanly into the foreground.",
      },
    ],
  },
  {
    id: "chrome-mv3",
    title: "Chrome Extension MV3 (v0.3.20) & Website Voice Stage",
    rows: [
      {
        area: "4-Tuple Target Isolation",
        detail:
          "Every website command verifies Chrome profile, document identity, activation epoch, and active input focus so switching tabs or profiles immediately invalidates stale pending commands.",
      },
      {
        area: "Passive Scalar Voice Orb",
        detail:
          "voice-hook.js passively observes an enabled website's existing microphone stream and streams only scalar speech levels to animate the lavender mobile Voice Orb—zero second MediaRecorder.",
      },
      {
        area: "Honest Mute vs. Pause",
        detail:
          "Prefers native website pause/resume buttons; falls back to exact single-stream track mute labeled explicitly as Mute, and disables synthetic mute when multiple streams make ownership ambiguous.",
      },
      {
        area: "Attachment Bridge & Fallbacks",
        detail:
          "Deduplicates nested upload menus, prefers linked/focused upload triggers, and always keeps physical Up, Down, Enter, and Escape keys one tap away for custom DOM file pickers.",
      },
    ],
  },
];

export const ARCH_GUARDRAILS = [
  {
    guardrail: "Loopback-Only Socket Binding",
    enforcement:
      "FastAPI binds strictly to 127.0.0.1:8765 with proxy_headers=False—never 0.0.0.0, never router port forwarding, and never Tailscale Funnel.",
  },
  {
    guardrail: "Strict Origin & Host Allowlists",
    enforcement:
      "Only origins and hosts generated in connection.json are accepted; wildcard CORS overrides and forged proxy headers are rejected before routing.",
  },
  {
    guardrail: "Physical PC Pairing Gate",
    enforcement:
      "One-use 8-digit pairing codes (SHA-256 digest, 5-minute TTL) require explicit Owner.ps1 approve on the Windows terminal; owner secret lives only in Windows ACL-protected storage.",
  },
  {
    guardrail: "Constant-Time Key & CSRF Checks",
    enforcement:
      "Owner, extension, and per-session CSRF keys are validated using secrets.compare_digest alongside HttpOnly SameSite=Strict session cookies.",
  },
  {
    guardrail: "250ms SendInput Lease Watchdog",
    enforcement:
      "Connection-scoped desktop control leases auto-release after 250ms of watchdog silence or immediately on document.hidden so no modifier key ever sticks.",
  },
  {
    guardrail: "8s Input Ack & 4KB WS Cap",
    enforcement:
      "WebSocket frames are capped at ws_max_size=4096 bytes; keyboard typing halts with control.stop if input_ack stalls past 8 seconds or bufferedAmount exceeds 4,096 bytes.",
  },
  {
    guardrail: "1-Second Live Revocation",
    enforcement:
      "Owner.ps1 revoke drops HTTP access immediately and closes live WebSockets on the next 1-second check with close codes 4401/4403, wiping client session state.",
  },
  {
    guardrail: "Owner-Scoped File Boundaries",
    enforcement:
      "File explorer routes enforce canonical path containment strictly inside owner-granted folders, capping uploads at 20 MiB, API payloads at 262 KB, and APK transfers at 256 MiB.",
  },
  {
    guardrail: "4-Tuple Browser Command Lock",
    enforcement:
      "Chrome MV3 commands check profile, document identity, activation epoch, and focus before executing—blocking stale actions after tab or profile switches.",
  },
  {
    guardrail: "Clean HTTP 410 Voice Retirement",
    enforcement:
      "Retired local companion voice recording routes explicitly return HTTP 410 Gone with zero Opus codec or desktop microphone enumeration at startup.",
  },
];

export const ARCH_TECH_STACK_LAYERS = [
  {
    layer: "Windows Companion Daemon",
    primary: "Python · FastAPI · SQLite · Win32 ctypes",
    details: "15 files (2,311 LOC) bound to 127.0.0.1:8765 exposing 27 REST/WS routes, direct user32.dll SendInput, file grants, and Owner.ps1 CLI.",
    icon: "cpu",
  },
  {
    layer: "Static Mobile PWA",
    primary: "Next.js 16 (Static Export) · React · TypeScript",
    details: "17 files (517 LOC) exported to apps/web/out and served directly by FastAPI—zero Node.js required on Windows at runtime.",
    icon: "monitor",
  },
  {
    layer: "Browser Bridge Extension",
    primary: "Chrome Extension Manifest V3 (v0.3.20)",
    details: "8 files (474 LOC) using nativeMessaging, activeTab, per-site opt-in host permissions, voice-hook.js scalar metering, and upload deduplication.",
    icon: "globe",
  },
  {
    layer: "Private Zero-Trust Transport",
    primary: "Tailscale Serve Private HTTPS (WireGuard)",
    details: "End-to-end encrypted private tailnet HTTPS termination with strict Origin/Host allowlists and zero exposed LAN or router ports.",
    icon: "shield",
  },
  {
    layer: "Automated Verification",
    primary: "Pytest (98) · Mobile UI (20) · Chromium E2E",
    details: "Automated security, lease watchdog, HTTP 410 retirement, 4-viewport responsive UI, and real Chromium fake-microphone verification.",
    icon: "brain",
  },
];

export const ARCH_TECH_MAP = `┌────────────────────────────────────────────────────────────────────────────┐
│            PERSONAL PC CONTROL SYSTEM (v3.20) — RUNTIME STACK              │
├──────────────────────┬─────────────────────────────────────────────────────┤
│ Windows Companion    │ Python · FastAPI · SQLite · 15 files · 2,311 LOC    │
│ Loopback Endpoint    │ 127.0.0.1:8765 (proxy_headers=False · 27 routes)    │
│ Native OS Input      │ Win32 ctypes user32.dll (SendInput · VkKeyScanExW)  │
│ Mobile PWA Client    │ Next.js 16 Static Export · 17 files · 517 LOC       │
│ Browser Extension    │ Chrome MV3 v0.3.20 · 8 files · 474 LOC              │
│ Private Transport    │ Tailscale Serve HTTPS (WireGuard · Never Funnel)    │
│ Auth & Pairing       │ Owner.ps1 8-digit SHA-256 (5m TTL) · HttpOnly Cookie│
│ Safety Watchdogs     │ 250ms Lease Watchdog · 8s input_ack · 1s WS Revoke  │
│ Voice Architecture   │ Passive voice-hook.js Scalar Levels (HTTP 410 old)  │
│ Automated Tests      │ 98 Pytest · 20 Mobile UI Viewports · Chromium E2E   │
└──────────────────────┴─────────────────────────────────────────────────────┘`;

export const ARCH_RUNTIME_COVERAGE = [
  {
    name: "Python Companion",
    value: 2311,
    color: "#38bdf8",
    statLabel: "2,311 LOC · 15 files",
    detail: "FastAPI, SQLite auth, Win32 ctypes input & Owner.ps1 CLI",
  },
  {
    name: "Next.js 16 Mobile PWA",
    value: 517,
    color: "#10b981",
    statLabel: "517 LOC · 17 files",
    detail: "Static-exported 6-view mobile workspace & Voice Orb",
  },
  {
    name: "Chrome Extension MV3",
    value: 474,
    color: "#a78bfa",
    statLabel: "474 LOC · 8 files",
    detail: "v0.3.20 nativeMessaging, voice-hook.js & 4-tuple isolation",
  },
];

export const ARCH_TEST_COVERAGE = [
  {
    name: "Backend Pytest Suite",
    value: 98,
    color: "#10b981",
    statLabel: "98 automated checks",
    detail: "Pairing, SHA-256 sessions, allowlists, 410 & watchdogs",
  },
  {
    name: "REST & WS API Routes",
    value: 27,
    color: "#38bdf8",
    statLabel: "26 REST + 1 Auth WS",
    detail: "Loopback control, files, windows, pairing & extension",
  },
  {
    name: "Mobile Viewport Checks",
    value: 20,
    color: "#f59e0b",
    statLabel: "20 checks · 4 sizes",
    detail: "One-handed Android Chrome layout, composer & fallbacks",
  },
  {
    name: "Chromium Fake-Mic E2E",
    value: 4,
    color: "#a78bfa",
    statLabel: "4 live assertions",
    detail: "Scalar levels, track mute, stale-gen reject, 0 recorders",
  },
];

export const ARCH_ENV_VARS = [
  {
    name: "PC_CONTROL_HOST",
    required: "Locked",
    scope: "loopback-only",
    purpose: "Hard-bound to 127.0.0.1 with proxy_headers=False so port 8765 never exposes to LAN.",
  },
  {
    name: "PC_CONTROL_PORT",
    required: "Default",
    scope: "loopback-only",
    purpose: "Local FastAPI + WebSocket port (8765) targeted exclusively by Tailscale Serve HTTPS.",
  },
  {
    name: "connection.json",
    required: "Yes",
    scope: "windows-acl",
    purpose: "Generated Origin and Host allowlist file enforcing strict non-wildcard transport checks.",
  },
  {
    name: "OWNER_SECRET (ACL dir)",
    required: "Yes",
    scope: "windows-acl",
    purpose: "Terminal-only owner authentication secret used by Owner.ps1; never exposed to frontend bundles.",
  },
  {
    name: "EXTENSION_BRIDGE_KEY",
    required: "Yes",
    scope: "windows-acl",
    purpose: "Shared secret validated via secrets.compare_digest between companion and Chrome MV3.",
  },
  {
    name: "ALLOWED_FILE_ROOTS",
    required: "Yes",
    scope: "owner-config",
    purpose: "Explicit list of owner-granted Windows directories permitted in the Files workspace.",
  },
];

export const ARCH_API_ROUTES = [
  {
    group: "Control & Input",
    channel: "WS /api/events",
    transport: "Auth WS (4KB cap)",
    purpose: "Handles control.acquire/release leases, Win32 SendInput mouse/keyboard frames, input_ack, and 1s revocation.",
  },
  {
    group: "Auth & Pairing",
    channel: "POST /api/pairing/request",
    transport: "Loopback REST",
    purpose: "Submits an 8-digit one-use pairing code (SHA-256 digest, 5m TTL) awaiting Owner.ps1 terminal approval.",
  },
  {
    group: "Auth & Pairing",
    channel: "POST /api/owner/approve · /revoke",
    transport: "Owner CLI Only",
    purpose: "Terminal-authenticated routes for approving pending devices or revoking live sessions within 1 second.",
  },
  {
    group: "Files & Apps",
    channel: "GET /api/files/download · POST /api/files/upload",
    transport: "Scoped REST",
    purpose: "Owner-scoped directory explorer, 20 MiB uploads, inline edits, and 256 MiB Android APK transfer handoff.",
  },
  {
    group: "Files & Apps",
    channel: "GET /api/tools/state · POST /api/tools/run",
    transport: "Scoped REST",
    purpose: "Enumerates ordinary Windows desktop apps and brings selected windows into focus under lease coordination.",
  },
  {
    group: "Extension MV3",
    channel: "POST /api/extension/attach · /press · /cancel",
    transport: "MV3 Bridge",
    purpose: "Coordinates per-site opt-in file-picker interception, upload menu deduplication, and physical fallback keys.",
  },
  {
    group: "Extension MV3",
    channel: "POST /api/extension/voice-level",
    transport: "MV3 Scalar Event",
    purpose: "Forwards passive scalar speech levels from voice-hook.js (zero second MediaRecorder) to the mobile Voice Orb.",
  },
  {
    group: "Legacy & Health",
    channel: "GET /api/voice/*",
    transport: "HTTP 410 Gone",
    purpose: "Cleanly retired legacy companion recording routes returning explicit HTTP 410 while preserving historical files.",
  },
];

export const ARCH_PROJECT_TREE = `personal-pc-control-system/
├── companion/                   # 15 files · 2,311 LOC (Python FastAPI + SQLite)
│   ├── server.py                # 127.0.0.1:8765 · 27 REST/WS routes · CSRF & allowlists
│   ├── auth_store.py            # SQLite SHA-256 pairing codes (5m TTL) & 30d sessions
│   ├── input_control.py         # Direct Win32 ctypes SendInput, VkKeyScanExW & 250ms watchdog
│   ├── files_service.py         # Owner-scoped directory grants, 20 MiB uploads & 256 MiB APK
│   ├── windows_service.py       # ordinary_window enumeration & foreground focus switcher
│   └── Owner.ps1                # Terminal-only CLI (code, approve, revoke)
├── apps/web/                    # 17 files · 517 LOC (Next.js 16 Static Export PWA)
│   ├── app/                     # 6-view mobile workspace (Control, Keyboard, Files, Apps, Browser, Media)
│   │   ├── components/          # Radial Touchpad, Mobile Composer, Website Voice Orb
│   │   └── lib/                 # Auth WS client, visibilitychange release & input_ack queue
│   └── out/                     # Static HTML/JS/CSS served directly by FastAPI (zero Node on Win)
├── chrome-extension/            # 8 files · 474 LOC (Manifest V3 v0.3.20)
│   ├── manifest.json            # nativeMessaging, activeTab & per-site opt-in host permissions
│   ├── background.js            # 4-tuple target isolation & companion bridge relay
│   ├── voice-hook.js            # Passive scalar speech-level observer (zero second MediaRecorder)
│   └── attach-bridge.js         # Upload menu deduplication & file-picker arming
└── tests/                       # 98 backend pytest + 20 mobile viewport + Chromium fake-mic E2E`;

export const ARCH_FILE_TREE_NODES = [
  {
    path: "companion",
    name: "companion/",
    type: "folder",
    tone: "blue",
    badge: "15 files · 2,311 LOC",
    note: "Loopback-only FastAPI + SQLite daemon (127.0.0.1:8765), Win32 ctypes & Owner.ps1",
    children: [
      {
        path: "companion/server.py",
        name: "server.py",
        type: "file",
        kind: "code",
        note: "27 REST + WS routes, strict Origin/Host allowlists, 4KB WS cap & HTTP 410 voice retire",
      },
      {
        path: "companion/auth_store.py",
        name: "auth_store.py",
        type: "file",
        kind: "security",
        note: "SHA-256 8-digit pairing codes (300s TTL), 30-day HttpOnly cookies & 1s revocation",
      },
      {
        path: "companion/input_control.py",
        name: "input_control.py",
        type: "file",
        kind: "code",
        note: "Direct user32.dll SendInput, VkKeyScanExW, GetKeyboardLayout & 250ms lease watchdog",
      },
      {
        path: "companion/files_service.py",
        name: "files_service.py",
        type: "file",
        kind: "security",
        note: "Owner-scoped directory containment, 20 MiB uploads & 256 MiB Android APK transfer",
      },
      {
        path: "companion/Owner.ps1",
        name: "Owner.ps1",
        type: "file",
        kind: "security",
        note: "Windows terminal-only CLI for generating pairing codes, approving requests & revoking sessions",
      },
    ],
  },
  {
    path: "apps/web",
    name: "apps/web/",
    type: "folder",
    tone: "emerald",
    badge: "17 files · 517 LOC",
    note: "Static-exported Next.js 16 Mobile PWA served directly from apps/web/out",
    children: [
      {
        path: "apps/web/app",
        name: "app/",
        type: "folder",
        tone: "cyan",
        note: "6-view one-handed mobile UI: Control, Keyboard, Files, Apps, Browser, Media",
      },
      {
        path: "apps/web/out",
        name: "out/",
        type: "folder",
        tone: "amber",
        note: "Pre-built static export served by FastAPI so Node.js is not required on Windows",
      },
    ],
  },
  {
    path: "chrome-extension",
    name: "chrome-extension/",
    type: "folder",
    tone: "violet",
    badge: "8 files · 474 LOC",
    note: "Chrome Manifest V3 extension (v0.3.20) with per-site opt-in permissions",
    children: [
      {
        path: "chrome-extension/background.js",
        name: "background.js",
        type: "file",
        kind: "code",
        note: "4-tuple isolation (profile, document ID, activation epoch, focus) & nativeMessaging relay",
      },
      {
        path: "chrome-extension/voice-hook.js",
        name: "voice-hook.js",
        type: "file",
        kind: "code",
        note: "Passively observes website mic stream for scalar Voice Orb levels (zero MediaRecorder)",
      },
      {
        path: "chrome-extension/attach-bridge.js",
        name: "attach-bridge.js",
        type: "file",
        kind: "code",
        note: "Deduplicates nested upload menus and arms file pickers with physical key fallback",
      },
    ],
  },
  {
    path: "tests",
    name: "tests/",
    type: "folder",
    tone: "rose",
    badge: "98 + 20 + E2E",
    note: "Backend pytest suite, 4-viewport mobile UI checks & real Chromium fake-mic E2E test",
  },
];

export const ARCH_VERIFICATION_CARDS = [
  {
    title: "98 Backend Pytest Checks",
    badge: "Automated · Passing",
    detail:
      "Verifies SHA-256 pairing codes, 30-day session cookies, Origin/Host allowlists, HTTP 410 voice retirement, 250ms lease watchdogs, and owner-scoped file containment.",
  },
  {
    title: "20 Mobile UI Viewport Checks",
    badge: "4 Screen Sizes",
    detail:
      "Validates one-handed Android Chrome touchpad ergonomics, Mobile Composer sheets, Website Voice Orb rendering, and physical Up/Down/Enter/Esc attachment fallbacks.",
  },
  {
    title: "Chromium Fake-Mic E2E",
    badge: "Real Browser",
    detail:
      "Confirms nonzero scalar speech levels from voice-hook.js, exact-track mute/resume, stale-generation rejection, and zero MediaRecorder constructions.",
  },
  {
    title: "Honest On-Device Gates",
    badge: "Tracked Explicitly",
    detail:
      "Live Windows 11 AudioRelay routing, signed-in multi-profile Chrome sessions, away-from-home Android 11 Tailscale HTTPS, and SQLite connection pooling cleanup remain tracked.",
  },
];

export const ARCH_ROADMAP = [
  {
    stage: "v1.x – v2.x · Core Bridge",
    status: "Completed",
    milestones:
      "Loopback FastAPI daemon, Tailscale Serve HTTPS perimeter, Owner.ps1 8-digit pairing, Win32 ctypes SendInput, and 6-view Next.js mobile PWA.",
  },
  {
    stage: "v3.20 · Website Voice Pivot",
    status: "Completed",
    milestones:
      "Retired local companion voice recording (HTTP 410), removed Opus/mic startup coupling, shipped passive voice-hook.js scalar orb, 4-tuple MV3 isolation, and 256 MiB APK transfers.",
  },
  {
    stage: "Tracked Cleanup & Hardening",
    status: "Tracked Debt",
    milestones:
      "Eliminate per-chunk sqlite3.connect() churn in upload/WS loops, prune retired voice module remnants, and clean stale _next/static/<buildId> export folders.",
  },
  {
    stage: "On-Device Hardware Acceptance",
    status: "Pending Gate",
    milestones:
      "End-to-end physical validation on Windows 11 Pro + AudioRelay + multi-profile Chrome + away-from-home Android 11 Chrome over Tailscale Serve HTTPS.",
  },
];

export const ARCH_MERMAID_DIAGRAMS = {
  productMap: `mindmap
  root((PC Assistant v3.20))
    Zero-Trust Perimeter
      Tailscale Serve HTTPS
      127.0.0.1:8765 Loopback
      Owner.ps1 8-Digit Pairing
      1s WS Revoke & CSRF
    Win32 & 6-View PWA
      250ms SendInput Lease
      Sequenced Keyboard Ack
      Owner-Scoped Files & APK
      Open Apps Switcher
    Chrome MV3 Bridge
      4-Tuple Target Isolation
      voice-hook.js Scalar Orb
      Upload Menu Dedupe
      Physical Key Fallback
    3-Runtime Stack
      FastAPI + SQLite (2.3K)
      Next.js 16 Static PWA
      Chrome MV3 (v0.3.20)
      27 REST + WS Routes
    Verification & Limits
      98 Backend Pytest
      20 Mobile UI Viewports
      Chromium Fake-Mic E2E
      HTTP 410 Voice Retire`,
  systemOverview: `flowchart TB
  subgraph L1[Layer 01 · Android Phone & 6-View Static PWA]
    PWA1[Radial Touchpad & Apps]
    PWA2[Composer & Voice Orb]
    PWA3[Files & APK Handoff]
  end
  subgraph L2[Layer 02 · Loopback Gateway 127.0.0.1:8765]
    GW1[Origin & Host Gate]
    GW2[SQLite Auth & CSRF]
    GW3[Auth WS /api/events]
    GW4[HTTP 410 Voice Retire]
  end
  subgraph L3A[Layer 3A · Physical Owner CLI & ACL]
    OWN1[8-Digit Pairing Codes]
    OWN2[Approve & Live Revoke]
  end
  subgraph L3B[Layer 3B · Windows Companion Engine]
    WIN1[Win32 ctypes SendInput]
    WIN2[Owner-Scoped Files & APK]
    WIN3[Window & Static Host]
  end
  subgraph L4[Layer 04 · Chrome MV3 Bridge v0.3.20]
    EXT1[4-Tuple Target Lock]
    EXT2[Passive voice-hook.js]
    EXT3[Attach Bridge & Keys]
  end
  L1 -->|Tailscale Serve HTTPS · WireGuard| L2
  L2 -->|Owner.ps1 · Windows ACL| L3A
  L2 -->|Win32 ctypes · Scoped I/O| L3B
  L3B -->|nativeMessaging · Bridge Key| L4`,
  commandPipeline: `flowchart LR
  IN1[Radial Touchpad] --> GATE{CSRF & Lease Auth Gate}
  IN2[Mobile Composer] --> GATE
  IN3[Browser & Voice Orb] --> GATE
  GATE -->|Desktop Lease · Win32| WIN_SEND[Win32 SendInput]
  WIN_SEND --> WATCHDOG[250ms Watchdog]
  WATCHDOG --> ACK_GUARD[8s input_ack]
  ACK_GUARD --> OUT[Zero-Drift State]
  GATE -.->|nativeMessaging · MV3| MV3_LOCK[4-Tuple MV3 Lock]
  MV3_LOCK -.-> VOICE_HOOK[Passive voice-hook.js]
  VOICE_HOOK -.-> OUT`,
  pairingRevocationFlow: `stateDiagram-v2
  [*] --> TailscaleConnect
  TailscaleConnect --> PairingFlow : Pairing & Session Lifecycle
  TailscaleConnect --> WatchdogFlow : Authenticated WS /api/events
  state PairingFlow {
    CodeMint : Owner.ps1 code (8-Digit · 300s TTL)
    PairingReq : POST /api/pairing/request (SHA-256)
    OwnerApprove : Owner.ps1 approve (Physical PC)
    CookieSession : 30-Day HttpOnly Cookie + CSRF
    LiveRevoke : Owner.ps1 revoke (1s WS 4401/4403)
    CodeMint --> PairingReq : Submit 8-Digit Code
    PairingReq --> OwnerApprove : Verify SHA-256 + TTL
    OwnerApprove --> CookieSession : Issue Cookie & CSRF
    CookieSession --> LiveRevoke : Revoke -> Wipe Client
  }
  state WatchdogFlow {
    LeaseAcquire : control.acquire (Scoped Lease)
    SendInputFrame : Win32 SendInput (4KB WS Cap)
    WatchdogTick : 250ms Lease Watchdog
    AckMonitor : 8s input_ack (control.stop)
    SafeRelease : Zero-Drift Release (0 Stuck Keys)
    LeaseAcquire --> SendInputFrame : Verify Cookie + CSRF
    SendInputFrame --> WatchdogTick : Reset 250ms Watchdog
    WatchdogTick --> AckMonitor : Confirm Seq input_ack
    AckMonitor --> SendInputFrame : 250ms / 8s Recovery
    AckMonitor --> SafeRelease : Release on Idle / Hide
  }
  PairingFlow --> [*]
  WatchdogFlow --> [*]`,
};
