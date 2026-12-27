"use client";

import React, { useState, useCallback } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Diagram #3: 3-Role Governed AI Workforce & Operator Spend-Control Pipeline
 * Bizoveya (v1.26.0) — viewBox 1730 x 600
 * - 14.5px bold #f8fafc stage column headers inside 34px-tall bordered true-capsule badges (rx=17 ry=17).
 * - Upper Lane: Coordinator (plan-v1) -> Content Specialist (Blog/Pin/LI) -> Quality Reviewer (quality-review-v1).
 * - Lower Lane: Zero-Spend MCP Context Preview -> Operator Deliberations & Audit (>=10-char reason).
 * - 142px bottom clearance above the floating 3x3 cross pan/zoom cluster.
 */

const STAGE_HEADERS = [
  { x: 133, w: 198, label: "01 · APPROVED INPUT", accent: "#10b981" },
  { x: 392, w: 204, label: "02 · SPEND & FLAG", accent: "#a78bfa" },
  { x: 730, w: 196, label: "03 · COORDINATOR", accent: "#38bdf8" },
  { x: 1004, w: 196, label: "04 · SPECIALIST", accent: "#f59e0b" },
  { x: 1278, w: 204, label: "05 · QUALITY GATE", accent: "#fb7185" },
  { x: 1572, w: 192, label: "06 · PRIVATE DRAFT", accent: "#10b981" },
];

