"use client";

import React, { useState, useCallback, useEffect } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

const HUB_INFO = {
  id: "hub",
  badge: "Voice-Directed 3D Studio · Next.js 15",
  accent: "#a78bfa",
  title: "Voxfolio 3D",
  description:
    "193-file Next.js 15, React Three Fiber, and Supabase studio uniting a 50+ command Zod discriminatedUnion bus, 24 kHz PCM AssemblyAI voice streaming, 4-provider AI failover, 4 lazy-loaded 3D scene families, and immutable /p/[slug] snapshots.",
  hint: "Click to trigger a full-canvas overdrive pulse & show all domains",
};

const LEFT_BRANCHES = [
  {
    id: "command-bus",
    cy: 280,
    title: "Unified Zod Command Bus",
    accent: "#10b981",
    bg: "#07241e",
    border: "#10b981",
    text: "#a7f3d0",
    description:
      "Single Zod 4 discriminatedUnion pipeline (src/domain/commands.ts) shared across manual Studio UI, text chat, and AssemblyAI voice tools for deterministic state mutation.",
    items: [
      {
        id: "cb-types",
        label: "50+ Typed SiteCommands",
        description:
          "Allowlisted atomic command schemas covering identity, projects, templates, scene motion, and copy—making raw DOM or Three.js mutation impossible.",
      },
      {
        id: "cb-parity",
        label: "Manual / Text / Voice Parity",
        description:
          "Every editing modality emits identical SiteCommands so users can build, edit, and publish with or without a microphone.",
      },
      {
        id: "cb-rev",
        label: "Optimistic Revision Locks",
        description:
          "expectedRevision checks prevent silent cross-tab overwrites while recording immutable state transitions.",
      },
      {
        id: "cb-undo",
        label: "1-Click Undo Timeline",
        description:
          "Atomic revision history allows instant reversal of individual edits or site-wide replacements via undo_last_change.",
      },
    ],
  },
  {
    id: "voice",
    cy: 635,
    title: "24 kHz AssemblyAI Voice",
    accent: "#f59e0b",
    bg: "#261b07",
    border: "#f59e0b",
    text: "#fde68a",
    description:
      "Off-main-thread 24 kHz PCM AudioWorkletNode WebSocket streaming (use-assemblyai-agent.ts) with 35 allowlisted tools and two-turn safety gates.",
    items: [
      {
        id: "vo-pcm",
        label: "AudioWorkletNode 24 kHz PCM",
        description:
          "Dedicated audio thread streams 24 kHz PCM capture and playback with clean barge-in handling without dropping 60 FPS WebGL frames.",
      },
      {
        id: "vo-tools",
        label: "27 Studio + 8 Onboard Tools",
        description:
          "src/features/voice/voice-tools.ts maps spoken intents strictly to allowlisted voice tools compiled into SiteCommands at turn boundaries.",
      },
      {
        id: "vo-gates",
        label: "Two-Turn review / confirm",
        description:
          "confirm_exact_edit, review_site_replace, and review_publication require spoken read-back and separate-turn approval via short-lived review IDs.",
      },
      {
        id: "vo-token",
        label: "Single-Use Ephemeral Tokens",
        description:
          "AssemblyAI API key stays server-only; clients mint temporary session tokens, send session.end on close, and soft-delete provider sessions.",
      },
    ],
  },
];

