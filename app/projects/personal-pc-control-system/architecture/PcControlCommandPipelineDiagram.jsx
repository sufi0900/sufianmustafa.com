"use client";

import React, { useState, useCallback } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Diagram #3: Horizontal Input Lease, 4-Tuple Chrome MV3 & Passive Scalar Voice Pipeline
 * Personal PC Control System (v3.20) — viewBox 1730 x 600
 * - 14.5px bold #f8fafc stage column headers inside 34px-tall bordered true-capsule badges (rx=17 ry=17).
 * - Parallel Desktop Input Lane (Win32 SendInput -> 250ms Watchdog -> 8s input_ack)
 *   and Browser/Voice Lane (4-Tuple MV3 Lock -> Passive voice-hook.js Scalar Meter) converging into Safe State.
 * - 142px bottom clearance above the 3x3 cross pan/zoom cluster.
 */

const STAGE_HEADERS = [
  { x: 133, w: 196, label: "01 · MOBILE INPUT", accent: "#10b981" },
  { x: 392, w: 194, label: "02 · AUTH & LEASE", accent: "#a78bfa" },
  { x: 858, w: 196, label: "03 · DISPATCH", accent: "#f59e0b" },
  { x: 1099, w: 204, label: "04 · GUARD / LOCK", accent: "#38bdf8" },
  { x: 1337, w: 200, label: "05 · ACK / METER", accent: "#fb7185" },
  { x: 1591, w: 176, label: "06 · SAFE STATE", accent: "#10b981" },
];

