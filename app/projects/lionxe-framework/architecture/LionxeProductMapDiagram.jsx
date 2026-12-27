"use client";

import React, { useState, useMemo } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Interactive Vector Architecture Map (Diagram #1) for LIONXE™ Quality Framework.
 * 5 domain branches + 20 leaf nodes + 1 central hub = 26 interactive vector nodes.
 * Strict half-height rounded capsules (rx={h/2}), omitted inner SVG viewBox, >= 104px bottom clearance.
 */

const HUB = {
  id: "hub",
  x: 740,
  y: 400,
  w: 276,
  h: 106,
  title: "LIONXE™ FRAMEWORK",
  sub: "4 Gates · 16 Criteria · 400 Pts",
  desc: "Sequential 4-gate quality doctrine and Next.js 14 interactive prototype separating compounding authority assets from fragile, non-compliant, or commodity builds.",
};

const BRANCHES = [
  {
    id: "b1",
    x: 368,
    y: 136,
    w: 224,
    h: 58,
    color: "#38bdf8",
    label: "4-Gate Scoring Doctrine",
    sub: "Rubric v1.0 · 400 Points",
    desc: "Sequential L → IO → N → XE evaluation matrix where upstream foundation and integrity failures trigger cascade disqualification.",
    leaves: [
      {
        id: "l1a",
        x: 108,
        y: 52,
        w: 176,
        h: 40,
        label: "L · Long-Term Logic",
        desc: "Gate 1 (Post-Flood Collapse Rule): strategy-altitude durability, directional clarity, discipline, and forward risk.",
      },
      {
        id: "l1b",
        x: 108,
        y: 108,
        w: 176,
        h: 40,
        label: "IO · Internal Opt.",
        desc: "Gate 2 (Weakest Link Axiom): execution-altitude technical foundation, presentation, reach systems, and upkeep.",
      },
      {
        id: "l1c",
        x: 108,
        y: 164,
        w: 176,
        h: 40,
        label: "N · Non-Neg. Integrity",
        desc: "Gate 3 (Cost-Indifferent Mandate): claim accuracy, rule compliance, transparency, and absence of manipulation.",
      },
      {
        id: "l1d",
        x: 108,
        y: 220,
        w: 176,
        h: 40,
        label: "XE · Distinction",
        desc: "Gate 4 (Commodity Threshold Law): articulated distinction, recognizable identity, practical moat, and renewal.",
      },
    ],
  },
  {
    id: "b2",
    x: 332,
    y: 428,
    w: 224,
    h: 58,
    color: "#f59e0b",
    label: "Epistemology & Laws",
    sub: "3 Principles · 9 Rules",
    desc: "Formal epistemic boundaries preventing missing data from being scored as failure and stopping single flaws from being double-counted.",
    leaves: [
      {
        id: "l2a",
        x: 108,
        y: 344,
        w: 176,
        h: 40,
        label: "No-Evidence Rule (6)",
        desc: "Missing public proof defaults to 6 (96/400 neutral baseline); 0 strictly requires affirmative failure evidence.",
      },
      {
        id: "l2b",
        x: 108,
        y: 400,
        w: 176,
        h: 40,
        label: "5 Scoring Rules",
        desc: "Altitude Rule, Fast-Fail Clause, Proportionality, Composite Scoring, and transparent Evidence Ceiling.",
      },
      {
        id: "l2c",
        x: 108,
        y: 456,
        w: 176,
        h: 40,
        label: "4 Filing Laws",
        desc: "Domain Purity, Violation Homing (exclusively in Pillar N), Facet Rule, and Primary Evidence home.",
      },
      {
        id: "l2d",
        x: 108,
        y: 512,
        w: 176,
        h: 40,
        label: "6 Sector Lenses",
        desc: "Calibrates assessEvidence vs. certEvidence across websites, SaaS, businesses, media, infrastructure, and strategy.",
      },
    ],
  },
  {
    id: "b3",
    x: 1112,
    y: 136,
    w: 224,
    h: 58,
    color: "#a855f7",
    label: "Web Prototype App",
    sub: "Next.js 14.1.4 · React 18",
    desc: "Public interactive blueprint (sufi0900/lionxe) exposing the 16-criterion rubric, live score simulator, and custom diagnostic report visuals.",
    leaves: [
      {
        id: "l3a",
        x: 1372,
        y: 52,
        w: 176,
        h: 40,
        label: "Interactive Rubric UI",
        desc: "RubricPageClient.tsx and 4 dedicated gate routes with structured pillar metadata (lib/pillarSEO.ts).",
      },
      {
        id: "l3b",
        x: 1372,
        y: 108,
        w: 176,
        h: 40,
        label: "400-Pt Simulator",
        desc: "Discrete 0/6/12/18/25 anchor simulation computing live pillar totals, tier placement, and cascade blockers.",
      },
      {
        id: "l3c",
        x: 1372,
        y: 164,
        w: 176,
        h: 40,
        label: "33 Report Visuals",
        desc: "Bespoke React & Recharts components (LionxeGateDiagram, LionxeScorecard, TrustGapInfographic, etc.).",
      },
      {
        id: "l3d",
        x: 1372,
        y: 220,
        w: 176,
        h: 40,
        label: "Audits & Field Proof",
        desc: "Validates against 72/400 anonymized 87-site audit and 60/400 public assessment prototype (Domain Purity).",
      },
    ],
  },
  {
    id: "b4",
    x: 1148,
    y: 428,
    w: 224,
    h: 58,
    color: "#22c55e",
    label: "Data, Cache & Export",
    sub: "Sanity 3 · Redis · PDF",
    desc: "Multi-tier CMS, offline-capable React Query persistence, Upstash Redis caching, Puppeteer PDF dossiers, and machine-readable endpoints.",
    leaves: [
      {
        id: "l4a",
        x: 1372,
        y: 344,
        w: 176,
        h: 40,
        label: "Sanity CMS 3",
        desc: "Structured schemas (blogs, seo, complextable, brands) with webhook-driven cache invalidation.",
      },
      {
        id: "l4b",
        x: 1372,
        y: 400,
        w: 176,
        h: 40,
        label: "React Query + IDB",
        desc: "Client-side TanStack React Query paired with IndexedDB persistence and offline status monitoring.",
      },
      {
        id: "l4c",
        x: 1372,
        y: 456,
        w: 176,
        h: 40,
        label: "Upstash Redis Cache",
        desc: "Server-side /api/unified-cache and /api/sanity-cache routes invalidated by /api/sanity-update-webhook.",
      },
      {
        id: "l4d",
        x: 1372,
        y: 512,
        w: 176,
        h: 40,
        label: "Puppeteer PDF + OG",
        desc: "/api/export-pdf dossier renderer, dynamic /api/og cards, /llms.txt, and /audits/[slug].md Markdown twins.",
      },
    ],
  },
  {
    id: "b5",
    x: 740,
    y: 668,
    w: 244,
    h: 58,
    color: "#f43f5e",
    label: "Governance & Synergy",
    sub: "Legal Gates & Adoption",
    desc: "Enforces deterministic disqualification, honest preview posture, Right-of-Reply legal prerequisites, and cross-product adoption.",
    leaves: [
      {
        id: "l5a",
        x: 344,
        y: 786,
        w: 186,
        h: 40,
        label: "Cascade Disqualifier",
        desc: "Hard rule: any single 0-score criterion or any pillar < 15/100 immediately triggers DISQUALIFIED status.",
      },
      {
        id: "l5b",
        x: 598,
        y: 786,
        w: 196,
        h: 40,
        label: "Right-of-Reply Gate",
        desc: "Commercial certification parked until domain panels, timestamped archives, and Right-of-Reply policies exist.",
      },
      {
        id: "l5c",
        x: 866,
        y: 786,
        w: 196,
        h: 40,
        label: "3 Operating Modes",
        desc: "Audit Mode (diagnose), Architect Mode (build DoItWithAI.tools cleanly), and Lens Mode (roadmap filter).",
      },
      {
        id: "l5d",
        x: 1126,
        y: 786,
        w: 186,
        h: 40,
        label: "ContentGrit Synergy",
        desc: "Transfers No-Evidence Default, Evidence Ceiling, and Domain Purity directly into ContentGrit's CA (0–100) rubric.",
      },
    ],
  },
];

function cubicPath(x1, y1, x2, y2, vertical = false) {
  if (vertical) {
    const my = (y1 + y2) / 2;
    return `M ${x1} ${y1} C ${x1} ${my}, ${x2} ${my}, ${x2} ${y2}`;
  }
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}

export default function LionxeProductMapDiagram({ mermaidSource }) {
  const [selectedId, setSelectedId] = useState(null);
  const [hovered, setHovered] = useState(null);

  const relatedSet = useMemo(() => {
    if (!selectedId) return null;
    const set = new Set([selectedId, "hub"]);
    if (selectedId === "hub") {
      BRANCHES.forEach((b) => {
        set.add(b.id);
        b.leaves.forEach((l) => set.add(l.id));
      });
      return set;
    }
    for (const b of BRANCHES) {
      if (b.id === selectedId) {
        b.leaves.forEach((l) => set.add(l.id));
        return set;
      }
      if (b.leaves.some((l) => l.id === selectedId)) {
        set.add(b.id);
        return set;
      }
    }
    return set;
  }, [selectedId]);

  const isActive = (id) => !relatedSet || relatedSet.has(id);
  const toggleSelect = (id) => setSelectedId((prev) => (prev === id ? null : id));

  return (
    <VectorDiagramCanvas
      title="LIONXE™ Quality Framework — Complete Architecture Map (26 Nodes)"
      subtitle="5 domain branches · 4 sequential gates · epistemic laws · Next.js 14 & Sanity 3 prototype · click any node to trace lineage"
      viewBoxWidth={1480}
      viewBoxHeight={940}
      mermaidSource={mermaidSource}
    >
      <svg
        width="100%"
        height="100%"
        className="arch-vec-svg"
        role="img"
        aria-label="Interactive LIONXE Quality Framework architecture map spanning 4-gate scoring doctrine, epistemic filing laws, Next.js 14 prototype, Sanity 3 and Redis caching, and governance synergy"
      >
        <defs>
          <radialGradient id="lx-pm-hub-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#a855f7" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lx-pm-hub-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0f2942" />
            <stop offset="50%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="lx-pm-card-fill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#162033" />
            <stop offset="100%" stopColor="#0d1525" />
          </linearGradient>
          <linearGradient id="lx-pm-card-active" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <filter id="lx-pm-shadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#020617" floodOpacity="0.55" />
          </filter>
        </defs>

        {/* Subtle ambient halo behind central hub */}
        <circle cx={HUB.x} cy={HUB.y} r="230" fill="url(#lx-pm-hub-glow)" className="vec-pulse" />

        {/* Hub -> Branch Connectors + Branch -> Leaf Connectors */}
        <g fill="none">
          {BRANCHES.map((b) => {
            const isBottom = b.id === "b5";
            const isLeft = b.x < HUB.x;
            const hx = isBottom ? HUB.x : isLeft ? HUB.x - HUB.w / 2 : HUB.x + HUB.w / 2;
            const hy = isBottom ? HUB.y + HUB.h / 2 : HUB.y;
            const bx = isBottom ? b.x : isLeft ? b.x + b.w / 2 : b.x - b.w / 2;
            const by = isBottom ? b.y - b.h / 2 : b.y;
            const hubToBranchD = cubicPath(hx, hy, bx, by, isBottom);
            const activeBranch = isActive(b.id);

            return (
              <g key={`edges-${b.id}`}>
                {/* Hub -> Branch base curve */}
                <path
                  d={hubToBranchD}
                  stroke={b.color}
                  strokeWidth={activeBranch ? 2.6 : 1.5}
                  strokeOpacity={activeBranch ? 0.85 : 0.16}
                />
                {/* Live flowing white signal dash */}
                <path
                  d={hubToBranchD}
                  stroke="#ffffff"
                  strokeWidth="2.1"
                  strokeDasharray="6 14"
                  strokeOpacity={activeBranch ? 0.72 : 0.08}
                  className="vec-flow-line"
                />

                {/* Branch -> Leaf curves */}
                {b.leaves.map((l) => {
                  const sx = isBottom ? b.x : isLeft ? b.x - b.w / 2 : b.x + b.w / 2;
                  const sy = isBottom ? b.y + b.h / 2 : b.y;
                  const lx = isBottom ? l.x : isLeft ? l.x + l.w / 2 : l.x - l.w / 2;
                  const ly = isBottom ? l.y - l.h / 2 : l.y;
                  const leafD = cubicPath(sx, sy, lx, ly, isBottom);
                  const activeLeaf = isActive(l.id);

                  return (
                    <g key={`edge-${l.id}`}>
                      <path
                        d={leafD}
                        stroke={b.color}
                        strokeWidth={activeLeaf ? 2 : 1.2}
                        strokeOpacity={activeLeaf ? 0.65 : 0.14}
                      />
                      <path
                        d={leafD}
                        stroke="#f8fafc"
                        strokeWidth="1.4"
                        strokeDasharray="4 12"
                        strokeOpacity={activeLeaf ? 0.48 : 0.05}
                        className="vec-flow-line"
                      />
                    </g>
                  );
                })}
              </g>
            );
          })}
        </g>

        {/* Central Hub Node */}
        <g
          transform={`translate(${HUB.x - HUB.w / 2}, ${HUB.y - HUB.h / 2})`}
          opacity={isActive("hub") ? 1 : 0.25}
          style={{ cursor: "pointer" }}
          filter="url(#lx-pm-shadow)"
          onClick={() => toggleSelect("hub")}
          onMouseEnter={() =>
            setHovered({
              title: HUB.title,
              sub: HUB.sub,
              desc: HUB.desc,
              color: "#38bdf8",
            })
          }
          onMouseLeave={() => setHovered(null)}
        >
          <rect
            x="0"
            y="0"
            width={HUB.w}
            height={HUB.h}
            rx="20"
            ry="20"
            fill="url(#lx-pm-hub-fill)"
            stroke="#38bdf8"
            strokeWidth={selectedId === "hub" ? 2.8 : 2}
          />
          <rect
            x="64"
            y="14"
            width="148"
            height="22"
            rx="11"
            ry="11"
            fill="rgba(56,189,248,0.16)"
            stroke="rgba(56,189,248,0.48)"
            strokeWidth="1"
          />
          <text
            x={HUB.w / 2}
            y="29"
            textAnchor="middle"
            fill="#7dd3fc"
            fontSize="10.5"
            fontWeight="700"
            letterSpacing="0.08em"
          >
            4-GATE QUALITY OS
          </text>
          <text
            x={HUB.w / 2}
            y="60"
            textAnchor="middle"
            fill="#f8fafc"
            fontSize="16.5"
            fontWeight="800"
            letterSpacing="0.02em"
          >
            {HUB.title}
          </text>
          <text
            x={HUB.w / 2}
            y="84"
            textAnchor="middle"
            fill="#cbd5e1"
            fontSize="12"
            fontWeight="600"
          >
            {HUB.sub}
          </text>
        </g>

        {/* 5 Domain Branch Nodes */}
        {BRANCHES.map((b) => {
          const active = isActive(b.id);
          const selected = selectedId === b.id;
          return (
            <g
              key={b.id}
              transform={`translate(${b.x - b.w / 2}, ${b.y - b.h / 2})`}
              opacity={active ? 1 : 0.22}
              style={{ cursor: "pointer" }}
              filter="url(#lx-pm-shadow)"
              onClick={() => toggleSelect(b.id)}
              onMouseEnter={() =>
                setHovered({
                  title: b.label,
                  sub: b.sub,
                  desc: b.desc,
                  color: b.color,
                })
              }
              onMouseLeave={() => setHovered(null)}
            >
              <rect
                x="0"
                y="0"
                width={b.w}
                height={b.h}
                rx="14"
                ry="14"
                fill={selected ? "url(#lx-pm-card-active)" : "url(#lx-pm-card-fill)"}
                stroke={b.color}
                strokeWidth={selected ? 2.4 : 1.7}
              />
              <circle cx="18" cy={b.h / 2} r="4.5" fill={b.color} />
              <text x="32" y="25" fill="#f8fafc" fontSize="13.5" fontWeight="700">
                {b.label}
              </text>
              <text x="32" y="43" fill="#94a3b8" fontSize="11" fontWeight="500">
                {b.sub}
              </text>
            </g>
          );
        })}

        {/* 20 Leaf Nodes */}
        {BRANCHES.map((b) =>
          b.leaves.map((l) => {
            const active = isActive(l.id);
            const selected = selectedId === l.id;
            return (
              <g
                key={l.id}
                transform={`translate(${l.x - l.w / 2}, ${l.y - l.h / 2})`}
                opacity={active ? 1 : 0.22}
                style={{ cursor: "pointer" }}
                onClick={() => toggleSelect(l.id)}
                onMouseEnter={() =>
                  setHovered({
                    title: l.label,
                    sub: `${b.label} · ${b.sub}`,
                    desc: l.desc,
                    color: b.color,
                  })
                }
                onMouseLeave={() => setHovered(null)}
              >
                <rect
                  x="0"
                  y="0"
                  width={l.w}
                  height={l.h}
                  rx={l.h / 2}
                  ry={l.h / 2}
                  fill={selected ? "url(#lx-pm-card-active)" : "url(#lx-pm-card-fill)"}
                  stroke={b.color}
                  strokeOpacity={selected ? 0.95 : 0.55}
                  strokeWidth={selected ? 2 : 1.3}
                />
                <text
                  x={l.w / 2}
                  y={l.h / 2 + 4.5}
                  textAnchor="middle"
                  fill="#e2e8f0"
                  fontSize="12"
                  fontWeight="600"
                >
                  {l.label}
                </text>
              </g>
            );
          })
        )}

        {/* Legend bar anchored safely inside bottom-left above bottom clearance */}
        <g transform="translate(36, 868)">
          <rect
            x="0"
            y="0"
            width="548"
            height="32"
            rx="16"
            ry="16"
            fill="rgba(15,23,42,0.86)"
            stroke="rgba(148,163,184,0.24)"
            strokeWidth="1"
          />
          <circle cx="20" cy="16" r="4" fill="#38bdf8" />
          <text x="30" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            4-Gate Rubric
          </text>
          <circle cx="122" cy="16" r="4" fill="#f59e0b" />
          <text x="132" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Epistemology
          </text>
          <circle cx="222" cy="16" r="4" fill="#a855f7" />
          <text x="232" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Next.js App
          </text>
          <circle cx="316" cy="16" r="4" fill="#22c55e" />
          <text x="326" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Data &amp; Export
          </text>
          <circle cx="424" cy="16" r="4" fill="#f43f5e" />
          <text x="434" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Governance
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
