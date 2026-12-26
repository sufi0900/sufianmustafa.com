"use client";

import React from "react";

const LEFT_BRANCHES = [
  {
    id: "voice",
    cy: 270,
    title: "Voice & Audio",
    accent: "#10b981",
    bg: "#07211b",
    border: "#10b981",
    text: "#a7f3d0",
    items: [
      "Whisper-Formant VAD",
      "3-Input Unified Chat",
      "Temp-0 Whisper STT",
      "Speak-Short / Show-Rich",
    ],
  },
  {
    id: "windows",
    cy: 590,
    title: "Windows & Tabs",
    accent: "#f59e0b",
    bg: "#241907",
    border: "#f59e0b",
    text: "#fde68a",
    items: [
      "Chrome / Edge / Brave MV3",
      "Per-Chat Playwright Pools",
      "Win32 UIA & Screenshots",
      "Atomic File I/O",
    ],
  },
];

const RIGHT_BRANCHES = [
  {
    id: "brain",
    cy: 175,
    title: "9B Brain",
    accent: "#a78bfa",
    bg: "#1b1338",
    border: "#8b5cf6",
    text: "#ddd6fe",
    items: [
      "Universal Intent Router",
      "2–5 Tool Shortlist",
      "4K Context Budget",
      "Serialized GPU Queue",
    ],
  },
  {
    id: "memory",
    cy: 430,
    title: "Memory & Web",
    accent: "#38bdf8",
    bg: "#071e30",
    border: "#0ea5e9",
    text: "#bae6fd",
    items: [
      "4-Tier Memory Engine",
      "Smart Search Gate",
      "20-Page Crash Resume",
      "Claim-by-Claim Audit",
    ],
  },
  {
    id: "safety",
    cy: 685,
    title: "Safety & Proof",
    accent: "#fb7185",
    bg: "#280d18",
    border: "#f43f5e",
    text: "#fecdd3",
    items: [
      "Zero-Lie Receipt Guard",
      "Loopback 127.0.0.1:8776",
      "Timing-Safe Token Auth",
      "CAPTCHA / 2FA Handoff",
    ],
  },
];

const LEFT_OFFSETS = [-78, -26, 26, 78];
const RIGHT_OFFSETS = [-72, -24, 24, 72];

/**
 * Diagram #1: Product Map — PC Voice Agent v5.13.0
 * Hand-crafted, deterministic native SVG with zero overlap, zero clipping,
 * balanced symmetric geometry, and crisp typography at 100%–400% zoom.
 */
