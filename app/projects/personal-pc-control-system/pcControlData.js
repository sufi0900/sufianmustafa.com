// app/projects/personal-pc-control-system/pcControlData.js
// Single source of truth for /projects/personal-pc-control-system deep dive (v3.20 audited codebase)

const R2_BASE = "https://assets.sufianmustafa.com/projects/personal-pc-control-system";

export const PC_CONTROL_ASSETS = {
  logo: {
    src: "/images/projects/logos/pc-control-logo.svg",
    width: 128,
    height: 128,
    alt: "Personal PC Control System brand emblem — mobile-to-Windows remote bridge icon",
  },
  heroDashboard: {
    src: `${R2_BASE}/pc-control-hero-dashboard.webp`,
    width: 1344,
    height: 756,
    alt: "PC Assistant v3.20 mobile PWA touchpad connected over Tailscale Serve HTTPS to the loopback-only Windows companion and Chrome MV3 extension",
    caption:
      "PC Assistant (v3.20): Mobile Next.js 16 PWA touchpad bridged privately over Tailscale Serve HTTPS to the loopback-only FastAPI companion (127.0.0.1:8765) and Chrome MV3 extension.",
  },
  zeroTrustPairing: {
    src: `${R2_BASE}/pc-control-zero-trust-pairing.webp`,
    width: 1248,
    height: 832,
    alt: "PC Assistant zero-trust 8-digit pairing screen alongside Windows PowerShell Owner.ps1 terminal approval and SHA-256 HttpOnly SameSite=Strict session issuance",
    caption:
      "Zero-trust device pairing: atomic one-use 8-digit codes (5-minute TTL) require explicit terminal approval via Owner.ps1 before issuing a 30-day SHA-256 HttpOnly SameSite=Strict cookie.",
  },
  mobileComposerVoice: {
    src: `${R2_BASE}/pc-control-mobile-composer-voice.webp`,
    width: 1248,
    height: 832,
    alt: "PC Assistant v3.20 Website Voice Stage with lavender breathing Voice Orb alongside the Mobile Composer and Phone/PC attachment source picker",
    caption:
      "v3.20 Website Voice Stage & Mobile Composer: passive scalar speech-level metering (zero second MediaRecorder) paired with native website controls and physical Up/Down/Enter/Esc attachment fallbacks.",
  },
  filesWindowsBridge: {
    src: `${R2_BASE}/pc-control-files-windows-bridge.webp`,
    width: 1248,
    height: 832,
    alt: "PC Assistant owner-scoped file explorer with 256 MiB Android APK transfer, open Windows apps switcher with 250ms SendInput watchdog, and Chrome MV3 extension popup",
    caption:
      "Owner-scoped workspace modules: approved PC file explorer (256 MiB Android APK handoff), Win32 SendInput window focus switcher, and per-site opt-in Chrome Extension MV3 (v0.3.20).",
  },
};

export const PC_CONTROL_TOC = [
  { id: "overview", num: "01", title: "Control System Philosophy", shortLabel: "Overview" },
  { id: "three-runtimes", num: "02", title: "Three-Runtime Architecture", shortLabel: "3 Runtimes" },
  { id: "zero-trust-pairing", num: "03", title: "Zero-Trust Pairing & Tailscale", shortLabel: "Security" },
  { id: "mobile-workspace", num: "04", title: "6-View Workspace & Win32 Input", shortLabel: "Workspace" },
  { id: "v320-voice-pivot", num: "05", title: "v3.20 Website-Only Voice Pivot", shortLabel: "v3.20 Voice" },
  { id: "files-and-bridge", num: "06", title: "Files, APK Transfer & MV3 Bridge", shortLabel: "Files & MV3" },
  { id: "verification-limits", num: "07", title: "Test Baseline & Honest Limits", shortLabel: "Verification" },
  { id: "hurdles", num: "08", title: "Engineering Hurdles & Audit", shortLabel: "Hurdles" },
  { id: "faq", num: "09", title: "Architecture FAQ", shortLabel: "FAQ" },
];

