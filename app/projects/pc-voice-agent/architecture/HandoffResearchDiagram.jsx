"use client";

import React, { useState, useCallback } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Pixel-perfect Dual State-Machine Flow (viewBox 1280 x 1396).
 * - Preserves the exact `stateDiagram-v2` topology:
 *   [*] -> ActiveTask -> splits into two parallel composite state flows:
 *   1) Isolated Browser Handoff (PlaywrightRun -> BarrierHit -> HumanPause -> MidTurnResume -> VerifiedDone)
 *   2) 20-Page Crash-Safe Research (SearchGate -> WaveCrawl -> Checkpoint [with dedicated right-side
 *      crash-resume loop back to WaveCrawl] -> ClaimAudit -> StreamBrief)
 *   -> converges cleanly into Verified Completion [*].
 * - Explicit exact half-height rx/ry on every capsule pill (zero SVG rx=999 oval distortion).
 * - High-visibility live flowing white signal dashes, breathing halos, hover tooltips,
 *   and click-to-trace state/flow spotlighting.
 */

const FLOW_CONTAINERS = [
  {
    id: "HandoffFlow",
    badge: "FLOW 01",
    title: "Isolated Browser Handoff",
    meta: "Playwright · 2FA",
    metaW: 146,
    accent: "#f59e0b",
    bg: "rgba(38, 25, 6, 0.44)",
    headerBg: "rgba(245, 158, 11, 0.12)",
    border: "#f59e0b",
    text: "#fffbeb",
    metaText: "#fde68a",
    x: 44,
    y: 274,
    w: 580,
    h: 908,
    description:
      "Per-chat isolated Playwright browser pools pause gracefully on CAPTCHA, Login, or 2FA barriers without scraping credentials—then resume cleanly inside the exact same turn.",
    lineage: [
      "ActiveTask",
      "HandoffFlow",
      "PlaywrightRun",
      "BarrierHit",
      "HumanPause",
      "MidTurnResume",
      "VerifiedDone",
      "TerminalEnd",
      "e-start",
      "e-to-handoff",
      "e-h1",
      "e-h2",
      "e-h3",
      "e-h4",
      "e-handoff-end",
    ],
  },
  {
    id: "ResearchFlow",
    badge: "FLOW 02",
    title: "20-Page Crash-Safe Research",
    meta: "manifest.json",
    metaW: 128,
    accent: "#38bdf8",
    bg: "rgba(7, 30, 49, 0.46)",
    headerBg: "rgba(14, 165, 233, 0.12)",
    border: "#0ea5e9",
    text: "#f0f9ff",
    metaText: "#bae6fd",
    x: 656,
    y: 274,
    w: 580,
    h: 908,
    description:
      "Multi-wave 20-page web research checks credit-protected caches first, writes atomic manifest.json checkpoints after every wave for crash resume, and audits every claim against crawled passages.",
    lineage: [
      "ActiveTask",
      "ResearchFlow",
      "SearchGate",
      "WaveCrawl",
      "Checkpoint",
      "ClaimAudit",
      "StreamBrief",
      "TerminalEnd",
      "e-start",
      "e-to-research",
      "e-r1",
      "e-r2",
      "e-r-loop",
      "e-r3",
      "e-r4",
      "e-research-end",
    ],
  },
];

const HANDOFF_LINEAGE = FLOW_CONTAINERS[0].lineage;
const RESEARCH_LINEAGE = FLOW_CONTAINERS[1].lineage;
const ALL_LINEAGE = Array.from(new Set([...HANDOFF_LINEAGE, ...RESEARCH_LINEAGE]));

