"use client";

import React, { useState, useMemo } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Interactive Vector Pipeline (Diagram #3) for Enterprise 87-Site Forensic Audit.
 * 5-stage horizontal LIONXE™ 4-Gate Diagnostic Scorecard & Content/Org Collapse Pipeline.
 * Wide horizontal pipeline (1680x860): 34px-tall bordered true-capsule stage headers at 14.5px bold #f8fafc,
 * strict half-height capsules (rx={h/2}), omitted inner SVG viewBox, >= 104px bottom clearance.
 */

const STAGES = [
  { id: "s1", x: 38, color: "#38bdf8", title: "1 · LEGACY INPUTS" },
  { id: "s2", x: 366, color: "#f43f5e", title: "2 · GATE L (6/100)" },
  { id: "s3", x: 694, color: "#f59e0b", title: "3 · GATE IO (24/100)" },
  { id: "s4", x: 1022, color: "#a78bfa", title: "4 · GATES N & XE" },
  { id: "s5", x: 1350, color: "#10b981", title: "5 · 72/400 VERDICT" },
];

const COL_W = 292;
const CARD_W = 256;
const CARD_H = 164;
const ROW_YS = [110, 318, 526];

const CARDS = [
  // Stage 1: Legacy Inputs
  {
    id: "c1_0",
    stageIdx: 0,
    rowIdx: 0,
    color: "#38bdf8",
    pill: "226,200+ URLs",
    title: "87 Cloned Microsites",
    line1: "25 base × 104 location swaps",
    line2: "45,240 verbatim blog clones",
    desc: "Legacy doorway-style microsite network multiplying identical templates across 87 US location domains.",
  },
  {
    id: "c1_1",
    stageIdx: 0,
    rowIdx: 1,
    color: "#38bdf8",
    pill: "13.7% STUFFING",
    title: "AI-Detection Theater",
    line1: "1,200-word cap · 20–28× keys",
    line2: "Paraphraser + punctuation bans",
    desc: "Counterproductive LLM -> detector -> paraphraser loop that destroys readability without improving rankings.",
  },
  {
    id: "c1_2",
    stageIdx: 0,
    rowIdx: 2,
    color: "#38bdf8",
    pill: "4 STAFF / 261",
    title: "Org Load Inversion",
    line1: "2 writers + 2 SEOs overloaded",
    line2: "261 orphaned social accounts",
    desc: "Upstream volume mandates trap a 4-person execution core maintaining decaying duplicate assets.",
  },

  // Stage 2: Gate L — Long-Term Logic (6/100 FAIL)
  {
    id: "c2_0",
    stageIdx: 1,
    rowIdx: 0,
    color: "#f43f5e",
    pill: "GATE L · FAIL",
    title: "Post-Flood Collapse Rule",
    line1: "Score: 6 / 100 (Cascade Fail)",
    line2: "2 hard blocking criteria tripped",
    desc: "Gate L tests whether the architecture survives algorithmic shifts; doorway cloning fails immediately at Gate 1.",
  },
  {
    id: "c2_1",
    stageIdx: 1,
    rowIdx: 1,
    color: "#f43f5e",
    pill: "5.2M URL RISK",
    title: "Unchecked Scale Cliff",
    line1: "~2,000-domain expansion plan",
    line2: "1.04M clones · 6,000 socials",
    desc: "Linear expansion of the legacy model compounds index bloat to 5,200,000+ duplicate URLs.",
  },
  {
    id: "c2_2",
    stageIdx: 1,
    rowIdx: 2,
    color: "#f43f5e",
    pill: "2026 AI SEARCH",
    title: "AI Overview Compression",
    line1: "Zero-click SERP contraction",
    line2: "Thin microsites lose citations",
    desc: "AI Overviews reward unified brand entities and original proof while collapsing traffic to generic local templates.",
  },

  // Stage 3: Gate IO — Internal Optimization (24/100 FAIL)
  {
    id: "c3_0",
    stageIdx: 2,
    rowIdx: 0,
    color: "#f59e0b",
    pill: "GATE IO · FAIL",
    title: "Weakest Link Axiom",
    line1: "Score: 24 / 100 (Critical Gap)",
    line2: "Internal equity fractured 87×",
    desc: "Internal Optimization collapses when crawl budget, internal links, and canonicals fight across 87 hosts.",
  },
  {
    id: "c3_1",
    stageIdx: 2,
    rowIdx: 1,
    color: "#f59e0b",
    pill: "720–809 ROWS",
    title: "Flat Keyword Sheets",
    line1: "Zero pillar-cluster hierarchy",
    line2: "No intentional backlink plan",
    desc: "Execution relied on flat 720–809-row spreadsheets with orphaned service pages and internal cannibalization.",
  },
  {
    id: "c3_2",
    stageIdx: 2,
    rowIdx: 2,
    color: "#f59e0b",
    pill: "5-LENS MATRIX",
    title: "Broken Workflow Loop",
    line1: "Upstream–Downstream Split",
    line2: "Structural Hiring Fallacy",
    desc: "5-lens departmental scoring proves output failure stems from system design, not staff effort.",
  },

  // Stage 4: Gates N (18/100) & XE (24/100) FAIL
  {
    id: "c4_0",
    stageIdx: 3,
    rowIdx: 0,
    color: "#a78bfa",
    pill: "GATE N · 18/100",
    title: "Cost-Indifferent Mandate",
    line1: "1 blocking criterion tripped",
    line2: "Live dummy copy & FTC gaps",
    desc: "Non-Negotiable Integrity fails due to live placeholder text on published URLs, NAP drift, and unverified claims.",
  },
  {
    id: "c4_1",
    stageIdx: 3,
    rowIdx: 1,
    color: "#a78bfa",
    pill: "GATE XE · 24/100",
    title: "Commodity Threshold Law",
    line1: "Zero defensible brand moat",
    line2: "83% SERP AI-flag paradox",
    desc: "eXceptional Distinction fails because paraphrased 1,200-word templates offer zero field-verified information gain.",
  },
  {
    id: "c4_2",
    stageIdx: 3,
    rowIdx: 2,
    color: "#a78bfa",
    pill: "ENTITY GRAPH",
    title: "261 Disconnected Profiles",
    line1: "No unified brand identity",
    line2: "Missing Schema.org sameAs",
    desc: "Fragmenting social presence across 261 dormant profiles starves Knowledge Graph entity verification.",
  },

  // Stage 5: Executive Verdict & Clean-Slate Authorization
  {
    id: "c5_0",
    stageIdx: 4,
    rowIdx: 0,
    color: "#10b981",
    pill: "72 / 400 · 0/4",
    title: "Reject Legacy Patching",
    line1: "All 4 LIONXE™ gates failed",
    line2: "Immediate microsite freeze",
    desc: "Objective 72/400 (0/4 gates) verdict eliminates incremental patching and triggers Phase 01 Freeze.",
  },
  {
    id: "c5_1",
    stageIdx: 4,
    rowIdx: 1,
    color: "#10b981",
    pill: "0 LEGACY 301s",
    title: "Hard Toxic Quarantine",
    line1: "No bulk 301 redirects",
    line2: "Zero doorway spam transfer",
    desc: "Clean-slate national domain launches completely isolated from the 87 legacy doorway domains.",
  },
  {
    id: "c5_2",
    stageIdx: 4,
    rowIdx: 2,
    color: "#10b981",
    pill: "4/4 TARGET",
    title: "Single Authority Brand",
    line1: "1 domain · ~450 curated URLs",
    line2: "3 socials · 5-stage pipeline",
    desc: "Retrains the existing 4-person team inside a 5-stage insight-led pipeline on one authoritative national domain.",
  },
];

const PIPELINE_EDGES = [
  { id: "pe1", from: "c1_0", to: "c2_0", color: "#f43f5e" },
  { id: "pe2", from: "c1_0", to: "c2_1", color: "#f43f5e" },
  { id: "pe3", from: "c1_1", to: "c2_2", color: "#f43f5e" },
  { id: "pe4", from: "c1_2", to: "c3_2", color: "#f59e0b" },
  { id: "pe5", from: "c2_0", to: "c3_0", color: "#f59e0b" },
  { id: "pe6", from: "c2_1", to: "c3_1", color: "#f59e0b" },
  { id: "pe7", from: "c2_2", to: "c3_2", color: "#f59e0b" },
  { id: "pe8", from: "c3_0", to: "c4_0", color: "#a78bfa" },
  { id: "pe9", from: "c3_1", to: "c4_1", color: "#a78bfa" },
  { id: "pe10", from: "c3_2", to: "c4_2", color: "#a78bfa" },
  { id: "pe11", from: "c4_0", to: "c5_0", color: "#10b981" },
  { id: "pe12", from: "c4_1", to: "c5_1", color: "#10b981" },
  { id: "pe13", from: "c4_2", to: "c5_2", color: "#10b981" },
  { id: "pe14", from: "c4_0", to: "c5_1", color: "#10b981" },
];

const CARD_MAP = Object.fromEntries(
  CARDS.map((c) => [
    c.id,
    {
      ...c,
      x: STAGES[c.stageIdx].x + 18,
      y: ROW_YS[c.rowIdx],
      w: CARD_W,
      h: CARD_H,
    },
  ])
);

function hBezier(x1, y1, x2, y2) {
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}

export default function EnterpriseAuditLionxePipelineDiagram({ mermaidSource }) {
  const [selectedId, setSelectedId] = useState(null);
  const [hovered, setHovered] = useState(null);

  const activeSet = useMemo(() => {
    if (!selectedId) return null;
    const set = new Set([selectedId]);
    for (let pass = 0; pass < 4; pass++) {
      for (const e of PIPELINE_EDGES) {
        if (set.has(e.from)) set.add(e.to);
        if (set.has(e.to)) set.add(e.from);
      }
    }
    return set;
  }, [selectedId]);

  const isActive = (id) => !activeSet || activeSet.has(id);

  return (
    <VectorDiagramCanvas
      title="LIONXE™ 4-Gate Diagnostic Scorecard & Clean-Slate Verdict Pipeline"
      subtitle="5-Stage Horizontal Evaluation · Legacy Evidence → Gate L (6) → Gate IO (24) → Gates N (18) & XE (24) → 72/400 Clean-Slate Mandate"
      viewBoxWidth={1680}
      viewBoxHeight={860}
      mermaidSource={mermaidSource}
    >
      <svg
        width="100%"
        height="100%"
        role="img"
        aria-label="Interactive LIONXE 4-Gate Diagnostic Scorecard and Verdict Pipeline"
        onClick={(e) => {
          if (e.target === e.currentTarget) setSelectedId(null);
        }}
      >
        <defs>
          <pattern id="ea-lx-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1" fill="rgba(148,163,184,0.11)" />
          </pattern>
          <linearGradient id="ea-lx-col-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(15,23,42,0.74)" />
            <stop offset="100%" stopColor="rgba(11,17,32,0.88)" />
          </linearGradient>
          <linearGradient id="ea-lx-card-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#131c2e" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="ea-lx-card-active" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1680" height="860" fill="url(#ea-lx-grid)" />

        {/* 5 Stage Columns with 34px-tall bordered true-capsule headers (14.5px bold #f8fafc) */}
        {STAGES.map((st) => (
          <g key={st.id}>
            <rect
              x={st.x}
              y="34"
              width={COL_W}
              height="34"
              rx="17"
              ry="17"
              fill="rgba(15,23,42,0.92)"
              stroke={st.color}
              strokeOpacity="0.72"
              strokeWidth="1.5"
            />
            <text
              x={st.x + COL_W / 2}
              y="56"
              textAnchor="middle"
              fill="#f8fafc"
              fontSize="14.5"
              fontWeight="800"
              letterSpacing="0.04em"
            >
              {st.title}
            </text>
            <rect
              x={st.x}
              y="82"
              width={COL_W}
              height="662"
              rx="18"
              ry="18"
              fill="url(#ea-lx-col-bg)"
              stroke={st.color}
              strokeOpacity="0.26"
              strokeWidth="1.3"
            />
          </g>
        ))}

        {/* Horizontal Flowing Pipeline Connectors */}
        {PIPELINE_EDGES.map((e) => {
          const src = CARD_MAP[e.from];
          const dst = CARD_MAP[e.to];
          const x1 = src.x + src.w;
          const y1 = src.y + src.h / 2;
          const x2 = dst.x;
          const y2 = dst.y + dst.h / 2;
          const d = hBezier(x1, y1, x2, y2);
          const active = isActive(e.from) && isActive(e.to);

          return (
            <g key={e.id} opacity={active ? 1 : 0.14}>
              <path
                d={d}
                fill="none"
                stroke={e.color}
                strokeWidth={active ? 2.2 : 1.3}
                strokeOpacity="0.56"
              />
              <path
                d={d}
                fill="none"
                stroke="#f8fafc"
                strokeWidth="1.6"
                strokeDasharray="6 14"
                strokeLinecap="round"
                className="pm-flow-dash"
                strokeOpacity={active ? 0.85 : 0.16}
              />
            </g>
          );
        })}

        {/* 15 Interactive Pipeline Cards */}
        {Object.values(CARD_MAP).map((c) => {
          const active = isActive(c.id);
          const selected = selectedId === c.id;
          const pillW = Math.min(c.w - 28, c.pill.length * 7.6 + 22);
          return (
            <g
              key={c.id}
              transform={`translate(${c.x}, ${c.y})`}
              opacity={active ? 1 : 0.22}
              style={{ cursor: "pointer" }}
              onClick={() => setSelectedId((prev) => (prev === c.id ? null : c.id))}
              onMouseEnter={() =>
                setHovered({
                  title: c.title,
                  sub: `${STAGES[c.stageIdx].title} · ${c.pill}`,
                  desc: c.desc,
                  color: c.color,
                })
              }
              onMouseLeave={() => setHovered(null)}
            >
              <rect
                x="0"
                y="0"
                width={c.w}
                height={c.h}
                rx="14"
                ry="14"
                fill={selected ? "url(#ea-lx-card-active)" : "url(#ea-lx-card-bg)"}
                stroke={c.color}
                strokeWidth={selected ? 2.4 : 1.5}
              />
              <rect
                x="14"
                y="14"
                width={pillW}
                height="24"
                rx="12"
                ry="12"
                fill="rgba(15,23,42,0.92)"
                stroke={c.color}
                strokeOpacity="0.58"
                strokeWidth="1"
              />
              <text
                x="25"
                y="29.5"
                fill={c.color}
                fontSize="10.5"
                fontWeight="800"
                letterSpacing="0.05em"
              >
                {c.pill}
              </text>
              <text x="14" y="68" fill="#f8fafc" fontSize="15.5" fontWeight="800">
                {c.title}
              </text>
              <line
                x1="14"
                y1="84"
                x2={c.w - 14}
                y2="84"
                stroke="rgba(148,163,184,0.18)"
                strokeWidth="1"
              />
              <text x="14" y="110" fill="#cbd5e1" fontSize="12.5" fontWeight="600">
                {c.line1}
              </text>
              <text x="14" y="136" fill="#94a3b8" fontSize="12" fontWeight="500">
                {c.line2}
              </text>
            </g>
          );
        })}

        {/* Legend bar safely anchored bottom-left */}
        <g transform="translate(38, 788)">
          <rect
            x="0"
            y="0"
            width="650"
            height="32"
            rx="16"
            ry="16"
            fill="rgba(15,23,42,0.88)"
            stroke="rgba(148,163,184,0.24)"
            strokeWidth="1"
          />
          <circle cx="20" cy="16" r="4" fill="#38bdf8" />
          <text x="30" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Legacy Evidence
          </text>
          <circle cx="144" cy="16" r="4" fill="#f43f5e" />
          <text x="154" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Gate L (6/100)
          </text>
          <circle cx="256" cy="16" r="4" fill="#f59e0b" />
          <text x="266" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Gate IO (24/100)
          </text>
          <circle cx="384" cy="16" r="4" fill="#a78bfa" />
          <text x="394" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Gates N &amp; XE
          </text>
          <circle cx="498" cy="16" r="4" fill="#10b981" />
          <text x="508" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Clean-Slate 4/4 Target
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
