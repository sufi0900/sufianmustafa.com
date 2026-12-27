"use client";

import React, { useState, useMemo } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Interactive Vector System Diagram (Diagram #4) for LIONXE™ Quality Framework.
 * Models the Next.js 14.1.4 + Sanity CMS 3 + Upstash Redis + TanStack Query/IndexedDB +
 * Puppeteer PDF Prototype Runtime, Multi-Tier Caching & Publishing State Machine.
 * Strict half-height capsules (rx={h/2}), omitted inner SVG viewBox, >= 48px container headers,
 * >= 96px inter-tier gaps with transition pills, and >= 116px bottom clearance.
 */

const PHASES = [
  {
    id: "phase1",
    x: 40,
    y: 28,
    w: 1480,
    h: 196,
    color: "#38bdf8",
    eyebrow: "PHASE 01 · CONTENT AUTHORING, EDGE CACHE & WEBHOOK INVALIDATION",
    subtitle: "Sanity CMS 3 Schemas → Upstash Redis Server Cache → Webhook Purge & Freshness Polling",
  },
  {
    id: "phase2",
    x: 40,
    y: 320,
    w: 1480,
    h: 208,
    color: "#a855f7",
    eyebrow: "PHASE 02 · NEXT.JS 14 APP ROUTER, OFFLINE SYNC & 33 DIAGNOSTIC VISUALS",
    subtitle: "Hydrated 4-Gate Rubric UI, TanStack React Query + IndexedDB Persistence & Interactive Audit Dossiers",
  },
  {
    id: "phase3",
    x: 40,
    y: 624,
    w: 1480,
    h: 200,
    color: "#10b981",
    eyebrow: "PHASE 03 · HEADLESS PDF EXPORT, DYNAMIC OG & AI-READY DISCOVERY SURFACES",
    subtitle: "Server-Side Chromium Rendering, Social Previews, Markdown Audit Twins & Machine-Readable Doctrine",
  },
];

const NODES = [
  // Phase 1 (y=104..200, h=96)
  {
    id: "rt_sanity",
    phase: "phase1",
    x: 72,
    y: 104,
    w: 328,
    h: 96,
    color: "#38bdf8",
    badge: "CMS SOURCE",
    title: "Sanity CMS 3 Studio",
    meta: "schema.ts · blogs.ts · complextable.ts",
    desc: "Structured Sanity 3 document schemas storing LIONXE™ doctrine articles, portable comparison tables, SEO metadata, and audit narratives.",
  },
  {
    id: "rt_redis",
    phase: "phase1",
    x: 432,
    y: 104,
    w: 328,
    h: 96,
    color: "#38bdf8",
    badge: "SERVER CACHE",
    title: "Upstash Redis Layer",
    meta: "/api/unified-cache · /api/sanity-cache",
    desc: "Low-latency serverless Redis tier absorbing repeated GROQ queries and serving pre-serialized payloads to Next.js routes.",
  },
  {
    id: "rt_webhook",
    phase: "phase1",
    x: 792,
    y: 104,
    w: 328,
    h: 96,
    color: "#f59e0b",
    badge: "INVALIDATION",
    title: "Webhook Cache Purge",
    meta: "/api/sanity-update-webhook",
    desc: "Sanity publish webhook triggers deterministic Redis key invalidation and stamps a fresh content revision version on edit.",
  },
  {
    id: "rt_updates",
    phase: "phase1",
    x: 1152,
    y: 104,
    w: 328,
    h: 96,
    color: "#f59e0b",
    badge: "FRESHNESS POLL",
    title: "Update & Cache Probe",
    meta: "/api/check-updates · /api/cache",
    desc: "Lightweight client freshness endpoint allowing hydrated browsers to detect stale IndexedDB snapshots and selectively revalidate.",
  },

  // Phase 2 (y=396..502, h=106)
  {
    id: "rt_app",
    phase: "phase2",
    x: 72,
    y: 396,
    w: 328,
    h: 106,
    color: "#a855f7",
    badge: "APP ROUTER",
    title: "Next.js 14.1.4 + React 18",
    meta: "4 Pillar Routes · RubricPageClient.tsx",
    desc: "Server & client route tree exposing /rubric, /scorecard-system, /review-standards, and dedicated routes for Gates L, IO, N, and XE.",
  },
  {
    id: "rt_idb",
    phase: "phase2",
    x: 432,
    y: 396,
    w: 328,
    h: 106,
    color: "#a855f7",
    badge: "OFFLINE PERSISTENCE",
    title: "React Query + IndexedDB",
    meta: "React_Query_Caching · ServiceWorker",
    desc: "TanStack Query hydrated against browser IndexedDB with OfflineIndicator and ServiceWorkerRegistration for resilient repeat visits.",
  },
  {
    id: "rt_visuals",
    phase: "phase2",
    x: 792,
    y: 396,
    w: 328,
    h: 106,
    color: "#38bdf8",
    badge: "REPORT ENGINE",
    title: "33 Custom Visual Kit",
    meta: "LionxeScorecard · GateDiagram · Charts",
    desc: "Modular components/report/ library rendering interactive Recharts trajectories, multiplication chains, trust-gap infographics, and scorecards.",
  },
  {
    id: "rt_audit",
    phase: "phase2",
    x: 1152,
    y: 396,
    w: 328,
    h: 106,
    color: "#38bdf8",
    badge: "FIELD PROTOTYPE",
    title: "Interactive Audit Dossier",
    meta: "BrooklynAuditClient · 60/400 Proof",
    desc: "Public prototype assessment demonstrating reproducible 4-gate scoring (60/400) while crediting PageSpeed 91/89 under Domain Purity.",
  },

  // Phase 3 (y=700..798, h=98)
  {
    id: "rt_pdf",
    phase: "phase3",
    x: 72,
    y: 700,
    w: 328,
    h: 98,
    color: "#10b981",
    badge: "HEADLESS PRINT",
    title: "Puppeteer PDF Exporter",
    meta: "/api/export-pdf · lib/chrome-path.ts",
    desc: "On-demand printable dossier generator resolving cross-environment Chromium binaries via lib/chrome-path.ts and DownloadPdfButton.tsx.",
  },
  {
    id: "rt_og",
    phase: "phase3",
    x: 432,
    y: 700,
    w: 328,
    h: 98,
    color: "#10b981",
    badge: "SOCIAL CARDS",
    title: "Dynamic Open Graph",
    meta: "/api/og · lib/pillarSEO.ts",
    desc: "Programmatic social preview cards paired with structured pillar SEO metadata for every gate, rubric criterion, and published audit.",
  },
  {
    id: "rt_md",
    phase: "phase3",
    x: 792,
    y: 700,
    w: 328,
    h: 98,
    color: "#10b981",
    badge: "AI & LLMS",
    title: "Markdown & llms.txt",
    meta: "/llms.txt · /audits/[slug].md",
    desc: "Machine-readable framework doctrine and clean Markdown audit twins designed for reliable citation by AI crawlers and research agents.",
  },
  {
    id: "rt_sitemap",
    phase: "phase3",
    x: 1152,
    y: 700,
    w: 328,
    h: 98,
    color: "#10b981",
    badge: "CRAWL DISCOVERY",
    title: "Sitemaps & Comments",
    meta: "/sitemap.js · /image-sitemap.xml",
    desc: "Automated XML sitemap, dedicated image-sitemap.xml, and /api/comments route supporting structured indexation and review feedback.",
  },
];

const EDGES = [
  // Intra-phase 1
  { id: "e_s_r", from: "rt_sanity", to: "rt_redis", color: "#38bdf8", type: "h" },
  { id: "e_r_w", from: "rt_redis", to: "rt_webhook", color: "#f59e0b", type: "h" },
  { id: "e_w_u", from: "rt_webhook", to: "rt_updates", color: "#f59e0b", type: "h" },

  // Phase 1 -> Phase 2
  { id: "e_s_app", from: "rt_sanity", to: "rt_app", color: "#38bdf8", type: "v" },
  { id: "e_r_idb", from: "rt_redis", to: "rt_idb", color: "#a855f7", type: "v" },
  { id: "e_u_idb", from: "rt_updates", to: "rt_idb", color: "#f59e0b", type: "curve" },
  { id: "e_r_vis", from: "rt_redis", to: "rt_visuals", color: "#38bdf8", type: "curve" },

  // Intra-phase 2
  { id: "e_app_idb", from: "rt_app", to: "rt_idb", color: "#a855f7", type: "h" },
  { id: "e_idb_vis", from: "rt_idb", to: "rt_visuals", color: "#38bdf8", type: "h" },
  { id: "e_vis_aud", from: "rt_visuals", to: "rt_audit", color: "#38bdf8", type: "h" },

  // Phase 2 -> Phase 3
  { id: "e_app_pdf", from: "rt_app", to: "rt_pdf", color: "#10b981", type: "v" },
  { id: "e_app_og", from: "rt_app", to: "rt_og", color: "#10b981", type: "curve" },
  { id: "e_vis_pdf", from: "rt_visuals", to: "rt_pdf", color: "#10b981", type: "curve" },
  { id: "e_aud_md", from: "rt_audit", to: "rt_md", color: "#10b981", type: "curve" },
  { id: "e_aud_sm", from: "rt_audit", to: "rt_sitemap", color: "#10b981", type: "v" },
];

const TRANSITION_PILLS = [
  {
    id: "pill_1",
    x: 236,
    y: 272,
    w: 224,
    h: 28,
    color: "#38bdf8",
    text: "SSR / GROQ Payload Fetch",
  },
  {
    id: "pill_2",
    x: 596,
    y: 272,
    w: 236,
    h: 28,
    color: "#a855f7",
    text: "Redis → IndexedDB Hydration",
  },
  {
    id: "pill_3",
    x: 1096,
    y: 272,
    w: 268,
    h: 28,
    color: "#f59e0b",
    text: "Stale-While-Revalidate Sync",
  },
  {
    id: "pill_4",
    x: 236,
    y: 576,
    w: 236,
    h: 28,
    color: "#10b981",
    text: "Headless Chromium Snapshot",
  },
  {
    id: "pill_5",
    x: 684,
    y: 576,
    w: 232,
    h: 28,
    color: "#10b981",
    text: "Structured Metadata & OG",
  },
  {
    id: "pill_6",
    x: 1170,
    y: 576,
    w: 256,
    h: 28,
    color: "#10b981",
    text: "Markdown Twins & XML Crawl",
  },
];

function buildEdgePath(edge, nodeMap) {
  const src = nodeMap[edge.from];
  const dst = nodeMap[edge.to];
  if (!src || !dst) return "";

  if (edge.type === "h") {
    const x1 = src.x + src.w;
    const y1 = src.y + src.h / 2;
    const x2 = dst.x;
    const y2 = dst.y + dst.h / 2;
    return `M ${x1} ${y1} L ${x2} ${y2}`;
  }

  const x1 = src.x + src.w / 2;
  const y1 = src.y + src.h;
  const x2 = dst.x + dst.w / 2;
  const y2 = dst.y;
  const midY = (y1 + y2) / 2;

  if (edge.type === "v") {
    return `M ${x1} ${y1} L ${x2} ${y2}`;
  }

  return `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
}

export default function LionxePrototypeRuntimeDiagram({ copySource, mermaidSource }) {
  const [hoveredId, setHoveredId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  const nodeMap = useMemo(() => {
    const m = {};
    NODES.forEach((n) => {
      m[n.id] = n;
    });
    return m;
  }, []);

  const activeId = selectedId || hoveredId;

  const connectedSet = useMemo(() => {
    if (!activeId) return null;
    const set = new Set([activeId]);
    // Upstream + downstream BFS so clicking any runtime node spotlights its full lineage
    const queue = [activeId];
    while (queue.length > 0) {
      const curr = queue.shift();
      EDGES.forEach((e) => {
        if (e.from === curr && !set.has(e.to)) {
          set.add(e.to);
          queue.push(e.to);
        }
        if (e.to === curr && !set.has(e.from)) {
          set.add(e.from);
          queue.push(e.from);
        }
      });
    }
    return set;
  }, [activeId]);

  const activeNode = activeId ? nodeMap[activeId] : null;

  return (
    <VectorDiagramCanvas
      title="LIONXE™ Prototype Runtime, Multi-Tier Caching & Export State Machine"
      subtitle="Sanity CMS 3 → Upstash Redis → Next.js 14 + IndexedDB Offline Sync → Puppeteer PDF, OG & llms.txt"
      viewBoxWidth={1560}
      viewBoxHeight={940}
      copySource={copySource || mermaidSource}
      onResetSelection={() => setSelectedId(null)}
      overlay={
        activeNode ? (
          <div className="pm-tooltip" role="status" aria-live="polite">
            <div className="pm-tooltip-top">
              <span className="pm-tooltip-dot" style={{ background: activeNode.color }} />
              <span className="pm-tooltip-branch">{activeNode.badge}</span>
              <span className="pm-tooltip-tag">Click to spotlight lineage</span>
            </div>
            <div className="pm-tooltip-title">{activeNode.title}</div>
            <div className="pm-tooltip-sub" style={{ marginBottom: 6 }}>{activeNode.meta}</div>
            <p className="pm-tooltip-desc">{activeNode.desc}</p>
          </div>
        ) : null
      }
    >
      <svg
        width="100%"
        height="100%"
        role="img"
        aria-label="LIONXE Prototype Runtime, Multi-Tier Caching, and Export State Machine Diagram"
        onClick={() => setSelectedId(null)}
        style={{ display: "block", userSelect: "none" }}
      >
        <defs>
          <pattern id="lx-pr-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="rgba(148,163,184,0.06)"
              strokeWidth="1"
            />
          </pattern>

          <filter id="lx-pr-glow-blue" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="lx-pr-glow-purple" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="lx-pr-glow-emerald" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <marker
            id="lx-pr-arrow-blue"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38bdf8" />
          </marker>
          <marker
            id="lx-pr-arrow-purple"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#a855f7" />
          </marker>
          <marker
            id="lx-pr-arrow-emerald"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#10b981" />
          </marker>
          <marker
            id="lx-pr-arrow-amber"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#f59e0b" />
          </marker>
        </defs>

        {/* Background Grid */}
        <rect x="0" y="0" width="1560" height="940" fill="#070b14" />
        <rect x="0" y="0" width="1560" height="940" fill="url(#lx-pr-grid)" />

        {/* Phase Containers with Dedicated 48px Header Bands */}
        {PHASES.map((phase) => (
          <g key={phase.id}>
            <rect
              x={phase.x}
              y={phase.y}
              width={phase.w}
              height={phase.h}
              rx="18"
              ry="18"
              fill="rgba(15, 23, 42, 0.56)"
              stroke={phase.color}
              strokeOpacity="0.34"
              strokeWidth="1.4"
            />
            {/* 48px Header Band Fill */}
            <path
              d={`M ${phase.x + 18} ${phase.y} H ${phase.x + phase.w - 18} Q ${
                phase.x + phase.w
              } ${phase.y} ${phase.x + phase.w} ${phase.y + 18} V ${phase.y + 48} H ${
                phase.x
              } V ${phase.y + 18} Q ${phase.x} ${phase.y} ${phase.x + 18} ${phase.y} Z`}
              fill={phase.color}
              fillOpacity="0.09"
            />
            <line
              x1={phase.x}
              y1={phase.y + 48}
              x2={phase.x + phase.w}
              y2={phase.y + 48}
              stroke={phase.color}
              strokeOpacity="0.28"
              strokeWidth="1"
            />
            <circle cx={phase.x + 22} cy={phase.y + 24} r="5" fill={phase.color} />
            <text
              x={phase.x + 36}
              y={phase.y + 28}
              fill="#f8fafc"
              fontSize="12.5"
              fontWeight="800"
              letterSpacing="0.09em"
            >
              {phase.eyebrow}
            </text>
            <text
              x={phase.x + phase.w - 22}
              y={phase.y + 28}
              textAnchor="end"
              fill="#94a3b8"
              fontSize="11.5"
              fontWeight="500"
            >
              {phase.subtitle}
            </text>
          </g>
        ))}

        {/* Edges + Live Animated White Signal Dashes */}
        {EDGES.map((edge) => {
          const d = buildEdgePath(edge, nodeMap);
          const isHighlighted =
            !connectedSet || (connectedSet.has(edge.from) && connectedSet.has(edge.to));
          const markerId =
            edge.color === "#a855f7"
              ? "url(#lx-pr-arrow-purple)"
              : edge.color === "#10b981"
              ? "url(#lx-pr-arrow-emerald)"
              : edge.color === "#f59e0b"
              ? "url(#lx-pr-arrow-amber)"
              : "url(#lx-pr-arrow-blue)";

          return (
            <g key={edge.id} style={{ transition: "opacity 220ms ease" }} opacity={isHighlighted ? 1 : 0.14}>
              <path
                d={d}
                fill="none"
                stroke={edge.color}
                strokeWidth={activeId && isHighlighted ? 2.4 : 1.8}
                strokeOpacity={activeId && isHighlighted ? 0.92 : 0.52}
                markerEnd={markerId}
              />
              <path
                d={d}
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeOpacity={activeId && isHighlighted ? 0.95 : 0.72}
                strokeDasharray="6 18"
                strokeLinecap="round"
                className="arch-signal-flow"
              />
            </g>
          );
        })}

        {/* Inter-Tier Transition Pills (Exact half-height capsules: h=28 -> rx=14 ry=14) */}
        {TRANSITION_PILLS.map((pill) => (
          <g key={pill.id} pointerEvents="none">
            <rect
              x={pill.x - pill.w / 2}
              y={pill.y - pill.h / 2}
              width={pill.w}
              height={pill.h}
              rx={pill.h / 2}
              ry={pill.h / 2}
              fill="#0b1222"
              stroke={pill.color}
              strokeOpacity="0.65"
              strokeWidth="1.2"
            />
            <text
              x={pill.x}
              y={pill.y + 4}
              textAnchor="middle"
              fill="#e2e8f0"
              fontSize="11.2"
              fontWeight="700"
              letterSpacing="0.03em"
            >
              {pill.text}
            </text>
          </g>
        ))}

        {/* Interactive Runtime Nodes */}
        {NODES.map((node) => {
          const isSelected = selectedId === node.id;
          const isHovered = hoveredId === node.id;
          const isHighlighted = !connectedSet || connectedSet.has(node.id);
          const badgeH = 22;
          const badgeW = Math.max(96, node.badge.length * 7.2 + 22);

          return (
            <g
              key={node.id}
              data-node-interactive="true"
              role="button"
              tabIndex={0}
              aria-label={`${node.title}: ${node.meta}`}
              style={{ cursor: "pointer", transition: "opacity 220ms ease" }}
              opacity={isHighlighted ? 1 : 0.22}
              onMouseEnter={() => setHoveredId(node.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedId((prev) => (prev === node.id ? null : node.id));
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedId((prev) => (prev === node.id ? null : node.id));
                }
              }}
            >
              {(isSelected || isHovered) && (
                <rect
                  x={node.x - 4}
                  y={node.y - 4}
                  width={node.w + 8}
                  height={node.h + 8}
                  rx="16"
                  ry="16"
                  fill="none"
                  stroke={node.color}
                  strokeWidth="2"
                  strokeOpacity="0.7"
                  filter={
                    node.color === "#a855f7"
                      ? "url(#lx-pr-glow-purple)"
                      : node.color === "#10b981"
                      ? "url(#lx-pr-glow-emerald)"
                      : "url(#lx-pr-glow-blue)"
                  }
                />
              )}

              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="13"
                ry="13"
                fill="#0f172a"
                stroke={node.color}
                strokeOpacity={isSelected || isHovered ? 0.95 : 0.45}
                strokeWidth={isSelected || isHovered ? 2 : 1.3}
              />

              {/* Left accent stripe */}
              <rect
                x={node.x}
                y={node.y + 12}
                width="4"
                height={node.h - 24}
                rx="2"
                ry="2"
                fill={node.color}
              />

              {/* Exact half-height capsule badge (h=22 -> rx=11 ry=11) */}
              <rect
                x={node.x + 16}
                y={node.y + 12}
                width={badgeW}
                height={badgeH}
                rx="11"
                ry="11"
                fill={node.color}
                fillOpacity="0.16"
                stroke={node.color}
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <text
                x={node.x + 16 + badgeW / 2}
                y={node.y + 26.5}
                textAnchor="middle"
                fill={node.color}
                fontSize="10"
                fontWeight="800"
                letterSpacing="0.06em"
              >
                {node.badge}
              </text>

              {/* Node Title */}
              <text
                x={node.x + 16}
                y={node.y + 56}
                fill="#f8fafc"
                fontSize="15.5"
                fontWeight="800"
              >
                {node.title}
              </text>

              {/* Node Meta */}
              <text
                x={node.x + 16}
                y={node.y + 78}
                fill="#94a3b8"
                fontSize="11.5"
                fontWeight="500"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {node.meta}
              </text>
            </g>
          );
        })}

        {/* Floating Glassmorphic Detail Bar in Bottom Clearance Band (safe left of 3x3 cross controls) */}
        {activeNode && (
          <g pointerEvents="none">
            <rect
              x="40"
              y="848"
              width="1120"
              height="68"
              rx="14"
              ry="14"
              fill="rgba(15, 23, 42, 0.94)"
              stroke={activeNode.color}
              strokeOpacity="0.65"
              strokeWidth="1.4"
            />
            <circle cx="66" cy="873" r="5" fill={activeNode.color} />
            <text
              x="80"
              y="877"
              fill="#f8fafc"
              fontSize="13.5"
              fontWeight="800"
            >
              {activeNode.title} · {activeNode.meta}
            </text>
            <text
              x="80"
              y="899"
              fill="#cbd5e1"
              fontSize="12"
              fontWeight="500"
            >
              {activeNode.desc}
            </text>
          </g>
        )}
      </svg>
    </VectorDiagramCanvas>
  );
}