const STATE_NODES = [
  // Top Entry State
  {
    id: "ActiveTask",
    flow: "Entry State",
    x: 450,
    y: 78,
    w: 380,
    h: 82,
    accent: "#a78bfa",
    border: "#8b5cf6",
    cardBg: "#181238",
    metaText: "#ddd6fe",
    title: "ActiveTask",
    sub: "User Request · Browser or Research",
    description:
      "Dispatches long-running browser automation or deep external research into explicit, recoverable state machines.",
    lineage: ALL_LINEAGE,
  },

  // FLOW 01 — Isolated Browser Handoff (5 aligned states, cx = 334, w = 360)
  {
    id: "PlaywrightRun",
    flow: "Flow 01 · State 1",
    x: 154,
    y: 358,
    w: 360,
    h: 82,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "PlaywrightRun",
    sub: "Per-Chat Isolated Browser Pool",
    description:
      "Executes web navigation inside a per-chat isolated Playwright context to prevent cookie bleed and tab collisions.",
    lineage: HANDOFF_LINEAGE,
  },
  {
    id: "BarrierHit",
    flow: "Flow 01 · State 2",
    x: 154,
    y: 534,
    w: 360,
    h: 82,
    accent: "#fb7185",
    border: "#f43f5e",
    cardBg: "#280f1a",
    metaText: "#fecdd3",
    title: "BarrierHit",
    sub: "CAPTCHA · Login · 2FA Detected",
    description:
      "Detects interactive human verification walls or login prompts instead of blindly looping or scraping credentials.",
    lineage: HANDOFF_LINEAGE,
  },
  {
    id: "HumanPause",
    flow: "Flow 01 · State 3",
    x: 154,
    y: 710,
    w: 360,
    h: 82,
    accent: "#f59e0b",
    border: "#f59e0b",
    cardBg: "#241908",
    metaText: "#fde68a",
    title: "HumanPause",
    sub: "pause_for_handoff() · Safe Control",
    description:
      "Surfaces the live browser window cleanly to the user so they can solve the CAPTCHA or 2FA challenge directly.",
    lineage: HANDOFF_LINEAGE,
  },
  {
    id: "MidTurnResume",
    flow: "Flow 01 · State 4",
    x: 154,
    y: 886,
    w: 360,
    h: 82,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "MidTurnResume",
    sub: "Resumes Exact Same Turn",
    description:
      "Continues the paused browser workflow automatically once the user completes verification—preserving all turn context.",
    lineage: HANDOFF_LINEAGE,
  },
  {
    id: "VerifiedDone",
    flow: "Flow 01 · State 5",
    x: 154,
    y: 1062,
    w: 360,
    h: 82,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "VerifiedDone",
    sub: "Deterministic Receipts Confirmed",
    description:
      "Confirms every browser action with verified execution receipts before delivering the final spoken and visual summary.",
    lineage: HANDOFF_LINEAGE,
  },

  // FLOW 02 — 20-Page Crash-Safe Research (5 aligned states, cx = 854, w = 332; right lane reserved for loop)
  {
    id: "SearchGate",
    flow: "Flow 02 · State 1",
    x: 688,
    y: 358,
    w: 332,
    h: 82,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "SearchGate",
    sub: "Credit-Protected Cache Check",
    description:
      "Smart Search Gate checks local cached research and validates whether external web crawling is genuinely needed.",
    lineage: RESEARCH_LINEAGE,
  },
  {
    id: "WaveCrawl",
    flow: "Flow 02 · State 2",
    x: 688,
    y: 534,
    w: 332,
    h: 82,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "WaveCrawl",
    sub: "Multi-Wave Page Crawler",
    description:
      "Crawls up to 20 external pages across structured waves while respecting per-wave timeouts and memory budgets.",
    lineage: RESEARCH_LINEAGE,
  },
  {
    id: "Checkpoint",
    flow: "Flow 02 · State 3",
    x: 688,
    y: 710,
    w: 332,
    h: 82,
    accent: "#f59e0b",
    border: "#f59e0b",
    cardBg: "#241908",
    metaText: "#fde68a",
    title: "Checkpoint",
    sub: "Atomic manifest.json Snapshot",
    description:
      "Persists crawled passages and wave progress atomically to manifest.json so crashes or restarts resume without losing work.",
    lineage: RESEARCH_LINEAGE,
  },
  {
    id: "ClaimAudit",
    flow: "Flow 02 · State 4",
    x: 688,
    y: 886,
    w: 332,
    h: 82,
    accent: "#fb7185",
    border: "#f43f5e",
    cardBg: "#280f1a",
    metaText: "#fecdd3",
    title: "ClaimAudit",
    sub: "Claim-by-Claim Passage Audit",
    description:
      "Cross-checks drafted findings against extracted source passages before synthesis to block unsupported citations.",
    lineage: RESEARCH_LINEAGE,
  },
  {
    id: "StreamBrief",
    flow: "Flow 02 · State 5",
    x: 688,
    y: 1062,
    w: 332,
    h: 82,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "StreamBrief",
    sub: "Cited Token Stream & Sources",
    description:
      "Streams the verified research brief into the React workspace and populates the Inspector Drawer's Sources tab.",
    lineage: RESEARCH_LINEAGE,
  },
];