const RIGHT_BRANCHES = [
  {
    id: "gateway",
    cy: 175,
    title: "4-Provider AI Gateway",
    accent: "#a78bfa",
    bg: "#1d143d",
    border: "#8b5cf6",
    text: "#ddd6fe",
    description:
      "Resilient server-side structured JSON cascade (src/lib/agent-provider.ts) with strict timeouts, zero PII logging, and offline deterministic fallback.",
    items: [
      {
        id: "gw-primary",
        label: "Nebius -> OpenRouter",
        description:
          "Nebius Token Factory leads as primary JSON planner (temperature 0.2), failing over automatically to OpenRouter on timeout or schema error.",
      },
      {
        id: "gw-backup",
        label: "Gemini -> OpenAI",
        description:
          "Google Gemini and OpenAI (with store: false for optional layout-aware CV parsing) complete the 4-provider high-availability cascade.",
      },
      {
        id: "gw-budget",
        label: "20s Cap · <=8s / Provider",
        description:
          "Enforces a hard 20-second total request budget and <=8s per provider with markdown JSON fence stripping and Zod validation.",
      },
      {
        id: "gw-offline",
        label: "Zero PII · Local Fallback",
        description:
          "Strips all PII and keys from logs while keeping navigation, undo, exact replace, skills, and links working offline if all providers fail.",
      },
    ],
  },
  {
    id: "scenes",
    cy: 455,
    title: "3D WebGL & CV Studio",
    accent: "#38bdf8",
    bg: "#072033",
    border: "#0ea5e9",
    text: "#bae6fd",
    description:
      "Four lazy-loaded React Three Fiber scene families plus Professional 2D fallback, TipTap authoring, CV ingestion, and CI bundle-budget enforcement.",
    items: [
      {
        id: "sc-families",
        label: "4 3D Families + 2D Fallback",
        description:
          "Orbital Showcase, Constellation Field, Kinetic Gallery, and Velocity Roadster paired with zero-WebGL Professional 2D / Bento / Journal layouts.",
      },
      {
        id: "sc-dynamic",
        label: "next/dynamic (ssr: false)",
        description:
          "src/features/scene/scene-renderer.tsx lazy-loads one WebGL context at a time with prefers-reduced-motion support.",
      },
      {
        id: "sc-budget",
        label: "800 KB Chunk · 4 MB Cap",
        description:
          "scripts/check-bundle-budget.mjs enforces strict CI static JS budgets so Three.js 0.180 scenes stay fast on laptop and mobile.",
      },
      {
        id: "sc-cv",
        label: "TipTap + PDF/DOCX CV",
        description:
          "Rich case-study/blog authoring in TipTap alongside pdf-parse and mammoth CV intake into private drafts (raw files never retained).",
      },
    ],
  },
  {
    id: "snapshots",
    cy: 735,
    title: "Snapshots, Variants & Vox",
    accent: "#fb7185",
    bg: "#2b0f1b",
    border: "#f43f5e",
    text: "#fecdd3",
    description:
      "Atomic immutable publication snapshots, isolated 7-day Opportunity Variants, evidence-grounded Join the Vox visitor Q&A, and 17 Supabase RLS migrations.",
    items: [
      {
        id: "sn-rpc",
        label: "Atomic RPC (Migration 016)",
        description:
          "Locks, verifies expectedRevision, supersedes the prior release, and writes frozen /p/[slug] snapshots while drafts remain private.",
      },
      {
        id: "sn-variants",
        label: "7-Day Opportunity Variants",
        description:
          "Isolated role-tailored projects with compare_opportunity_source diffing, noindex guards (Migration 007), and revocable 7-day share links.",
      },
      {
        id: "sn-vox",
        label: "Join the Vox Visitor AI",
        description:
          "Opt-in voice/text agent answering strictly from published snapshots and approved excerpts with explicit 'no approved answer' fallback.",
      },
      {
        id: "sn-rls",
        label: "17 RLS · 177 Vitest Tests",
        description:
          "17 ordered Supabase migrations with owner-only RLS, PostgreSQL public rate limits (20/day onboarding), and 177 Vitest assertions across 38 files.",
      },
    ],
  },
];

// Coordinate layout (1480 x 940 viewBox -> 126px bottom clearance >= 104px)
const HUB_X = 635;
const HUB_Y = 395;
const HUB_W = 210;
const HUB_H = 120;
const HUB_CX = HUB_X + HUB_W / 2;
const HUB_CY = HUB_Y + HUB_H / 2;

const LEFT_BRANCH_X = 335;
const LEFT_LEAF_X = 24;
const BRANCH_W = 224;
const BRANCH_H = 44;
const LEAF_W = 246;
const LEAF_H = 32;
const LEAF_GAP = 42;

const RIGHT_BRANCH_X = 921;
const RIGHT_LEAF_X = 1210;

function bezier(x1, y1, x2, y2) {
  const dx = Math.abs(x2 - x1) * 0.52;
  const cx1 = x2 > x1 ? x1 + dx : x1 - dx;
  const cx2 = x2 > x1 ? x2 - dx : x2 + dx;
  return `M ${x1} ${y1} C ${cx1} ${y1}, ${cx2} ${y2}, ${x2} ${y2}`;
}

