"use client";

import React, { useState, useMemo } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Interactive Vector System Diagram (Diagram #2) for LIONXE™ Quality Framework.
 * Models the 3-tier sequential evaluation architecture:
 * 4 Sequential Gates (Altitude-Separated) -> Discrete Anchor & Cascade Disqualifier Engine -> 6-Tier Outcomes.
 * Strict half-height capsules (rx={h/2}), omitted inner SVG viewBox, >= 48px container headers, >= 104px bottom clearance.
 */

const TIERS = [
  {
    id: "tier1",
    x: 40,
    y: 28,
    w: 1460,
    h: 196,
    color: "#38bdf8",
    eyebrow: "TIER 01 · FOUR SEQUENTIAL GATES & ALTITUDE BOUNDARIES (16 CRITERIA · 400 PTS MAX)",
    subtitle: "Strict L → IO → N → XE Evaluation Order · Upstream Foundation Failures Cascade Downstream",
  },
  {
    id: "tier2",
    x: 40,
    y: 318,
    w: 1460,
    h: 222,
    color: "#f59e0b",
    eyebrow: "TIER 02 · DISCRETE ANCHOR QUANTIZER & DETERMINISTIC CASCADE ENGINE",
    subtitle: "5-Point Non-Linear Anchor Math (0 · 6 · 12 · 18 · 25) + Automatic Blocking-Issue Evaluation",
  },
  {
    id: "tier3",
    x: 40,
    y: 634,
    w: 1460,
    h: 196,
    color: "#10b981",
    eyebrow: "TIER 03 · VERDICT CLASSIFICATION & 6-TIER CERTIFICATION OUTCOMES",
    subtitle: "Separating Disqualified & Collapsed Architectures From Verified Compounding Authority Assets",
  },
];

const NODES = [
  // Tier 1 (y=102..200, h=98)
  {
    id: "t1_l",
    tier: "tier1",
    x: 72,
    y: 102,
    w: 324,
    h: 98,
    color: "#38bdf8",
    badge: "GATE 1 · STRATEGY ONLY",
    title: "L · Long-Term Logic",
    meta: "L1–L4 · Post-Flood Collapse Rule",
    desc: "Model & strategy altitude only: Directional Clarity, Foundational Durability, Decision Discipline, and Resilience & Forward Risk.",
  },
  {
    id: "t1_io",
    tier: "tier1",
    x: 428,
    y: 102,
    w: 324,
    h: 98,
    color: "#38bdf8",
    badge: "GATE 2 · EXECUTION ONLY",
    title: "IO · Internal Optimization",
    meta: "IO1–IO4 · Weakest Link Axiom",
    desc: "Execution altitude only: Technical Foundation, Output & Presentation Quality, Visibility & Reach Systems, and Operational Upkeep.",
  },
  {
    id: "t1_n",
    tier: "tier1",
    x: 784,
    y: 102,
    w: 324,
    h: 98,
    color: "#f43f5e",
    badge: "GATE 3 · VIOLATION HOME",
    title: "N · Non-Negotiable Integrity",
    meta: "N1–N4 · Cost-Indifferent Mandate",
    desc: "Exclusive home for compliance & integrity: Claim Accuracy, Rule Compliance, Transparency, and Absence of Manipulation.",
  },
  {
    id: "t1_xe",
    tier: "tier1",
    x: 1140,
    y: 102,
    w: 324,
    h: 98,
    color: "#a855f7",
    badge: "GATE 4 · MOAT & RENEWAL",
    title: "XE · eXceptional Distinction",
    meta: "XE1–XE4 · Commodity Threshold Law",
    desc: "Defensible differentiation: Articulated Distinction, Recognizable Identity, Distinction in Practice, and Enduring Relevance.",
  },

  // Tier 2 (y=392..514, h=122)
  {
    id: "t2_anchor",
    tier: "tier2",
    x: 72,
    y: 392,
    w: 324,
    h: 122,
    color: "#f59e0b",
    badge: "QUANTIZER · 5 ANCHORS",
    title: "Discrete Anchor Scale",
    meta: "0 · 6 · 12 · 18 · 25 pts/criterion",
    desc: "Eliminates subjective gut-feel scores (no 14s or 19s). Sixteen 25s equal 400/400 Platinum; every jump reflects verified entity states.",
  },
  {
    id: "t2_baseline",
    tier: "tier2",
    x: 428,
    y: 392,
    w: 324,
    h: 122,
    color: "#f59e0b",
    badge: "NO-EVIDENCE RULE",
    title: "96/400 Neutral Baseline",
    meta: "16 × 6 default · Evidence Ceiling",
    desc: "Missing public proof scores 6 (unconfirmed), never 0 and never blank. Public assessments disclose this structural ceiling openly.",
  },
  {
    id: "t2_altitude",
    tier: "tier2",
    x: 784,
    y: 392,
    w: 324,
    h: 122,
    color: "#f59e0b",
    badge: "DOMAIN PURITY",
    title: "Altitude & Purity Firewall",
    meta: "Zero cross-pillar score inflation",
    desc: "Strong execution (e.g., PageSpeed 91/89 earning IO1: 12) is credited fairly without ever rescuing a broken strategy in L or violation in N.",
  },
  {
    id: "t2_blocker",
    tier: "tier2",
    x: 1140,
    y: 392,
    w: 324,
    h: 122,
    color: "#f43f5e",
    badge: "HARD DISQUALIFIER",
    title: "Dynamic Cascade Gate",
    meta: "any score === 0 || pillar < 15",
    desc: "Computed deterministically across all 16 criteria and 4 pillar totals—preventing manual omissions (such as XE3: 0) from slipping past review.",
  },

  // Tier 3 (y=708..806, h=98, 3 wide cards)
  {
    id: "t3_dq",
    tier: "tier3",
    x: 72,
    y: 708,
    w: 446,
    h: 98,
    color: "#f43f5e",
    badge: "CASCADE DISQUALIFIED",
    title: "Hard Fail / Does Not Pass (0–199)",
    meta: "Proven in 72/400 (87-Site) & 60/400 (Public Test)",
    desc: "Triggered by any 0-score criterion or any pillar below 15/100. Rules out cosmetic patching and mandates structural redesign.",
  },
  {
    id: "t3_mid",
    tier: "tier3",
    x: 547,
    y: 708,
    w: 446,
    h: 98,
    color: "#f59e0b",
    badge: "REMEDIATION BANDS",
    title: "Below Threshold & Conditional Pass",
    meta: "200–299 Below Threshold · 300–349 Conditional",
    desc: "Zero hard blockers present, but execution weak links, unverified evidence ceilings, or thin differentiation hold the asset below certification.",
  },
  {
    id: "t3_cert",
    tier: "tier3",
    x: 1022,
    y: 708,
    w: 446,
    h: 98,
    color: "#10b981",
    badge: "COMPOUNDING AUTHORITY",
    title: "Certified / Gold / Platinum (350–400)",
    meta: "350–379 Certified · 380–399 Gold · 400 Platinum",
    desc: "All 4 sequential gates cleared with zero blocking failures, verified primary evidence, and durable defensible distinction.",
  },
];

const EDGES = [
  // Sequential gate-to-gate flow inside Tier 1
  { id: "e_l_io", from: "t1_l", to: "t1_io", color: "#38bdf8", horiz: true },
  { id: "e_io_n", from: "t1_io", to: "t1_n", color: "#38bdf8", horiz: true },
  { id: "e_n_xe", from: "t1_n", to: "t1_xe", color: "#a855f7", horiz: true },

  // Tier 1 -> Tier 2 vertical feeds
  { id: "e1", from: "t1_l", to: "t2_anchor", color: "#38bdf8", pill: "L1–L4 anchors" },
  { id: "e2", from: "t1_io", to: "t2_baseline", color: "#f59e0b", pill: "Missing -> 6" },
  { id: "e3", from: "t1_n", to: "t2_altitude", color: "#f43f5e", pill: "Violation home" },
  { id: "e4", from: "t1_xe", to: "t2_blocker", color: "#a855f7", pill: "0 / <15 check" },

  // Cross-links inside Tier 2 -> Tier 3
  { id: "e5", from: "t2_anchor", to: "t3_dq", color: "#f43f5e", pill: "0-score proof" },
  { id: "e6", from: "t2_baseline", to: "t3_mid", color: "#f59e0b", pill: "Ceiling capped" },
  { id: "e7", from: "t2_altitude", to: "t3_mid", color: "#f59e0b" },
  { id: "e8", from: "t2_blocker", to: "t3_dq", color: "#f43f5e" },
  { id: "e9", from: "t2_blocker", to: "t3_cert", color: "#10b981", pill: "0 blockers & >=350" },
];

export default function LionxeCascadeEngineDiagram({ mermaidSource }) {
  const [selectedId, setSelectedId] = useState(null);
  const [hovered, setHovered] = useState(null);

  const nodeMap = useMemo(() => {
    const map = {};
    NODES.forEach((n) => {
      map[n.id] = n;
    });
    return map;
  }, []);

  const relatedSet = useMemo(() => {
    if (!selectedId) return null;
    const set = new Set([selectedId]);
    let changed = true;
    while (changed) {
      changed = false;
      EDGES.forEach((e) => {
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
      title="LIONXE™ 4-Gate Sequential Cascade & Disqualification Engine (11 Nodes)"
      subtitle="3-tier scoring architecture · altitude separation · 5-point discrete anchors · deterministic cascade disqualification · click any node to trace"
      viewBoxWidth={1540}
      viewBoxHeight={940}
      mermaidSource={mermaidSource}
    >
      <svg
        width="100%"
        height="100%"
        className="arch-vec-svg"
        role="img"
        aria-label="Three-tier LIONXE 4-Gate Sequential Cascade and Disqualification Engine diagram showing L, IO, N, XE gates, discrete 0/6/12/18/25 anchor quantization, No-Evidence 96/400 baseline, and 6-tier outcomes"
      >
        <defs>
          <linearGradient id="lx-ce-tier-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(15,23,42,0.78)" />
            <stop offset="100%" stopColor="rgba(9,13,24,0.88)" />
          </linearGradient>
          <linearGradient id="lx-ce-card-fill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#162136" />
            <stop offset="100%" stopColor="#0c1322" />
          </linearGradient>
          <linearGradient id="lx-ce-card-active" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <filter id="lx-ce-shadow" x="-12%" y="-12%" width="124%" height="124%">
            <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#020617" floodOpacity="0.52" />
          </filter>
          <marker
            id="lx-ce-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#94a3b8" />
          </marker>
        </defs>

        {/* 3 Horizontal Tier Containers with dedicated 48px header bands */}
        {TIERS.map((t) => (
          <g key={t.id}>
            <rect
              x={t.x}
              y={t.y}
              width={t.w}
              height={t.h}
              rx="18"
              ry="18"
              fill="url(#lx-ce-tier-bg)"
              stroke={t.color}
              strokeOpacity="0.34"
              strokeWidth="1.4"
            />
            <line
              x1={t.x + 20}
              y1={t.y + 48}
              x2={t.x + t.w - 20}
              y2={t.y + 48}
              stroke={t.color}
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <circle cx={t.x + 24} cy={t.y + 24} r="4.5" fill={t.color} />
            <text
              x={t.x + 38}
              y={t.y + 28}
              fill="#f8fafc"
              fontSize="12.5"
              fontWeight="800"
              letterSpacing="0.06em"
            >
              {t.eyebrow}
            </text>
            <text
              x={t.x + t.w - 22}
              y={t.y + 28}
              textAnchor="end"
              fill="#94a3b8"
              fontSize="11.5"
              fontWeight="500"
            >
              {t.subtitle}
            </text>
          </g>
        ))}

        {/* Connectors + Inter-Tier Transition Pills */}
        <g fill="none">
          {EDGES.map((e) => {
            const a = nodeMap[e.from];
            const b = nodeMap[e.to];
            const active = isActive(e.from) && isActive(e.to);

            if (e.horiz) {
              const x1 = a.x + a.w;
              const y1 = a.y + a.h / 2;
              const x2 = b.x;
              const y2 = b.y + b.h / 2;
              const d = `M ${x1} ${y1} L ${x2} ${y2}`;
              return (
                <g key={e.id}>
                  <path
                    d={d}
                    stroke={e.color}
                    strokeWidth={active ? 2.2 : 1.3}
                    strokeOpacity={active ? 0.78 : 0.14}
                    markerEnd="url(#lx-ce-arrow)"
                  />
                  <path
                    d={d}
                    stroke="#ffffff"
                    strokeWidth="1.6"
                    strokeDasharray="4 10"
                    strokeOpacity={active ? 0.65 : 0.06}
                    className="vec-flow-line"
                  />
                </g>
              );
            }

            const x1 = a.x + a.w / 2;
            const y1 = a.y + a.h;
            const x2 = b.x + b.w / 2;
            const y2 = b.y;
            const my = (y1 + y2) / 2;
            const d = `M ${x1} ${y1} C ${x1} ${my}, ${x2} ${my}, ${x2} ${y2}`;
            const px = (x1 + x2) / 2;
            const py = my;

            return (
              <g key={e.id}>
                <path
                  d={d}
                  stroke={e.color}
                  strokeWidth={active ? 2.4 : 1.3}
                  strokeOpacity={active ? 0.8 : 0.14}
                  markerEnd="url(#lx-ce-arrow)"
                />
                <path
                  d={d}
                  stroke="#ffffff"
                  strokeWidth="1.8"
                  strokeDasharray="5 12"
                  strokeOpacity={active ? 0.68 : 0.06}
                  className="vec-flow-line"
                />
                {e.pill && (
                  <g transform={`translate(${px - 62}, ${py - 12})`} opacity={active ? 1 : 0.2}>
                    <rect
                      x="0"
                      y="0"
                      width="124"
                      height="24"
                      rx="12"
                      ry="12"
                      fill="#0b1220"
                      stroke={e.color}
                      strokeOpacity="0.65"
                      strokeWidth="1.1"
                    />
                    <text
                      x="62"
                      y="15.5"
                      textAnchor="middle"
                      fill="#e2e8f0"
                      fontSize="10.5"
                      fontWeight="700"
                    >
                      {e.pill}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </g>

        {/* 11 Interactive Node Cards */}
        {NODES.map((n) => {
          const active = isActive(n.id);
          const selected = selectedId === n.id;
          return (
            <g
              key={n.id}
              transform={`translate(${n.x}, ${n.y})`}
              opacity={active ? 1 : 0.22}
              style={{ cursor: "pointer" }}
              filter="url(#lx-ce-shadow)"
              onClick={() => toggleSelect(n.id)}
              onMouseEnter={() =>
                setHovered({
                  title: n.title,
                  sub: n.badge,
                  desc: n.desc,
                  color: n.color,
                })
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
                fill={selected ? "url(#lx-ce-card-active)" : "url(#lx-ce-card-fill)"}
                stroke={n.color}
                strokeOpacity={selected ? 0.98 : 0.58}
                strokeWidth={selected ? 2.4 : 1.5}
              />
              <rect
                x="14"
                y="12"
                width="172"
                height="20"
                rx="10"
                ry="10"
                fill="rgba(15,23,42,0.9)"
                stroke={n.color}
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <text
                x="24"
                y="25.5"
                fill={n.color}
                fontSize="9.8"
                fontWeight="800"
                letterSpacing="0.06em"
              >
                {n.badge}
              </text>
              <text x="16" y="56" fill="#f8fafc" fontSize="14.5" fontWeight="700">
                {n.title}
              </text>
              <text x="16" y="79" fill="#94a3b8" fontSize="12" fontWeight="500">
                {n.meta}
              </text>
            </g>
          );
        })}

        {/* Legend bar safely inside bottom clearance */}
        <g transform="translate(40, 868)">
          <rect
            x="0"
            y="0"
            width="572"
            height="32"
            rx="16"
            ry="16"
            fill="rgba(15,23,42,0.88)"
            stroke="rgba(148,163,184,0.24)"
            strokeWidth="1"
          />
          <circle cx="20" cy="16" r="4" fill="#38bdf8" />
          <text x="30" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Sequential Gates
          </text>
          <circle cx="144" cy="16" r="4" fill="#f59e0b" />
          <text x="154" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Anchor &amp; Baseline Math
          </text>
          <circle cx="298" cy="16" r="4" fill="#f43f5e" />
          <text x="308" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Cascade Disqualifier
          </text>
          <circle cx="446" cy="16" r="4" fill="#10b981" />
          <text x="456" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Certified Tiers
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