const EDGES = [
  // Start [*] -> ActiveTask
  {
    id: "e-start",
    d: "M 640 42 L 640 76",
    accent: "#a78bfa",
    arrowDir: "down",
    arrowX: 640,
    arrowY: 74,
  },

  // ActiveTask -> HandoffFlow & ResearchFlow (112px generous split gutter)
  {
    id: "e-to-handoff",
    d: "M 540 160 C 540 216, 334 216, 334 272",
    accent: "#f59e0b",
    arrowDir: "down",
    arrowX: 334,
    arrowY: 269,
    label: "Authenticated Web Action",
    pillX: 334,
    pillY: 216,
    pillW: 236,
    description:
      "Routes authenticated browser workflows into Flow 01 with per-chat Playwright isolation and human CAPTCHA/2FA handoff.",
  },
  {
    id: "e-to-research",
    d: "M 740 160 C 740 216, 946 216, 946 272",
    accent: "#38bdf8",
    arrowDir: "down",
    arrowX: 946,
    arrowY: 269,
    label: "External Knowledge Gap",
    pillX: 946,
    pillY: 216,
    pillW: 232,
    description:
      "Routes deep web research into Flow 02 with cache gating, atomic manifest.json checkpoints, and claim auditing.",
  },

  // FLOW 01 Internal Transitions (cx = 334, generous 94px gaps between every card)
  {
    id: "e-h1",
    d: "M 334 440 L 334 532",
    accent: "#fb7185",
    arrowDir: "down",
    arrowX: 334,
    arrowY: 529,
    label: "CAPTCHA / Login / 2FA",
    pillX: 334,
    pillY: 484,
    pillW: 216,
  },
  {
    id: "e-h2",
    d: "M 334 616 L 334 708",
    accent: "#f59e0b",
    arrowDir: "down",
    arrowX: 334,
    arrowY: 705,
    label: "pause_for_handoff()",
    pillX: 334,
    pillY: 660,
    pillW: 204,
  },
  {
    id: "e-h3",
    d: "M 334 792 L 334 884",
    accent: "#38bdf8",
    arrowDir: "down",
    arrowX: 334,
    arrowY: 881,
    label: "User Solves Challenge",
    pillX: 334,
    pillY: 836,
    pillW: 216,
  },
  {
    id: "e-h4",
    d: "M 334 968 L 334 1060",
    accent: "#10b981",
    arrowDir: "down",
    arrowX: 334,
    arrowY: 1057,
    label: "Receipts Confirmed",
    pillX: 334,
    pillY: 1012,
    pillW: 196,
  },

  // FLOW 02 Internal Transitions (cx = 854, generous 94px gaps between every card)
  {
    id: "e-r1",
    d: "M 854 440 L 854 532",
    accent: "#38bdf8",
    arrowDir: "down",
    arrowX: 854,
    arrowY: 529,
    label: "Multi-Wave Page Crawl",
    pillX: 854,
    pillY: 484,
    pillW: 216,
  },
  {
    id: "e-r2",
    d: "M 854 616 L 854 708",
    accent: "#f59e0b",
    arrowDir: "down",
    arrowX: 854,
    arrowY: 705,
    label: "Write Atomic manifest.json",
    pillX: 854,
    pillY: 660,
    pillW: 236,
  },
  // Dedicated Right-Side Crash-Resume Loop (Checkpoint -> WaveCrawl)
  {
    id: "e-r-loop",
    d: "M 1020 751 L 1126 751 C 1138 751, 1138 741, 1138 729 L 1138 597 C 1138 585, 1138 575, 1126 575 L 1022 575",
    accent: "#f59e0b",
    dashed: true,
    arrowDir: "left",
    arrowX: 1024,
    arrowY: 575,
    label: "Next Wave / Resume",
    pillX: 1128,
    pillY: 663,
    pillW: 180,
    description:
      "Loops back into WaveCrawl for subsequent search waves—or resumes seamlessly from manifest.json after an unexpected crash or network drop.",
  },
  {
    id: "e-r3",
    d: "M 854 792 L 854 884",
    accent: "#fb7185",
    arrowDir: "down",
    arrowX: 854,
    arrowY: 881,
    label: "Verify Claims vs Passages",
    pillX: 854,
    pillY: 836,
    pillW: 238,
  },
  {
    id: "e-r4",
    d: "M 854 968 L 854 1060",
    accent: "#10b981",
    arrowDir: "down",
    arrowX: 854,
    arrowY: 1057,
    label: "Cited Token Stream",
    pillX: 854,
    pillY: 1012,
    pillW: 196,
  },

  // Bottom Convergence -> Verified Completion [*]
  {
    id: "e-handoff-end",
    d: "M 334 1182 C 334 1268, 460 1268, 526 1268",
    accent: "#10b981",
    arrowDir: "right",
    arrowX: 523,
    arrowY: 1268,
  },
  {
    id: "e-research-end",
    d: "M 854 1182 C 854 1268, 820 1268, 754 1268",
    accent: "#10b981",
    arrowDir: "left",
    arrowX: 757,
    arrowY: 1268,
  },
];