const NODES = [
  {
    id: "IN1",
    stage: "01 · Touchpad Gesture",
    x: 40,
    y: 106,
    w: 186,
    h: 78,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Radial Touchpad",
    sub: "Move · Click · Drag",
    description:
      "Captures one-handed pointer deltas, click gestures, and scroll impulses inside the mobile PWA before acquiring a connection-scoped desktop lease.",
    lineage: [
      "IN1",
      "GATE",
      "WIN_SEND",
      "WATCHDOG",
      "ACK_GUARD",
      "OUT",
      "e-in1",
      "e-win-lane",
      "e-send-watch",
      "e-watch-ack",
      "e-ack-out",
    ],
  },
  {
    id: "IN2",
    stage: "01 · Sequenced Typing",
    x: 40,
    y: 229,
    w: 186,
    h: 78,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Mobile Composer",
    sub: "Seq Text · Shortcuts",
    description:
      "Assigns monotonic sequence IDs to typed text and shortcut chords while enforcing a 4,096-byte socket backpressure cap.",
    lineage: [
      "IN2",
      "GATE",
      "WIN_SEND",
      "WATCHDOG",
      "ACK_GUARD",
      "OUT",
      "e-in2",
      "e-win-lane",
      "e-send-watch",
      "e-watch-ack",
      "e-ack-out",
    ],
  },
  {
    id: "IN3",
    stage: "01 · Website Controls",
    x: 40,
    y: 352,
    w: 186,
    h: 78,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Browser & Voice Orb",
    sub: "Attach · Mute · Keys",
    description:
      "Triggers per-site opt-in upload menus, native pause/resume or exact-track mute, and physical Up/Down/Enter/Escape fallback keys.",
    lineage: [
      "IN3",
      "GATE",
      "MV3_LOCK",
      "VOICE_HOOK",
      "OUT",
      "e-in3",
      "e-mv3-lane",
      "e-mv3-voice",
      "e-voice-out",
    ],
  },
  {
    id: "WIN_SEND",
    stage: "03 · Native OS Injection",
    x: 760,
    y: 102,
    w: 196,
    h: 92,
    accent: "#f59e0b",
    border: "#f59e0b",
    cardBg: "#241908",
    metaText: "#fde68a",
    title: "Win32 SendInput",
    sub: "VkKeyScanExW Layout",
    description:
      "Calls user32.dll SendInput directly via Python ctypes using GetKeyboardLayout and VkKeyScanExW so international layouts type accurately.",
    lineage: [
      "IN1",
      "IN2",
      "GATE",
      "WIN_SEND",
      "WATCHDOG",
      "ACK_GUARD",
      "OUT",
      "e-in1",
      "e-in2",
      "e-win-lane",
      "e-send-watch",
      "e-watch-ack",
      "e-ack-out",
    ],
  },
  {
    id: "WATCHDOG",
    stage: "04 · Hardware Safety Timer",
    x: 1002,
    y: 102,
    w: 194,
    h: 92,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "250ms Watchdog",
    sub: "Auto-Release Modifiers",
    description:
      "Automatically releases all held mouse buttons and modifier keys after 250ms of watchdog silence or immediately on mobile document.hidden.",
    lineage: [
      "IN1",
      "IN2",
      "GATE",
      "WIN_SEND",
      "WATCHDOG",
      "ACK_GUARD",
      "OUT",
      "e-in1",
      "e-in2",
      "e-win-lane",
      "e-send-watch",
      "e-watch-ack",
      "e-ack-out",
    ],
  },
  {
    id: "ACK_GUARD",
    stage: "05 · Delivery Confirmation",
    x: 1242,
    y: 102,
    w: 190,
    h: 92,
    accent: "#fb7185",
    border: "#f43f5e",
    cardBg: "#280f1a",
    metaText: "#fecdd3",
    title: "8s input_ack",
    sub: "control.stop Guard",
    description:
      "Halts queued typing with control.stop if input_ack stalls past 8 seconds or WebSocket bufferedAmount exceeds 4,096 bytes.",
    lineage: [
      "IN1",
      "IN2",
      "GATE",
      "WIN_SEND",
      "WATCHDOG",
      "ACK_GUARD",
      "OUT",
      "e-in1",
      "e-in2",
      "e-win-lane",
      "e-send-watch",
      "e-watch-ack",
      "e-ack-out",
    ],
  },
  {
    id: "MV3_LOCK",
    stage: "03 · Browser Target Verification",
    x: 760,
    y: 366,
    w: 226,
    h: 92,
    accent: "#a78bfa",
    border: "#8b5cf6",
    cardBg: "#181238",
    metaText: "#ddd6fe",
    title: "4-Tuple MV3 Lock",
    sub: "Profile·Doc·Epoch·Focus",
    description:
      "Verifies Chrome profile, document identity, activation epoch, and active input focus before executing attach or mute commands—rejecting stale tabs.",
    lineage: [
      "IN3",
      "GATE",
      "MV3_LOCK",
      "VOICE_HOOK",
      "OUT",
      "e-in3",
      "e-mv3-lane",
      "e-mv3-voice",
      "e-voice-out",
    ],
  },
  {
    id: "VOICE_HOOK",
    stage: "05 · Passive Voice Telemetry",
    x: 1126,
    y: 366,
    w: 246,
    h: 92,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "Passive voice-hook.js",
    sub: "Scalar Orb · 0 Recorders",
    description:
      "Passively reads scalar speech levels from the website's existing mic stream (zero second MediaRecorder) and falls back honestly to exact single-track Mute.",
    lineage: [
      "IN3",
      "GATE",
      "MV3_LOCK",
      "VOICE_HOOK",
      "OUT",
      "e-in3",
      "e-mv3-lane",
      "e-mv3-voice",
      "e-voice-out",
    ],
  },
  {
    id: "OUT",
    stage: "06 · Deterministic Outcome",
    x: 1492,
    y: 204,
    w: 198,
    h: 128,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Zero-Drift State",
    sub: "Synced Mobile UI",
    sub2: "0 Stuck Keys · 410 Old",
    description:
      "Confirms clean desktop execution, live lavender Voice Orb feedback, and zero stuck keys—with legacy /api/voice/* permanently retired at HTTP 410 Gone.",
    lineage: [
      "IN1",
      "IN2",
      "IN3",
      "GATE",
      "WIN_SEND",
      "WATCHDOG",
      "ACK_GUARD",
      "MV3_LOCK",
      "VOICE_HOOK",
      "OUT",
      "e-in1",
      "e-in2",
      "e-in3",
      "e-win-lane",
      "e-mv3-lane",
      "e-send-watch",
      "e-watch-ack",
      "e-ack-out",
      "e-mv3-voice",
      "e-voice-out",
    ],
  },
];