export default function ProductMapDiagram() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1560 860"
      role="img"
      aria-label="Product Map of PC Voice Agent v5.13.0 showing five coordinated capability domains radiating from the local Agent OS core"
      style={{
        fontFamily:
          'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      <defs>
        <radialGradient id="pm-hub-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.28" />
          <stop offset="60%" stopColor="#3b82f6" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#070d1d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pm-hub-fill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#172554" />
          <stop offset="52%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e1b4b" />
        </linearGradient>
        <linearGradient id="pm-hub-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>

      {/* Subtle ambient glow behind center hub */}
      <circle cx="780" cy="430" r="200" fill="url(#pm-hub-glow)" />

      {/* LEFT SIDE BRANCHES (2 domains) */}
      {LEFT_BRANCHES.map((branch) => (
        <g key={branch.id}>
          {/* Hub left edge (676, 430) -> Pillar right edge (592, cy) */}
          <path
            d={`M 676 430 C 634 430, 634 ${branch.cy}, 592 ${branch.cy}`}
            fill="none"
            stroke={branch.accent}
            strokeWidth="2.4"
            strokeOpacity="0.82"
          />

          {/* Connector dot on pillar right */}
          <circle cx="592" cy={branch.cy} r="3.5" fill={branch.accent} />

          {/* Leaf pills + connectors */}
          {branch.items.map((label, idx) => {
            const ly = branch.cy + LEFT_OFFSETS[idx];
            return (
              <g key={label}>
                <path
                  d={`M 400 ${branch.cy} C 368 ${branch.cy}, 370 ${ly}, 338 ${ly}`}
                  fill="none"
                  stroke={branch.accent}
                  strokeWidth="1.6"
                  strokeOpacity="0.52"
                />
                <rect
                  x="56"
                  y={ly - 19}
                  width="282"
                  height="38"
                  rx="9"
                  fill="#0d1528"
                  stroke={branch.border}
                  strokeOpacity="0.48"
                  strokeWidth="1.25"
                />
                <circle cx="76" cy={ly} r="3.5" fill={branch.accent} />
                <text
                  x="90"
                  y={ly + 5}
                  fill="#f1f5f9"
                  fontSize="13.5"
                  fontWeight="500"
                >
                  {label}
                </text>
              </g>
            );
          })}

          {/* Domain Pillar Card */}
          <rect
            x="400"
            y={branch.cy - 27}
            width="192"
            height="54"
            rx="12"
            fill={branch.bg}
            stroke={branch.border}
            strokeWidth="1.8"
          />
          <text
            x="496"
            y={branch.cy + 6}
            textAnchor="middle"
            fill={branch.text}
            fontSize="15.5"
            fontWeight="700"
          >
            {branch.title}
          </text>
        </g>
      ))}

      {/* RIGHT SIDE BRANCHES (3 domains) */}
      {RIGHT_BRANCHES.map((branch) => (
        <g key={branch.id}>
          {/* Hub right edge (884, 430) -> Pillar left edge (968, cy) */}
          <path
            d={`M 884 430 C 926 430, 926 ${branch.cy}, 968 ${branch.cy}`}
            fill="none"
            stroke={branch.accent}
            strokeWidth="2.4"
            strokeOpacity="0.82"
          />

          {/* Connector dot on pillar left */}
          <circle cx="968" cy={branch.cy} r="3.5" fill={branch.accent} />

          {/* Leaf pills + connectors */}
          {branch.items.map((label, idx) => {
            const ly = branch.cy + RIGHT_OFFSETS[idx];
            return (
              <g key={label}>
                <path
                  d={`M 1160 ${branch.cy} C 1192 ${branch.cy}, 1190 ${ly}, 1222 ${ly}`}
                  fill="none"
                  stroke={branch.accent}
                  strokeWidth="1.6"
                  strokeOpacity="0.52"
                />
                <rect
                  x="1222"
                  y={ly - 18}
                  width="282"
                  height="36"
                  rx="9"
                  fill="#0d1528"
                  stroke={branch.border}
                  strokeOpacity="0.48"
                  strokeWidth="1.25"
                />
                <circle cx="1242" cy={ly} r="3.5" fill={branch.accent} />
                <text
                  x="1256"
                  y={ly + 5}
                  fill="#f1f5f9"
                  fontSize="13.5"
                  fontWeight="500"
                >
                  {label}
                </text>
              </g>
            );
          })}

          {/* Domain Pillar Card */}
          <rect
            x="968"
            y={branch.cy - 27}
            width="192"
            height="54"
            rx="12"
            fill={branch.bg}
            stroke={branch.border}
            strokeWidth="1.8"
          />
          <text
            x="1064"
            y={branch.cy + 6}
            textAnchor="middle"
            fill={branch.text}
            fontSize="15.5"
            fontWeight="700"
          >
            {branch.title}
          </text>
        </g>
      ))}

      {/* CENTER HUB (Always rendered last so it stays cleanly on top) */}
      <g>
        <circle
          cx="780"
          cy="430"
          r="114"
          fill="#091124"
          stroke="#334155"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <circle
          cx="780"
          cy="430"
          r="104"
          fill="url(#pm-hub-fill)"
          stroke="url(#pm-hub-stroke)"
          strokeWidth="2.6"
        />
        <text
          x="780"
          y="412"
          textAnchor="middle"
          fill="#f8fafc"
          fontSize="21"
          fontWeight="800"
          letterSpacing="-0.02em"
        >
          PC Voice Agent
        </text>
        <text
          x="780"
          y="439"
          textAnchor="middle"
          fill="#fbbf24"
          fontSize="13.5"
          fontWeight="700"
        >
          v5.13.0 · Agent OS
        </text>
        <text
          x="780"
          y="463"
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="12"
          fontWeight="500"
        >
          Local-First · 9B · 3–5s
        </text>
      </g>
    </svg>
  );
}