export const PC_CONTROL_METRICS = [
  { value: "v3.20", label: "Current Companion & PWA Release" },
  { value: "3 Runtimes", label: "FastAPI · Next.js 16 · Chrome MV3" },
  { value: "27 Routes", label: "26 REST + Authenticated WS" },
  { value: "250 ms", label: "Win32 SendInput Lease Watchdog" },
  { value: "98 + 20", label: "Pytest & Mobile UI Viewport Checks" },
  { value: "0 Ports", label: "Loopback-Only via Tailscale Serve" },
];

export const SECURITY_LAYERS = [
  {
    id: "transport",
    label: "1. Loopback & Tailscale Serve",
    kicker: "Zero Open Router Ports",
    badge: "127.0.0.1:8765 · proxy_headers=False",
    summary:
      "The FastAPI companion binds strictly to loopback (127.0.0.1:8765) with proxy_headers disabled. Remote phone access runs exclusively over Tailscale Serve private HTTPS—never Tailscale Funnel and never public port forwarding.",
    invariants: [
      "Strict Origin and Host allowlists generated in connection.json—no wildcard CORS overrides",
      "WebSocket payload cap enforced at ws_max_size=4096 bytes per frame",
      "HTTP localhost allowed only for same-machine testing; remote sessions require private HTTPS",
    ],
    failureMode:
      "Requests from unapproved origins, forged proxy headers, or non-loopback interfaces are rejected before touching any input or file route.",
  },
  {
    id: "pairing",
    label: "2. 8-Digit Pairing & Owner CLI",
    kicker: "Physical PC Approval Gate",
    badge: "Owner.ps1 · 5-Minute TTL",
    summary:
      "New devices cannot self-enroll. The PC owner generates an atomic, one-use 8-digit pairing code in PowerShell (Owner.ps1 code), enters it on the phone, and must explicitly approve the pending request ID on the PC terminal.",
    invariants: [
      "Pairing codes stored strictly as SHA-256 digests in SQLite with a 300-second expiry",
      "Owner secret lives only in the Windows ACL-protected data directory (never in frontend bundles)",
      "Phone sessions cannot approve additional devices—owner authority stays terminal-only",
    ],
    failureMode:
      "Expired, reused, or unapproved pairing codes fail closed with zero session issuance.",
  },
  {
    id: "sessions",
    label: "3. Cookies, CSRF & Timing Safety",
    kicker: "Cryptographic Session Hygiene",
    badge: "SHA-256 · secrets.compare_digest",
    summary:
      "Approved devices receive a 30-day session cookie backed by SHA-256 token hashing, HttpOnly and SameSite=Strict flags, and per-session CSRF tokens validated on every mutating HTTP call and WebSocket input frame.",
    invariants: [
      "Constant-time secrets.compare_digest checks on owner, extension, and CSRF keys",
      "Body size ceilings enforced per route (20 MiB uploads, 262 KB standard API payloads)",
      "Incognito windows, cleared cookies, or origin mismatches force a fresh PC-approved pairing",
    ],
    failureMode:
      "Cross-site requests or forged extension messages without exact constant-time key matches are dropped immediately.",
  },
  {
    id: "revocation",
    label: "4. Live 1s Revocation & Lease Safety",
    kicker: "Instant Kill Switch",
    badge: "1s WS Check · 250ms Watchdog",
    summary:
      "Revoking a device via Owner.ps1 revoke invalidates HTTP access immediately and drops active WebSocket connections on the next 1-second check. Desktop mouse/keyboard leases auto-release after 250ms of watchdog silence or tab backgrounding.",
    invariants: [
      "document.hidden immediately fires control.release so backgrounded phone tabs never hold PC input",
      "8-second input_ack timeout aborts queued typing and sends control.stop on network stalls",
      "Close codes 4401/4403 immediately wipe client session state and require re-pairing",
    ],
    failureMode:
      "A lost Wi-Fi or Tailscale connection never leaves a modifier key stuck or queues blind keystrokes onto the desktop.",
  },
];

