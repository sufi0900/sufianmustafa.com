"use client";

import React, { useState, useCallback } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Diagram #3: 24 kHz Voice -> 4-Provider AI Gateway -> Unified Zod Command Bus Pipeline
 * Voxfolio 3D (v27+) — viewBox 1730 x 600
 * - 6 wide horizontal stage columns with 14.5px bold #f8fafc headers inside 34px (rx=17, ry=17) capsules.
 * - Central diamond Policy Gate (Ephemeral Token & Tool Allowlist) splits into:
 *   - Upper Lane: 4-Provider AI Failover Cascade (Nebius -> OpenRouter -> Gemini -> OpenAI, 20s cap)
 *     -> Two-Turn review_* and confirm_* Gate
 *   - Lower Lane: Zero-LLM Deterministic Local Bus (Nav, Undo, Skills, Links) -> Zod 4 SiteCommand
 *   -> Both lanes converge into SiteDocument & 60 FPS R3F Canvas.
 * - 142px bottom clearance (>= 104px) above the floating 3x3 cross pan/zoom cluster.
 */

const STAGE_HEADERS = [
  { id: "s1", x: 34, w: 224, label: "01 · INPUT CAPTURE", accent: "#38bdf8", border: "#0ea5e9" },
  { id: "s2", x: 312, w: 230, label: "02 · TOKEN & TOOLS", accent: "#f59e0b", border: "#f59e0b" },
  { id: "s3", x: 604, w: 232, label: "03 · PRIMARY / LOCAL", accent: "#a78bfa", border: "#8b5cf6" },
  { id: "s4", x: 892, w: 232, label: "04 · FAILOVER / BUS", accent: "#a78bfa", border: "#8b5cf6" },
  { id: "s5", x: 1180, w: 232, label: "05 · SAFETY & ZOD", accent: "#fb7185", border: "#f43f5e" },
  { id: "s6", x: 1468, w: 228, label: "06 · STATE & 3D", accent: "#10b981", border: "#10b981" },
];

const AI_LANE = [
  "in-pcm",
  "in-ui",
  "in-cv",
  "gate-token",
  "hop-12",
  "hop-34",
  "two-turn",
  "out-state",
  "e-in1",
  "e-in2",
  "e-in3",
  "e-ai1",
  "e-ai2",
  "e-ai3",
  "e-ai4",
];

const LOCAL_LANE = [
  "in-pcm",
  "in-ui",
  "gate-token",
  "local-bus",
  "zod-validate",
  "out-state",
  "e-in1",
  "e-in2",
  "e-loc1",
  "e-loc2",
  "e-loc3",
];

const ALL_LANE = Array.from(new Set([...AI_LANE, ...LOCAL_LANE]));

