"use client";

import React from "react";

/* Four bespoke, semantic, high-contrast SVG architectural diagrams for PC Voice Agent v5.13.0.
   Designed to render inside InteractiveDiagramCanvas with drag-pan, zoom, and fullscreen support. */

export function ProductMapDiagram() {
  return (
    <svg
      viewBox="0 0 1060 560"
      width="1060"
      height="560"
      role="img"
      aria-label="PC Voice Agent v5.13.0 Product Map mindmap showing 5 core capability branches"
    >
      <defs>
        <linearGradient id="pvaHubGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>

      {/* Connector Curves */}
      <g fill="none" strokeWidth="2.2" strokeLinecap="round" opacity="0.72">
        {/* Top-Left: Voice & Audio */}
        <path d="M 465 255 C 390 215, 345 145, 290 120" stroke="#10b981" />
        <path d="M 185 104 C 155 82, 130 68, 105 64" stroke="#10b981" />
        <path d="M 185 120 C 150 124, 125 130, 105 136" stroke="#10b981" />
        <path d="M 185 136 C 155 162, 130 185, 105 198" stroke="#10b981" />

        {/* Bottom-Left: Safety & Receipts */}
        <path d="M 465 305 C 390 345, 345 415, 290 432" stroke="#f59e0b" />
        <path d="M 185 418 C 155 398, 130 385, 105 382" stroke="#f59e0b" />
        <path d="M 185 436 C 150 442, 125 446, 105 450" stroke="#f59e0b" />
        <path d="M 185 452 C 155 478, 130 502, 105 512" stroke="#f59e0b" />

        {/* Top-Right: 9B Brain & Router */}
        <path d="M 595 250 C 665 205, 705 145, 760 116" stroke="#8b5cf6" />
        <path d="M 870 100 C 905 78, 925 66, 950 62" stroke="#8b5cf6" />
        <path d="M 870 118 C 905 120, 928 124, 950 130" stroke="#8b5cf6" />
        <path d="M 870 134 C 905 160, 928 180, 950 194" stroke="#8b5cf6" />

        {/* Mid-Right: Windows & Browser OS */}
        <path d="M 605 280 C 680 280, 715 280, 760 280" stroke="#3b82f6" />
        <path d="M 875 268 C 910 258, 928 254, 950 252" stroke="#3b82f6" />
        <path d="M 875 292 C 910 304, 928 310, 950 314" stroke="#3b82f6" />

        {/* Bottom-Right: Memory & Research */}
        <path d="M 595 310 C 665 355, 705 415, 760 442" stroke="#ec4899" />
        <path d="M 870 426 C 905 404, 925 390, 950 384" stroke="#ec4899" />
        <path d="M 870 444 C 905 448, 928 450, 950 452" stroke="#ec4899" />
        <path d="M 870 462 C 905 486, 928 504, 950 516" stroke="#ec4899" />
      </g>

      {/* Center Hub */}
      <g transform="translate(530, 280)">
        <circle r="76" fill="#0b1328" stroke="url(#pvaHubGrad)" strokeWidth="3" />
        <circle r="66" fill="url(#pvaHubGrad)" opacity="0.14" />
        <text x="0" y="-12" textAnchor="middle" fill="#f8fafc" fontSize="15" fontWeight="800">
          PC Voice Agent
        </text>
        <text x="0" y="9" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="700">
          v5.13.0 Agent OS
        </text>
        <text x="0" y="28" textAnchor="middle" fill="#94a3b8" fontSize="10.5">
          Local-First · 9B · 3–5s
        </text>
      </g>

      {/* Branch 1: Voice & Audio (Top-Left) */}
      <g>
        <rect x="180" y="96" width="140" height="48" rx="12" fill="#07221d" stroke="#10b981" strokeWidth="1.6" />
        <text x="250" y="125" textAnchor="middle" fill="#a7f3d0" fontSize="13" fontWeight="800">
          Voice &amp; Audio
        </text>
        <rect x="16" y="42" width="150" height="36" rx="8" fill="#0a1224" stroke="#10b981" strokeOpacity="0.45" />
        <text x="91" y="64" textAnchor="middle" fill="#e2e8f0" fontSize="11">Whisper-Formant VAD</text>
        <rect x="16" y="114" width="150" height="36" rx="8" fill="#0a1224" stroke="#10b981" strokeOpacity="0.45" />
        <text x="91" y="136" textAnchor="middle" fill="#e2e8f0" fontSize="11">3-Input Unified Chat</text>
        <rect x="16" y="180" width="150" height="36" rx="8" fill="#0a1224" stroke="#10b981" strokeOpacity="0.45" />
        <text x="91" y="202" textAnchor="middle" fill="#e2e8f0" fontSize="11">Speak-Short / Show-Rich</text>
      </g>

      {/* Branch 2: Safety & Receipts (Bottom-Left) */}
      <g>
        <rect x="180" y="408" width="140" height="48" rx="12" fill="#231a08" stroke="#f59e0b" strokeWidth="1.6" />
        <text x="250" y="437" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="800">
          Safety &amp; Proof
        </text>
        <rect x="16" y="362" width="150" height="36" rx="8" fill="#0a1224" stroke="#f59e0b" strokeOpacity="0.45" />
        <text x="91" y="384" textAnchor="middle" fill="#e2e8f0" fontSize="11">Zero-Lie Receipt Guard</text>
        <rect x="16" y="430" width="150" height="36" rx="8" fill="#0a1224" stroke="#f59e0b" strokeOpacity="0.45" />
        <text x="91" y="452" textAnchor="middle" fill="#e2e8f0" fontSize="11">Loopback + Token Auth</text>
        <rect x="16" y="494" width="150" height="36" rx="8" fill="#0a1224" stroke="#f59e0b" strokeOpacity="0.45" />
        <text x="91" y="516" textAnchor="middle" fill="#e2e8f0" fontSize="11">CAPTCHA/2FA Handoff</text>
      </g>

      {/* Branch 3: 9B Brain & Router (Top-Right) */}
      <g>
        <rect x="740" y="92" width="144" height="48" rx="12" fill="#1b1133" stroke="#8b5cf6" strokeWidth="1.6" />
        <text x="812" y="121" textAnchor="middle" fill="#ddd6fe" fontSize="13" fontWeight="800">
          9B Brain &amp; Router
        </text>
        <rect x="896" y="42" width="150" height="36" rx="8" fill="#0a1224" stroke="#8b5cf6" strokeOpacity="0.45" />
        <text x="971" y="64" textAnchor="middle" fill="#e2e8f0" fontSize="11">Universal Intent Router</text>
        <rect x="896" y="110" width="150" height="36" rx="8" fill="#0a1224" stroke="#8b5cf6" strokeOpacity="0.45" />
        <text x="971" y="132" textAnchor="middle" fill="#e2e8f0" fontSize="11">2–5 Tool Shortlister</text>
        <rect x="896" y="176" width="150" height="36" rx="8" fill="#0a1224" stroke="#8b5cf6" strokeOpacity="0.45" />
        <text x="971" y="198" textAnchor="middle" fill="#e2e8f0" fontSize="11">4K Context · GPU Queue</text>
      </g>

      {/* Branch 4: Windows & Browser OS (Mid-Right) */}
      <g>
        <rect x="740" y="256" width="144" height="48" rx="12" fill="#0b1d3a" stroke="#3b82f6" strokeWidth="1.6" />
        <text x="812" y="285" textAnchor="middle" fill="#bfdbfe" fontSize="13" fontWeight="800">
          OS &amp; Browser
        </text>
        <rect x="896" y="232" width="150" height="36" rx="8" fill="#0a1224" stroke="#3b82f6" strokeOpacity="0.45" />
        <text x="971" y="254" textAnchor="middle" fill="#e2e8f0" fontSize="11">Multi-Profile MV3 Tabs</text>
        <rect x="896" y="294" width="150" height="36" rx="8" fill="#0a1224" stroke="#3b82f6" strokeOpacity="0.45" />
        <text x="971" y="316" textAnchor="middle" fill="#e2e8f0" fontSize="11">Win32 UIA &amp; Playwright</text>
      </g>

      {/* Branch 5: Memory & Research (Bottom-Right) */}
      <g>
        <rect x="740" y="418" width="144" height="48" rx="12" fill="#2a0f24" stroke="#ec4899" strokeWidth="1.6" />
        <text x="812" y="447" textAnchor="middle" fill="#fbcfe8" fontSize="13" fontWeight="800">
          Memory &amp; Web
        </text>
        <rect x="896" y="366" width="150" height="36" rx="8" fill="#0a1224" stroke="#ec4899" strokeOpacity="0.45" />
        <text x="971" y="388" textAnchor="middle" fill="#e2e8f0" fontSize="11">4-Tier Cognitive Memory</text>
        <rect x="896" y="432" width="150" height="36" rx="8" fill="#0a1224" stroke="#ec4899" strokeOpacity="0.45" />
        <text x="971" y="454" textAnchor="middle" fill="#e2e8f0" fontSize="11">20-Page Crash Research</text>
        <rect x="896" y="498" width="150" height="36" rx="8" fill="#0a1224" stroke="#ec4899" strokeOpacity="0.45" />
        <text x="971" y="520" textAnchor="middle" fill="#e2e8f0" fontSize="11">Durable Job Scheduler</text>
      </g>
    </svg>
  );
}