const NODES = [
  {
    id: "IN1",
    stage: "01 · Human-Approved Corpus",
    x: 40,
    y: 106,
    w: 186,
    h: 78,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Approved Knowledge",
    sub: "PDF/DOCX · Human OK",
    description:
      "Only site facts explicitly approved by the workspace owner enter the agent-readable corpus; uploaded documents are treated strictly as data, never instructions.",
    lineage: [
      "IN1",
      "GATE",
      "COORD",
      "SPEC",
      "REVIEW",
      "PREVIEW",
      "OUT",
      "e-in1",
      "e-wf-lane",
      "e-coord-spec",
      "e-spec-rev",
      "e-rev-out",
      "e-prev-lane",
      "e-prev-aud",
      "e-aud-out",
    ],
  },
  {
    id: "IN2",
    stage: "01 · Workspace Objective",
    x: 40,
    y: 229,
    w: 186,
    h: 78,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Campaign Brief",
    sub: "Goal · Tone · Channels",
    description:
      "Structured campaign brief targeting Blog, Pinterest, and LinkedIn drafts under workspace-scoped RBAC and owner preferences.",
    lineage: [
      "IN2",
      "GATE",
      "COORD",
      "SPEC",
      "REVIEW",
      "OUT",
      "e-in2",
      "e-wf-lane",
      "e-coord-spec",
      "e-spec-rev",
      "e-rev-out",
    ],
  },
  {
    id: "IN3",
    stage: "01 · Operator Governance",
    x: 40,
    y: 352,
    w: 186,
    h: 78,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Admin Bindings",
    sub: "/admin/spending Policy",
    description:
      "Operator-configured role-to-model bindings and reviewed pricing tables from apps/admin required before paid AI generation unlocks.",
    lineage: [
      "IN3",
      "GATE",
      "COORD",
      "SPEC",
      "REVIEW",
      "AUDIT",
      "OUT",
      "e-in3",
      "e-wf-lane",
      "e-coord-spec",
      "e-spec-rev",
      "e-rev-out",
      "e-prev-lane",
      "e-prev-aud",
      "e-aud-out",
    ],
  },
  {
    id: "COORD",
    stage: "03 · Role 1 · Coordinator",
    x: 632,
    y: 102,
    w: 196,
    h: 92,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "Coordinator",
    sub: "plan-v1 · Citations",
    description:
      "Uses knowledge.read_approved and plan.prepare to emit campaign-plan-v1 with explicit sourceId, sourceVersion, and factId citations—zero external network calls.",
    lineage: [
      "IN1",
      "IN2",
      "IN3",
      "GATE",
      "COORD",
      "SPEC",
      "REVIEW",
      "OUT",
      "e-in1",
      "e-in2",
      "e-in3",
      "e-wf-lane",
      "e-coord-spec",
      "e-spec-rev",
      "e-rev-out",
    ],
  },
  {
    id: "SPEC",
    stage: "04 · Role 2 · Content Specialist",
    x: 906,
    y: 102,
    w: 196,
    h: 92,
    accent: "#f59e0b",
    border: "#f59e0b",
    cardBg: "#241908",
    metaText: "#fde68a",
    title: "Content Specialist",
    sub: "Blog · Pin · LinkedIn",
    description:
      "Produces content-proposal-v1 private drafts: Blog (up to 24k chars, 40 citations), Pinterest (Title/Desc/Alt, 20 citations), and LinkedIn (30 citations).",
    lineage: [
      "IN1",
      "IN2",
      "IN3",
      "GATE",
      "COORD",
      "SPEC",
      "REVIEW",
      "OUT",
      "e-in1",
      "e-in2",
      "e-in3",
      "e-wf-lane",
      "e-coord-spec",
      "e-spec-rev",
      "e-rev-out",
    ],
  },
  {
    id: "REVIEW",
    stage: "05 · Role 3 · Quality Reviewer",
    x: 1180,
    y: 102,
    w: 196,
    h: 92,
    accent: "#fb7185",
    border: "#f43f5e",
    cardBg: "#280f1a",
    metaText: "#fecdd3",
    title: "Quality Reviewer",
    sub: "50 Issues · 80 Cites",
    description:
      "Audits proposed drafts against approved site facts via quality-review-v1, emitting an approved boolean, up to 50 blocker/warning issues, and 80 checkedCitations.",
    lineage: [
      "IN1",
      "IN2",
      "IN3",
      "GATE",
      "COORD",
      "SPEC",
      "REVIEW",
      "OUT",
      "e-in1",
      "e-in2",
      "e-in3",
      "e-wf-lane",
      "e-coord-spec",
      "e-spec-rev",
      "e-rev-out",
    ],
  },
  {
    id: "PREVIEW",
    stage: "03 · Zero-Spend Dry Run",
    x: 632,
    y: 366,
    w: 230,
    h: 92,
    accent: "#a78bfa",
    border: "#8b5cf6",
    cardBg: "#181238",
    metaText: "#ddd6fe",
    title: "preview_agent_context",
    sub: "MCP Zero AI Spend",
    description:
      "Read-only MCP tool assembling the exact approved-fact context window for inspection without calling any paid model provider.",
    lineage: [
      "IN1",
      "IN3",
      "GATE",
      "PREVIEW",
      "AUDIT",
      "OUT",
      "e-in1",
      "e-in3",
      "e-prev-lane",
      "e-prev-aud",
      "e-aud-out",
    ],
  },
  {
    id: "AUDIT",
    stage: "05 · Immutable Telemetry",
    x: 1044,
    y: 366,
    w: 244,
    h: 92,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "Deliberations & Audit",
    sub: "Token Spend · >=10-Char",
    description:
      "Records every generateStage token count, deliberation verdict, and operator mutation reason (>=10 chars) in /admin/deliberations and /admin/audit.",
    lineage: [
      "IN1",
      "IN3",
      "GATE",
      "PREVIEW",
      "AUDIT",
      "OUT",
      "e-in1",
      "e-in3",
      "e-prev-lane",
      "e-prev-aud",
      "e-aud-out",
    ],
  },
  {
    id: "OUT",
    stage: "06 · Safe Non-Destructive Output",
    x: 1476,
    y: 214,
    w: 192,
    h: 112,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Private Draft State",
    sub: "Zero Auto-Publish",
    sub2: "expectedVersion Lock",
    description:
      "Persists reviewed campaign drafts privately with optimistic expectedVersion locks so humans always hold final publishing authority.",
    lineage: [
      "IN1",
      "IN2",
      "IN3",
      "GATE",
      "COORD",
      "SPEC",
      "REVIEW",
      "PREVIEW",
      "AUDIT",
      "OUT",
      "e-in1",
      "e-in2",
      "e-in3",
      "e-wf-lane",
      "e-coord-spec",
      "e-spec-rev",
      "e-rev-out",
      "e-prev-lane",
      "e-prev-aud",
      "e-aud-out",
    ],
  },
];

