"use client";

import React, { useState, useMemo } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Interactive Vector Pipeline (Diagram #3) for LIONXE™ Quality Framework.
 * 5-stage horizontal Evidence Collection, Filing Law Routing & 400-Point Classification Pipeline.
 * Wide horizontal pipeline (1680x860): 34px-tall bordered true-capsule stage headers at 14.5px bold #f8fafc,
 * strict half-height capsules (rx={h/2}), omitted inner SVG viewBox, >= 104px bottom clearance.
 */

const STAGES = [
  { id: "s1", x: 38, color: "#38bdf8", title: "1 · RAW EVIDENCE" },
  { id: "s2", x: 366, color: "#f59e0b", title: "2 · FILING LAWS" },
  { id: "s3", x: 694, color: "#a855f7", title: "3 · SCORING RULES" },
  { id: "s4", x: 1022, color: "#f43f5e", title: "4 · CASCADE CHECK" },
  { id: "s5", x: 1350, color: "#10b981", title: "5 · TIER & OUTPUT" },
];

const COL_W = 292;
const CARD_W = 256;
const CARD_H = 164;
const ROW_YS = [110, 318, 526];

const CARDS = [
  // Stage 1: Raw Evidence
  {
    id: "c1_0",
    stageIdx: 0,
    rowIdx: 0,
    color: "#38bdf8",
    pill: "PUBLIC TOOLS",
    title: "Reproducible Signals",
    line1: "PageSpeed, Wayback, Moz, Maps",
    line2: "Zero black-box private claims",
    desc: "Every independent public assessment relies on reproducible external evidence that any third party can independently verify.",
  },
  {
    id: "c1_1",
    stageIdx: 0,
    rowIdx: 1,
    color: "#38bdf8",
    pill: "TRACK SCOPE",
    title: "assess vs. cert Evidence",
    line1: "Public crawl vs. internal records",
    line2: "Explicit scope disclosure block",
    desc: "Separates independent public assessment scope (assessEvidence) from formal certification audits with submitted internal records (certEvidence).",
  },
  {
    id: "c1_2",
    stageIdx: 0,
    rowIdx: 2,
    color: "#38bdf8",
    pill: "6 SECTOR LENSES",
    title: "Cross-Sector Calibration",
    line1: "Web, SaaS, Biz, Media, Infra",
    line2: "Calibrated to natural cycle",
    desc: "Adapts evidence checklists across six distinct sectors while keeping the underlying four sequential gates invariant.",
  },

  // Stage 2: 4 Evidence Filing Laws
  {
    id: "c2_0",
    stageIdx: 1,
    rowIdx: 0,
    color: "#f59e0b",
    pill: "FILING LAW 1",
    title: "Domain Purity",
    line1: "Zero 'however, elsewhere' hedges",
    line2: "PageSpeed 91/89 -> IO1: 12",
    desc: "Each criterion evaluates strictly its own domain; genuine strengths are credited fairly even on failing 60/400 or 72/400 assets.",
  },
  {
    id: "c2_1",
    stageIdx: 1,
    rowIdx: 1,
    color: "#f59e0b",
    pill: "FILING LAW 2",
    title: "Violation Homing",
    line1: "Policy & claim breaches -> Pillar N",
    line2: "Never re-penalized in L, IO, XE",
    desc: "Isolates every false statistic, compliance breach, and deceptive pattern strictly in Pillar N so execution metrics stay clean.",
  },
  {
    id: "c2_2",
    stageIdx: 1,
    rowIdx: 2,
    color: "#f59e0b",
    pill: "FILING LAWS 3 & 4",
    title: "Facet & Primary Home",
    line1: "1 defect -> distinct domain facets",
    line2: "1 primary evidence home only",
    desc: "A doorway network has distinct facets in L2 (fragility), IO1 (index bloat), and N2 (policy breach), but each evidence artifact has one primary home.",
  },

  // Stage 3: 5 Governing Scoring Rules
  {
    id: "c3_0",
    stageIdx: 2,
    rowIdx: 0,
    color: "#a855f7",
    pill: "RULES 1 & 2",
    title: "Altitude & Fast-Fail",
    line1: "L = strategy · IO = execution",
    line2: "Unreachable site halts at Gate 1",
    desc: "Enforces hard altitude boundaries between strategy and execution, terminating immediately at Gate 1 if an entity cannot be evaluated.",
  },
  {
    id: "c3_1",
    stageIdx: 2,
    rowIdx: 1,
    color: "#a855f7",
    pill: "RULES 3 & 4",
    title: "Proportion & Composite",
    line1: "Scaled to real means & cycle",
    line2: "All factors scored, not peak only",
    desc: "Measures discipline against real resources and scores every defined factor within a criterion instead of cherry-picking one metric.",
  },
  {
    id: "c3_2",
    stageIdx: 2,
    rowIdx: 2,
    color: "#a855f7",
    pill: "RULE 5 · CEILING",
    title: "Evidence Ceiling (6)",
    line1: "No-Evidence default = 6 pts",
    line2: "96/400 neutral public baseline",
    desc: "Unverifiable public factors cap at 6 rather than 0, preventing unfair zeros while openly disclosing the structural evidence ceiling.",
  },

  // Stage 4: Cascade Disqualification Check
  {
    id: "c4_0",
    stageIdx: 3,
    rowIdx: 0,
    color: "#f43f5e",
    pill: "BLOCKER 1",
    title: "Affirmative 0-Score",
    line1: "Requires proven violation/absence",
    line2: "Any single 0 -> DISQUALIFIED",
    desc: "Zero is never assigned for missing data—only for affirmative proof of failure, which immediately trips hard disqualification.",
  },
  {
    id: "c4_1",
    stageIdx: 3,
    rowIdx: 1,
    color: "#f43f5e",
    pill: "BLOCKER 2",
    title: "Pillar Floor (< 15/100)",
    line1: "L: 6/100 (87-Site) · N: 6/100",
    line2: "Collapsed pillar halts passage",
    desc: "Even without a single-item override, any pillar summing below 15/100 triggers immediate cascade disqualification.",
  },
  {
    id: "c4_2",
    stageIdx: 3,
    rowIdx: 2,
    color: "#f43f5e",
    pill: "CODE AUDIT FIX",
    title: "Dynamic Blocker Calc",
    line1: "Computed from live rubric state",
    line2: "Catches XE3: 0 automatically",
    desc: "Computes blocking criteria dynamically from (score === 0 || pillar < 15) instead of hardcoded arrays that missed XE3: 0 in early prototypes.",
  },

  // Stage 5: Tier Classification & Governance Output
  {
    id: "c5_0",
    stageIdx: 4,
    rowIdx: 0,
    color: "#10b981",
    pill: "6 OUTCOME TIERS",
    title: "400-Point Classification",
    line1: "0–199 Fail · 300–349 Conditional",
    line2: "350+ Cert · 380+ Gold · 400 Plat",
    desc: "Assigns a transparent quantitative tier alongside the binary pass/disqualified gate verdict across all 400 points.",
  },
  {
    id: "c5_1",
    stageIdx: 4,
    rowIdx: 1,
    color: "#10b981",
    pill: "3 OPERATING MODES",
    title: "Audit · Architect · Lens",
    line1: "Diagnose existing · Build clean",
    line2: "Powers DoItWithAI & ContentGrit",
    desc: "Feeds client technical SEO audits, guides Architect Mode across DoItWithAI.tools, and informs ContentGrit's CA (0–100) rubric.",
  },
  {
    id: "c5_2",
    stageIdx: 4,
    rowIdx: 2,
    color: "#10b981",
    pill: "LEGAL GATE",
    title: "Right-of-Reply Archive",
    line1: "Timestamped snapshots required",
    line2: "Public cert intentionally parked",
    desc: "Commercial public certification remains parked until domain panels, timestamped archives, and Right-of-Reply legal governance exist.",
  },
];

const PIPELINE_EDGES = [
  // Row-parallel primary flows
  { from: "c1_0", to: "c2_0", color: "#38bdf8" },
  { from: "c1_1", to: "c2_1", color: "#38bdf8" },
  { from: "c1_2", to: "c2_2", color: "#38bdf8" },
  { from: "c2_0", to: "c3_0", color: "#f59e0b" },
  { from: "c2_1", to: "c3_1", color: "#f59e0b" },
  { from: "c2_2", to: "c3_2", color: "#f59e0b" },
  { from: "c3_0", to: "c4_0", color: "#a855f7" },
  { from: "c3_1", to: "c4_1", color: "#a855f7" },
  { from: "c3_2", to: "c4_2", color: "#a855f7" },
  { from: "c4_0", to: "c5_0", color: "#f43f5e" },
  { from: "c4_1", to: "c5_1", color: "#f43f5e" },
  { from: "c4_2", to: "c5_2", color: "#10b981" },
  // Cross-row coupling
  { from: "c2_1", to: "c3_0", color: "#f59e0b", subtle: true },
  { from: "c3_2", to: "c4_0", color: "#a855f7", subtle: true },
  { from: "c4_0", to: "c5_2", color: "#f43f5e", subtle: true },
];

export default function LionxeEvidencePipelineDiagram({ mermaidSource }) {
  const [selectedId, setSelectedId] = useState(null);
  const [hovered, setHovered] = useState(null);

  const cardCoords = useMemo(() => {
    const map = {};
    CARDS.forEach((c) => {
      const stage = STAGES[c.stageIdx];
      const x = stage.x + (COL_W - CARD_W) / 2;
      const y = ROW_YS[c.rowIdx];
      map[c.id] = { ...c, x, y, w: CARD_W, h: CARD_H };
    });
    return map;
  }, []);

  const relatedSet = useMemo(() => {
    if (!selectedId) return null;
    const set = new Set([selectedId]);
    let changed = true;
    while (changed) {
      changed = false;
      PIPELINE_EDGES.forEach((e) => {
        if (set.has(e.from) && !set.has(e.to)) {
          set.add(e.to);
          changed = true;
        }
        if (set.has(e.to) && !set.has(e.from)) {
          set.add(e.from);
          changed = true;
        }
      });
    }
    return set;
  }, [selectedId]);

  const isActive = (id) => !relatedSet || relatedSet.has(id);
  const toggleSelect = (id) => setSelectedId((prev) => (prev === id ? null : id));

  return (
    <VectorDiagramCanvas
      title="LIONXE™ 5-Stage Evidence Filing & 400-Point Classification Pipeline (15 Nodes)"
      subtitle="Raw evidence → 4 filing laws → 5 scoring rules → deterministic cascade check → 6-tier output · click any card to trace lineage"
      viewBoxWidth={1680}
      viewBoxHeight={860}
      mermaidSource={mermaidSource}
    >
      <svg
        width="100%"
        height="100%"
        className="arch-vec-svg"
        role="img"
        aria-label="Five-stage LIONXE Evidence Collection, Filing Law Routing, Scoring Rules, Cascade Disqualification Check, and 400-Point Tier Classification Pipeline"
      >
        <defs>
          <linearGradient id="lx-ep-col-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(15,23,42,0.74)" />
            <stop offset="100%" stopColor="rgba(9,13,24,0.88)" />
          </linearGradient>
          <linearGradient id="lx-ep-card-fill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#162136" />
            <stop offset="100%" stopColor="#0c1322" />
          </linearGradient>
          <linearGradient id="lx-ep-card-active" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <filter id="lx-ep-shadow" x="-12%" y="-12%" width="124%" height="124%">
            <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#020617" floodOpacity="0.52" />
          </filter>
        </defs>

        {/* 5 Stage Column Containers with 34px-tall true-capsule headers at 14.5px bold #f8fafc */}
        {STAGES.map((st) => (
          <g key={st.id}>
            <rect
              x={st.x}
              y="26"
              width={COL_W}
              height="704"
              rx="18"
              ry="18"
              fill="url(#lx-ep-col-bg)"
              stroke={st.color}
              strokeOpacity="0.32"
              strokeWidth="1.4"
            />
            <rect
              x={st.x + 18}
              y="44"
              width={COL_W - 36}
              height="34"
              rx="17"
              ry="17"
              fill="rgba(15,23,42,0.92)"
              stroke={st.color}
              strokeOpacity="0.72"
              strokeWidth="1.4"
            />
            <text
              x={st.x + COL_W / 2}
              y="66"
              textAnchor="middle"
              fill="#f8fafc"
              fontSize="14.5"
              fontWeight="800"
              letterSpacing="0.04em"
            >
              {st.title}
            </text>
          </g>
        ))}

        {/* Stage-to-Stage Bezier Flow Connectors */}
        <g fill="none">
          {PIPELINE_EDGES.map((e, idx) => {
            const a = cardCoords[e.from];
            const b = cardCoords[e.to];
            const x1 = a.x + a.w;
            const y1 = a.y + a.h / 2;
            const x2 = b.x;
            const y2 = b.y + b.h / 2;
            const mx = (x1 + x2) / 2;
            const d = `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
            const active = isActive(e.from) && isActive(e.to);

            return (
              <g key={`pe-${idx}`}>
                <path
                  d={d}
                  stroke={e.color}
                  strokeWidth={active ? (e.subtle ? 1.6 : 2.3) : 1.1}
                  strokeOpacity={active ? (e.subtle ? 0.42 : 0.78) : 0.12}
                  strokeDasharray={e.subtle ? "4 5" : undefined}
                />
                {!e.subtle && (
                  <path
                    d={d}
                    stroke="#ffffff"
                    strokeWidth="1.7"
                    strokeDasharray="5 12"
                    strokeOpacity={active ? 0.68 : 0.06}
                    className="vec-flow-line"
                  />
                )}
              </g>
            );
          })}
        </g>

        {/* 15 Pipeline Cards */}
        {CARDS.map((c) => {
          const box = cardCoords[c.id];
          const active = isActive(c.id);
          const selected = selectedId === c.id;
          return (
            <g
              key={c.id}
              transform={`translate(${box.x}, ${box.y})`}
              opacity={active ? 1 : 0.22}
              style={{ cursor: "pointer" }}
              filter="url(#lx-ep-shadow)"
              onClick={() => toggleSelect(c.id)}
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
                width={CARD_W}
                height={CARD_H}
                rx="14"
                ry="14"
                fill={selected ? "url(#lx-ep-card-active)" : "url(#lx-ep-card-fill)"}
                stroke={c.color}
                strokeOpacity={selected ? 0.98 : 0.56}
                strokeWidth={selected ? 2.4 : 1.5}
              />
              <rect
                x="14"
                y="14"
                width="148"
                height="22"
                rx="11"
                ry="11"
                fill="rgba(15,23,42,0.92)"
                stroke={c.color}
                strokeOpacity="0.48"
                strokeWidth="1"
              />
              <text
                x="24"
                y="28.5"
                fill={c.color}
                fontSize="10"
                fontWeight="800"
                letterSpacing="0.06em"
              >
                {c.pill}
              </text>
              <text x="16" y="64" fill="#f8fafc" fontSize="14.5" fontWeight="700">
                {c.title}
              </text>
              <line
                x1="16"
                y1="80"
                x2={CARD_W - 16}
                y2="80"
                stroke="rgba(148,163,184,0.18)"
                strokeWidth="1"
              />
              <text x="16" y="106" fill="#cbd5e1" fontSize="12" fontWeight="600">
                {c.line1}
              </text>
              <text x="16" y="132" fill="#94a3b8" fontSize="11.5" fontWeight="500">
                {c.line2}
              </text>
            </g>
          );
        })}

        {/* Legend bar safely anchored inside bottom clearance */}
        <g transform="translate(38, 788)">
          <rect
            x="0"
            y="0"
            width="640"
            height="32"
            rx="16"
            ry="16"
            fill="rgba(15,23,42,0.88)"
            stroke="rgba(148,163,184,0.24)"
            strokeWidth="1"
          />
          <circle cx="20" cy="16" r="4" fill="#38bdf8" />
          <text x="30" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Evidence
          </text>
          <circle cx="106" cy="16" r="4" fill="#f59e0b" />
          <text x="116" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            4 Filing Laws
          </text>
          <circle cx="218" cy="16" r="4" fill="#a855f7" />
          <text x="228" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            5 Scoring Rules
          </text>
          <circle cx="344" cy="16" r="4" fill="#f43f5e" />
          <text x="354" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Cascade Blockers
          </text>
          <circle cx="482" cy="16" r="4" fill="#10b981" />
          <text x="492" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Tiers &amp; Modes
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