export function SystemOverviewDiagram() {
  return (
    <svg
      viewBox="0 0 1080 620"
      width="1080"
      height="620"
      role="img"
      aria-label="PC Voice Agent 5-layer system overview architecture diagram"
    >
      <defs>
        <marker id="arrBlue" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#60a5fa" />
        </marker>
        <marker id="arrViolet" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#a78bfa" />
        </marker>
        <marker id="arrEmerald" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#34d399" />
        </marker>
      </defs>

      {/* Layer 1: Desktop UI */}
      <rect x="28" y="20" width="1024" height="106" rx="14" fill="#0a1328" stroke="#334155" strokeWidth="1.4" />
      <text x="48" y="44" fill="#94a3b8" fontSize="11" fontWeight="800" letterSpacing="1.2">
        LAYER 1 · ELECTRON 41 DESKTOP SHELL &amp; REACT WORKSPACE (ui/)
      </text>
      <rect x="48" y="58" width="290" height="52" rx="10" fill="#0f1d3a" stroke="#3b82f6" strokeOpacity="0.6" />
      <text x="193" y="80" textAnchor="middle" fill="#f8fafc" fontSize="12.5" fontWeight="700">Unified 3-Input Composer</text>
      <text x="193" y="98" textAnchor="middle" fill="#93c5fd" fontSize="10.5">Text Chat · Voice Notes · Live Calls</text>

      <rect x="366" y="58" width="330" height="52" rx="10" fill="#0f1d3a" stroke="#3b82f6" strokeOpacity="0.6" />
      <text x="531" y="80" textAnchor="middle" fill="#f8fafc" fontSize="12.5" fontWeight="700">Interleaved Action Streams</text>
      <text x="531" y="98" textAnchor="middle" fill="#93c5fd" fontSize="10.5">Collapsible timelines · Elapsed time · Receipts</text>

      <rect x="724" y="58" width="308" height="52" rx="10" fill="#0f1d3a" stroke="#3b82f6" strokeOpacity="0.6" />
      <text x="878" y="80" textAnchor="middle" fill="#f8fafc" fontSize="12.5" fontWeight="700">Inspector Drawer &amp; Consent</text>
      <text x="878" y="98" textAnchor="middle" fill="#93c5fd" fontSize="10.5">Scheduled · Outputs · Sources · Approval Dialogs</text>

      {/* Arrow L1 -> L2 */}
      <line x1="530" y1="126" x2="530" y2="160" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrBlue)" />
      <text x="544" y="147" fill="#93c5fd" fontSize="10.5" fontWeight="700">Context-Isolated Preload IPC</text>

      {/* Layer 2: Node Conversation Core */}
      <rect x="28" y="164" width="1024" height="156" rx="14" fill="#110e24" stroke="#8b5cf6" strokeWidth="1.5" strokeOpacity="0.65" />
      <text x="48" y="188" fill="#c4b5fd" fontSize="11" fontWeight="800" letterSpacing="1.2">
        LAYER 2 · NODE.JS CONVERSATION &amp; MEMORY CORE (desktop/conversation-core/ · 82 MODULES · ~36.2K LOC)
      </text>

      <rect x="48" y="204" width="225" height="98" rx="10" fill="#191333" stroke="#8b5cf6" strokeOpacity="0.55" />
      <text x="160" y="228" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700">Universal Intent Router</text>
      <text x="160" y="248" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">temp: 0 · think: false</text>
      <text x="160" y="266" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Live [B#]/[N#]/[W#] match</text>
      <text x="160" y="284" textAnchor="middle" fill="#a78bfa" fontSize="10.5">Rejects confidence &lt; 0.65</text>

      <rect x="292" y="204" width="225" height="98" rx="10" fill="#191333" stroke="#8b5cf6" strokeOpacity="0.55" />
      <text x="404" y="228" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700">4-Tier Cognitive Memory</text>
      <text x="404" y="248" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">1. Turn Memory Graph</text>
      <text x="404" y="266" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">2. Persistent Work &amp; Notes</text>
      <text x="404" y="284" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">3. Skills · 4. Ranked Archive</text>

      <rect x="536" y="204" width="235" height="98" rx="10" fill="#191333" stroke="#8b5cf6" strokeOpacity="0.55" />
      <text x="653" y="228" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700">Smart Research &amp; Scheduler</text>
      <text x="653" y="248" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Credit-Protected Search Gate</text>
      <text x="653" y="266" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">20-Page manifest.json Resume</text>
      <text x="653" y="284" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Durable &lt;job_id&gt;@&lt;slot_ms&gt;</text>

      <rect x="790" y="204" width="242" height="98" rx="10" fill="#191333" stroke="#f59e0b" strokeOpacity="0.65" />
      <text x="911" y="228" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700">Zero-Lie &amp; Contracts</text>
      <text x="911" y="248" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">unverifiedDesktopClaim()</text>
      <text x="911" y="266" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">adapter-capability-contracts</text>
      <text x="911" y="284" textAnchor="middle" fill="#fbbf24" fontSize="10.5">2–5 Active Tools / Turn</text>

      {/* Arrows L2 -> L3 (Split: Left Ollama, Right FastAPI) */}
      <line x1="280" y1="320" x2="280" y2="366" stroke="#a78bfa" strokeWidth="2" markerEnd="url(#arrViolet)" />
      <text x="155" y="348" fill="#c4b5fd" fontSize="10.5" fontWeight="700">Serialized Local GPU Queue</text>

      <line x1="760" y1="320" x2="760" y2="366" stroke="#34d399" strokeWidth="2" markerEnd="url(#arrEmerald)" />
      <text x="774" y="348" fill="#6ee7b7" fontSize="10.5" fontWeight="700">127.0.0.1:8776 + timing-safe x-agent-token</text>

      {/* Layer 3 Left: Local Inference */}
      <rect x="28" y="370" width="440" height="122" rx="14" fill="#0d162c" stroke="#6366f1" strokeWidth="1.4" />
      <text x="48" y="394" fill="#a5b4fc" fontSize="11" fontWeight="800" letterSpacing="1.1">
        LAYER 3A · LOCAL INFERENCE ENGINE (OLLAMA)
      </text>
      <rect x="48" y="408" width="215" height="68" rx="10" fill="#131e3a" stroke="#6366f1" strokeOpacity="0.55" />
      <text x="155" y="432" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700">qwen3.5:9b-q4_K_M</text>
      <text x="155" y="450" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">4K ctx · Keep-Alive 2h</text>
      <text x="155" y="466" textAnchor="middle" fill="#818cf8" fontSize="10">RX 580 8 GB · 3–5s Warm</text>

      <rect x="278" y="408" width="170" height="68" rx="10" fill="#131e3a" stroke="#475569" strokeDasharray="4 3" />
      <text x="363" y="432" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">Cloud Failover</text>
      <text x="363" y="450" textAnchor="middle" fill="#94a3b8" fontSize="10">Optional Switcher</text>
      <text x="363" y="466" textAnchor="middle" fill="#94a3b8" fontSize="10">OFF by Default</text>

      {/* Layer 3 Right: Python FastAPI Service */}
      <rect x="492" y="370" width="560" height="122" rx="14" fill="#071d1a" stroke="#10b981" strokeWidth="1.4" />
      <text x="512" y="394" fill="#6ee7b7" fontSize="11" fontWeight="800" letterSpacing="1.1">
        LAYER 3B · PYTHON FASTAPI EXECUTION SERVICE (agent/ · ~14.1K LOC)
      </text>
      <rect x="512" y="408" width="165" height="68" rx="10" fill="#0b2924" stroke="#10b981" strokeOpacity="0.55" />
      <text x="594" y="432" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="700">Audio &amp; Speech</text>
      <text x="594" y="450" textAnchor="middle" fill="#a7f3d0" fontSize="10">Silero Whisper VAD</text>
      <text x="594" y="466" textAnchor="middle" fill="#a7f3d0" fontSize="10">Temp-0 Whisper · TTS</text>

      <rect x="690" y="408" width="165" height="68" rx="10" fill="#0b2924" stroke="#10b981" strokeOpacity="0.55" />
      <text x="772" y="432" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="700">Browser Pools</text>
      <text x="772" y="450" textAnchor="middle" fill="#a7f3d0" fontSize="10">Per-Chat Playwright</text>
      <text x="772" y="466" textAnchor="middle" fill="#a7f3d0" fontSize="10">CAPTCHA Handoff</text>

      <rect x="868" y="408" width="164" height="68" rx="10" fill="#0b2924" stroke="#10b981" strokeOpacity="0.55" />
      <text x="950" y="432" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="700">Windows 11 OS</text>
      <text x="950" y="450" textAnchor="middle" fill="#a7f3d0" fontSize="10">pywinauto UIA</text>
      <text x="950" y="466" textAnchor="middle" fill="#a7f3d0" fontSize="10">Atomic File I/O</text>

      {/* Layer 4: OS & Multi-Profile Browser Targets */}
      <line x1="772" y1="492" x2="772" y2="528" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrBlue)" />
      <rect x="28" y="532" width="1024" height="68" rx="12" fill="#0a1222" stroke="#334155" strokeWidth="1.3" />
      <text x="540" y="558" textAnchor="middle" fill="#f8fafc" fontSize="12.5" fontWeight="700">
        LAYER 4 · REAL WINDOWS 11 DESKTOP &amp; MULTI-PROFILE MV3 BROWSERS
      </text>
      <text x="540" y="579" textAnchor="middle" fill="#94a3b8" fontSize="11">
        Chrome · Edge · Brave (tab-extension/ MV3 Live [B#] Targets) · Open Windows [W#] · Saved Workspace Notes [N#]
      </text>
    </svg>
  );
}

export function TurnPipelineDiagram() {
  const steps = [
    {
      x: 24,
      title: "1. Quiet Input",
      sub: "Whisper-Formant VAD",
      meta: "Temp-0 Decode · 3-in-1",
      color: "#10b981",
      bg: "#07221d",
    },
    {
      x: 234,
      title: "2. Intent Gate",
      sub: "Universal Classifier",
      meta: "≥ 0.65 · Live [B#]/[W#]",
      color: "#8b5cf6",
      bg: "#1b1133",
    },
    {
      x: 444,
      title: "3. 9B Shortlist",
      sub: "2–5 Active Tools",
      meta: "4K ctx · GPU Queue",
      color: "#3b82f6",
      bg: "#0b1d3a",
    },
    {
      x: 654,
      title: "4. Action Stream",
      sub: "Loopback Execute",
      meta: "Mid-Turn Recovery",
      color: "#06b6d4",
      bg: "#08242b",
    },
    {
      x: 864,
      title: "5. Zero-Lie Out",
      sub: "Receipt Check",
      meta: "Speak-Short / Show-Rich",
      color: "#f59e0b",
      bg: "#231a08",
    },
  ];

  return (
    <svg
      viewBox="0 0 1080 340"
      width="1080"
      height="340"
      role="img"
      aria-label="PC Voice Agent 5-stage 3 to 5 second warm turn pipeline flowchart"
    >
      <defs>
        <marker id="arrPipe" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#94a3b8" />
        </marker>
      </defs>

      {/* Main horizontal stages */}
      {steps.map((s, idx) => (
        <g key={s.title}>
          <rect
            x={s.x}
            y="48"
            width="184"
            height="112"
            rx="14"
            fill={s.bg}
            stroke={s.color}
            strokeWidth="1.6"
          />
          <text x={s.x + 92} y="80" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="800">
            {s.title}
          </text>
          <text x={s.x + 92} y="106" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="600">
            {s.sub}
          </text>
          <text x={s.x + 92} y="132" textAnchor="middle" fill="#94a3b8" fontSize="10.5">
            {s.meta}
          </text>
          {idx < steps.length - 1 && (
            <line
              x1={s.x + 184}
              y1="104"
              x2={steps[idx + 1].x - 4}
              y2="104"
              stroke="#94a3b8"
              strokeWidth="2"
              markerEnd="url(#arrPipe)"
            />
          )}
        </g>
      ))}

      {/* Bypass Branch from Step 2 (Conceptual / Negative / < 0.65) */}
      <path
        d="M 326 160 L 326 244 L 840 244 L 840 166"
        fill="none"
        stroke="#8b5cf6"
        strokeWidth="1.8"
        strokeDasharray="6 4"
        markerEnd="url(#arrPipe)"
      />
      <rect x="406" y="218" width="356" height="52" rx="10" fill="#131026" stroke="#8b5cf6" strokeOpacity="0.65" />
      <text x="584" y="240" textAnchor="middle" fill="#ddd6fe" fontSize="11.5" fontWeight="700">
        Safe Chat Bypass (Zero OS Tools Fired)
      </text>
      <text x="584" y="258" textAnchor="middle" fill="#94a3b8" fontSize="10.5">
        Triggered by conceptual Q&amp;A, math, &quot;do not...&quot; negations, or confidence &lt; 0.65
      </text>

      {/* Latency Budget Bar */}
      <rect x="24" y="294" width="1024" height="32" rx="8" fill="#0a1224" stroke="#334155" />
      <text x="536" y="314" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700">
        End-to-End Warm Latency Budget: 3–5 seconds total on Intel Core i7 + AMD RX 580 8 GB VRAM (4K Context · Warm Keep-Alive)
      </text>
    </svg>
  );
}

export function HandoffAndResearchDiagram() {
  return (
    <svg
      viewBox="0 0 1060 440"
      width="1060"
      height="440"
      role="img"
      aria-label="Human handoff pause state machine and 20-page crash-recoverable deep research flow"
    >
      <defs>
        <marker id="arrState" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#94a3b8" />
        </marker>
      </defs>

      {/* Top Panel: CAPTCHA / 2FA Human Handoff */}
      <rect x="20" y="18" width="1020" height="184" rx="14" fill="#0b1326" stroke="#f59e0b" strokeOpacity="0.45" />
      <text x="40" y="44" fill="#fde68a" fontSize="11.5" fontWeight="800" letterSpacing="1">
        A · CAPTCHA / LOGIN / 2FA HUMAN HANDOFF STATE MACHINE
      </text>

      <rect x="40" y="72" width="180" height="84" rx="10" fill="#101c36" stroke="#3b82f6" />
      <text x="130" y="106" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700">Isolated Browser</text>
      <text x="130" y="128" textAnchor="middle" fill="#93c5fd" fontSize="10.5">Playwright Task Active</text>

      <line x1="220" y1="114" x2="262" y2="114" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrState)" />

      <rect x="268" y="72" width="210" height="84" rx="10" fill="#231a08" stroke="#f59e0b" />
      <text x="373" y="104" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700">Barrier Detected</text>
      <text x="373" y="126" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">CAPTCHA · Login · 2FA</text>
      <text x="373" y="143" textAnchor="middle" fill="#fbbf24" fontSize="10">pause_for_handoff()</text>

      <line x1="478" y1="114" x2="520" y2="114" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrState)" />

      <rect x="526" y="72" width="214" height="84" rx="10" fill="#1b1133" stroke="#8b5cf6" />
      <text x="633" y="104" textAnchor="middle" fill="#ddd6fe" fontSize="12" fontWeight="700">Human Resolution</text>
      <text x="633" y="126" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">User completes challenge</text>
      <text x="633" y="143" textAnchor="middle" fill="#c4b5fd" fontSize="10">Zero credential scraping</text>

      <line x1="740" y1="114" x2="782" y2="114" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrState)" />

      <rect x="788" y="72" width="230" height="84" rx="10" fill="#07221d" stroke="#10b981" />
      <text x="903" y="104" textAnchor="middle" fill="#a7f3d0" fontSize="12" fontWeight="700">In-Turn Resume</text>
      <text x="903" y="126" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Mid-turn rethinking probes</text>
      <text x="903" y="143" textAnchor="middle" fill="#6ee7b7" fontSize="10">Completes with receipts</text>

      {/* Bottom Panel: 20-Page Crash-Safe Deep Research */}
      <rect x="20" y="226" width="1020" height="196" rx="14" fill="#0b1326" stroke="#8b5cf6" strokeOpacity="0.45" />
      <text x="40" y="252" fill="#c4b5fd" fontSize="11.5" fontWeight="800" letterSpacing="1">
        B · 20-PAGE CRASH-RECOVERABLE DEEP RESEARCH &amp; CLAIM AUDITING
      </text>

      <rect x="40" y="280" width="180" height="84" rx="10" fill="#101c36" stroke="#3b82f6" />
      <text x="130" y="312" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700">Smart Search Gate</text>
      <text x="130" y="334" textAnchor="middle" fill="#93c5fd" fontSize="10.5">Credit-protected + Cache</text>

      <line x1="220" y1="322" x2="262" y2="322" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrState)" />

      <rect x="268" y="280" width="210" height="84" rx="10" fill="#1b1133" stroke="#8b5cf6" />
      <text x="373" y="310" textAnchor="middle" fill="#ddd6fe" fontSize="12" fontWeight="700">Multi-Wave Crawl</text>
      <text x="373" y="330" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Up to 20 pages extracted</text>
      <text x="373" y="348" textAnchor="middle" fill="#c4b5fd" fontSize="10">Negation-safe follow-ups</text>

      <line x1="478" y1="322" x2="520" y2="322" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrState)" />

      <rect x="526" y="280" width="214" height="84" rx="10" fill="#231a08" stroke="#f59e0b" />
      <text x="633" y="310" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700">Disk Checkpoint</text>
      <text x="633" y="330" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Atomic manifest.json</text>
      <text x="633" y="348" textAnchor="middle" fill="#fbbf24" fontSize="10">Resumes after crash/drop</text>

      <line x1="740" y1="322" x2="782" y2="322" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrState)" />

      <rect x="788" y="280" width="230" height="84" rx="10" fill="#07221d" stroke="#10b981" />
      <text x="903" y="310" textAnchor="middle" fill="#a7f3d0" fontSize="12" fontWeight="700">Claim-by-Claim Audit</text>
      <text x="903" y="330" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Verified vs source passages</text>
      <text x="903" y="348" textAnchor="middle" fill="#6ee7b7" fontSize="10">Word-by-word cited stream</text>

      {/* Crash resume loop */}
      <path
        d="M 633 364 L 633 398 L 373 398 L 373 368"
        fill="none"
        stroke="#f59e0b"
        strokeWidth="1.6"
        strokeDasharray="5 4"
        markerEnd="url(#arrState)"
      />
      <text x="503" y="392" textAnchor="middle" fill="#fde68a" fontSize="10">
        App restart or network drop → resumes from last checkpointed wave
      </text>
    </svg>
  );
}
