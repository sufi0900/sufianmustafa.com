"use client";

import React, { useState, useCallback } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Diagram #3: Horizontal Website-Aware RAG Content & Brand Visual Pipeline (viewBox 1730 x 600)
 * - 14.5px bold #f8fafc stage column headers inside 34px-tall bordered true-capsule badges (rx=17 ry=17).
 * - Parallel Editorial Lane (Authority Draft -> Live SERP Score -> 1-Click NLP Fix)
 *   and Visual Lane (Infographic Studio V5 with auto-fetched brand logo) converging into Multi-Channel Publish.
 * - 142px bottom clearance above the 3x3 cross pan/zoom cluster.
 */

const STAGE_HEADERS = [
  { x: 133, w: 184, label: "01 · SITE INGEST", accent: "#10b981" },
  { x: 392, w: 196, label: "02 · RAG & INTENT", accent: "#a78bfa" },
  { x: 858, w: 242, label: "03 · DRAFT / VISUALS", accent: "#f59e0b" },
  { x: 1099, w: 184, label: "04 · SERP AUDIT", accent: "#38bdf8" },
  { x: 1337, w: 192, label: "05 · 1-CLICK FIX", accent: "#fb7185" },
  { x: 1588, w: 176, label: "06 · PUBLISH", accent: "#10b981" },
];

