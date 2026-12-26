"use client";

import React, { useState, useCallback } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Pixel-perfect Horizontal 9B Turn Pipeline (viewBox 1730 x 588).
 * - Preserves the exact original horizontal `flowchart LR` structure:
 *   3 Inputs -> Universal Intent Router Gate -> Action Lane (Shortlist -> FastAPI -> Receipt Guard)
 *   + Conceptual Bypass Lane (Direct 9B Chat Reply) -> Unified Output Delivery.
 * - Explicit half-height rx/ry on all capsule pills (zero SVG rx=999 oval distortion).
 * - High-visibility live flowing white signal dashes, hover tooltips, and click-to-trace
 *   execution-path spotlighting (Action vs. Bypass vs. Per-Input trace).
 */

const STAGE_HEADERS = [
  { x: 133, w: 168, label: "01 · INPUTS", accent: "#10b981" },
  { x: 392, w: 212, label: "02 · INTENT GATE", accent: "#a78bfa" },
  { x: 858, w: 256, label: "03 · SHORTLIST / BYPASS", accent: "#f59e0b" },
  { x: 1099, w: 184, label: "04 · EXECUTION", accent: "#38bdf8" },
  { x: 1337, w: 208, label: "05 · VERIFICATION", accent: "#fb7185" },
  { x: 1588, w: 176, label: "06 · DELIVERY", accent: "#10b981" },
];

const NODES = [
  // Stage 1: 3 Unified Inputs
  {
    id: "IN1",
    stage: "01 · Input Channel",
    x: 40,
    y: 102,
    w: 186,
    h: 78,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Text Chat",
    sub: "Direct Prompt",
    description:
      "Standard typed desktop requests entering the shared conversation core with zero separate prompt or memory fork.",
    lineage: [
      "IN1",
      "GATE",
      "SHORT",
      "EXEC",
      "GUARD",
      "CHAT",
      "OUT",
      "e-in1",
      "e-action",
      "e-bypass",
      "e-short-exec",
      "e-exec-guard",
      "e-guard-out",
      "e-chat-out",
    ],
  },
  {
    id: "IN2",
    stage: "01 · Input Channel",
    x: 40,
    y: 225,
    w: 186,
    h: 78,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Voice Note",
    sub: "Temp-0 STT",
    description:
      "Full-recording local Whisper transcription at temperature 0 so natural English, Hinglish, and Urdu commands decode deterministically.",
    lineage: [
      "IN2",
      "GATE",
      "SHORT",
      "EXEC",
      "GUARD",
      "CHAT",
      "OUT",
      "e-in2",
      "e-action",
      "e-bypass",
      "e-short-exec",
      "e-exec-guard",
      "e-guard-out",
      "e-chat-out",
    ],
  },
  {
    id: "IN3",
    stage: "01 · Input Channel",
    x: 40,
    y: 348,
    w: 186,
    h: 78,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Live Call",
    sub: "Whisper VAD",
    description:
      "Close-mic whisper-formant Silero VAD detects low-volume speech cleanly and routes straight into the same 3–5s warm turn pipeline.",
    lineage: [
      "IN3",
      "GATE",
      "SHORT",
      "EXEC",
      "GUARD",
      "CHAT",
      "OUT",
      "e-in3",
      "e-action",
      "e-bypass",
      "e-short-exec",
      "e-exec-guard",
      "e-guard-out",
      "e-chat-out",
    ],
  },

  // Stage 3A: Upper Action Lane — Shortlist
  {
    id: "SHORT",
    stage: "03 · Dynamic Tool Shortlist",
    x: 760,
    y: 98,
    w: 196,
    h: 92,
    accent: "#f59e0b",
    border: "#f59e0b",
    cardBg: "#241908",
    metaText: "#fde68a",
    title: "Shortlist 2–5 Tools",
    sub: "Dynamic Turn Schema",
    description:
      "buildActiveToolsForTurn() trims the full tool registry down to 2–5 relevant schemas per turn so the 9B model stays accurate inside 4K tokens.",
    lineage: [
      "IN1",
      "IN2",
      "IN3",
      "GATE",
      "SHORT",
      "EXEC",
      "GUARD",
      "OUT",
      "e-in1",
      "e-in2",
      "e-in3",
      "e-action",
      "e-short-exec",
      "e-exec-guard",
      "e-guard-out",
    ],
  },

  // Stage 4: Upper Action Lane — Loopback FastAPI
  {
    id: "EXEC",
    stage: "04 · Loopback Execution",
    x: 1002,
    y: 98,
    w: 194,
    h: 92,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "Loopback FastAPI",
    sub: "OS / Browser Run",
    description:
      "Executes validated desktop, file, or Playwright browser actions over 127.0.0.1:8776 authenticated with a timing-safe x-agent-token.",
    lineage: [
      "IN1",
      "IN2",
      "IN3",
      "GATE",
      "SHORT",
      "EXEC",
      "GUARD",
      "OUT",
      "e-in1",
      "e-in2",
      "e-in3",
      "e-action",
      "e-short-exec",
      "e-exec-guard",
      "e-guard-out",
    ],
  },

  // Stage 5: Upper Action Lane — Receipt Verifier
  {
    id: "GUARD",
    stage: "05 · Grounding Guard",
    x: 1242,
    y: 98,
    w: 190,
    h: 92,
    accent: "#fb7185",
    border: "#f43f5e",
    cardBg: "#280f1a",
    metaText: "#fecdd3",
    title: "Zero-Lie Receipt",
    sub: "Deterministic Verifier",
    description:
      "unverifiedDesktopClaim() blocks fabricated action confirmations unless backed by real tool execution receipts from the current turn.",
    lineage: [
      "IN1",
      "IN2",
      "IN3",
      "GATE",
      "SHORT",
      "EXEC",
      "GUARD",
      "OUT",
      "e-in1",
      "e-in2",
      "e-in3",
      "e-action",
      "e-short-exec",
      "e-exec-guard",
      "e-guard-out",
    ],
  },

  // Stage 3B: Lower Bypass Lane — Direct 9B Chat
  {
    id: "CHAT",
    stage: "03 · Fast Chat Bypass",
    x: 880,
    y: 362,
    w: 248,
    h: 92,
    accent: "#a78bfa",
    border: "#8b5cf6",
    cardBg: "#181238",
    metaText: "#ddd6fe",
    title: "Direct 9B Chat Reply",
    sub: "Zero OS Tool Calls",
    description:
      "Conceptual questions, math, hypotheticals, and negative instructions ('do not close...') bypass OS tools automatically for instant local replies.",
    lineage: [
      "IN1",
      "IN2",
      "IN3",
      "GATE",
      "CHAT",
      "OUT",
      "e-in1",
      "e-in2",
      "e-in3",
      "e-bypass",
      "e-chat-out",
    ],
  },

  // Stage 6: Unified Output Delivery
  {
    id: "OUT",
    stage: "06 · Unified Delivery",
    x: 1486,
    y: 212,
    w: 204,
    h: 104,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Speak-Short TTS +",
    sub: "Show-Rich Workspace",
    sub2: "3–5s Warm Budget",
    description:
      "Local neural TTS speaks a concise 1–2 sentence summary while the React workspace renders full collapsible receipts, tables, and sources.",
    lineage: [
      "IN1",
      "IN2",
      "IN3",
      "GATE",
      "SHORT",
      "EXEC",
      "GUARD",
      "CHAT",
      "OUT",
      "e-in1",
      "e-in2",
      "e-in3",
      "e-action",
      "e-bypass",
      "e-short-exec",
      "e-exec-guard",
      "e-guard-out",
      "e-chat-out",
    ],
  },
];