export default function HandoffResearchDiagram({ copySource }) {
  const [selection, setSelection] = useState(null);
  const [hovered, setHovered] = useState(null);

  const handleSelect = useCallback((e, id, lineage) => {
    e.stopPropagation();
    setSelection((prev) => (prev?.id === id ? null : { id, lineage }));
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

  const renderArrowhead = (edge, dimmed) => {
    const opacity = dimmed ? 0.2 : 1;
    if (edge.arrowDir === "down") {
      return (
        <polygon
          points={`${edge.arrowX - 6},${edge.arrowY - 5} ${edge.arrowX + 6},${edge.arrowY - 5} ${edge.arrowX},${edge.arrowY + 5}`}
          fill={edge.accent}
          opacity={opacity}
        />
      );
    }
    if (edge.arrowDir === "left") {
      return (
        <polygon
          points={`${edge.arrowX + 6},${edge.arrowY - 5.5} ${edge.arrowX + 6},${edge.arrowY + 5.5} ${edge.arrowX - 4},${edge.arrowY}`}
          fill={edge.accent}
          opacity={opacity}
        />
      );
    }
    return (
      <polygon
        points={`${edge.arrowX - 6},${edge.arrowY - 5.5} ${edge.arrowX - 6},${edge.arrowY + 5.5} ${edge.arrowX + 4},${edge.arrowY}`}
        fill={edge.accent}
        opacity={opacity}
      />
    );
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
      <span>State flow spotlight active — click again or press canvas to reset</span>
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
      title="Human Handoff & 20-Page Research Checkpointing"
      subtitle="Interactive State Flow"
      viewBoxWidth={1280}
      viewBoxHeight={1396}
      minHeight={920}
      maxHeight={1220}
      copySource={copySource}
      copyLabel="Mermaid"
      overlay={tooltipOverlay}
      onBackgroundClick={handleBackgroundClick}
      caption="Left: Isolated Playwright tasks pause cleanly on CAPTCHA/2FA without scraping credentials. Right: Every crawled wave checkpoints atomically to manifest.json so restarts resume cleanly. Click either flow or any state to trace."
    >
      {/* Omit JSX `viewBox` so VectorDiagramCanvas owns 60fps pan/zoom imperatively */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Interactive Human Handoff and 20-Page Crash-Safe Research State Flow diagram"
        style={{
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <defs>
          <filter id="hr-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {FLOW_CONTAINERS.map((flow) => (
            <clipPath key={`clip-${flow.id}`} id={`hr-header-clip-${flow.id}`}>
              <rect x={flow.x} y={flow.y} width={flow.w} height={48} rx="14" ry="14" />
              <rect x={flow.x} y={flow.y + 18} width={flow.w} height={30} />
            </clipPath>
          ))}
        </defs>

        {/* START ORB [*] */}
        <g className={selection && !isHighlighted("ActiveTask") ? "pm-node pm-node--dimmed" : "pm-node"}>
          <circle
            cx={640}
            cy={30}
            r="14"
            fill="none"
            stroke="#a78bfa"
            strokeWidth="1.5"
            strokeOpacity="0.45"
            className="pm-node-breathe"
          />
          <circle cx={640} cy={30} r="8" fill="#a78bfa" filter="url(#hr-soft-glow)" />
        </g>

        {/* 1. COMPOSITE STATE CONTAINERS WITH DEDICATED 48PX HEADER BANDS */}
        {FLOW_CONTAINERS.map((flow) => {
          const lit = isHighlighted(flow.id);
          const dimmed = Boolean(selection) && !lit;
          const isSelected = selection?.id === flow.id;
          const isHovered = hovered?.id === flow.id;
          const boosted = isSelected || isHovered;

          return (
            <g
              key={flow.id}
              data-node-interactive="true"
              role="button"
              tabIndex={0}
              aria-label={`${flow.title} — click to isolate state flow`}
              className={`pm-node ${dimmed ? "pm-node--dimmed" : ""}`}
              onClick={(e) => handleSelect(e, flow.id, flow.lineage)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleSelect(e, flow.id, flow.lineage);
                }
              }}
              onMouseEnter={() =>
                setHovered({
                  id: flow.id,
                  lineage: flow.lineage,
                  badge: `${flow.badge} · Composite State`,
                  accent: flow.accent,
                  title: flow.title,
                  description: flow.description,
                  hint: isSelected
                    ? "Click again to show both state flows"
                    : "Click to spotlight this state flow end-to-end",
                })
              }
              onMouseLeave={() => setHovered(null)}
            >
              {!dimmed && (
                <rect
                  x={flow.x - 2.5}
                  y={flow.y - 2.5}
                  width={flow.w + 5}
                  height={flow.h + 5}
                  rx="16"
                  ry="16"
                  fill="none"
                  stroke={flow.accent}
                  strokeWidth={boosted ? 3 : 1.5}
                  strokeOpacity={boosted ? 0.65 : 0.24}
                  filter="url(#hr-soft-glow)"
                  className={boosted ? "pm-transition" : "pm-node-breathe"}
                />
              )}

              <rect
                x={flow.x}
                y={flow.y}
                width={flow.w}
                height={flow.h}
                rx="14"
                ry="14"
                fill={flow.bg}
                stroke={flow.border}
                strokeWidth={boosted ? 2.2 : 1.5}
                strokeOpacity={boosted ? 0.96 : 0.58}
                className="pm-transition"
              />

              <rect
                x={flow.x}
                y={flow.y}
                width={flow.w}
                height={48}
                fill={flow.headerBg}
                clipPath={`url(#hr-header-clip-${flow.id})`}
              />

              <line
                x1={flow.x + 1}
                y1={flow.y + 48}
                x2={flow.x + flow.w - 1}
                y2={flow.y + 48}
                stroke={flow.border}
                strokeOpacity={boosted ? 0.5 : 0.26}
                strokeWidth="1"
              />

              {/* Left Flow Badge */}
              <rect
                x={flow.x + 18}
                y={flow.y + 11}
                width={68}
                height={26}
                rx="7"
                ry="7"
                fill="#070e20"
                stroke={flow.border}
                strokeOpacity="0.62"
                strokeWidth="1"
              />
              <text
                x={flow.x + 52}
                y={flow.y + 27.5}
                textAnchor="middle"
                fill={flow.accent}
                fontSize="10.5"
                fontWeight="800"
                letterSpacing="0.06em"
              >
                {flow.badge}
              </text>

              {/* Single-Line Flow Title */}
              <text
                x={flow.x + 98}
                y={flow.y + 29}
                textAnchor="start"
                fill={boosted ? "#ffffff" : flow.text}
                fontSize="15"
                fontWeight="700"
                letterSpacing="-0.01em"
              >
                {flow.title}
              </text>

              {/* Right-Aligned True-Capsule Meta Pill (exact rx=13 ry=13 for h=26) */}
              <rect
                x={flow.x + flow.w - flow.metaW - 18}
                y={flow.y + 11}
                width={flow.metaW}
                height={26}
                rx="13"
                ry="13"
                fill="rgba(7, 14, 32, 0.88)"
                stroke={flow.border}
                strokeOpacity="0.52"
                strokeWidth="1.2"
              />
              <text
                x={flow.x + flow.w - flow.metaW / 2 - 18}
                y={flow.y + 27.5}
                textAnchor="middle"
                fill={flow.metaText}
                fontSize="11.5"
                fontWeight="600"
                style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}
              >
                {flow.meta}
              </text>
            </g>
          );
        })}

        {/* 2. ANIMATED TRANSITIONS & TRUE-CAPSULE TRANSITION PILLS */}
        {EDGES.map((edge) => {
          const lit = isHighlighted(edge.id);
          const boosted = isEdgeBoosted(edge.id);
          const dimmed = Boolean(selection) && !lit;

          return (
            <g
              key={edge.id}
              data-node-interactive={edge.description ? "true" : undefined}
              className={`pm-node ${dimmed ? "pm-node--dimmed" : ""}`}
              onMouseEnter={
                edge.description
                  ? () =>
                      setHovered({
                        id: edge.id,
                        badge: edge.dashed ? "Recovery Loop" : "Flow Dispatch",
                        accent: edge.accent,
                        title: edge.label,
                        description: edge.description,
                        hint: "Click either flow container to isolate its state path",
                      })
                  : undefined
              }
              onMouseLeave={edge.description ? () => setHovered(null) : undefined}
            >
              {!dimmed && (
                <path
                  d={edge.d}
                  fill="none"
                  stroke={edge.accent}
                  strokeWidth={boosted ? 6.8 : 4.6}
                  strokeOpacity={boosted ? 0.42 : 0.2}
                  strokeDasharray={edge.dashed ? "7 5" : undefined}
                  filter="url(#hr-soft-glow)"
                  className="pm-curve"
                />
              )}

              <path
                d={edge.d}
                fill="none"
                stroke={edge.accent}
                strokeWidth={boosted ? 3.2 : 2.4}
                strokeOpacity={dimmed ? 0.16 : boosted ? 1 : 0.86}
                strokeDasharray={edge.dashed ? "7 5" : undefined}
                className="pm-curve"
              />

              {!dimmed && (
                <path
                  d={edge.d}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth={boosted ? 2.4 : 1.8}
                  strokeOpacity={boosted ? 0.98 : 0.84}
                  strokeDasharray="8 13"
                  strokeLinecap="round"
                  className={boosted ? "pm-flow-line pm-flow-line--turbo" : "pm-flow-line"}
                />
              )}

              {renderArrowhead(edge, dimmed)}

              {/* True-Capsule Transition Pill (exact rx=16 ry=16 for h=32, zero oval!) */}
              {edge.label && (
                <>
                  <rect
                    x={edge.pillX - edge.pillW / 2}
                    y={edge.pillY - 16}
                    width={edge.pillW}
                    height={32}
                    rx="16"
                    ry="16"
                    fill="#070e20"
                    stroke={edge.accent}
                    strokeWidth={boosted ? 2 : 1.45}
                    strokeOpacity={boosted ? 0.98 : 0.8}
                    className="pm-transition"
                  />
                  <circle
                    cx={edge.pillX - edge.pillW / 2 + 15}
                    cy={edge.pillY}
                    r="3.5"
                    fill={edge.accent}
                    className={!dimmed ? "pm-dot-pulse" : undefined}
                  />
                  <text
                    x={edge.pillX + 6}
                    y={edge.pillY + 4.5}
                    textAnchor="middle"
                    fill={boosted ? "#ffffff" : "#f8fafc"}
                    fontSize="12.5"
                    fontWeight="700"
                  >
                    {edge.label}
                  </text>
                </>
              )}
            </g>
          );
        })}

        {/* 3. STATE CARDS */}
        {STATE_NODES.map((node) => {
          const lit = isHighlighted(node.id);
          const dimmed = Boolean(selection) && !lit;
          const isSpotlight = selection?.id === node.id;
          const isHovered = hovered?.id === node.id;
          const boosted = isSpotlight || isHovered || (Boolean(selection) && lit);
          const cx = node.x + node.w / 2;

          return (
            <g
              key={node.id}
              data-node-interactive="true"
              role="button"
              tabIndex={0}
              aria-label={`${node.title} — click to trace state flow`}
              className={`pm-node ${dimmed ? "pm-node--dimmed" : ""}`}
              onClick={(e) => handleSelect(e, node.id, node.lineage)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleSelect(e, node.id, node.lineage);
                }
              }}
              onMouseEnter={() =>
                setHovered({
                  id: node.id,
                  lineage: node.lineage,
                  badge: node.flow,
                  accent: node.accent,
                  title: `${node.title} — ${node.sub}`,
                  description: node.description,
                  hint: isSpotlight
                    ? "Click again to show both state flows"
                    : "Click to isolate this state machine flow",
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
                  rx="13"
                  ry="13"
                  fill="none"
                  stroke={node.accent}
                  strokeWidth={isSpotlight ? 3 : boosted ? 2.2 : 1.3}
                  strokeOpacity={isSpotlight ? 0.92 : boosted ? 0.65 : 0.25}
                  filter="url(#hr-soft-glow)"
                  className={boosted ? "pm-transition" : "pm-node-breathe"}
                />
              )}

              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="11"
                ry="11"
                fill={isSpotlight ? node.cardBg : boosted ? "#132242" : "#0c162d"}
                stroke={node.border}
                strokeWidth={isSpotlight ? 2.4 : boosted ? 1.9 : 1.45}
                strokeOpacity={isSpotlight ? 1 : boosted ? 0.96 : 0.74}
                className="pm-transition"
              />

              {/* Top accent bar */}
              <rect
                x={node.x + 16}
                y={node.y + 1.5}
                width={node.w - 32}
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

              {/* State Title */}
              <text
                x={cx}
                y={node.y + 35}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="15.5"
                fontWeight="700"
                letterSpacing="-0.01em"
              >
                {node.title}
              </text>

              {/* State Subtitle */}
              <text
                x={cx}
                y={node.y + 60}
                textAnchor="middle"
                fill={boosted ? node.metaText : "#cbd5e1"}
                fontSize="12.5"
                fontWeight="500"
              >
                {node.sub}
              </text>
            </g>
          );
        })}

        {/* 4. TERMINAL END CAPSULE [*] (Verified Completion) */}
        <g
          data-node-interactive="true"
          className={selection && !isHighlighted("TerminalEnd") ? "pm-node pm-node--dimmed" : "pm-node"}
          onClick={(e) => handleSelect(e, "TerminalEnd", ALL_LINEAGE)}
          onMouseEnter={() =>
            setHovered({
              id: "TerminalEnd",
              lineage: ALL_LINEAGE,
              badge: "Terminal State [*]",
              accent: "#10b981",
              title: "Verified Completion",
              description:
                "Both the browser handoff flow and 20-page crash-safe research flow terminate cleanly only after deterministic receipts or audited citations are delivered.",
              hint: "Click anywhere on the canvas to reset selection",
            })
          }
          onMouseLeave={() => setHovered(null)}
        >
          <rect
            x={528}
            y={1246}
            width={224}
            height={44}
            rx="22"
            ry="22"
            fill="#07241e"
            stroke="#10b981"
            strokeWidth="1.8"
            filter="url(#hr-soft-glow)"
          />
          {/* Double-ring UML terminal state bullseye */}
          <circle cx={554} cy={1268} r="8.5" fill="none" stroke="#10b981" strokeWidth="1.8" />
          <circle cx={554} cy={1268} r="4.4" fill="#10b981" className="pm-dot-pulse" />
          <text
            x={652}
            y={1273}
            textAnchor="middle"
            fill="#ecfdf5"
            fontSize="14"
            fontWeight="700"
          >
            Verified Completion
          </text>
        </g>
      </svg>
    </VectorDiagramCanvas>
  );
}