const PIPELINE_CARDS = [
  // Column 01 — 3 Input Modalities (y: 100, 224, 348 -> lowest y+h = 446 -> 154px clearance!)
  {
    id: "in-pcm",
    stage: "Stage 01 · Voice",
    x: 34,
    y: 100,
    w: 224,
    h: 98,
    accent: "#f59e0b",
    border: "#f59e0b",
    cardBg: "#241908",
    metaText: "#fde68a",
    title: "24 kHz PCM AudioWorklet",
    sub: "AssemblyAI WS · Barge-In",
    description:
      "Streams 24 kHz PCM audio off the main thread so WebGL 3D scenes stay at 60 FPS while spoken instructions flow to the voice agent.",
    lineage: ALL_LANE,
  },
  {
    id: "in-ui",
    stage: "Stage 01 · Studio",
    x: 34,
    y: 224,
    w: 224,
    h: 98,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "Manual UI & Text Chat",
    sub: "Zero-Mic Full Parity",
    description:
      "Every Studio button, TipTap block edit, and text prompt enters the exact same typed command pipeline—no microphone required.",
    lineage: ALL_LANE,
  },
  {
    id: "in-cv",
    stage: "Stage 01 · Intake",
    x: 34,
    y: 348,
    w: 224,
    h: 98,
    accent: "#a78bfa",
    border: "#8b5cf6",
    cardBg: "#181238",
    metaText: "#ddd6fe",
    title: "CV Upload (/api/cv/extract)",
    sub: "PDF / DOCX / TXT · <= 5 MB",
    description:
      "Parses resumes in memory via pdf-parse and mammoth without retaining raw files, outputting unapproved candidate chips with local fallback.",
    lineage: AI_LANE,
  },

  // Upper Lane (y = 114, h = 116) — 4-Provider AI Failover Cascade + Two-Turn Gate
  {
    id: "hop-12",
    stage: "Stage 03 · Hops 1–2",
    x: 604,
    y: 114,
    w: 232,
    h: 116,
    accent: "#a78bfa",
    border: "#8b5cf6",
    cardBg: "#181238",
    metaText: "#ddd6fe",
    title: "Nebius -> OpenRouter",
    sub: "temp 0.2 · <= 8s / Attempt",
    description:
      "Nebius Token Factory runs first as the primary structured JSON planner, failing over automatically to OpenRouter on timeout or invalid schema JSON.",
    lineage: AI_LANE,
  },
  {
    id: "hop-34",
    stage: "Stage 04 · Hops 3–4",
    x: 892,
    y: 114,
    w: 232,
    h: 116,
    accent: "#a78bfa",
    border: "#8b5cf6",
    cardBg: "#181238",
    metaText: "#ddd6fe",
    title: "Gemini -> OpenAI",
    sub: "20s Cap · Zero PII Logs",
    description:
      "Google Gemini and OpenAI (store: false for optional layout-aware CV parsing) complete the 20-second failover cascade with Markdown fence stripping.",
    lineage: AI_LANE,
  },
  {
    id: "two-turn",
    stage: "Stage 05 · Safety Gate",
    x: 1180,
    y: 114,
    w: 232,
    h: 116,
    accent: "#fb7185",
    border: "#f43f5e",
    cardBg: "#280f1a",
    metaText: "#fecdd3",
    title: "Two-Turn review / confirm",
    sub: "Exact Edit · Replace · Publish",
    description:
      "confirm_exact_edit, review_site_replace, and review_publication require spoken read-back and separate-turn approval tied to short-lived review IDs.",
    lineage: AI_LANE,
  },

  // Lower Lane (y = 336, h = 122 -> bottom 458 -> 142px bottom clearance >= 104px!)
  {
    id: "local-bus",
    stage: "Stage 03–04 · Offline",
    x: 604,
    y: 336,
    w: 520,
    h: 122,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "Deterministic Local Command Fast Path (Zero LLM)",
    sub: "navigate_to · undo_last_change · exact replace · skills · social links",
    description:
      "Executes directly without waiting on cloud LLM providers so core Studio editing, undo, navigation, and exact replacements continue working even during provider outages.",
    lineage: LOCAL_LANE,
  },
  {
    id: "zod-validate",
    stage: "Stage 05 · Contract",
    x: 1180,
    y: 336,
    w: 232,
    h: 122,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Zod 4 SiteCommand Bus",
    sub: "50+ Types · expectedRevision",
    description:
      "src/domain/commands.ts validates every discriminatedUnion command payload and checks expectedRevision before mutating state—blocking cross-tab overwrites.",
    lineage: LOCAL_LANE,
  },

  // Column 06 — Convergent Output (y = 204, h = 156)
  {
    id: "out-state",
    stage: "Stage 06 · Output",
    x: 1468,
    y: 204,
    w: 228,
    h: 156,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "SiteDocument & 60 FPS R3F",
    sub: "Private Draft · 1-Click Undo",
    description:
      "Updates the versioned SiteDocument, emits a CommandReceipt, lazy-loads the target 3D/2D scene family, and keeps /p/[slug] frozen until explicit Migration 016 publish.",
    lineage: ALL_LANE,
  },
];

