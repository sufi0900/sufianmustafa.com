"use client";

import React, { useState, useMemo } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Interactive Vector System Architecture (Diagram #2) for Enterprise 87-Site Forensic Audit.
 * Models the 3-tier causal chain: Legacy Multi-Domain Fleet -> 8-Layer Forensic Engine -> Collapse & Risk Horizon.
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
    eyebrow: "TIER 01 · AUDITED LEGACY FOOTPRINT (PART I BASELINE)",
    subtitle: "Anonymized US Home Services Network · 87 Active Location Microsites",
  },
  {
    id: "tier2",
    x: 40,
    y: 318,
    w: 1460,
    h: 222,
    color: "#f59e0b",
    eyebrow: "TIER 02 · 8-LAYER FORENSIC ROOT-CAUSE ENGINE (PART II · CH 03–10)",
    subtitle: "Deterministic URL Multiplication, SERP Sampling, Compliance Audit & 5-Lens Org Matrix",
  },
  {
    id: "tier3",
    x: 40,
    y: 634,
    w: 1460,
    h: 196,
    color: "#f43f5e",
    eyebrow: "TIER 03 · SYSTEMIC COLLAPSE & EXECUTIVE MANDATE (PART III · CH 11–16)",
    subtitle: "Quantified Expansion Cliff, Organizational Trap & Clean-Slate Authority Mandate",
  },
];

const NODES = [
  // Tier 1 (y=102..200, h=98)
  {
    id: "t1_domains",
    tier: "tier1",
    x: 72,
    y: 102,
    w: 324,
    h: 98,
    color: "#38bdf8",
    badge: "INFRASTRUCTURE",
    title: "87 US Location Microsites",
    meta: "25 base pages × 104 city swaps",
    desc: "87 near-identical regional domains deployed on cloned templates, splitting domain authority and triggering doorway-network heuristics.",
  },
  {
    id: "t1_content",
    tier: "tier1",
    x: 428,
    y: 102,
    w: 324,
    h: 98,
    color: "#38bdf8",
    badge: "EDITORIAL LOOP",
    title: "Template & Paraphraser Loop",
    meta: "1,200w cap · 30+ exact keywords",
    desc: "Writers forced through rigid 1,200-word keyword ceilings and LLM -> AI-detector -> paraphraser loops banning standard punctuation.",
  },
  {
    id: "t1_social",
    tier: "tier1",
    x: 784,
    y: 102,
    w: 324,
    h: 98,
    color: "#38bdf8",
    badge: "ENTITY GRAPH",
    title: "261 Fragmented Socials",
    meta: "87 domains × 3 platforms",
    desc: "Three isolated social profiles spun up per microsite with zero brand unification, dormant feeds, and disconnected entity signals.",
  },
  {
    id: "t1_team",
    tier: "tier1",
    x: 1140,
    y: 102,
    w: 324,
    h: 98,
    color: "#38bdf8",
    badge: "EXECUTION CORE",
    title: "4-Person Specialist Team",
    meta: "2 writers + 2 SEO specialists",
    desc: "Small downstream execution core absorbing the maintenance debt of an enterprise-scale multi-domain network mandated upstream.",
  },

  // Tier 2 (y=392..514, h=122)
  {
    id: "t2_url",
    tier: "tier2",
    x: 72,
    y: 392,
    w: 324,
    h: 122,
    color: "#f59e0b",
    badge: "LAYERS 1–2 · CH 03",
    title: "URL Multiplier & Clone Audit",
    meta: "226,200+ URLs · 45,240 clones",
    desc: "Verified multiplication math (87 × 25 × 104) proving massive crawl-budget waste and 45,240 verbatim 6-stage blog clones.",
  },
  {
    id: "t2_copy",
    tier: "tier2",
    x: 428,
    y: 392,
    w: 324,
    h: 122,
    color: "#f43f5e",
    badge: "LAYERS 3–4 · CH 04–05",
    title: "Copy Saturation & AI Theater",
    meta: "13.7% bloat · 83% SERP AI flag",
    desc: "Proves keyword stuffing consumes 13.7% of body copy while top-ranking organic SERP leaders still trigger 83% AI-detector flags.",
  },
  {
    id: "t2_seo",
    tier: "tier2",
    x: 784,
    y: 392,
    w: 324,
    h: 122,
    color: "#a78bfa",
    badge: "LAYERS 5–6 · CH 06–08",
    title: "Flat Sheets, NAP & FTC Gaps",
    meta: "720–809 rows · live dummy copy",
    desc: "Exposes flat keyword spreadsheets with zero pillar-cluster linking, live placeholder text on indexed URLs, and FTC claim gaps.",
  },
  {
    id: "t2_org",
    tier: "tier2",
    x: 1140,
    y: 392,
    w: 324,
    h: 122,
    color: "#a78bfa",
    badge: "LAYERS 7–8 · CH 09–10",
    title: "5-Lens Organizational Matrix",
    meta: "Upstream–Downstream Split",
    desc: "Scores Workflow Health, Skill Growth, Output Delivery, Business Return, and Budget Efficiency to prove architectural Load Inversion.",
  },

  // Tier 3 (y=708..804, h=96)
  {
    id: "t3_cliff",
    tier: "tier3",
    x: 72,
    y: 708,
    w: 444,
    h: 96,
    color: "#f43f5e",
    badge: "2,000-DOMAIN STRESS TEST",
    title: "5,200,000+ URL Expansion Cliff",
    meta: "1.04M blog clones · 6,000 social accounts",
    desc: "Scaling the legacy blueprint to ~2,000 planned markets multiplies crawl debt to 5.2M+ duplicate URLs and guarantees systemic collapse.",
  },
  {
    id: "t3_fallacy",
    tier: "tier3",
    x: 548,
    y: 708,
    w: 444,
    h: 96,
    color: "#f59e0b",
    badge: "ORGANIZATIONAL VERDICT",
    title: "Structural Hiring Fallacy",
    meta: "Fix the water, not the fish",
    desc: "Hiring extra writers or SEOs into a broken 87-site loop only accelerates index dilution; the existing 4 staff must be retrained inside a new architecture.",
  },
  {
    id: "t3_verdict",
    tier: "tier3",
    x: 1024,
    y: 708,
    w: 444,
    h: 96,
    color: "#10b981",
    badge: "LIONXE™ 72/400 MANDATE",
    title: "Clean-Slate Single Authority Brand",
    meta: "1 domain · ~450 URLs · 0 legacy 301s",
    desc: "0/4 LIONXE™ gates rule out incremental patching, authorizing a quarantined single national domain with 3 unified social channels.",
  },
];