const GATE_NODE = {
  id: "GATE",
  cx: 392,
  cy: 264,
  x: 302,
  y: 192,
  w: 180,
  h: 144,
  accent: "#a78bfa",
  border: "#8b5cf6",
  description:
    "universal-intent-classifier.cjs runs at temperature 0 to classify intent into structured JSON, validate live [B#]/[W#]/[N#] targets, and enforce confidence ≥ 0.65.",
  lineage: [
    "IN1",
    "IN2",
    "IN3",
    "GATE",
    "SHORT",
    "EXEC",
    "GUARD",
    "CHAT",
    "OUT",
    "e-in1",
    "e-in2",
    "e-in3",
    "e-action",
    "e-bypass",
    "e-short-exec",
    "e-exec-guard",
    "e-guard-out",
    "e-chat-out",
  ],
};

const EDGES = [
  // 3 Inputs -> Gate
  {
    id: "e-in1",
    d: "M 226 141 C 266 141, 266 250, 300 258",
    accent: "#10b981",
    dashed: false,
    arrowX: 298,
    arrowY: 258,
  },
  {
    id: "e-in2",
    d: "M 226 264 L 300 264",
    accent: "#10b981",
    dashed: false,
    arrowX: 298,
    arrowY: 264,
  },
  {
    id: "e-in3",
    d: "M 226 387 C 266 387, 266 278, 300 270",
    accent: "#10b981",
    dashed: false,
    arrowX: 298,
    arrowY: 270,
  },

  // Gate -> Shortlist (Action Path)
  {
    id: "e-action",
    d: "M 482 254 C 504 254, 496 144, 524 144 L 758 144",
    accent: "#f59e0b",
    dashed: false,
    arrowX: 756,
    arrowY: 144,
    label: "Action ≥ 0.65 · [B#]/[W#]",
    pillX: 624,
    pillY: 144,
    pillW: 226,
    description:
      "When intent confidence is ≥ 0.65 and live [B#]/[W#]/[N#] targets validate, the turn enters the verified action execution lane.",
  },

  // Gate -> Direct Chat (Conceptual Bypass Path)
  {
    id: "e-bypass",
    d: "M 482 274 C 504 274, 496 408, 526 408 L 878 408",
    accent: "#a78bfa",
    dashed: true,
    arrowX: 876,
    arrowY: 408,
    label: "Conceptual · Math · Negation · < 0.65",
    pillX: 682,
    pillY: 408,
    pillW: 304,
    description:
      "Conceptual questions, math, hypotheticals, negative instructions, or low-confidence turns take the dashed bypass lane straight to direct 9B chat.",
  },

  // Shortlist -> Exec
  {
    id: "e-short-exec",
    d: "M 956 144 L 1000 144",
    accent: "#38bdf8",
    dashed: false,
    arrowX: 998,
    arrowY: 144,
  },

  // Exec -> Guard
  {
    id: "e-exec-guard",
    d: "M 1196 144 L 1240 144",
    accent: "#fb7185",
    dashed: false,
    arrowX: 1238,
    arrowY: 144,
  },

  // Guard -> Out
  {
    id: "e-guard-out",
    d: "M 1432 144 C 1462 144, 1456 248, 1484 250",
    accent: "#10b981",
    dashed: false,
    arrowX: 1482,
    arrowY: 250,
  },

  // Chat -> Out
  {
    id: "e-chat-out",
    d: "M 1128 408 L 1412 408 C 1454 408, 1454 278, 1484 278",
    accent: "#a78bfa",
    dashed: true,
    arrowX: 1482,
    arrowY: 278,
  },
];