// Central Diamond Gate at cx = 427, cy = 282 (rx = 112, ry = 82)
const DIAMOND_GATE = {
  id: "gate-token",
  stage: "Stage 02 · Policy Gate",
  cx: 427,
  cy: 282,
  rx: 112,
  ry: 82,
  accent: "#f59e0b",
  border: "#f59e0b",
  title: "Token & 35-Tool Gate",
  sub: "Ephemeral WS · Allowlist",
  description:
    "Verifies single-use server-minted AssemblyAI tokens (20/day onboarding cap) and restricts all voice actions to 27 Studio + 8 onboarding allowlisted tools.",
  lineage: ALL_LANE,
};

const PIPELINE_EDGES = [
  // Inputs -> Diamond Gate
  { id: "e-in1", path: "M 258 149 L 288 149 L 288 262 L 315 262", color: "#f59e0b", marker: "vx-vg-arrow-amber" },
  { id: "e-in2", path: "M 258 273 L 315 282", color: "#38bdf8", marker: "vx-vg-arrow-sky" },
  { id: "e-in3", path: "M 258 397 L 288 397 L 288 302 L 315 302", color: "#a78bfa", marker: "vx-vg-arrow-violet" },

  // Gate -> Upper AI Failover Lane
  {
    id: "e-ai1",
    path: "M 427 200 L 427 172 L 604 172",
    color: "#a78bfa",
    marker: "vx-vg-arrow-violet",
    pill: { x: 454, y: 157, w: 126, h: 30, text: "LLM Plan (20s)", color: "#ddd6fe", border: "#8b5cf6" },
  },
  { id: "e-ai2", path: "M 836 172 L 892 172", color: "#a78bfa", marker: "vx-vg-arrow-violet" },
  { id: "e-ai3", path: "M 1124 172 L 1180 172", color: "#fb7185", marker: "vx-vg-arrow-rose" },
  { id: "e-ai4", path: "M 1412 172 L 1440 172 L 1440 256 L 1468 256", color: "#10b981", marker: "vx-vg-arrow-emerald" },

  // Gate -> Lower Deterministic Local Lane
  {
    id: "e-loc1",
    path: "M 427 364 L 427 397 L 604 397",
    color: "#38bdf8",
    marker: "vx-vg-arrow-sky",
    pill: { x: 456, y: 382, w: 122, h: 30, text: "Zero-LLM Path", color: "#bae6fd", border: "#0ea5e9" },
  },
  { id: "e-loc2", path: "M 1124 397 L 1180 397", color: "#10b981", marker: "vx-vg-arrow-emerald" },
  { id: "e-loc3", path: "M 1412 397 L 1440 397 L 1440 308 L 1468 308", color: "#10b981", marker: "vx-vg-arrow-emerald" },
];

