"use client";

import React, { useState, useMemo } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Interactive Vector State Machine (Diagram #4) for Enterprise 87-Site Forensic Audit.
 * Models the 6-Phase Dependency-Ordered Clean-Slate Migration & Zero-301 Isolation Invariants.
 * Strict half-height capsules (rx={h/2}), omitted inner SVG viewBox, >= 48px headers, >= 90px row channels, >= 104px bottom clearance.
 */

const CONTAINERS = [
  {
    id: "row1",
    x: 40,
    y: 28,
    w: 1500,
    h: 222,
    color: "#f59e0b",
    eyebrow: "STAGES 01–03 · IMMEDIATE FREEZE, CLEAN-SLATE MOAT & LOCAL HUBS",
    subtitle: "Dependency-Ordered Foundation · Zero Legacy 301 Contamination",
  },
  {
    id: "row2",
    x: 40,
    y: 346,
    w: 1500,
    h: 222,
    color: "#10b981",
    eyebrow: "STAGES 04–06 · 5-STAGE PIPELINE, ENTITY GRAPH & LEGACY SUNSETTING",
    subtitle: "Retraining the 4-Person Core · 261 → 3 Unified Social Channels",
  },
  {
    id: "row3",
    x: 40,
    y: 662,
    w: 1500,
    h: 148,
    color: "#38bdf8",
    eyebrow: "NON-NEGOTIABLE MIGRATION INVARIANTS & LIONXE™ 4/4 EXIT GATES",
    subtitle: "Hard Guardrails Enforced Across All Six Rollout Phases",
  },
];

const NODES = [
  // Row 1 (y=102..226, h=124, w=424, x=72, 574, 1076)
  {
    id: "p1",
    x: 72,
    y: 102,
    w: 424,
    h: 124,
    color: "#f43f5e",
    badge: "PHASE 01 · FREEZE",
    title: "Immediate Freeze & Governance",
    line1: "Halt microsite launches & paraphraser loops",
    line2: "Scrub live dummy copy, NAP drift & FTC gaps",
    desc: "Stops compounding damage immediately so zero new doorway URLs or compliance liabilities enter the index while clean-slate prep begins.",
  },
  {
    id: "p2",
    x: 574,
    y: 102,
    w: 424,
    h: 124,
    color: "#f59e0b",
    badge: "PHASE 02 · MOAT",
    title: "Clean-Slate Domain & Brand Moat",
    line1: "1 national authority domain + defensive moat",
    line2: "Strict 0 legacy 301 redirect quarantine",
    desc: "Establishes an uncontaminated root domain completely isolated from all 87 legacy doorway hosts so historical spam signals never transfer.",
  },
  {
    id: "p3",
    x: 1076,
    y: 102,
    w: 424,
    h: 124,
    color: "#38bdf8",
    badge: "PHASE 03 · HUBS",
    title: "Pillar-Cluster & Local Hubs",
    line1: "~450 curated URLs (45 base × 10 regional hubs)",
    line2: "/state/city/service + GeoCoordinates Schema",
    desc: "Replaces 226,200+ duplicate URLs with ~450 structured commercial and regional hub pages backed by verified local proof.",
  },

  // Row 2 (y=420..544, h=124, w=424, x=72, 574, 1076)
  {
    id: "p4",
    x: 72,
    y: 420,
    w: 424,
    h: 124,
    color: "#a78bfa",
    badge: "PHASE 04 · PIPELINE",
    title: "5-Stage Insight-Led Pipeline",
    line1: "Research → Brief → Draft → QA → Review",
    line2: "Retrains existing 4-person execution core",
    desc: "Fixes the water rather than replacing the fish: shifts the 2 writers and 2 SEOs out of doorway maintenance into high-leverage authority publishing.",
  },
  {
    id: "p5",
    x: 574,
    y: 420,
    w: 424,
    h: 124,
    color: "#38bdf8",
    badge: "PHASE 05 · GRAPH",
    title: "Social & Knowledge-Graph Unification",
    line1: "Collapse 261 fragmented profiles → 3 channels",
    line2: "1/platform bound via Schema.org sameAs",
    desc: "Consolidates dormant microsite social accounts into three verified national brand channels reinforcing a single Knowledge Graph entity.",
  },
  {
    id: "p6",
    x: 1076,
    y: 420,
    w: 424,
    h: 124,
    color: "#10b981",
    badge: "PHASE 06 · SUNSET",
    title: "Measured Legacy Sunsetting",
    line1: "Decommission 87 doorway domains cleanly",
    line2: "Organic lead flow shifted to 4/4 Authority Brand",
    desc: "Retires the legacy microsite fleet in controlled waves only after the new national brand captures target commercial demand.",
  },

  // Row 3 Invariants (y=734..794, h=60, w=424, x=72, 574, 1076)
  {
    id: "inv_301",
    x: 72,
    y: 734,
    w: 424,
    h: 60,
    color: "#f43f5e",
    badge: "QUARANTINE",
    title: "Hard Zero-301 Isolation",
    line1: "Blocks doorway & scaled-content debt transfer",
    line2: null,
    desc: "Enforced across Phases 02–06: bulk 301 chains from toxic doorway domains are permanently prohibited.",
  },
  {
    id: "inv_staff",
    x: 574,
    y: 734,
    w: 424,
    h: 60,
    color: "#a78bfa",
    badge: "ORG HEALTH",
    title: "Fix the Water, Not the Fish",
    line1: "4 specialists retrained · Zero Hiring Fallacy",
    line2: null,
    desc: "Protects institutional knowledge by elevating the existing 4-person team inside a sustainable 450-URL workload.",
  },
  {
    id: "inv_lionxe",
    x: 1076,
    y: 734,
    w: 424,
    h: 60,
    color: "#10b981",
    badge: "EXIT GATE",
    title: "LIONXE™ 4/4 Target Governance",
    line1: "1 Domain · ~450 URLs · 0 Clones · 3 Socials",
    line2: null,
    desc: "Final verification baseline confirming all four LIONXE™ pillars pass without blocking failures.",
  },
];

const EDGES = [
  // Row 1 horizontal sequential transitions
  { id: "m1", from: "p1", to: "p2", type: "h", color: "#f59e0b", pill: "G1" },
  { id: "m2", from: "p2", to: "p3", type: "h", color: "#38bdf8", pill: "G2" },
  // Row 1 -> Row 2 wrap conduit (y=250..346 channel, pill at y=298)
  {
    id: "m3",
    from: "p3",
    to: "p4",
    type: "wrap",
    color: "#a78bfa",
    pill: "DEPENDENCY GATE · ~450 HUBS VERIFIED",
    pillX: 790,
    pillY: 298,
  },
  // Row 2 horizontal sequential transitions
  { id: "m4", from: "p4", to: "p5", type: "h", color: "#38bdf8", pill: "G4" },
  { id: "m5", from: "p5", to: "p6", type: "h", color: "#10b981", pill: "G5" },
  // Row 2 -> Row 3 invariant enforcement conduits (y=568..662 channel, pills at y=615)
  { id: "m6", from: "p4", to: "inv_301", type: "v", color: "#f43f5e", pill: "0 Legacy 301s", pillY: 615 },
  { id: "m7", from: "p5", to: "inv_staff", type: "v", color: "#a78bfa", pill: "4 Staff Retrained", pillY: 615 },
  { id: "m8", from: "p6", to: "inv_lionxe", type: "v", color: "#10b981", pill: "4/4 LIONXE™ Pass", pillY: 615 },
];

const NODE_MAP = Object.fromEntries(NODES.map((n) => [n.id, n]));

function buildEdgePath(e) {
  const src = NODE_MAP[e.from];
  const dst = NODE_MAP[e.to];
  if (e.type === "h") {
    const x1 = src.x + src.w;
    const y1 = src.y + src.h / 2;
    const x2 = dst.x;
    const y2 = dst.y + dst.h / 2;
    return { d: `M ${x1} ${y1} L ${x2} ${y2}`, mx: (x1 + x2) / 2, my: (y1 + y2) / 2 };
  }
  if (e.type === "wrap") {
    const x1 = src.x + src.w / 2;
    const y1 = src.y + src.h;
    const x2 = dst.x + dst.w / 2;
    const y2 = dst.y;
    const midY = e.pillY;
    const d = `M ${x1} ${y1} L ${x1} ${midY - 22} Q ${x1} ${midY}, ${x1 - 22} ${midY} L ${x2 + 22} ${midY} Q ${x2} ${midY}, ${x2} ${midY + 22} L ${x2} ${y2}`;
    return { d, mx: e.pillX, my: midY };
  }
  const x1 = src.x + src.w / 2;
  const y1 = src.y + src.h;
  const x2 = dst.x + dst.w / 2;
  const y2 = dst.y;
  return { d: `M ${x1} ${y1} L ${x2} ${y2}`, mx: (x1 + x2) / 2, my: e.pillY };
}

export default function EnterpriseAuditMigrationStateDiagram({ mermaidSource }) {
  const [selectedId, setSelectedId] = useState(null);
  const [hovered, setHovered] = useState(null);

  const activeSet = useMemo(() => {
    if (!selectedId) return null;
    const set = new Set([selectedId]);
    for (let pass = 0; pass < 6; pass++) {
      for (const e of EDGES) {
        if (set.has(e.from)) set.add(e.to);
        if (set.has(e.to)) set.add(e.from);
      }
    }
    return set;
  }, [selectedId]);

  const isActive = (id) => !activeSet || activeSet.has(id);

  return (
    <VectorDiagramCanvas
      title="6-Phase Clean-Slate Migration & Zero-301 Isolation State Machine"
      subtitle="Dependency-Ordered Rollout · Freeze → Clean-Slate Moat → ~450 Hubs → 5-Stage Pipeline → 3 Socials → Measured Legacy Sunsetting"
      viewBoxWidth={1580}
      viewBoxHeight={920}
      mermaidSource={mermaidSource}
    >
      <svg
        width="100%"
        height="100%"
        role="img"
        aria-label="Interactive 6-Phase Clean-Slate Migration and Zero-301 Isolation State Machine"
        onClick={(e) => {
          if (e.target === e.currentTarget) setSelectedId(null);
        }}
      >
        <defs>
          <pattern id="ea-mig-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1" fill="rgba(148,163,184,0.11)" />
          </pattern>
          <linearGradient id="ea-mig-box-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(15,23,42,0.78)" />
            <stop offset="100%" stopColor="rgba(11,17,32,0.88)" />
          </linearGradient>
          <linearGradient id="ea-mig-card-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#131c2e" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="ea-mig-card-active" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1580" height="920" fill="url(#ea-mig-grid)" />

        {/* 3 Container Bands (dedicated 48px header band) */}
        {CONTAINERS.map((c) => (
          <g key={c.id}>
            <rect
              x={c.x}
              y={c.y}
              width={c.w}
              height={c.h}
              rx="18"
              ry="18"
              fill="url(#ea-mig-box-bg)"
              stroke={c.color}
              strokeOpacity="0.32"
              strokeWidth="1.4"
            />
            <line
              x1={c.x + 18}
              y1={c.y + 48}
              x2={c.x + c.w - 18}
              y2={c.y + 48}
              stroke={c.color}
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <circle cx={c.x + 24} cy={c.y + 24} r="4.5" fill={c.color} />
            <text
              x={c.x + 38}
              y={c.y + 28.5}
              fill="#f8fafc"
              fontSize="12.5"
              fontWeight="800"
              letterSpacing="0.06em"
            >
              {c.eyebrow}
            </text>
            <text
              x={c.x + c.w - 22}
              y={c.y + 28}
              textAnchor="end"
              fill="#94a3b8"
              fontSize="11.5"
              fontWeight="500"
            >
              {c.subtitle}
            </text>
          </g>
        ))}

        {/* State Transition Edges & Gate Pills */}
        {EDGES.map((e) => {
          const { d, mx, my } = buildEdgePath(e);
          const active = isActive(e.from) && isActive(e.to);
          const isShort = e.type === "h";
          const pillW = isShort ? 48 : Math.max(132, e.pill.length * 7.6 + 26);
          const pillH = isShort ? 24 : 28;
          const pillR = pillH / 2;

          return (
            <g key={e.id} opacity={active ? 1 : 0.14}>
              <path
                d={d}
                fill="none"
                stroke={e.color}
                strokeWidth={active ? 2.2 : 1.4}
                strokeOpacity="0.6"
              />
              <path
                d={d}
                fill="none"
                stroke="#f8fafc"
                strokeWidth="1.7"
                strokeDasharray="6 14"
                strokeLinecap="round"
                className="pm-flow-dash"
                strokeOpacity={active ? 0.88 : 0.18}
              />
              <g transform={`translate(${mx - pillW / 2}, ${my - pillH / 2})`}>
                <rect
                  x="0"
                  y="0"
                  width={pillW}
                  height={pillH}
                  rx={pillR}
                  ry={pillR}
                  fill="#0f172a"
                  stroke={e.color}
                  strokeOpacity="0.75"
                  strokeWidth="1.2"
                />
                <text
                  x={pillW / 2}
                  y={pillH / 2 + 4}
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize="11"
                  fontWeight="700"
                >
                  {e.pill}
                </text>
              </g>
            </g>
          );
        })}

        {/* 6 Phase State Cards + 3 Invariant Cards */}
        {NODES.map((n) => {
          const active = isActive(n.id);
          const selected = selectedId === n.id;
          const compact = n.h <= 64;
          const badgeW = Math.min(n.w - 28, n.badge.length * 7.4 + 22);

          return (
            <g
              key={n.id}
              transform={`translate(${n.x}, ${n.y})`}
              opacity={active ? 1 : 0.22}
              style={{ cursor: "pointer" }}
              onClick={() => setSelectedId((prev) => (prev === n.id ? null : n.id))}
              onMouseEnter={() =>
                setHovered({ title: n.title, sub: n.badge, desc: n.desc, color: n.color })
              }
              onMouseLeave={() => setHovered(null)}
            >
              <rect
                x="0"
                y="0"
                width={n.w}
                height={n.h}
                rx="14"
                ry="14"
                fill={selected ? "url(#ea-mig-card-active)" : "url(#ea-mig-card-bg)"}
                stroke={n.color}
                strokeWidth={selected ? 2.4 : 1.5}
              />
              {compact ? (
                <>
                  <rect
                    x="14"
                    y="18"
                    width={badgeW}
                    height="24"
                    rx="12"
                    ry="12"
                    fill="rgba(15,23,42,0.92)"
                    stroke={n.color}
                    strokeOpacity="0.58"
                    strokeWidth="1"
                  />
                  <text
                    x="25"
                    y="33.5"
                    fill={n.color}
                    fontSize="10"
                    fontWeight="800"
                    letterSpacing="0.06em"
                  >
                    {n.badge}
                  </text>
                  <text
                    x={badgeW + 26}
                    y="27"
                    fill="#f8fafc"
                    fontSize="13.5"
                    fontWeight="800"
                  >
                    {n.title}
                  </text>
                  <text
                    x={badgeW + 26}
                    y="45"
                    fill="#94a3b8"
                    fontSize="11.5"
                    fontWeight="500"
                  >
                    {n.line1}
                  </text>
                </>
              ) : (
                <>
                  <rect
                    x="16"
                    y="14"
                    width={badgeW}
                    height="22"
                    rx="11"
                    ry="11"
                    fill="rgba(15,23,42,0.92)"
                    stroke={n.color}
                    strokeOpacity="0.58"
                    strokeWidth="1"
                  />
                  <text
                    x="26"
                    y="28.5"
                    fill={n.color}
                    fontSize="10"
                    fontWeight="800"
                    letterSpacing="0.06em"
                  >
                    {n.badge}
                  </text>
                  <text x="16" y="62" fill="#f8fafc" fontSize="15.5" fontWeight="800">
                    {n.title}
                  </text>
                  <text x="16" y="88" fill="#cbd5e1" fontSize="12.5" fontWeight="600">
                    {n.line1}
                  </text>
                  <text x="16" y="109" fill="#94a3b8" fontSize="12" fontWeight="500">
                    {n.line2}
                  </text>
                </>
              )}
            </g>
          );
        })}

        {/* Legend bar safely anchored bottom-left */}
        <g transform="translate(40, 848)">
          <rect
            x="0"
            y="0"
            width="626"
            height="32"
            rx="16"
            ry="16"
            fill="rgba(15,23,42,0.88)"
            stroke="rgba(148,163,184,0.24)"
            strokeWidth="1"
          />
          <circle cx="20" cy="16" r="4" fill="#f43f5e" />
          <text x="30" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Freeze &amp; Quarantine
          </text>
          <circle cx="164" cy="16" r="4" fill="#f59e0b" />
          <text x="174" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Brand Moat
          </text>
          <circle cx="262" cy="16" r="4" fill="#38bdf8" />
          <text x="272" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Hubs &amp; Entity Graph
          </text>
          <circle cx="406" cy="16" r="4" fill="#a78bfa" />
          <text x="416" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            5-Stage Team
          </text>
          <circle cx="514" cy="16" r="4" fill="#10b981" />
          <text x="524" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            4/4 Sunset Exit
          </text>
        </g>
      </svg>

      {hovered && (
        <div className="pm-tooltip" role="status" aria-live="polite">
          <div className="pm-tooltip-head">
            <span className="pm-tooltip-dot" style={{ background: hovered.color }} />
            <strong className="pm-tooltip-title">{hovered.title}</strong>
            <span className="pm-tooltip-sub">{hovered.sub}</span>
          </div>
          <p className="pm-tooltip-desc">{hovered.desc}</p>
        </div>
      )}
    </VectorDiagramCanvas>
  );
}