const EDGES = [
  // Tier 1 -> Tier 2 (4 straight vertical conduits with pill labels in y=224..318 gap)
  { id: "e1", from: "t1_domains", to: "t2_url", color: "#38bdf8", label: "×25 ×104", pillY: 271 },
  { id: "e2", from: "t1_content", to: "t2_copy", color: "#f43f5e", label: "SERP Audit", pillY: 271 },
  { id: "e3", from: "t1_social", to: "t2_seo", color: "#a78bfa", label: "Entity Map", pillY: 271 },
  { id: "e4", from: "t1_team", to: "t2_org", color: "#a78bfa", label: "5-Lens Score", pillY: 271 },

  // Tier 2 -> Tier 3 (causal fan-in across y=540..634 gap)
  { id: "e5", from: "t2_url", to: "t3_cliff", color: "#f43f5e", label: "×23x Scale", pillY: 587 },
  { id: "e6", from: "t2_copy", to: "t3_cliff", color: "#f43f5e", label: null, pillY: 587 },
  { id: "e7", from: "t2_seo", to: "t3_fallacy", color: "#f59e0b", label: "Load Debt", pillY: 587 },
  { id: "e8", from: "t2_org", to: "t3_fallacy", color: "#f59e0b", label: null, pillY: 587 },
  { id: "e9", from: "t2_org", to: "t3_verdict", color: "#10b981", label: "LIONXE™ Gate", pillY: 587 },
  { id: "e10", from: "t2_seo", to: "t3_verdict", color: "#10b981", label: null, pillY: 587 },
];

const NODE_MAP = Object.fromEntries(NODES.map((n) => [n.id, n]));

function vBezier(x1, y1, x2, y2) {
  const my = (y1 + y2) / 2;
  return `M ${x1} ${y1} C ${x1} ${my}, ${x2} ${my}, ${x2} ${y2}`;
}