export default function TurnPipelineDiagram({ copySource }) {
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

  const isEdgeBoosted = (edgeId) => {
    if (hovered?.id === edgeId) return true;
    if (hovered?.lineage?.includes(edgeId)) return true;
    if (selection && selection.lineage.includes(edgeId)) return true;
    return false;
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
      title="End-to-End 9B Turn Pipeline (3–5s Warm Budget)"
      subtitle="Interactive Pipeline"
      viewBoxWidth={1730}
      viewBoxHeight={588}
      minHeight={480}
      maxHeight={620}
      copySource={copySource}
      copyLabel="Mermaid"
      overlay={tooltipOverlay}
      onBackgroundClick={handleBackgroundClick}
      caption="Conceptual questions, math, hypotheticals, and negative instructions ('do not close...') bypass OS tools automatically; every executed tool must produce a receipt before final reply delivery. Click any stage to trace its execution lane."
    >
      {/* Omit JSX `viewBox` so VectorDiagramCanvas owns 60fps pan/zoom imperatively */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Interactive End-to-End 9B Turn Pipeline diagram of PC Voice Agent v5.13.0"
        style={{
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <defs>
          <filter id="tp-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* HIGH-VISIBILITY TOP STAGE COLUMN HEADERS (TRUE-CAPSULE BADGES) */}
        {STAGE_HEADERS.map((st) => (
          <g key={st.label} opacity={selection ? 0.65 : 1}>
            <rect
              x={st.x - st.w / 2}
              y={22}
              width={st.w}
              height={34}
              rx="17"
              ry="17"
              fill="#0b152b"
              stroke={st.accent}
              strokeOpacity="0.62"
              strokeWidth="1.5"
            />
            <circle
              cx={st.x - st.w / 2 + 16}
              cy={39}
              r="3.8"
              fill={st.accent}
            />
            <text
              x={st.x + 6}
              y={44}
              textAnchor="middle"
              fill="#f8fafc"
              fontSize="14.5"
              fontWeight="800"
              letterSpacing="0.06em"
              style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}
            >
              {st.label}
            </text>
          </g>
        ))}

        {/* 1. ANIMATED PIPELINE CONNECTORS & TRUE-CAPSULE BRANCH PILLS */}
        {EDGES.map((edge) => {
          const lit = isHighlighted(edge.id);
          const boosted = isEdgeBoosted(edge.id);
          const dimmed = Boolean(selection) && !lit;

          return (
            <g
              key={edge.id}
              data-node-interactive={edge.label ? "true" : undefined}
              className={`pm-node ${dimmed ? "pm-node--dimmed" : ""}`}
              onMouseEnter={
                edge.label
                  ? () =>
                      setHovered({
                        id: edge.id,
                        badge: edge.dashed ? "Bypass Condition" : "Action Gate Condition",
                        accent: edge.accent,
                        title: edge.label,
                        description: edge.description,
                        hint: "Click any stage card to isolate this lane",
                      })
                  : undefined
              }
              onMouseLeave={edge.label ? () => setHovered(null) : undefined}
            >
              {/* Soft ambient glow */}
              {!dimmed && (
                <path
                  d={edge.d}
                  fill="none"
                  stroke={edge.accent}
                  strokeWidth={boosted ? 7 : 4.8}
                  strokeOpacity={boosted ? 0.42 : 0.2}
                  strokeDasharray={edge.dashed ? "8 6" : undefined}
                  filter="url(#tp-soft-glow)"
                  className="pm-curve"
                />
              )}

              {/* Primary lane stroke */}
              <path
                d={edge.d}
                fill="none"
                stroke={edge.accent}
                strokeWidth={boosted ? 3.4 : 2.5}
                strokeOpacity={dimmed ? 0.16 : boosted ? 1 : 0.86}
                strokeDasharray={edge.dashed ? "8 6" : undefined}
                className="pm-curve"
              />

              {/* High-visibility live flowing white signal dashes */}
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

              {/* Right-pointing crisp arrowhead */}
              <polygon
                points={`${edge.arrowX - 6},${edge.arrowY - 5.5} ${edge.arrowX - 6},${edge.arrowY + 5.5} ${edge.arrowX + 4},${edge.arrowY}`}
                fill={edge.accent}
                opacity={dimmed ? 0.2 : 1}
              />

              {/* True-Capsule Branch Condition Pill (exact rx=15 ry=15 for height=30, zero oval!) */}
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

        {/* 2. DECISION GATE HEXAGONAL HUB (Universal Intent Router) */}
        {(() => {
          const lit = isHighlighted(GATE_NODE.id);
          const dimmed = Boolean(selection) && !lit;
          const isSpotlight = selection?.id === GATE_NODE.id;
          const isHovered = hovered?.id === GATE_NODE.id;
          const boosted = isSpotlight || isHovered;
          const pts = "302,264 334,192 450,192 482,264 450,336 334,336";
          const outerPts = "298,264 331,188 453,188 486,264 453,340 331,340";

          return (
            <g
              data-node-interactive="true"
              role="button"
              tabIndex={0}
              aria-label="Universal Intent Router — click to highlight all branches"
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
                  badge: "02 · Decision Gate",
                  accent: GATE_NODE.accent,
                  title: "Universal Intent Router",
                  description: GATE_NODE.description,
                  hint: isSpotlight
                    ? "Click again to reset highlight"
                    : "Click to highlight both Action and Bypass routes",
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
                  filter="url(#tp-soft-glow)"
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

              {/* Gate micro-badge */}
              <rect
                x={350}
                y={208}
                width={84}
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
                y={221.5}
                textAnchor="middle"
                fill="#c4b5fd"
                fontSize="9.5"
                fontWeight="800"
                letterSpacing="0.06em"
              >
                INTENT GATE
              </text>

              <text
                x={392}
                y={254}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="15.5"
                fontWeight="800"
                letterSpacing="-0.01em"
              >
                Universal
              </text>
              <text
                x={392}
                y={275}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="15.5"
                fontWeight="800"
                letterSpacing="-0.01em"
              >
                Intent Router
              </text>
              <text
                x={392}
                y={304}
                textAnchor="middle"
                fill="#ddd6fe"
                fontSize="11.5"
                fontWeight="600"
                style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}
              >
                temp: 0 · 9B
              </text>
            </g>
          );
        })()}

        {/* 3. PIPELINE STAGE CARDS (Inputs, Action Lane, Bypass Lane, Output Delivery) */}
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
              {/* Breathing luminous halo */}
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
                  filter="url(#tp-soft-glow)"
                  className={boosted ? "pm-transition" : "pm-node-breathe"}
                />
              )}

              {/* Card surface */}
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

              {/* Top accent bar */}
              <rect
                x={node.x + 14}
                y={node.y + 1.5}
                width={node.w - 28}
                height={2.5}
                rx="1.5"
                ry="1.5"
                fill={node.accent}
                opacity={boosted ? 0.98 : 0.64}
              />

              {/* Top-right live pulse dot */}
              <circle
                cx={node.x + node.w - 14}
                cy={node.y + 16}
                r={isSpotlight ? 3.8 : 3.0}
                fill={node.accent}
                className={!dimmed ? "pm-dot-pulse" : "pm-transition"}
              />

              {/* Card Title */}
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

              {/* Card Subtitle */}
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

              {/* Optional 3rd line badge on Delivery card */}
              {hasSub2 && (
                <text
                  x={cx}
                  y={node.y + 84}
                  textAnchor="middle"
                  fill={node.accent}
                  fontSize="11"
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