export const WORKSPACE_MODULES = [
  {
    id: "mouse",
    tab: "Control",
    heading: "Control your PC",
    route: "WS /api/events · control.acquire",
    summary:
      "Full-screen radial touchpad with explicit lease ownership (Take desktop control / Release), pointer movement, left/right clicks, bounded gestures, and scroll—backed by direct Win32 ctypes SendInput.",
    highlights: [
      "Connection-scoped control lease prevents two devices from fighting over the cursor",
      "250ms watchdog timer automatically releases held input if packets stall",
      "Landscape and full-screen safe-area layout tuned for one-handed Android 11 Chrome",
    ],
  },
  {
    id: "keyboard",
    tab: "Keyboard",
    heading: "Type from your phone",
    route: "WS /api/events · input_ack",
    summary:
      "Sequenced text and shortcut injection using Win32 VkKeyScanExW and GetKeyboardLayout so phone typing respects the active Windows foreground layout and acknowledges every edit.",
    highlights: [
      "Monotonic sequence IDs with 8-second input_ack timeout and automatic control.stop on stall",
      "Dedicated essential keys and shortcuts (Copy, Paste, Undo, Redo, Save, Find, Switch app)",
      "Never buffers blind input when socket bufferedAmount exceeds 4,096 bytes",
    ],
  },
  {
    id: "files",
    tab: "Files",
    heading: "Your PC files",
    route: "GET /api/files/download · POST /api/files/upload",
    summary:
      "Owner-scoped folder explorer with breadcrumbs, inline text editing, file creation, uploads, downloads, and specialized Android APK transfer detection up to 256 MiB.",
    highlights: [
      "Restricted strictly to owner-granted directories—arbitrary filesystem traversal is blocked",
      "Identifies Android .apk builds with Download APK to phone (256 MiB cap) and clear install handoff",
      "Flags Windows installers with a Windows-only notice so mobile users avoid broken downloads",
    ],
  },
  {
    id: "windows",
    tab: "Apps",
    heading: "Your open apps",
    route: "GET /api/tools/state · POST /api/tools/run",
    summary:
      "Enumerates ordinary open Windows desktop windows and lets you bring any target application cleanly into the foreground from your phone without hunting across alt-tab overlays.",
    highlights: [
      "Filters system noise via ordinary_window heuristics to show only actionable desktop apps",
      "Coordinates with desktop control lease state before switching foreground focus",
      "Pairs directly with Website Controls when bringing Chrome to the front",
    ],
  },
  {
    id: "browser",
    tab: "Browser",
    heading: "Your assistant browser",
    route: "POST /api/extension/attach · /press · /cancel",
    summary:
      "Dedicated isolated browser workspace paired with the Attachment Bridge for opening websites, arming file pickers, and sending files from phone or PC into web forms.",
    highlights: [
      "Deduplicates nested upload menus and prefers linked or focused upload triggers",
      "Always exposes physical Up, Down, Enter, and Escape keys as an explicit fallback",
      "Trusted Enter re-arms file-picker interception for the selected target without blind guessing",
    ],
  },
  {
    id: "media",
    tab: "Media",
    heading: "Recordings & media",
    route: "GET /api/voice/* (HTTP 410 Retired) · Audio Panel",
    summary:
      "Manages PC audio routing guidance (including AudioRelay workflows) and preserves read-only access to historical voice notes in Files after v3.20 retired local companion recording.",
    highlights: [
      "Authenticated legacy recording endpoints explicitly return HTTP 410 Gone",
      "Zero Opus encoder or desktop microphone enumeration required at startup",
      "Hands off live voice control cleanly to the Website Voice Stage when an enabled tab is focused",
    ],
  },
];

