"use client";

import React, { useState, useMemo } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Interactive Vector Architecture Map (Diagram #1) for Enterprise 87-Site Forensic Audit.
 * 5 domain branches + 20 leaf nodes + 1 central hub = 26 interactive vector nodes.
 * Strict half-height rounded capsules (rx={h/2}), omitted inner SVG viewBox, >= 104px bottom clearance.
 */

const HUB = {
  id: "hub",
  x: 740,
  y: 400,
  w: 272,
  h: 106,
  title: "87-SITE FORENSIC AUDIT",
  sub: "190 Pages · 16 Ch · 226.2k URLs",
  desc: "Independent 2–3 month forensic SEO and organizational systems audit of an anonymized US-facing home services network, directly birthing the LIONXE™ Quality Framework.",
};

const BRANCHES = [
  {
    id: "b1",
    x: 368,
    y: 136,
    w: 224,
    h: 58,
    color: "#38bdf8",
    label: "Baseline & 4-Track Rigor",
    sub: "Part I · Chapters 01–02",
    desc: "Establishes the 87-domain baseline, 4-person execution core, 4-track forensic protocol, and mandatory Scope & Confidence disclosures.",
    leaves: [
      {
        id: "l1a",
        x: 108,
        y: 52,
        w: 176,
        h: 40,
        label: "87 US Domains",
        desc: "87 active city/metro microsites operating on cloned templates across the US home services footprint.",
      },
      {
        id: "l1b",
        x: 108,
        y: 108,
        w: 176,
        h: 40,
        label: "4-Person Core Team",
        desc: "2 writers and 2 SEO specialists tasked with sustaining an enterprise-scale multi-domain footprint.",
      },
      {
        id: "l1c",
        x: 108,
        y: 164,
        w: 176,
        h: 40,
        label: "Scope & Confidence",
        desc: "Mandatory chapter-end block separating direct internal observation, platform docs, and modeled projections.",
      },
      {
        id: "l1d",
        x: 108,
        y: 220,
        w: 176,
        h: 40,
        label: "100% Anonymized",
        desc: "Strict legal hygiene stripping all private client brands, domain lists, and employee identifiers.",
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
    label: "URL & Crawl Explosion",
    sub: "Part II · Chapter 03",
    desc: "Quantifies how location-token swapping multiplied 87 microsites into 226,200+ duplicate URLs and a 5.2M-URL expansion cliff.",
    leaves: [
      {
        id: "l2a",
        x: 108,
        y: 344,
        w: 176,
        h: 40,
        label: "226,200+ URLs",
        desc: "87 domains × 25 base pages × 104 location swaps = 226,200+ indexed duplicate URLs.",
      },
      {
        id: "l2b",
        x: 108,
        y: 400,
        w: 176,
        h: 40,
        label: "45,240 Blog Clones",
        desc: "Identical 6-stage blog posts syndicated verbatim across the 87-domain network with swapped city tokens.",
      },
      {
        id: "l2c",
        x: 108,
        y: 456,
        w: 176,
        h: 40,
        label: "104 Location Swaps",
        desc: "Programmatic city-token permutations per domain creating doorway-network spam exposure.",
      },
      {
        id: "l2d",
        x: 108,
        y: 512,
        w: 176,
        h: 40,
        label: "5.2M Expansion Risk",
        desc: "Unchecked plan to scale to ~2,000 domains projects to 5.2M+ URLs and 1.04M+ blog clones.",
      },
    ],
  },
  {
    id: "b3",
    x: 1112,
    y: 136,
    w: 224,
    h: 58,
    color: "#f43f5e",
    label: "Content & AI Theater",
    sub: "Part II · Chapters 04–08",
    desc: "Exposes rigid keyword saturation, counterproductive AI-detector paraphraser loops, flat keyword spreadsheets, and compliance gaps.",
    leaves: [
      {
        id: "l3a",
        x: 1372,
        y: 52,
        w: 176,
        h: 40,
        label: "13.7% Keyword Bloat",
        desc: "Rigid 1,200-word ceilings packed with 20–28× exact-match keyword repetitions consuming 13.7% of copy.",
      },
      {
        id: "l3b",
        x: 1372,
        y: 108,
        w: 176,
        h: 40,
        label: "83% AI-Flag Paradox",
        desc: "Paraphraser loops banned em dashes, semicolons, and colons while top SERP leaders triggered 83% AI flags.",
      },
      {
        id: "l3c",
        x: 1372,
        y: 164,
        w: 176,
        h: 40,
        label: "809-Row Flat Sheets",
        desc: "720–809-row flat keyword sheets executed with zero pillar-cluster linking or intentional backlink strategy.",
      },
      {
        id: "l3d",
        x: 1372,
        y: 220,
        w: 176,
        h: 40,
        label: "Dummy Copy & FTC",
        desc: "Live placeholder text on published URLs, inconsistent NAP records, and unverified experience claims.",
      },
    ],
  },
  {
    id: "b4",
    x: 1148,
    y: 428,
    w: 224,
    h: 58,
    color: "#a78bfa",
    label: "Org & Social Collapse",
    sub: "Part II · Chapters 09–10",
    desc: "Diagnoses 261 fragmented social accounts and applies a 5-lens departmental model proving Load Inversion and the Hiring Fallacy.",
    leaves: [
      {
        id: "l4a",
        x: 1372,
        y: 344,
        w: 176,
        h: 40,
        label: "261 Social Accounts",
        desc: "87 domains × 3 platforms operating in isolation with zero Knowledge Graph compounding.",
      },
      {
        id: "l4b",
        x: 1372,
        y: 400,
        w: 176,
        h: 40,
        label: "5-Lens Org Model",
        desc: "Workflow Health, Skill Growth, Output Delivery, Business Return, and Budget Efficiency scoring.",
      },
      {
        id: "l4c",
        x: 1372,
        y: 456,
        w: 176,
        h: 40,
        label: "Load Inversion Split",
        desc: "Upstream volume mandates trap 4 downstream specialists maintaining 226,200+ decaying duplicate URLs.",
      },
      {
        id: "l4d",
        x: 1372,
        y: 512,
        w: 176,
        h: 40,
        label: "Hiring Fallacy",
        desc: "Hiring more staff into a broken replication loop accelerates sprawl; fix the water, not the fish.",
      },
    ],
  },
  {
    id: "b5",
    x: 740,
    y: 668,
    w: 244,
    h: 58,
    color: "#10b981",
    label: "LIONXE™ & Clean-Slate",
    sub: "Part III · Chapters 11–16",
    desc: "Delivers the LIONXE™ 4-gate verdict (72/400, 0/4 gates) and the 6-phase Clean-Slate Single Authority Brand architecture.",
    leaves: [
      {
        id: "l5a",
        x: 344,
        y: 786,
        w: 186,
        h: 40,
        label: "72/400 (0/4 Gates)",
        desc: "L (6/100), IO (24/100), N (18/100), XE (24/100) — hard blocking failures rule out patching.",
      },
      {
        id: "l5b",
        x: 598,
        y: 786,
        w: 196,
        h: 40,
        label: "1 Domain · ~450 URLs",
        desc: "Single Authority Brand with 45 base pages × 10 hubs, /state/city/service routes, and GeoCoordinates.",
      },
      {
        id: "l5c",
        x: 866,
        y: 786,
        w: 196,
        h: 40,
        label: "Zero Legacy 301s",
        desc: "Hard quarantine from all 87 legacy doorway domains so historical spam signals never transfer.",
      },
      {
        id: "l5d",
        x: 1126,
        y: 786,
        w: 186,
        h: 40,
        label: "6-Phase Roadmap",
        desc: "Freeze → Moat → Hubs → 5-Stage Pipeline → 3 Social Channels → Measured Legacy Sunsetting.",
      },
    ],
  },
];

function cubicPath(x1, y1, x2, y2, mode = "h") {
  if (mode === "v") {
    const my = (y1 + y2) / 2;
    return `M ${x1} ${y1} C ${x1} ${my}, ${x2} ${my}, ${x2} ${y2}`;
  }
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}

export default function EnterpriseAuditProductMapDiagram({ mermaidSource }) {
  const [selectedId, setSelectedId] = useState(null);
  const [hovered, setHovered] = useState(null);

  const highlightSet = useMemo(() => {
    if (!selectedId) return null;
    const set = new Set([HUB.id, selectedId]);
    for (const b of BRANCHES) {
      if (b.id === selectedId) {
        b.leaves.forEach((l) => set.add(l.id));
      } else if (b.leaves.some((l) => l.id === selectedId)) {
        set.add(b.id);
      }
    }
    return set;
  }, [selectedId]);

  const isActive = (id) => !highlightSet || highlightSet.has(id);

  const toggleSelect = (id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  return (
    <VectorDiagramCanvas
      title="Enterprise 87-Site Forensic Audit · 5-Domain Architecture Map"
      subtitle="26 Interactive Nodes · Baseline Rigor, URL Explosion, Content & AI Theater, Org Collapse & Clean-Slate LIONXE™ Blueprint"
      viewBoxWidth={1480}
      viewBoxHeight={940}
      mermaidSource={mermaidSource}
    >
      <svg
        width="100%"
        height="100%"
        role="img"
        aria-label="Interactive Enterprise 87-Site Forensic Audit Architecture Map"
        onClick={(e) => {
          if (e.target === e.currentTarget) setSelectedId(null);
        }}
      >
        <defs>
          <pattern id="ea-pm-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1" fill="rgba(148,163,184,0.12)" />
          </pattern>
          <radialGradient id="ea-pm-hub-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.28" />
            <stop offset="58%" stopColor="#38bdf8" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#0b1120" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ea-pm-hub-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="ea-pm-card-fill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#131c2e" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="ea-pm-card-active" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>

        {/* Subtle dot grid background */}
        <rect x="0" y="0" width="1480" height="940" fill="url(#ea-pm-grid)" />

        {/* Central ambient halo */}
        <circle cx={HUB.x} cy={HUB.y} r="230" fill="url(#ea-pm-hub-glow)" />

        {/* Hub -> Branch edges */}
        {BRANCHES.map((b) => {
          const isBottom = b.id === "b5";
          const x1 = isBottom ? HUB.x : b.x < HUB.x ? HUB.x - HUB.w / 2 : HUB.x + HUB.w / 2;
          const y1 = isBottom ? HUB.y + HUB.h / 2 : HUB.y;
          const x2 = isBottom ? b.x : b.x < HUB.x ? b.x + b.w / 2 : b.x - b.w / 2;
          const y2 = isBottom ? b.y - b.h / 2 : b.y;
          const d = cubicPath(x1, y1, x2, y2, isBottom ? "v" : "h");
          const active = isActive(b.id);

          return (
            <g key={`edge-hub-${b.id}`} opacity={active ? 1 : 0.16}>
              <path
                d={d}
                fill="none"
                stroke={b.color}
                strokeWidth={active ? 2.4 : 1.5}
                strokeOpacity={0.55}
              />
              <path
                d={d}
                fill="none"
                stroke="#f8fafc"
                strokeWidth="1.8"
                strokeDasharray="6 14"
                strokeLinecap="round"
                className="pm-flow-dash"
                strokeOpacity={active ? 0.85 : 0.2}
              />
            </g>
          );
        })}

        {/* Branch -> Leaf edges */}
        {BRANCHES.map((b) => {
          const isBottom = b.id === "b5";
          return b.leaves.map((l) => {
            const x1 = isBottom ? b.x : l.x < b.x ? b.x - b.w / 2 : b.x + b.w / 2;
            const y1 = isBottom ? b.y + b.h / 2 : b.y;
            const x2 = isBottom ? l.x : l.x < b.x ? l.x + l.w / 2 : l.x - l.w / 2;
            const y2 = isBottom ? l.y - l.h / 2 : l.y;
            const d = cubicPath(x1, y1, x2, y2, isBottom ? "v" : "h");
            const active = isActive(l.id);

            return (
              <g key={`edge-${b.id}-${l.id}`} opacity={active ? 1 : 0.14}>
                <path
                  d={d}
                  fill="none"
                  stroke={b.color}
                  strokeWidth={active ? 1.8 : 1.2}
                  strokeOpacity={0.5}
                />
                <path
                  d={d}
                  fill="none"
                  stroke="#f8fafc"
                  strokeWidth="1.4"
                  strokeDasharray="4 14"
                  strokeLinecap="round"
                  className="pm-flow-dash"
                  strokeOpacity={active ? 0.72 : 0.15}
                />
              </g>
            );
          });
        })}

        {/* Central Hub Node */}
        <g
          transform={`translate(${HUB.x - HUB.w / 2}, ${HUB.y - HUB.h / 2})`}
          style={{ cursor: "pointer" }}
          onClick={() => toggleSelect(HUB.id)}
          onMouseEnter={() => setHovered({ title: HUB.title, sub: HUB.sub, desc: HUB.desc, color: "#f59e0b" })}
          onMouseLeave={() => setHovered(null)}
        >
          <rect
            x="-6"
            y="-6"
            width={HUB.w + 12}
            height={HUB.h + 12}
            rx="22"
            ry="22"
            fill="none"
            stroke="#f59e0b"
            strokeOpacity="0.28"
            strokeWidth="1.5"
            className="pm-pulse-ring"
          />
          <rect
            x="0"
            y="0"
            width={HUB.w}
            height={HUB.h}
            rx="18"
            ry="18"
            fill="url(#ea-pm-hub-fill)"
            stroke="#f59e0b"
            strokeWidth="2.2"
          />
          <rect
            x="56"
            y="14"
            width="160"
            height="20"
            rx="10"
            ry="10"
            fill="rgba(245,158,11,0.16)"
            stroke="rgba(245,158,11,0.45)"
            strokeWidth="1"
          />
          <text
            x={HUB.w / 2}
            y="27.5"
            textAnchor="middle"
            fill="#fcd34d"
            fontSize="10"
            fontWeight="700"
            letterSpacing="0.08em"
          >
            PROJECT 06 · DEEP RESEARCH
          </text>
          <text
            x={HUB.w / 2}
            y="59"
            textAnchor="middle"
            fill="#f8fafc"
            fontSize="15.5"
            fontWeight="800"
            letterSpacing="0.03em"
          >
            {HUB.title}
          </text>
          <text
            x={HUB.w / 2}
            y="82"
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="11.5"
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
              opacity={active ? 1 : 0.24}
              style={{ cursor: "pointer" }}
              onClick={() => toggleSelect(b.id)}
              onMouseEnter={() =>
                setHovered({ title: b.label, sub: b.sub, desc: b.desc, color: b.color })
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
                fill={selected ? "url(#ea-pm-card-active)" : "url(#ea-pm-card-fill)"}
                stroke={b.color}
                strokeWidth={selected ? 2.4 : 1.6}
              />
              <circle cx="18" cy={b.h / 2} r="4.5" fill={b.color} />
              <text
                x="32"
                y="25"
                fill="#f8fafc"
                fontSize="13.5"
                fontWeight="700"
              >
                {b.label}
              </text>
              <text
                x="32"
                y="43"
                fill="#94a3b8"
                fontSize="11"
                fontWeight="500"
              >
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
                  fill={selected ? "url(#ea-pm-card-active)" : "url(#ea-pm-card-fill)"}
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
            width="516"
            height="32"
            rx="16"
            ry="16"
            fill="rgba(15,23,42,0.86)"
            stroke="rgba(148,163,184,0.24)"
            strokeWidth="1"
          />
          <circle cx="20" cy="16" r="4" fill="#38bdf8" />
          <text x="30" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Baseline
          </text>
          <circle cx="96" cy="16" r="4" fill="#f59e0b" />
          <text x="106" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            URL Sprawl
          </text>
          <circle cx="188" cy="16" r="4" fill="#f43f5e" />
          <text x="198" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Content &amp; AI
          </text>
          <circle cx="290" cy="16" r="4" fill="#a78bfa" />
          <text x="300" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            Org &amp; Social
          </text>
          <circle cx="390" cy="16" r="4" fill="#10b981" />
          <text x="400" y="20" fill="#cbd5e1" fontSize="11" fontWeight="600">
            LIONXE™ Clean-Slate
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