export default function VoxfolioProductMapDiagram({ copySource }) {
  const [hovered, setHovered] = useState(null);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [pulseBoost, setPulseBoost] = useState(false);

  const handleHubClick = useCallback(() => {
    setSelectedBranch(null);
    setPulseBoost(true);
  }, []);

  useEffect(() => {
    if (!pulseBoost) return;
    const t = setTimeout(() => setPulseBoost(false), 1200);
    return () => clearTimeout(t);
  }, [pulseBoost]);

  const isDimmed = (branchId) => selectedBranch !== null && selectedBranch !== branchId;

  const renderBranchGroup = (branch, side) => {
    const isLeft = side === "left";
    const bx = isLeft ? LEFT_BRANCH_X : RIGHT_BRANCH_X;
    const by = branch.cy - BRANCH_H / 2;
    const hubAnchorX = isLeft ? HUB_X : HUB_X + HUB_W;
    const branchInnerX = isLeft ? bx + BRANCH_W : bx;
    const branchOuterX = isLeft ? bx : bx + BRANCH_W;
    const leafX = isLeft ? LEFT_LEAF_X : RIGHT_LEAF_X;
    const leafAnchorX = isLeft ? leafX + LEAF_W : leafX;

    const dimmed = isDimmed(branch.id);
    const isSelected = selectedBranch === branch.id;
    const totalLeafSpan = (branch.items.length - 1) * LEAF_GAP;
    const startLeafCy = branch.cy - totalLeafSpan / 2;

    const hubPath = bezier(hubAnchorX, HUB_CY, branchInnerX, branch.cy);

    return (
      <g
        key={branch.id}
        style={{ opacity: dimmed ? 0.16 : 1, transition: "opacity 0.22s ease" }}
      >
        {/* Hub -> Branch primary connector + live signal dash */}
        <path
          d={hubPath}
          fill="none"
          stroke={branch.border}
          strokeWidth={isSelected ? 3 : 2.2}
          strokeOpacity={isSelected ? 0.96 : 0.72}
        />
        <path
          d={hubPath}
          fill="none"
          stroke="#ffffff"
          strokeWidth={pulseBoost ? 2.8 : 2.1}
          strokeLinecap="round"
          strokeDasharray="6 18"
          strokeOpacity={pulseBoost ? 0.96 : 0.78}
          className="arch-signal-flow"
        />

        {/* Branch -> Leaf connectors + Leaf pills */}
        {branch.items.map((item, idx) => {
          const leafCy = startLeafCy + idx * LEAF_GAP;
          const ly = leafCy - LEAF_H / 2;
          const leafPath = bezier(branchOuterX, branch.cy, leafAnchorX, leafCy);

          return (
            <g key={item.id}>
              <path
                d={leafPath}
                fill="none"
                stroke={branch.border}
                strokeWidth="1.6"
                strokeOpacity="0.62"
              />
              <path
                d={leafPath}
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeDasharray="5 18"
                strokeOpacity={pulseBoost ? 0.9 : 0.56}
                className="arch-signal-flow"
              />
              <g
                style={{ cursor: "pointer" }}
                onMouseEnter={() =>
                  setHovered({
                    accent: branch.accent,
                    branch: branch.title,
                    title: item.label,
                    description: item.description,
                  })
                }
                onMouseLeave={() => setHovered(null)}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedBranch((prev) => (prev === branch.id ? null : branch.id));
                }}
              >
                <rect
                  x={leafX}
                  y={ly}
                  width={LEAF_W}
                  height={LEAF_H}
                  rx={LEAF_H / 2}
                  ry={LEAF_H / 2}
                  fill="#0b1220"
                  stroke={branch.border}
                  strokeWidth="1.25"
                  strokeOpacity="0.82"
                />
                <circle
                  cx={isLeft ? leafX + 16 : leafX + 16}
                  cy={leafCy}
                  r="3.8"
                  fill={branch.accent}
                />
                <text
                  x={leafX + 28}
                  y={leafCy + 4}
                  fill="#e2e8f0"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {item.label}
                </text>
              </g>
            </g>
          );
        })}

        {/* Branch Node Capsule (h=44 -> rx=22, ry=22) */}
        <g
          style={{ cursor: "pointer" }}
          onMouseEnter={() =>
            setHovered({
              accent: branch.accent,
              branch: "Platform Domain",
              title: branch.title,
              description: branch.description,
            })
          }
          onMouseLeave={() => setHovered(null)}
          onClick={(e) => {
            e.stopPropagation();
            setSelectedBranch((prev) => (prev === branch.id ? null : branch.id));
          }}
        >
          <rect
            x={bx}
            y={by}
            width={BRANCH_W}
            height={BRANCH_H}
            rx={BRANCH_H / 2}
            ry={BRANCH_H / 2}
            fill={branch.bg}
            stroke={branch.border}
            strokeWidth={isSelected ? 2.6 : 1.8}
            filter={isSelected ? "url(#vx-pm-glow)" : undefined}
          />
          <circle cx={bx + 20} cy={branch.cy} r="5" fill={branch.accent} />
          <text
            x={bx + 34}
            y={branch.cy + 5}
            fill={branch.text}
            fontSize="13.5"
            fontWeight="800"
            fontFamily="var(--font-inter), system-ui, sans-serif"
          >
            {branch.title}
          </text>
        </g>
      </g>
    );
  };

  return (
    <VectorDiagramCanvas
      title="Diagram 1 · Voxfolio 3D Product Map"
      subtitle="Five coordinated architecture domains radiating from the unified Zod command bus and 24 kHz voice studio"
      viewBoxWidth={1480}
      viewBoxHeight={940}
      copySource={copySource}
      height={540}
      legend={
        <>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#10b981" }} />
            Unified Zod Command Bus
          </span>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#f59e0b" }} />
            24 kHz AssemblyAI Voice
          </span>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#a78bfa" }} />
            4-Provider AI Gateway
          </span>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#38bdf8" }} />
            3D WebGL &amp; CV Studio
          </span>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#fb7185" }} />
            Snapshots, Variants &amp; Vox
          </span>
        </>
      }
      overlay={
        hovered && (
          <div className="pm-tooltip" role="status" aria-live="polite">
            <div className="pm-tooltip-top">
              <span className="pm-tooltip-dot" style={{ background: hovered.accent }} />
              <span className="pm-tooltip-branch">{hovered.branch}</span>
              <span className="pm-tooltip-tag">Click to spotlight domain</span>
            </div>
            <div className="pm-tooltip-title">{hovered.title}</div>
            <p className="pm-tooltip-desc">{hovered.description}</p>
          </div>
        )
      }
    >
      <svg
        width="1480"
        height="940"
        role="img"
        aria-label="Voxfolio 3D five-domain radial product architecture map"
        onClick={(e) => {
          if (e.target.tagName === "svg") setSelectedBranch(null);
        }}
      >
        <defs>
          <filter id="vx-pm-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="vx-pm-hub-bg" cx="50%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#2a1d59" />
            <stop offset="100%" stopColor="#0f172a" />
          </radialGradient>
        </defs>

        {/* Left & Right Domain Branches */}
        {LEFT_BRANCHES.map((b) => renderBranchGroup(b, "left"))}
        {RIGHT_BRANCHES.map((b) => renderBranchGroup(b, "right"))}

        {/* Central Hub */}
        <g
          style={{ cursor: "pointer" }}
          onMouseEnter={() =>
            setHovered({
              accent: HUB_INFO.accent,
              branch: HUB_INFO.badge,
              title: HUB_INFO.title,
              description: HUB_INFO.description,
            })
          }
          onMouseLeave={() => setHovered(null)}
          onClick={(e) => {
            e.stopPropagation();
            handleHubClick();
          }}
        >
          <rect
            x={HUB_X - 6}
            y={HUB_Y - 6}
            width={HUB_W + 12}
            height={HUB_H + 12}
            rx="28"
            ry="28"
            fill="none"
            stroke="#a78bfa"
            strokeWidth="1.5"
            strokeOpacity={pulseBoost ? 0.9 : 0.35}
            filter="url(#vx-pm-glow)"
          />
          <rect
            x={HUB_X}
            y={HUB_Y}
            width={HUB_W}
            height={HUB_H}
            rx="22"
            ry="22"
            fill="url(#vx-pm-hub-bg)"
            stroke="#a78bfa"
            strokeWidth="2.4"
          />
          <rect
            x={HUB_X + 35}
            y={HUB_Y + 14}
            width={140}
            height={22}
            rx="11"
            ry="11"
            fill="rgba(167, 139, 250, 0.16)"
            stroke="#a78bfa"
            strokeOpacity="0.6"
            strokeWidth="1"
          />
          <text
            x={HUB_CX}
            y={HUB_Y + 29}
            textAnchor="middle"
            fill="#ddd6fe"
            fontSize="10"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            letterSpacing="0.06em"
          >
            VOICE 3D STUDIO · v27
          </text>
          <text
            x={HUB_CX}
            y={HUB_Y + 66}
            textAnchor="middle"
            fill="#f8fafc"
            fontSize="24"
            fontWeight="800"
            fontFamily="var(--font-inter), system-ui, sans-serif"
          >
            Voxfolio 3D
          </text>
          <text
            x={HUB_CX}
            y={HUB_Y + 90}
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="11.5"
            fontWeight="600"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            193 TS · 35 Tools · 17 RLS
          </text>
          <text
            x={HUB_CX}
            y={HUB_Y + 108}
            textAnchor="middle"
            fill="#a78bfa"
            fontSize="10"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            Click hub to reset / pulse
          </text>
        </g>
      </svg>
    </VectorDiagramCanvas>
  );
}