export const PC_CONTROL_HURDLES = [
  {
    title: "Keeping Deterministic Remote Control Separate From Autonomous AI Agents",
    problem:
      "An earlier Desktop Voice Agent prototype (v0.15.4) had been overlaid in the same working folder as the mobile companion, blurring the boundary between deterministic phone-to-PC remote control and autonomous LLM tool execution.",
    solution:
      "Established a strict architectural and naming boundary: Personal PC Control System (v3.20) is engineered purely as a deterministic, zero-hallucination remote control bridge (FastAPI + Next.js 16 + Chrome MV3), completely separate from PC Voice Agent (v5.13.0).",
  },
  {
    title: "Preventing Cross-Tab & Stale-Focus Command Leaks Across Chrome Profiles",
    problem:
      "Sending keyboard text, mute toggles, or attachment clicks from a phone while Chrome switches tabs or profiles risks firing a pending command into the wrong web application.",
    solution:
      "Every website command carries a 4-tuple isolation check—Chrome profile, document identity, activation epoch, and active input focus—so switching targets immediately invalidates stale pending actions.",
  },
  {
    title: "Retiring Local Recording Without Breaking Live Website Voice Feedback",
    problem:
      "Earlier versions ran a local companion recording archive requiring Opus codecs and desktop microphone enumeration, creating fragile hardware coupling and duplicate audio capture.",
    solution:
      "In v3.20, legacy /api/voice/* recording routes were cleanly retired (HTTP 410). Instead, the Chrome MV3 extension passively observes the website's existing microphone stream and forwards only scalar speech levels to drive the mobile Voice Orb—zero second MediaRecorder.",
  },
  {
    title: "Documenting Real Code Audit Findings Instead of Hiding Prototype Debt",
    problem:
      "Solo systems prototypes accumulate real rough edges—such as per-chunk sqlite3.connect() churn in upload/WebSocket loops, leftover retired voice modules, and stale _next/static/<buildId> export folders.",
    solution:
      "Rather than presenting a prototype as finished enterprise software, every release explicitly documents automated Linux test baselines versus pending on-device Windows/AudioRelay/Android acceptance and tracks exact cleanup items.",
  },
];

export const PC_CONTROL_FAQS = [
  {
    q: "How is Personal PC Control System different from PC Voice Agent (v5.13.0)?",
    a: "Personal PC Control System (v3.20) is a deterministic mobile-to-PC remote control bridge—touchpad, sequenced keyboard, owner-scoped files, open windows, and Chrome MV3 website controls over Tailscale Serve HTTPS. It does not run an autonomous LLM agent loop. PC Voice Agent (v5.13.0) is a separate local-first Electron + Python desktop AI Agent OS.",
  },
  {
    q: "Why does the companion bind only to 127.0.0.1:8765 instead of 0.0.0.0?",
    a: "Binding strictly to loopback with proxy_headers=False ensures port 8765 is never exposed to LAN scanners or public router ports. Remote phone access is layered privately through Tailscale Serve HTTPS (never Tailscale Funnel) with strict Origin and Host allowlists.",
  },
  {
    q: "How does device pairing prevent unauthorized phones from connecting?",
    a: "Pairing requires physical access to the PC terminal. Running Owner.ps1 code generates a one-use 8-digit code stored as a SHA-256 digest with a 5-minute TTL. After the phone submits the code, the PC owner must explicitly run Owner.ps1 approve <REQUEST_ID> before a 30-day HttpOnly, SameSite=Strict session cookie is issued.",
  },
  {
    q: "What changed in v3.20 for Website Voice Control?",
    a: "v3.20 retired local companion voice recording (returning HTTP 410 on legacy recording endpoints) and removed Opus/mic-enumeration startup dependencies. The Chrome MV3 extension now observes the website's existing microphone stream passively and streams only scalar speech levels to animate the mobile Voice Orb, with zero second MediaRecorder.",
  },
  {
    q: "What happens if the phone loses Wi-Fi or locks mid-control?",
    a: "Two independent guardrails fire: the mobile PWA listens to visibilitychange and immediately sends control.release when backgrounded, and the Python companion enforces a 250ms Win32 SendInput watchdog plus an 8-second input_ack timeout so no modifier key or queued keystroke ever sticks.",
  },
  {
    q: "What is verified by automated tests versus still needing live device acceptance?",
    a: "The automated suite runs 98 backend pytest checks, 20 mobile viewport UI checks across four screen sizes, and a real Chromium fake-microphone E2E test verifying scalar levels, exact-track mute/resume, stale-generation rejection, and zero MediaRecorder constructions. Live Windows AudioRelay, multi-profile Chrome, and physical Android 11 acceptance remain explicitly tracked as on-device gates.",
  },
];