const NODES = [
  {
    id: "IN1",
    stage: "01 · Domain Ingestion",
    x: 40,
    y: 106,
    w: 186,
    h: 78,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "XML Sitemap Crawl",
    sub: "171–413+ Live URLs",
    description:
      "Connects a domain once to crawl its live XML sitemap and index page titles, slugs, and metadata into Supabase pgvector.",
    lineage: [
      "IN1",
      "GATE",
      "DRAFT",
      "SERP",
      "FIX",
      "VIS",
      "OUT",
      "e-in1",
      "e-editorial",
      "e-visual",
      "e-draft-serp",
      "e-serp-fix",
      "e-fix-out",
      "e-vis-out",
    ],
  },
  {
    id: "IN2",
    stage: "01 · Brand Calibration",
    x: 40,
    y: 229,
    w: 186,
    h: 78,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Brand Profile Sync",
    sub: "Tone & Site Logo",
    description:
      "Auto-fetches the domain's real brand logo, color tokens, and voice guidelines so every draft and visual matches the publisher.",
    lineage: [
      "IN2",
      "GATE",
      "DRAFT",
      "SERP",
      "FIX",
      "VIS",
      "OUT",
      "e-in2",
      "e-editorial",
      "e-visual",
      "e-draft-serp",
      "e-serp-fix",
      "e-fix-out",
      "e-vis-out",
    ],
  },
  {
    id: "IN3",
    stage: "01 · Search Intent",
    x: 40,
    y: 352,
    w: 186,
    h: 78,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Topic & Keyword",
    sub: "Google + AEO Intent",
    description:
      "Captures target keyword, pillar-cluster parent, and question-led answer-engine intent for Google, ChatGPT, Perplexity, and Claude.",
    lineage: [
      "IN3",
      "GATE",
      "DRAFT",
      "SERP",
      "FIX",
      "VIS",
      "OUT",
      "e-in3",
      "e-editorial",
      "e-visual",
      "e-draft-serp",
      "e-serp-fix",
      "e-fix-out",
      "e-vis-out",
    ],
  },
  {
    id: "DRAFT",
    stage: "03 · Editorial Generation",
    x: 760,
    y: 102,
    w: 196,
    h: 92,
    accent: "#f59e0b",
    border: "#f59e0b",
    cardBg: "#241908",
    metaText: "#fde68a",
    title: "Authority Draft",
    sub: "Durable Object Run",
    description:
      "Multi-pass long-form drafting (e.g., 4,000+ words) coordinated by Cloudflare Durable Objects with real pgvector internal links injected inline.",
    lineage: [
      "IN1",
      "IN2",
      "IN3",
      "GATE",
      "DRAFT",
      "SERP",
      "FIX",
      "OUT",
      "e-in1",
      "e-in2",
      "e-in3",
      "e-editorial",
      "e-draft-serp",
      "e-serp-fix",
      "e-fix-out",
    ],
  },
  {
    id: "SERP",
    stage: "04 · Live Search Benchmark",
    x: 1002,
    y: 102,
    w: 194,
    h: 92,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "Live SERP Score",
    sub: "NLP Term Benchmark",
    description:
      "Scores the draft live against top Google competitors (e.g., 82/100) across heading depth, semantic NLP coverage, and answer structure.",
    lineage: [
      "IN1",
      "IN2",
      "IN3",
      "GATE",
      "DRAFT",
      "SERP",
      "FIX",
      "OUT",
      "e-in1",
      "e-in2",
      "e-in3",
      "e-editorial",
      "e-draft-serp",
      "e-serp-fix",
      "e-fix-out",
    ],
  },
  {
    id: "FIX",
    stage: "05 · Grounded Refinement",
    x: 1242,
    y: 102,
    w: 190,
    h: 92,
    accent: "#fb7185",
    border: "#f43f5e",
    cardBg: "#280f1a",
    metaText: "#fecdd3",
    title: "1-Click NLP Fix",
    sub: "Real Links + CTAs",
    description:
      "Applies targeted 1-click NLP gap patches, verifies zero 404 internal links against the synced sitemap, and places contextual CTAs.",
    lineage: [
      "IN1",
      "IN2",
      "IN3",
      "GATE",
      "DRAFT",
      "SERP",
      "FIX",
      "OUT",
      "e-in1",
      "e-in2",
      "e-in3",
      "e-editorial",
      "e-draft-serp",
      "e-serp-fix",
      "e-fix-out",
    ],
  },
  {
    id: "VIS",
    stage: "03 · Parallel Brand Visuals",
    x: 880,
    y: 366,
    w: 248,
    h: 92,
    accent: "#a78bfa",
    border: "#8b5cf6",
    cardBg: "#181238",
    metaText: "#ddd6fe",
    title: "Infographic Studio V5",
    sub: "Auto-Logo 1200×630 Art",
    description:
      "Runs in parallel to generate branded 1200×630 featured headers and editorial section infographics carrying the fetched site logo.",
    lineage: [
      "IN1",
      "IN2",
      "IN3",
      "GATE",
      "VIS",
      "OUT",
      "e-in1",
      "e-in2",
      "e-in3",
      "e-visual",
      "e-vis-out",
    ],
  },
  {
    id: "OUT",
    stage: "06 · Multi-Channel Distribution",
    x: 1492,
    y: 204,
    w: 198,
    h: 128,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Multi-Channel Pack",
    sub: "WordPress 1-Click",
    sub2: "10+ Social & Email",
    description:
      "Publishes the finished article and branded visuals straight to WordPress while generating 10+ social and email newsletter distributions.",
    lineage: [
      "IN1",
      "IN2",
      "IN3",
      "GATE",
      "DRAFT",
      "SERP",
      "FIX",
      "VIS",
      "OUT",
      "e-in1",
      "e-in2",
      "e-in3",
      "e-editorial",
      "e-visual",
      "e-draft-serp",
      "e-serp-fix",
      "e-fix-out",
      "e-vis-out",
    ],
  },
];

const GATE_NODE = {
  id: "GATE",
  accent: "#a78bfa",
  border: "#8b5cf6",
  description:
    "Matches the target topic against Supabase pgvector sitemap embeddings and the practitioner SEO knowledge base, dispatching parallel Editorial and Brand Visual lanes.",
  lineage: [
    "IN1",
    "IN2",
    "IN3",
    "GATE",
    "DRAFT",
    "SERP",
    "FIX",
    "VIS",
    "OUT",
    "e-in1",
    "e-in2",
    "e-in3",
    "e-editorial",
    "e-visual",
    "e-draft-serp",
    "e-serp-fix",
    "e-fix-out",
    "e-vis-out",
  ],
};