const GATE_NODE = {
  id: "GATE",
  accent: "#a78bfa",
  border: "#8b5cf6",
  description:
    "Authenticated 127.0.0.1:8765 loopback gate validating SHA-256 HttpOnly cookies, constant-time CSRF tokens, connection-scoped control leases, and 4KB WS frame limits before routing.",
  lineage: [
    "IN1",
    "IN2",
    "IN3",
    "GATE",
    "WIN_SEND",
    "WATCHDOG",
    "ACK_GUARD",
    "MV3_LOCK",
    "VOICE_HOOK",
    "OUT",
    "e-in1",
    "e-in2",
    "e-in3",
    "e-win-lane",
    "e-mv3-lane",
    "e-send-watch",
    "e-watch-ack",
    "e-ack-out",
    "e-mv3-voice",
    "e-voice-out",
  ],
};

const EDGES = [
  {
    id: "e-in1",
    d: "M 226 145 C 266 145, 266 244, 298 244",
    arrowX: 294,
    arrowY: 244,
    accent: "#10b981",
  },
  {
    id: "e-in2",
    d: "M 226 268 L 298 268",
    arrowX: 294,
    arrowY: 268,
    accent: "#10b981",
  },
  {
    id: "e-in3",
    d: "M 226 391 C 266 391, 266 292, 298 292",
    arrowX: 294,
    arrowY: 292,
    accent: "#10b981",
  },
  {
    id: "e-win-lane",
    d: "M 482 246 C 556 246, 560 148, 756 148",
    arrowX: 752,
    arrowY: 148,
    accent: "#f59e0b",
    label: "Desktop Lease · Win32",
    pillX: 618,
    pillY: 148,
    pillW: 196,
  },
  {
    id: "e-mv3-lane",
    d: "M 482 290 C 556 290, 560 412, 756 412",
    arrowX: 752,
    arrowY: 412,
    accent: "#a78bfa",
    label: "nativeMessaging · MV3",
    pillX: 618,
    pillY: 412,
    pillW: 204,
    dashed: true,
  },
  {
    id: "e-send-watch",
    d: "M 956 148 L 998 148",
    arrowX: 994,
    arrowY: 148,
    accent: "#38bdf8",
  },
  {
    id: "e-watch-ack",
    d: "M 1196 148 L 1238 148",
    arrowX: 1234,
    arrowY: 148,
    accent: "#fb7185",
  },
  {
    id: "e-ack-out",
    d: "M 1432 148 C 1466 148, 1466 246, 1488 246",
    arrowX: 1484,
    arrowY: 246,
    accent: "#10b981",
  },
  {
    id: "e-mv3-voice",
    d: "M 986 412 L 1122 412",
    arrowX: 1118,
    arrowY: 412,
    accent: "#38bdf8",
    dashed: true,
  },
  {
    id: "e-voice-out",
    d: "M 1372 412 C 1446 412, 1456 292, 1488 292",
    arrowX: 1484,
    arrowY: 292,
    accent: "#a78bfa",
    dashed: true,
  },
];