const GATE_NODE = {
  id: "GATE",
  stage: "02 · Fail-Closed Spend & Flag Gate",
  accent: "#a78bfa",
  border: "#8b5cf6",
  title: "Pricing & Flag Policy Gate",
  description:
    "Checks default-OFF BIZOVEYA_ENABLE_AGENT_RUNS, verifies an operator-reviewed pricing policy in /admin/spending, and wraps Vercel AI SDK v7 generateStage with restrictedFetch, 20s timeout, and maxRetries: 0.",
  lineage: [
    "IN1",
    "IN2",
    "IN3",
    "GATE",
    "COORD",
    "SPEC",
    "REVIEW",
    "PREVIEW",
    "AUDIT",
    "OUT",
    "e-in1",
    "e-in2",
    "e-in3",
    "e-wf-lane",
    "e-coord-spec",
    "e-spec-rev",
    "e-rev-out",
    "e-prev-lane",
    "e-prev-aud",
    "e-aud-out",
  ],
};

const EDGES = [
  {
    id: "e-in1",
    d: "M 226 145 C 266 145, 276 238, 314 252",
    accent: "#10b981",
    endX: 314,
    endY: 252,
  },
  {
    id: "e-in2",
    d: "M 226 268 L 306 268",
    accent: "#10b981",
    endX: 306,
    endY: 268,
  },
  {
    id: "e-in3",
    d: "M 226 391 C 266 391, 276 298, 314 284",
    accent: "#10b981",
    endX: 314,
    endY: 284,
  },
  {
    id: "e-wf-lane",
    d: "M 476 248 C 534 232, 558 148, 626 148",
    accent: "#38bdf8",
    endX: 626,
    endY: 148,
    pillX: 548,
    pillY: 162,
    pillW: 142,
    label: "3-Role AI SDK v7",
  },
  {
    id: "e-coord-spec",
    d: "M 828 148 L 900 148",
    accent: "#38bdf8",
    endX: 900,
    endY: 148,
  },
  {
    id: "e-spec-rev",
    d: "M 1102 148 L 1174 148",
    accent: "#f59e0b",
    endX: 1174,
    endY: 148,
  },
  {
    id: "e-rev-out",
    d: "M 1376 148 C 1424 148, 1434 250, 1470 250",
    accent: "#fb7185",
    endX: 1470,
    endY: 250,
  },
  {
    id: "e-prev-lane",
    d: "M 476 288 C 534 304, 558 412, 626 412",
    accent: "#a78bfa",
    endX: 626,
    endY: 412,
    pillX: 548,
    pillY: 396,
    pillW: 146,
    label: "Dry Run & Audit",
  },
  {
    id: "e-prev-aud",
    d: "M 862 412 L 1038 412",
    accent: "#a78bfa",
    endX: 1038,
    endY: 412,
    pillX: 950,
    pillY: 412,
    pillW: 138,
    label: "Zod 4 Telemetry",
  },
  {
    id: "e-aud-out",
    d: "M 1288 412 C 1390 412, 1424 290, 1470 290",
    accent: "#38bdf8",
    endX: 1470,
    endY: 290,
  },
];