export default function VoxfolioVoiceGatewayPipelineDiagram({ copySource }) {
  const [hovered, setHovered] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  const activeLineage = selectedId
    ? selectedId === DIAMOND_GATE.id
      ? DIAMOND_GATE.lineage
      : PIPELINE_CARDS.find((c) => c.id === selectedId)?.lineage || null
    : null;

  const isDimmed = (id) => {
    if (!activeLineage) return false;
    return !activeLineage.includes(id);
  };

  const handleToggle = useCallback((id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  }, []);

  const dPts = `${DIAMOND_GATE.cx},${DIAMOND_GATE.cy - DIAMOND_GATE.ry} ${DIAMOND_GATE.cx + DIAMOND_GATE.rx},${DIAMOND_GATE.cy} ${DIAMOND_GATE.cx},${DIAMOND_GATE.cy + DIAMOND_GATE.ry} ${DIAMOND_GATE.cx - DIAMOND_GATE.rx},${DIAMOND_GATE.cy}`;

  return (
    <VectorDiagramCanvas
      title="Diagram 3 · 24 kHz Voice -> 4-Provider AI Failover -> Unified Zod Command Bus Pipeline"
      subtitle="Ephemeral AssemblyAI voice & Studio inputs branching across 20s 4-provider AI failover vs. zero-LLM deterministic local execution"
      viewBoxWidth={1730}
      viewBoxHeight={600}
      copySource={copySource}
      height={520}
      legend={
        <>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#f59e0b" }} />
            24 kHz Voice &amp; Ephemeral Gate
          </span>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#a78bfa" }} />
            4-Provider AI Failover (20s)
          </span>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#fb7185" }} />
            Two-Turn review / confirm
          </span>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#38bdf8" }} />
            Zero-LLM Local Fast Path
          </span>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#10b981" }} />
            Zod 4 Bus &amp; 60 FPS R3F
          </span>
        </>
      }
      overlay={
        hovered && (
          <div className="pm-tooltip" role="status" aria-live="polite">
            <div className="pm-tooltip-top">
              <span className="pm-tooltip-dot" style={{ background: hovered.accent }} />
              <span className="pm-tooltip-branch">{hovered.stage}</span>
              <span className="pm-tooltip-tag">Click to spotlight lane</span>
            </div>
            <div className="pm-tooltip-title">{hovered.title}</div>
            <p className="pm-tooltip-desc">{hovered.description}</p>
          </div>
        )
      }
    >
      <svg
        width="1730"
        height="600"
        role="img"
        aria-label="Voxfolio 3D 24 kHz voice, 4-provider AI failover gateway, and unified Zod command bus pipeline diagram"
        onClick={(e) => {
          if (e.target.tagName === "svg") setSelectedId(null);
        }}
      >
        <defs>
          <filter id="vx-vg-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {[
            ["vx-vg-arrow-amber", "#f59e0b"],
            ["vx-vg-arrow-violet", "#a78bfa"],
            ["vx-vg-arrow-sky", "#38bdf8"],
            ["vx-vg-arrow-emerald", "#10b981"],
            ["vx-vg-arrow-rose", "#fb7185"],
          ].map(([id, color]) => (
            <marker
              key={id}
              id={id}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill={color} />
            </marker>
          ))}
        </defs>

        {/* Stage Column Header Capsules (h=34 -> rx=17, ry=17; 14.5px bold #f8fafc) */}
        {STAGE_HEADERS.map((col) => (
          <g key={col.id}>
            <rect
              x={col.x}
              y={28}
              width={col.w}
              height={34}
              rx="17"
              ry="17"
              fill="#0b1220"
              stroke={col.border}
              strokeWidth="1.4"
            />
            <text
              x={col.x + col.w / 2}
              y={50}
              textAnchor="middle"
              fill="#f8fafc"
              fontSize="14.5"
              fontWeight="800"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              letterSpacing="0.04em"
            >
              {col.label}
            </text>
          </g>
        ))}

        {/* Pipeline Connectors & Live Signal Dashes */}
        {PIPELINE_EDGES.map((edge) => {
          const dimmed = isDimmed(edge.id);
          return (
            <g
              key={edge.id}
              style={{ opacity: dimmed ? 0.14 : 1, transition: "opacity 0.22s ease" }}
            >
              <path
                d={edge.path}
                fill="none"
                stroke={edge.color}
                strokeWidth="2.1"
                strokeOpacity="0.84"
                markerEnd={`url(#${edge.marker})`}
              />
              <path
                d={edge.path}
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="6 18"
                strokeOpacity="0.78"
                className="arch-signal-flow"
              />
              {edge.pill && (
                <g>
                  <rect
                    x={edge.pill.x}
                    y={edge.pill.y}
                    width={edge.pill.w}
                    height={edge.pill.h}
                    rx={edge.pill.h / 2}
                    ry={edge.pill.h / 2}
                    fill="#0b1220"
                    stroke={edge.pill.border}
                    strokeWidth="1.25"
                  />
                  <text
                    x={edge.pill.x + edge.pill.w / 2}
                    y={edge.pill.y + 19}
                    textAnchor="middle"
                    fill={edge.pill.color}
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    {edge.pill.text}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Central Diamond Policy Gate */}
        <g
          data-node-interactive="true"
          role="button"
          style={{
            cursor: "pointer",
            opacity: isDimmed(DIAMOND_GATE.id) ? 0.16 : 1,
            transition: "opacity 0.22s ease",
          }}
          onMouseEnter={() => setHovered(DIAMOND_GATE)}
          onMouseLeave={() => setHovered(null)}
          onClick={(e) => {
            e.stopPropagation();
            handleToggle(DIAMOND_GATE.id);
          }}
        >
          <polygon
            points={dPts}
            fill="#241908"
            stroke="#f59e0b"
            strokeWidth={selectedId === DIAMOND_GATE.id ? 2.8 : 2}
            filter="url(#vx-vg-soft-glow)"
          />
          <text
            x={DIAMOND_GATE.cx}
            y={DIAMOND_GATE.cy - 12}
            textAnchor="middle"
            fill="#fde68a"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            letterSpacing="0.06em"
          >
            POLICY GATE
          </text>
          <text
            x={DIAMOND_GATE.cx}
            y={DIAMOND_GATE.cy + 10}
            textAnchor="middle"
            fill="#f8fafc"
            fontSize="14"
            fontWeight="800"
            fontFamily="var(--font-inter), system-ui, sans-serif"
          >
            {DIAMOND_GATE.title}
          </text>
          <text
            x={DIAMOND_GATE.cx}
            y={DIAMOND_GATE.cy + 29}
            textAnchor="middle"
            fill="#fde68a"
            fontSize="11"
            fontWeight="600"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            {DIAMOND_GATE.sub}
          </text>
        </g>

        {/* 9 Stage Cards */}
        {PIPELINE_CARDS.map((card) => {
          const dimmed = isDimmed(card.id);
          const isSelected = selectedId === card.id;
          return (
            <g
              key={card.id}
              data-node-interactive="true"
              role="button"
              style={{
                cursor: "pointer",
                opacity: dimmed ? 0.16 : 1,
                transition: "opacity 0.22s ease",
              }}
              onMouseEnter={() => setHovered(card)}
              onMouseLeave={() => setHovered(null)}
              onClick={(e) => {
                e.stopPropagation();
                handleToggle(card.id);
              }}
            >
              <rect
                x={card.x}
                y={card.y}
                width={card.w}
                height={card.h}
                rx="14"
                ry="14"
                fill={card.cardBg}
                stroke={card.border}
                strokeWidth={isSelected ? 2.6 : 1.6}
                filter={isSelected ? "url(#vx-vg-soft-glow)" : undefined}
              />
              <rect
                x={card.x + 1}
                y={card.y + 12}
                width="4"
                height={card.h - 24}
                rx="2"
                ry="2"
                fill={card.accent}
              />
              <circle cx={card.x + 20} cy={card.y + 24} r="4" fill={card.accent} />
              <text
                x={card.x + 31}
                y={card.y + 28}
                fill={card.metaText}
                fontSize="10"
                fontWeight="700"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                letterSpacing="0.04em"
              >
                {card.stage.toUpperCase()}
              </text>
              <text
                x={card.x + 18}
                y={card.y + (card.h > 130 ? 74 : 56)}
                fill="#f8fafc"
                fontSize="14.5"
                fontWeight="800"
                fontFamily="var(--font-inter), system-ui, sans-serif"
              >
                {card.title}
              </text>
              <text
                x={card.x + 18}
                y={card.y + (card.h > 130 ? 100 : 80)}
                fill={card.metaText}
                fontSize="11.5"
                fontWeight="600"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {card.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </VectorDiagramCanvas>
  );
}