export default function PcControlCommandPipelineDiagram({ copySource }) {
  const [selection, setSelection] = useState(null);
  const [hovered, setHovered] = useState(null);

  const handleNodeClick = useCallback((e, node) => {
    e.stopPropagation();
    setSelection((prev) =>
      prev?.id === node.id ? null : { id: node.id, lineage: node.lineage }
    );
  }, []);

  const handleBackgroundClick = useCallback(() => {
    setSelection(null);
  }, []);

  const isHighlighted = (id) => {
    if (!selection) return true;
    return selection.lineage.includes(id);
  };

  const tooltipOverlay = hovered ? (
    <div
      className="pm-tooltip"
      role="status"
      aria-live="polite"
      style={{ "--pm-accent": hovered.accent }}
    >
      <div className="pm-tooltip-badge">
        <span className="pm-tooltip-dot" />
        <span>{hovered.badge}</span>
      </div>
      <div className="pm-tooltip-title">{hovered.title}</div>
      <p className="pm-tooltip-desc">{hovered.description}</p>
      <div className="pm-tooltip-hint">{hovered.hint}</div>
    </div>
  ) : selection ? (
    <div className="pm-selection-pill">
      <span>Pipeline path spotlight active — click again or press canvas to reset</span>
      <button
        type="button"
        className="pm-selection-reset"
        onClick={() => setSelection(null)}
      >
        Show All
      </button>
    </div>
  ) : null;

  return (
    <VectorDiagramCanvas
      title="Command Pipeline — Input Lease Watchdog, 4-Tuple Chrome MV3 & Passive Voice"
      subtitle="Interactive Vector Pipeline"
      viewBoxWidth={1730}
      viewBoxHeight={600}
      minHeight={420}
      maxHeight={560}
      copySource={copySource}
      copyLabel="Mermaid"
      overlay={tooltipOverlay}
      onBackgroundClick={handleBackgroundClick}
      caption="Every phone gesture passes through the authenticated loopback CSRF/lease gate, routing either into the deterministic Win32 SendInput lane (250ms watchdog + 8s input_ack) or the per-site Chrome MV3 lane (4-tuple tab lock + passive scalar voice-hook.js with zero second MediaRecorder)."
    >
      {/* Intentionally omit JSX `viewBox` prop so VectorDiagramCanvas owns pan/zoom imperatively */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Horizontal pipeline showing mobile touchpad, composer, and voice orb inputs entering the loopback CSRF and lease gate, splitting into Win32 SendInput with 250ms watchdog and 8s input_ack or Chrome MV3 4-tuple lock and passive scalar voice-hook.js"
        style={{
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <defs>
          <filter id="pcc-tp-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 0. STAGE COLUMN HEADERS (14.5px bold #f8fafc inside 34px true-capsule badges) */}
        {STAGE_HEADERS.map((st) => (
          <g key={st.label} opacity={selection ? 0.52 : 1} className="pm-transition">
            <rect
              x={st.x - st.w / 2}
              y={26}
              width={st.w}
              height={34}
              rx="17"
              ry="17"
              fill="#0b152b"
              stroke={st.accent}
              strokeWidth="1.6"
              strokeOpacity="0.82"
            />
            <circle cx={st.x - st.w / 2 + 16} cy={43} r="3.6" fill={st.accent} />
            <text
              x={st.x + 6}
              y={48}
              textAnchor="middle"
              fill="#f8fafc"
              fontSize="14.5"
              fontWeight="800"
              letterSpacing="0.04em"
            >
              {st.label}
            </text>
          </g>
        ))}

        {/* 1. ANIMATED PIPELINE EDGES */}
        {EDGES.map((edge) => {
          const lit = isHighlighted(edge.id);
          const dimmed = Boolean(selection) && !lit;
          const boosted =
            Boolean(hovered?.lineage?.includes(edge.id)) || (Boolean(selection) && lit);

          return (
            <g key={edge.id} className={`pm-node ${dimmed ? "pm-node--dimmed" : ""}`}>
              {!dimmed && (
                <path
                  d={edge.d}
                  fill="none"
                  stroke={edge.accent}
                  strokeWidth={boosted ? 7 : 4.8}
                  strokeOpacity={boosted ? 0.4 : 0.2}
                  filter="url(#pcc-tp-soft-glow)"
                  className="pm-curve"
                />
              )}

              <path
                d={edge.d}
                fill="none"
                stroke={edge.accent}
                strokeWidth={boosted ? 3.4 : 2.5}
                strokeOpacity={dimmed ? 0.16 : boosted ? 1 : 0.86}
                strokeDasharray={edge.dashed ? "8 6" : undefined}
                className="pm-curve"
              />

              {!dimmed && (
                <path
                  d={edge.d}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth={boosted ? 2.5 : 1.9}
                  strokeOpacity={boosted ? 0.98 : 0.84}
                  strokeDasharray="9 14"
                  strokeLinecap="round"
                  className={boosted ? "pm-flow-line pm-flow-line--turbo" : "pm-flow-line"}
                />
              )}

              <polygon
                points={`${edge.arrowX - 6},${edge.arrowY - 5.5} ${edge.arrowX - 6},${edge.arrowY + 5.5} ${edge.arrowX + 4},${edge.arrowY}`}
                fill={edge.accent}
                opacity={dimmed ? 0.2 : 1}
              />

              {edge.label && (
                <>
                  <rect
                    x={edge.pillX - edge.pillW / 2}
                    y={edge.pillY - 15}
                    width={edge.pillW}
                    height={30}
                    rx="15"
                    ry="15"
                    fill="#070e20"
                    stroke={edge.accent}
                    strokeWidth={boosted ? 2.1 : 1.45}
                    strokeOpacity={boosted ? 0.98 : 0.78}
                    className="pm-transition"
                  />
                  <circle
                    cx={edge.pillX - edge.pillW / 2 + 15}
                    cy={edge.pillY}
                    r="3.6"
                    fill={edge.accent}
                    className={!dimmed ? "pm-dot-pulse" : undefined}
                  />
                  <text
                    x={edge.pillX + 6}
                    y={edge.pillY + 4}
                    textAnchor="middle"
                    fill={boosted ? "#ffffff" : "#f8fafc"}
                    fontSize="12"
                    fontWeight="700"
                  >
                    {edge.label}
                  </text>
                </>
              )}
            </g>
          );
        })}

        {/* 2. LOOPBACK CSRF & LEASE HEXAGONAL GATE */}
        {(() => {
          const lit = isHighlighted(GATE_NODE.id);
          const dimmed = Boolean(selection) && !lit;
          const isSpotlight = selection?.id === GATE_NODE.id;
          const isHovered = hovered?.id === GATE_NODE.id;
          const boosted = isSpotlight || isHovered;
          const pts = "302,268 334,196 450,196 482,268 450,340 334,340";
          const outerPts = "298,268 331,192 453,192 486,268 453,344 331,344";

          return (
            <g
              data-node-interactive="true"
              role="button"
              tabIndex={0}
              aria-label="Loopback CSRF and Lease Auth Gate — click to highlight all pipeline lanes"
              className={`pm-node ${dimmed ? "pm-node--dimmed" : ""}`}
              onClick={(e) => handleNodeClick(e, GATE_NODE)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleNodeClick(e, GATE_NODE);
                }
              }}
              onMouseEnter={() =>
                setHovered({
                  id: GATE_NODE.id,
                  lineage: GATE_NODE.lineage,
                  badge: "02 · Loopback Security Gate",
                  accent: GATE_NODE.accent,
                  title: "CSRF & Lease Auth Gate",
                  description: GATE_NODE.description,
                  hint: isSpotlight
                    ? "Click again to reset highlight"
                    : "Click to highlight both Desktop Win32 and Chrome MV3 lanes",
                })
              }
              onMouseLeave={() => setHovered(null)}
            >
              {!dimmed && (
                <polygon
                  points={outerPts}
                  fill="none"
                  stroke={GATE_NODE.accent}
                  strokeWidth={boosted ? 3.2 : 1.8}
                  strokeOpacity={boosted ? 0.85 : 0.35}
                  strokeLinejoin="round"
                  filter="url(#pcc-tp-soft-glow)"
                  className={boosted ? "pm-transition" : "pm-node-breathe"}
                />
              )}

              <polygon
                points={pts}
                fill={boosted ? "#1f1647" : "#151035"}
                stroke={GATE_NODE.border}
                strokeWidth={boosted ? 2.5 : 1.7}
                strokeLinejoin="round"
                className="pm-transition"
              />

              <rect
                x={348}
                y={212}
                width={88}
                height={20}
                rx="10"
                ry="10"
                fill="#070e20"
                stroke="#8b5cf6"
                strokeOpacity="0.55"
                strokeWidth="1"
              />
              <text
                x={392}
                y={225.5}
                textAnchor="middle"
                fill="#c4b5fd"
                fontSize="9.5"
                fontWeight="800"
                letterSpacing="0.06em"
              >
                LOOPBACK
              </text>

              <text
                x={392}
                y={258}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="15.5"
                fontWeight="800"
                letterSpacing="-0.01em"
              >
                CSRF &amp; Lease
              </text>
              <text
                x={392}
                y={279}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="15.5"
                fontWeight="800"
                letterSpacing="-0.01em"
              >
                Auth Gate
              </text>
              <text
                x={392}
                y={308}
                textAnchor="middle"
                fill="#ddd6fe"
                fontSize="11.5"
                fontWeight="600"
                style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}
              >
                4KB · 1s Revoke
              </text>
            </g>
          );
        })()}

        {/* 3. PIPELINE STAGE CARDS */}
        {NODES.map((node) => {
          const lit = isHighlighted(node.id);
          const dimmed = Boolean(selection) && !lit;
          const isSpotlight = selection?.id === node.id;
          const isHovered = hovered?.id === node.id;
          const boosted = isSpotlight || isHovered || (Boolean(selection) && lit);
          const cx = node.x + node.w / 2;
          const hasSub2 = Boolean(node.sub2);

          return (
            <g
              key={node.id}
              data-node-interactive="true"
              role="button"
              tabIndex={0}
              aria-label={`${node.title} — click to trace lane`}
              className={`pm-node ${dimmed ? "pm-node--dimmed" : ""}`}
              onClick={(e) => handleNodeClick(e, node)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleNodeClick(e, node);
                }
              }}
              onMouseEnter={() =>
                setHovered({
                  id: node.id,
                  lineage: node.lineage,
                  badge: node.stage,
                  accent: node.accent,
                  title: `${node.title}${node.sub ? ` — ${node.sub}` : ""}`,
                  description: node.description,
                  hint: isSpotlight
                    ? "Click again to show full pipeline"
                    : "Click to spotlight this stage's end-to-end execution path",
                })
              }
              onMouseLeave={() => setHovered(null)}
            >
              {!dimmed && (
                <rect
                  x={node.x - 2.5}
                  y={node.y - 2.5}
                  width={node.w + 5}
                  height={node.h + 5}
                  rx="14"
                  ry="14"
                  fill="none"
                  stroke={node.accent}
                  strokeWidth={isSpotlight ? 3 : boosted ? 2.2 : 1.3}
                  strokeOpacity={isSpotlight ? 0.92 : boosted ? 0.65 : 0.25}
                  filter="url(#pcc-tp-soft-glow)"
                  className={boosted ? "pm-transition" : "pm-node-breathe"}
                />
              )}

              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="12"
                ry="12"
                fill={isSpotlight ? node.cardBg : boosted ? "#132242" : "#0c162d"}
                stroke={node.border}
                strokeWidth={isSpotlight ? 2.4 : boosted ? 1.9 : 1.45}
                strokeOpacity={isSpotlight ? 1 : boosted ? 0.96 : 0.75}
                className="pm-transition"
              />

              <rect
                x={node.x + 14}
                y={node.y + 1.5}
                width={node.w - 28}
                height={2.5}
                rx="1.25"
                ry="1.25"
                fill={node.accent}
                opacity={boosted ? 0.98 : 0.64}
              />

              <circle
                cx={node.x + node.w - 14}
                cy={node.y + 16}
                r={isSpotlight ? 3.8 : 3.0}
                fill={node.accent}
                className={!dimmed ? "pm-dot-pulse" : "pm-transition"}
              />

              <text
                x={cx}
                y={node.y + (hasSub2 ? 36 : node.h >= 90 ? 39 : 34)}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="14.5"
                fontWeight="700"
                letterSpacing="-0.01em"
              >
                {node.title}
              </text>

              <text
                x={cx}
                y={node.y + (hasSub2 ? 60 : node.h >= 90 ? 64 : 56)}
                textAnchor="middle"
                fill={boosted ? node.metaText : "#cbd5e1"}
                fontSize="12.5"
                fontWeight="500"
              >
                {node.sub}
              </text>

              {hasSub2 && (
                <text
                  x={cx}
                  y={node.y + 88}
                  textAnchor="middle"
                  fill={node.accent}
                  fontSize="11.5"
                  fontWeight="700"
                  style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}
                >
                  {node.sub2}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </VectorDiagramCanvas>
  );
}