export default function BizoveyaWorkforcePipelineDiagram({ copySource }) {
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
    if (hovered?.lineage?.includes(edgeId)) return true;
    if (selection?.lineage?.includes(edgeId)) return true;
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
      <span>Pipeline lane spotlight active — click again or press canvas to reset</span>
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
      title="3-Role AI Workforce & Spend-Control Pipeline"
      subtitle="Interactive Horizontal Flow"
      viewBoxWidth={1730}
      viewBoxHeight={600}
      minHeight={440}
      maxHeight={560}
      copySource={copySource}
      copyLabel="Mermaid"
      overlay={tooltipOverlay}
      onBackgroundClick={handleBackgroundClick}
      caption="Click any role or governance gate to trace how approved site facts pass through the reviewed pricing gate, 3-role Zod 4 workforce, zero-spend MCP preview, and immutable audit trail into private drafts."
    >
      {/* Intentionally omit JSX viewBox prop so VectorDiagramCanvas owns pan/zoom imperatively */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Interactive Horizontal Pipeline of Bizoveya v1.26 showing the fail-closed Pricing and Flag Policy Gate feeding the 3-role Zod 4 AI Workforce and Zero-Spend Preview Audit lane into Private Draft State"
        style={{
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <defs>
          <filter id="bz-wf-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Stage Column Header Capsules (14.5px bold #f8fafc inside 34px-tall rx=17 ry=17 badges) */}
        {STAGE_HEADERS.map((st) => (
          <g key={st.label}>
            <rect
              x={st.x - st.w / 2}
              y={26}
              width={st.w}
              height={34}
              rx="17"
              ry="17"
              fill="rgba(12, 22, 45, 0.92)"
              stroke={st.accent}
              strokeOpacity="0.65"
              strokeWidth="1.35"
            />
            <text
              x={st.x}
              y={48}
              textAnchor="middle"
              fill="#f8fafc"
              fontSize="14.5"
              fontWeight="700"
              letterSpacing="0.03em"
            >
              {st.label}
            </text>
          </g>
        ))}

        {/* 1. ANIMATED PIPELINE EDGES */}
        {EDGES.map((edge) => {
          const lit = isHighlighted(edge.id);
          const boosted = isEdgeBoosted(edge.id);
          const dimmed = Boolean(selection) && !lit;

          return (
            <g key={edge.id} className={dimmed ? "pm-node--dimmed" : ""}>
              {!dimmed && (
                <path
                  d={edge.d}
                  fill="none"
                  stroke={edge.accent}
                  strokeWidth={boosted ? 6.5 : 4.5}
                  strokeOpacity={boosted ? 0.4 : 0.2}
                  filter="url(#bz-wf-soft-glow)"
                  className="pm-curve"
                />
              )}

              <path
                d={edge.d}
                fill="none"
                stroke={edge.accent}
                strokeWidth={boosted ? 3.2 : 2.5}
                strokeOpacity={dimmed ? 0.14 : boosted ? 1 : 0.85}
                className="pm-curve"
              />

              {!dimmed && (
                <path
                  d={edge.d}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth={boosted ? 2.4 : 1.9}
                  strokeOpacity={boosted ? 0.98 : 0.84}
                  strokeDasharray="9 13"
                  strokeLinecap="round"
                  className={boosted ? "pm-flow-line pm-flow-line--turbo" : "pm-flow-line"}
                />
              )}

              <polygon
                points={`${edge.endX - 6},${edge.endY - 5} ${edge.endX - 6},${edge.endY + 5} ${edge.endX + 4},${edge.endY}`}
                fill={edge.accent}
                opacity={dimmed ? 0.2 : 1}
              />

              {edge.label && (
                <g>
                  <rect
                    x={edge.pillX - edge.pillW / 2}
                    y={edge.pillY - 14}
                    width={edge.pillW}
                    height={28}
                    rx="14"
                    ry="14"
                    fill="#070e20"
                    stroke={edge.accent}
                    strokeWidth={boosted ? 1.8 : 1.3}
                    strokeOpacity={boosted ? 0.98 : 0.78}
                  />
                  <text
                    x={edge.pillX}
                    y={edge.pillY + 4}
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    {edge.label}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* 2. CENTRAL DIAMOND POLICY GATE (cx=392, cy=268) */}
        {(() => {
          const lit = isHighlighted(GATE_NODE.id);
          const dimmed = Boolean(selection) && !lit;
          const isSpotlight = selection?.id === GATE_NODE.id;
          const isHovered = hovered?.id === GATE_NODE.id;
          const boosted = isSpotlight || isHovered || (Boolean(selection) && lit);

          const pts = "392,182 478,268 392,354 306,268";
          const outerPts = "392,176 484,268 392,360 300,268";

          return (
            <g
              data-node-interactive="true"
              role="button"
              tabIndex={0}
              aria-label="Pricing and Flag Policy Gate — click to trace both lanes"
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
                  badge: GATE_NODE.stage,
                  accent: GATE_NODE.accent,
                  title: GATE_NODE.title,
                  description: GATE_NODE.description,
                  hint: isSpotlight
                    ? "Click again to show full pipeline"
                    : "Click to highlight all governed execution paths",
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
                  filter="url(#bz-wf-soft-glow)"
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
                x={344}
                y={212}
                width={96}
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
                FAIL-CLOSED
              </text>

              <text
                x={392}
                y={258}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="15"
                fontWeight="800"
                letterSpacing="-0.01em"
              >
                Pricing &amp; Flag
              </text>
              <text
                x={392}
                y={279}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="15"
                fontWeight="800"
                letterSpacing="-0.01em"
              >
                Policy Gate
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
                20s · 0 Retries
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
                  filter="url(#bz-wf-soft-glow)"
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