const EDGES = [
  {
    id: "e-in1",
    d: "M 226 145 C 264 145, 264 246, 300 246",
    arrowX: 296,
    arrowY: 246,
    accent: "#10b981",
  },
  {
    id: "e-in2",
    d: "M 226 268 L 300 268",
    arrowX: 296,
    arrowY: 268,
    accent: "#10b981",
  },
  {
    id: "e-in3",
    d: "M 226 391 C 264 391, 264 290, 300 290",
    arrowX: 296,
    arrowY: 290,
    accent: "#10b981",
  },
  {
    id: "e-editorial",
    d: "M 482 246 C 546 246, 546 148, 756 148",
    arrowX: 752,
    arrowY: 148,
    accent: "#f59e0b",
    label: "RAG Links + Outline",
    pillX: 620,
    pillY: 148,
    pillW: 168,
  },
  {
    id: "e-visual",
    d: "M 482 290 C 562 290, 562 412, 876 412",
    arrowX: 872,
    arrowY: 412,
    accent: "#a78bfa",
    dashed: true,
    label: "Parallel Brand Art",
    pillX: 668,
    pillY: 412,
    pillW: 160,
  },
  {
    id: "e-draft-serp",
    d: "M 956 148 L 998 148",
    arrowX: 994,
    arrowY: 148,
    accent: "#38bdf8",
  },
  {
    id: "e-serp-fix",
    d: "M 1196 148 L 1238 148",
    arrowX: 1234,
    arrowY: 148,
    accent: "#fb7185",
  },
  {
    id: "e-fix-out",
    d: "M 1432 148 C 1466 148, 1466 246, 1488 246",
    arrowX: 1484,
    arrowY: 246,
    accent: "#10b981",
  },
  {
    id: "e-vis-out",
    d: "M 1128 412 C 1368 412, 1448 292, 1488 292",
    arrowX: 1484,
    arrowY: 292,
    accent: "#a78bfa",
    dashed: true,
  },
];

export default function ContentStudioPipelineDiagram({ copySource }) {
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
      title="Studio Pipeline — Website-Aware Sitemap RAG & Brand Visual Engine"
      subtitle="Interactive Vector Pipeline"
      viewBoxWidth={1730}
      viewBoxHeight={600}
      minHeight={420}
      maxHeight={560}
      copySource={copySource}
      copyLabel="Mermaid"
      overlay={tooltipOverlay}
      onBackgroundClick={handleBackgroundClick}
      caption="Connect a website once: XML sitemap ingestion, brand logo calibration, and search intent converge inside the pgvector RAG core, dispatching parallel Editorial (SERP + 1-Click NLP Fix) and Infographic Studio V5 lanes into WordPress and 10+ social channels."
    >
      {/* Intentionally omit JSX `viewBox` prop so VectorDiagramCanvas owns pan/zoom imperatively */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Horizontal pipeline showing XML sitemap crawl, brand profile sync, pgvector RAG core, parallel authority drafting with live SERP scoring and Infographic Studio V5, and multi-channel publishing"
        style={{
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <defs>
          <filter id="dwa-tp-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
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
                  filter="url(#dwa-tp-soft-glow)"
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

        {/* 2. PGVECTOR RAG CORE HEXAGONAL HUB */}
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
              aria-label="pgvector RAG Core — click to highlight all pipeline lanes"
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
                  badge: "02 · Semantic Retrieval Hub",
                  accent: GATE_NODE.accent,
                  title: "pgvector RAG Core",
                  description: GATE_NODE.description,
                  hint: isSpotlight
                    ? "Click again to reset highlight"
                    : "Click to highlight both Editorial and Visual lanes",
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
                  filter="url(#dwa-tp-soft-glow)"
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
                x={350}
                y={212}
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
                y={225.5}
                textAnchor="middle"
                fill="#c4b5fd"
                fontSize="9.5"
                fontWeight="800"
                letterSpacing="0.06em"
              >
                RAG CORE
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
                pgvector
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
                Site Context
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
                URLs · Brand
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
                  filter="url(#dwa-tp-soft-glow)"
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