export default function EnterpriseAuditSystemDiagram({ mermaidSource }) {
  const [selectedId, setSelectedId] = useState(null);
  const [hovered, setHovered] = useState(null);

  const activeSet = useMemo(() => {
    if (!selectedId) return null;
    const set = new Set([selectedId]);
    for (let pass = 0; pass < 2; pass++) {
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
      title="URL Multiplication & 8-Layer Forensic Diagnostic System"
      subtitle="3-Tier Causal Architecture · Legacy Microsite Fleet → 8-Layer Diagnostic Engine → 5.2M-URL Risk Cliff & Clean-Slate Mandate"
      viewBoxWidth={1540}
      viewBoxHeight={940}
      mermaidSource={mermaidSource}
    >
      <svg
        width="100%"
        height="100%"
        role="img"
        aria-label="Interactive URL Multiplication and 8-Layer Forensic Diagnostic System Architecture"
        onClick={(e) => {
          if (e.target === e.currentTarget) setSelectedId(null);
        }}
      >
        <defs>
          <pattern id="ea-sys-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1" fill="rgba(148,163,184,0.11)" />
          </pattern>
          <linearGradient id="ea-sys-tier-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(15,23,42,0.78)" />
            <stop offset="100%" stopColor="rgba(11,17,32,0.88)" />
          </linearGradient>
          <linearGradient id="ea-sys-card-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#131c2e" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="ea-sys-card-active" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1540" height="940" fill="url(#ea-sys-grid)" />

        {/* 3 Tier Container Frames (dedicated 48px header band) */}
        {TIERS.map((t) => (
          <g key={t.id}>
            <rect
              x={t.x}
              y={t.y}
              width={t.w}
              height={t.h}
              rx="18"
              ry="18"
              fill="url(#ea-sys-tier-bg)"
              stroke={t.color}
              strokeOpacity="0.32"
              strokeWidth="1.4"
            />
            <line
              x1={t.x + 18}
              y1={t.y + 48}
              x2={t.x + t.w - 18}
              y2={t.y + 48}
              stroke={t.color}
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <circle cx={t.x + 24} cy={t.y + 24} r="4.5" fill={t.color} />
            <text
              x={t.x + 38}
              y={t.y + 28.5}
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

        {/* Inter-Tier Connectors & Transition Pills */}
        {EDGES.map((e) => {
          const src = NODE_MAP[e.from];
          const dst = NODE_MAP[e.to];
          const x1 = src.x + src.w / 2;
          const y1 = src.y + src.h;
          const x2 = dst.x + dst.w / 2;
          const y2 = dst.y;
          const d = vBezier(x1, y1, x2, y2);
          const active = isActive(e.from) && isActive(e.to);
          const pillX = (x1 + x2) / 2;
          const pillW = e.label ? Math.max(92, e.label.length * 7.8 + 24) : 0;

          return (
            <g key={e.id} opacity={active ? 1 : 0.14}>
              <path
                d={d}
                fill="none"
                stroke={e.color}
                strokeWidth={active ? 2.2 : 1.4}
                strokeOpacity="0.58"
              />
              <path
                d={d}
                fill="none"
                stroke="#f8fafc"
                strokeWidth="1.7"
                strokeDasharray="6 14"
                strokeLinecap="round"
                className="pm-flow-dash"
                strokeOpacity={active ? 0.86 : 0.18}
              />
              {e.label && (
                <g transform={`translate(${pillX - pillW / 2}, ${e.pillY - 14})`}>
                  <rect
                    x="0"
                    y="0"
                    width={pillW}
                    height="28"
                    rx="14"
                    ry="14"
                    fill="#0f172a"
                    stroke={e.color}
                    strokeOpacity="0.72"
                    strokeWidth="1.2"
                  />
                  <text
                    x={pillW / 2}
                    y="18"
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="11"
                    fontWeight="700"
                  >
                    {e.label}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Interactive System Nodes */}
        {NODES.map((n) => {
          const active = isActive(n.id);
          const selected = selectedId === n.id;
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
                fill={selected ? "url(#ea-sys-card-active)" : "url(#ea-sys-card-bg)"}
                stroke={n.color}
                strokeWidth={selected ? 2.4 : 1.5}
              />
              <rect
                x="14"
                y="12"
                width={Math.min(n.w - 28, n.badge.length * 7.2 + 20)}
                height="22"
                rx="11"
                ry="11"
                fill="rgba(15,23,42,0.9)"
                stroke={n.color}
                strokeOpacity="0.5"
                strokeWidth="1"
              />
              <text
                x="24"
                y="26.5"
                fill={n.color}
                fontSize="10"
                fontWeight="700"
                letterSpacing="0.06em"
              >
                {n.badge}
              </text>
              <text
                x="16"
                y={n.h > 110 ? 64 : 58}
                fill="#f8fafc"
                fontSize="15"
                fontWeight="800"
              >
                {n.title}
              </text>
              <text
                x="16"
                y={n.h > 110 ? 90 : 81}
                fill="#94a3b8"
                fontSize="12"
                fontWeight="600"
              >
                {n.meta}
              </text>
            </g>
          );
        })}

        {/* Legend bar anchored safely on bottom-left */}
        <g transform="translate(40, 868)">
          <rect
            x="0"
            y="0"
            width="576"
            height="32"
            rx="16"
            ry="16"
            fill="rgba(15,23,42,0.88)"
            stroke="rgba(148,163,184,0.24)"
            strokeWidth="1"
          />
          <circle cx="20" cy="16" r="4" fill="#38bdf8" />
          <text x="30" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Legacy Footprint
          </text>
          <circle cx="144" cy="16" r="4" fill="#f59e0b" />
          <text x="154" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Crawl &amp; Org Debt
          </text>
          <circle cx="272" cy="16" r="4" fill="#f43f5e" />
          <text x="282" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Expansion Cliff
          </text>
          <circle cx="392" cy="16" r="4" fill="#10b981" />
          <text x="402" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Clean-Slate Mandate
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
