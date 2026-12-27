"use client";

import React, { useState, useCallback } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Diagram #2: 4-Layer System Overview — WebGL Studio, 24 kHz Voice/Gateway & 17-Migration Supabase RLS
 * Voxfolio 3D (v27+) — viewBox 1180 x 1204
 * - 4 horizontal layers separated by 96px inter-layer gutters with 34px true-capsule protocol pills.
 * - Dedicated 48px container header bands with 28px air below hairlines before child module cards.
 * - 15 interactive spotlight-traceable modules, hover glassmorphic tooltips, live signal dashes.
 * - 120px bottom clearance (>= 104px) above the floating 3x3 cross pan/zoom cluster.
 */

const LAYERS = [
  {
    id: "L1",
    badge: "LAYER 01",
    title: "Client Surfaces, 24 kHz PCM Capture & Public Snapshots",
    meta: "Browser · AudioWorkletNode · 60 FPS WebGL",
    metaW: 290,
    accent: "#38bdf8",
    bg: "rgba(7, 30, 49, 0.44)",
    headerBg: "rgba(14, 165, 233, 0.12)",
    border: "#0ea5e9",
    text: "#f0f9ff",
    metaText: "#bae6fd",
    x: 34,
    y: 24,
    w: 1112,
    h: 202,
  },
  {
    id: "L2",
    badge: "LAYER 02",
    title: "Next.js 15 App Router, Lazy 3D Engine & CI Bundle Gate",
    meta: "193 TS Files · 29 API Routes · <= 800 KB Chunk",
    metaW: 320,
    accent: "#a78bfa",
    bg: "rgba(24, 18, 56, 0.44)",
    headerBg: "rgba(139, 92, 246, 0.14)",
    border: "#8b5cf6",
    text: "#f5f3ff",
    metaText: "#ddd6fe",
    x: 34,
    y: 322,
    w: 1112,
    h: 202,
  },
  {
    id: "L3",
    badge: "LAYER 03",
    title: "Unified Zod Command Bus, 35 Voice Tools & 4-Provider AI Gateway",
    meta: "50+ SiteCommands · 20s Cap · Zero PII Logs",
    metaW: 300,
    accent: "#f59e0b",
    bg: "rgba(38, 25, 6, 0.44)",
    headerBg: "rgba(245, 158, 11, 0.12)",
    border: "#f59e0b",
    text: "#fffbeb",
    metaText: "#fde68a",
    x: 34,
    y: 620,
    w: 1112,
    h: 202,
  },
  {
    id: "L4",
    badge: "LAYER 04",
    title: "Supabase PostgreSQL, Owner RLS & Atomic Snapshot RPCs",
    meta: "17 SQL Migrations · 177 Vitest (38 Files)",
    metaW: 286,
    accent: "#10b981",
    bg: "rgba(7, 36, 30, 0.46)",
    headerBg: "rgba(16, 185, 129, 0.12)",
    border: "#10b981",
    text: "#ecfdf5",
    metaText: "#a7f3d0",
    x: 34,
    y: 918,
    w: 1112,
    h: 166,
  },
];

const MODULES = [
  // Layer 01 (y = 100, h = 100 -> 28px below hairline at y=72, 26px bottom pad inside h=202)
  {
    id: "studio-ui",
    layer: "Layer 01 · Client",
    x: 58,
    y: 100,
    w: 334,
    h: 100,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "Studio UI & TipTap 3 CMS",
    sub: "Canvas · Edit · Vox Tabs · 1-Click Undo",
    description:
      "Desktop resizable workspace and mobile tabbed layout (Canvas, Edit, Vox) with restricted-schema TipTap 3 rich editing, SERP previews, and full keyboard/text parity.",
    lineage: ["studio-ui", "api-routes", "scene-renderer", "zod-bus", "rls-core", "e-1", "e-4", "e-7"],
  },
  {
    id: "audio-worklet",
    layer: "Layer 01 · Client",
    x: 423,
    y: 100,
    w: 334,
    h: 100,
    accent: "#f59e0b",
    border: "#f59e0b",
    cardBg: "#241908",
    metaText: "#fde68a",
    title: "AudioWorkletNode (24 kHz PCM)",
    sub: "use-assemblyai-agent.ts · Barge-In",
    description:
      "Off-main-thread 24 kHz PCM microphone capture and synthesized audio playback over WebSocket, preserving smooth 60 FPS WebGL frames and sending session.end on close.",
    lineage: ["audio-worklet", "api-routes", "voice-tools", "assemblyai-sess", "zod-bus", "e-2", "e-5", "e-8"],
  },
  {
    id: "public-vox",
    layer: "Layer 01 · Client",
    x: 788,
    y: 100,
    w: 334,
    h: 100,
    accent: "#fb7185",
    border: "#f43f5e",
    cardBg: "#280f1a",
    metaText: "#fecdd3",
    title: "Published /p/[slug] & Join the Vox",
    sub: "Frozen Snapshot · Visitor Voice/Text AI",
    description:
      "Public canonical portfolios read frozen immutable snapshots only and optionally host Join the Vox, answering recruiter questions strictly from approved evidence excerpts.",
    lineage: ["public-vox", "api-routes", "ai-gateway", "atomic-rpc", "rate-limits", "e-3", "e-6", "e-9"],
  },

  // Layer 02 (y = 398, h = 100 -> 28px below hairline at y=370)
  {
    id: "api-routes",
    layer: "Layer 02 · App Router",
    x: 58,
    y: 398,
    w: 250,
    h: 100,
    accent: "#a78bfa",
    border: "#8b5cf6",
    cardBg: "#181238",
    metaText: "#ddd6fe",
    title: "29 Next.js API Routes",
    sub: "Tokens · Gateway · Publish · Vox",
    description:
      "Server-side App Router endpoints minting single-use AssemblyAI tokens, executing 4-provider AI planning, running Migration 016 publish RPCs, and enforcing rate limits.",
    lineage: ["studio-ui", "audio-worklet", "public-vox", "api-routes", "zod-bus", "ai-gateway", "assemblyai-sess", "e-1", "e-2", "e-3", "e-4", "e-5", "e-6"],
  },
  {
    id: "scene-renderer",
    layer: "Layer 02 · 3D WebGL",
    x: 329,
    y: 398,
    w: 250,
    h: 100,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "scene-renderer.tsx",
    sub: "4 3D Families + 2D · ssr: false",
    description:
      "Lazy-loads Orbital Showcase, Constellation Field, Kinetic Gallery, and Velocity Roadster via next/dynamic({ ssr: false }) with single WebGL context safety and reducedMotion hooks.",
    lineage: ["studio-ui", "scene-renderer", "zod-bus", "bundle-gate", "e-1", "e-4"],
  },
  {
    id: "cv-extract",
    layer: "Layer 02 · Ingestion",
    x: 600,
    y: 398,
    w: 250,
    h: 100,
    accent: "#a78bfa",
    border: "#8b5cf6",
    cardBg: "#181238",
    metaText: "#ddd6fe",
    title: "CV Intake (/api/cv/extract)",
    sub: "pdf-parse · mammoth · <= 5 MB",
    description:
      "Parses PDF, DOCX, and TXT resumes strictly in memory without storing raw files, surfacing candidate chips with local deterministic fallback if optional AI parsing times out.",
    lineage: ["studio-ui", "cv-extract", "zod-bus", "ai-gateway", "e-1", "e-5"],
  },
  {
    id: "bundle-gate",
    layer: "Layer 02 · CI Gate",
    x: 871,
    y: 398,
    w: 250,
    h: 100,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "check-bundle-budget.mjs",
    sub: "<= 800 KB Chunk · <= 4 MB JS",
    description:
      "Automated CI guard scanning .next/static/chunks to prevent Three.js 0.180 or R3F regressions from breaching 800 KB max chunk or 4 MB total static JS caps.",
    lineage: ["scene-renderer", "bundle-gate", "rls-core", "e-6"],
  },

  // Layer 03 (y = 696, h = 100 -> 28px below hairline at y=668)
  {
    id: "zod-bus",
    layer: "Layer 03 · Domain",
    x: 58,
    y: 696,
    w: 250,
    h: 100,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "src/domain/commands.ts",
    sub: "Zod 4 · 50+ SiteCommands",
    description:
      "Unified discriminatedUnion('type', [...]) schema shared by manual controls, text chat, and voice tools—producing versioned SiteDocuments, CommandReceipts, and undo history.",
    lineage: ["studio-ui", "audio-worklet", "api-routes", "scene-renderer", "cv-extract", "zod-bus", "voice-tools", "rls-core", "atomic-rpc", "e-4", "e-7"],
  },
  {
    id: "voice-tools",
    layer: "Layer 03 · Voice",
    x: 329,
    y: 696,
    w: 250,
    h: 100,
    accent: "#f59e0b",
    border: "#f59e0b",
    cardBg: "#241908",
    metaText: "#fde68a",
    title: "voice-tools.ts (35 Tools)",
    sub: "27 Studio + 8 Onboard · 2-Turn",
    description:
      "Allowlisted voice tools compiling into SiteCommands at safe turn boundaries with mandatory two-turn review_*/confirm_* read-back gates for identity, replace, and publish.",
    lineage: ["audio-worklet", "api-routes", "zod-bus", "voice-tools", "assemblyai-sess", "atomic-rpc", "e-2", "e-5", "e-8"],
  },
  {
    id: "ai-gateway",
    layer: "Layer 03 · Inference",
    x: 600,
    y: 696,
    w: 250,
    h: 100,
    accent: "#a78bfa",
    border: "#8b5cf6",
    cardBg: "#181238",
    metaText: "#ddd6fe",
    title: "agent-provider.ts (4 Hops)",
    sub: "Nebius->OR->Gemini->OpenAI",
    description:
      "Ordered 4-provider structured-JSON failover cascade bounded to 20s total (<=8s per provider) with Markdown fence stripping, zero PII logging, and offline local fallback.",
    lineage: ["public-vox", "api-routes", "cv-extract", "ai-gateway", "zod-bus", "rate-limits", "e-3", "e-6", "e-9"],
  },
  {
    id: "assemblyai-sess",
    layer: "Layer 03 · Speech",
    x: 871,
    y: 696,
    w: 250,
    h: 100,
    accent: "#f59e0b",
    border: "#f59e0b",
    cardBg: "#241908",
    metaText: "#fde68a",
    title: "AssemblyAI Ephemeral Auth",
    sub: "Single-Use Token · Soft-Delete",
    description:
      "Keeps ASSEMBLYAI_API_KEY strictly on the Next.js server, issuing temporary WebSocket tokens via /api/assemblyai/token and soft-deleting sessions on disconnect.",
    lineage: ["audio-worklet", "api-routes", "voice-tools", "assemblyai-sess", "rate-limits", "e-2", "e-5", "e-9"],
  },

  // Layer 04 (y = 990, h = 76 -> 24px below hairline at y=966, 18px bottom pad inside h=166 -> layer bottom 1084, 120px clearance)
  {
    id: "rls-core",
    layer: "Layer 04 · Supabase",
    x: 58,
    y: 990,
    w: 250,
    h: 76,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Owner-Only RLS & Revisions",
    sub: "17 Migrations · expectedRevision",
    description:
      "17 ordered SQL migrations enforcing strict owner-scoped Row-Level Security across projects, revisions, and portfolio media with optimistic concurrency checks.",
    lineage: ["studio-ui", "zod-bus", "rls-core", "e-7"],
  },
  {
    id: "atomic-rpc",
    layer: "Layer 04 · Publishing",
    x: 329,
    y: 990,
    w: 250,
    h: 76,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "Atomic Snapshot RPC (016)",
    sub: "Supersede Prior · Freeze /p/[slug]",
    description:
      "Migration 016 locks the project row, verifies expectedRevision, supersedes the previous release, and writes an immutable public snapshot while drafts remain private.",
    lineage: ["public-vox", "zod-bus", "voice-tools", "atomic-rpc", "e-7", "e-8"],
  },
  {
    id: "variants-db",
    layer: "Layer 04 · Tailoring",
    x: 600,
    y: 990,
    w: 250,
    h: 76,
    accent: "#a78bfa",
    border: "#8b5cf6",
    cardBg: "#181238",
    metaText: "#ddd6fe",
    title: "Opportunity Variants",
    sub: "Mig 007 noindex · 7-Day Tokens",
    description:
      "Isolated role-specific forks anchored to source revisions with compare_opportunity_source diffing, noindex privacy (007), and revocable 7-day share links (008/012).",
    lineage: ["studio-ui", "zod-bus", "variants-db", "e-8"],
  },
  {
    id: "rate-limits",
    layer: "Layer 04 · Security",
    x: 871,
    y: 990,
    w: 250,
    h: 76,
    accent: "#fb7185",
    border: "#f43f5e",
    cardBg: "#280f1a",
    metaText: "#fecdd3",
    title: "PostgreSQL Rate Limits (013)",
    sub: "20/Day Onboard · Hashed Visitor",
    description:
      "Fail-closed server-side rate limiting across onboarding voice sessions (20/account/day) and public Join the Vox visitor Q&A using pseudonymous hashes.",
    lineage: ["public-vox", "ai-gateway", "assemblyai-sess", "rate-limits", "e-9"],
  },
];

// Inter-layer vertical connectors across 96px gutters (pills h=34 -> rx=17, ry=17; 31px air above & below)
const EDGES = [
  // Gutter 1->2 (y = 226..322, pill y = 257, h = 34)
  {
    id: "e-1",
    path: "M 225 226 L 225 322",
    color: "#38bdf8",
    marker: "vx-so-arrow-sky",
    pill: { x: 109, y: 257, w: 232, h: 34, text: "Typed Actions · SSR / R3F", color: "#bae6fd", border: "#0ea5e9" },
  },
  {
    id: "e-2",
    path: "M 590 226 L 590 322",
    color: "#f59e0b",
    marker: "vx-so-arrow-amber",
    pill: { x: 468, y: 257, w: 244, h: 34, text: "24 kHz PCM · Ephemeral WS", color: "#fde68a", border: "#f59e0b" },
  },
  {
    id: "e-3",
    path: "M 955 226 L 955 322",
    color: "#a78bfa",
    marker: "vx-so-arrow-violet",
    pill: { x: 837, y: 257, w: 236, h: 34, text: "Frozen Snapshot · Vox Q&A", color: "#ddd6fe", border: "#8b5cf6" },
  },

  // Gutter 2->3 (y = 524..620, pill y = 555, h = 34)
  {
    id: "e-4",
    path: "M 225 524 L 225 620",
    color: "#10b981",
    marker: "vx-so-arrow-emerald",
    pill: { x: 107, y: 555, w: 236, h: 34, text: "Zod 4 SiteCommand Dispatch", color: "#a7f3d0", border: "#10b981" },
  },
  {
    id: "e-5",
    path: "M 590 524 L 590 620",
    color: "#f59e0b",
    marker: "vx-so-arrow-amber",
    pill: { x: 472, y: 555, w: 236, h: 34, text: "35 Voice Tools · 2-Turn Gate", color: "#fde68a", border: "#f59e0b" },
  },
  {
    id: "e-6",
    path: "M 955 524 L 955 620",
    color: "#a78bfa",
    marker: "vx-so-arrow-violet",
    pill: { x: 841, y: 555, w: 228, h: 34, text: "4-Provider Failover (20s)", color: "#ddd6fe", border: "#8b5cf6" },
  },

  // Gutter 3->4 (y = 822..918, pill y = 853, h = 34)
  {
    id: "e-7",
    path: "M 225 822 L 225 918",
    color: "#10b981",
    marker: "vx-so-arrow-emerald",
    pill: { x: 105, y: 853, w: 240, h: 34, text: "expectedRevision · Owner RLS", color: "#a7f3d0", border: "#10b981" },
  },
  {
    id: "e-8",
    path: "M 590 822 L 590 918",
    color: "#38bdf8",
    marker: "vx-so-arrow-sky",
    pill: { x: 474, y: 853, w: 232, h: 34, text: "Mig 016 Atomic Publish RPC", color: "#bae6fd", border: "#0ea5e9" },
  },
  {
    id: "e-9",
    path: "M 955 822 L 955 918",
    color: "#f59e0b",
    marker: "vx-so-arrow-amber",
    pill: { x: 839, y: 853, w: 232, h: 34, text: "Mig 013 Rate-Limit Hashes", color: "#fde68a", border: "#f59e0b" },
  },
];

export default function VoxfolioSystemDiagram({ copySource }) {
  const [hovered, setHovered] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  const activeLineage = selectedId
    ? MODULES.find((m) => m.id === selectedId)?.lineage || null
    : null;

  const isDimmed = (id) => {
    if (!activeLineage) return false;
    return !activeLineage.includes(id);
  };

  const handleToggle = useCallback((id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  }, []);

  return (
    <VectorDiagramCanvas
      title="Diagram 2 · Voxfolio 3D Four-Layer System Topology"
      subtitle="Client AudioWorklet & Studio -> Next.js 15 / Lazy 3D Engine -> Unified Zod Bus & 4-Provider Gateway -> 17-Migration Supabase RLS"
      viewBoxWidth={1180}
      viewBoxHeight={1204}
      copySource={copySource}
      height={620}
      legend={
        <>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#38bdf8" }} />
            Studio, 3D WebGL &amp; Snapshots
          </span>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#f59e0b" }} />
            24 kHz Voice &amp; Ephemeral Auth
          </span>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#a78bfa" }} />
            Next.js APIs &amp; 4-Provider Gateway
          </span>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#10b981" }} />
            Zod Command Bus &amp; Supabase RLS
          </span>
        </>
      }
      overlay={
        hovered && (
          <div className="pm-tooltip" role="status" aria-live="polite">
            <div className="pm-tooltip-top">
              <span className="pm-tooltip-dot" style={{ background: hovered.accent }} />
              <span className="pm-tooltip-branch">{hovered.layer}</span>
              <span className="pm-tooltip-tag">Click to spotlight dependencies</span>
            </div>
            <div className="pm-tooltip-title">{hovered.title}</div>
            <p className="pm-tooltip-desc">{hovered.description}</p>
          </div>
        )
      }
    >
      <svg
        width="1180"
        height="1204"
        role="img"
        aria-label="Voxfolio 3D four-layer system topology diagram"
        onClick={(e) => {
          if (e.target.tagName === "svg") setSelectedId(null);
        }}
      >
        <defs>
          <filter id="vx-so-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {[
            ["vx-so-arrow-sky", "#38bdf8"],
            ["vx-so-arrow-amber", "#f59e0b"],
            ["vx-so-arrow-violet", "#a78bfa"],
            ["vx-so-arrow-emerald", "#10b981"],
          ].map(([id, color]) => (
            <marker
              key={id}
              id={id}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill={color} />
            </marker>
          ))}
        </defs>

        {/* Four Horizontal Layer Containers */}
        {LAYERS.map((layer) => (
          <g key={layer.id}>
            <rect
              x={layer.x}
              y={layer.y}
              width={layer.w}
              height={layer.h}
              rx="18"
              ry="18"
              fill={layer.bg}
              stroke={layer.border}
              strokeWidth="1.5"
              strokeOpacity="0.65"
            />
            {/* Dedicated 48px Header Band */}
            <path
              d={`M ${layer.x + 18} ${layer.y} H ${layer.x + layer.w - 18} A 18 18 0 0 1 ${layer.x + layer.w} ${layer.y + 18} V ${layer.y + 48} H ${layer.x} V ${layer.y + 18} A 18 18 0 0 1 ${layer.x + 18} ${layer.y} Z`}
              fill={layer.headerBg}
            />
            <line
              x1={layer.x}
              y1={layer.y + 48}
              x2={layer.x + layer.w}
              y2={layer.y + 48}
              stroke={layer.border}
              strokeOpacity="0.38"
              strokeWidth="1"
            />
            {/* Layer Badge Pill (h=24 -> rx=12, ry=12) */}
            <rect
              x={layer.x + 16}
              y={layer.y + 12}
              width={84}
              height={24}
              rx="12"
              ry="12"
              fill="#0b1220"
              stroke={layer.accent}
              strokeWidth="1.2"
            />
            <text
              x={layer.x + 58}
              y={layer.y + 28}
              textAnchor="middle"
              fill={layer.metaText}
              fontSize="10.5"
              fontWeight="800"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              letterSpacing="0.06em"
            >
              {layer.badge}
            </text>
            <text
              x={layer.x + 114}
              y={layer.y + 29}
              fill={layer.text}
              fontSize="14.5"
              fontWeight="800"
              fontFamily="var(--font-inter), system-ui, sans-serif"
            >
              {layer.title}
            </text>
            {/* Right Meta Pill (h=24 -> rx=12, ry=12) */}
            <rect
              x={layer.x + layer.w - layer.metaW - 16}
              y={layer.y + 12}
              width={layer.metaW}
              height={24}
              rx="12"
              ry="12"
              fill="rgba(11, 18, 32, 0.86)"
              stroke={layer.border}
              strokeOpacity="0.55"
              strokeWidth="1"
            />
            <text
              x={layer.x + layer.w - layer.metaW / 2 - 16}
              y={layer.y + 28}
              textAnchor="middle"
              fill={layer.metaText}
              fontSize="10.5"
              fontWeight="700"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              {layer.meta}
            </text>
          </g>
        ))}

        {/* Inter-Layer Protocol Connectors & 34px True-Capsule Pills */}
        {EDGES.map((edge) => {
          const dimmed = isDimmed(edge.id);
          return (
            <g
              key={edge.id}
              style={{ opacity: dimmed ? 0.14 : 1, transition: "opacity 0.22s ease" }}
            >
              <path
                d={edge.path}
                fill="none"
                stroke={edge.color}
                strokeWidth="2.1"
                strokeOpacity="0.85"
                markerEnd={`url(#${edge.marker})`}
              />
              <path
                d={edge.path}
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="6 18"
                strokeOpacity="0.78"
                className="arch-signal-flow"
              />
              <rect
                x={edge.pill.x}
                y={edge.pill.y}
                width={edge.pill.w}
                height={edge.pill.h}
                rx={edge.pill.h / 2}
                ry={edge.pill.h / 2}
                fill="#0b1220"
                stroke={edge.pill.border}
                strokeWidth="1.25"
              />
              <text
                x={edge.pill.x + edge.pill.w / 2}
                y={edge.pill.y + 21}
                textAnchor="middle"
                fill={edge.pill.color}
                fontSize="11.5"
                fontWeight="700"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {edge.pill.text}
              </text>
            </g>
          );
        })}

        {/* 15 Interactive Module Cards */}
        {MODULES.map((mod) => {
          const dimmed = isDimmed(mod.id);
          const isSelected = selectedId === mod.id;
          const isCompact = mod.h <= 80;
          return (
            <g
              key={mod.id}
              style={{
                cursor: "pointer",
                opacity: dimmed ? 0.16 : 1,
                transition: "opacity 0.22s ease",
              }}
              onMouseEnter={() => setHovered(mod)}
              onMouseLeave={() => setHovered(null)}
              onClick={(e) => {
                e.stopPropagation();
                handleToggle(mod.id);
              }}
            >
              <rect
                x={mod.x}
                y={mod.y}
                width={mod.w}
                height={mod.h}
                rx="14"
                ry="14"
                fill={mod.cardBg}
                stroke={mod.border}
                strokeWidth={isSelected ? 2.5 : 1.55}
                filter={isSelected ? "url(#vx-so-soft-glow)" : undefined}
              />
              <rect
                x={mod.x + 1}
                y={mod.y + 12}
                width="4"
                height={mod.h - 24}
                rx="2"
                ry="2"
                fill={mod.accent}
              />
              <circle cx={mod.x + 20} cy={mod.y + (isCompact ? 24 : 26)} r="4" fill={mod.accent} />
              <text
                x={mod.x + 31}
                y={mod.y + (isCompact ? 28 : 30)}
                fill={mod.metaText}
                fontSize="10"
                fontWeight="700"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                letterSpacing="0.04em"
              >
                {mod.layer.toUpperCase()}
              </text>
              <text
                x={mod.x + 18}
                y={mod.y + (isCompact ? 48 : 56)}
                fill="#f8fafc"
                fontSize={isCompact ? "13.5" : "14.5"}
                fontWeight="800"
                fontFamily="var(--font-inter), system-ui, sans-serif"
              >
                {mod.title}
              </text>
              <text
                x={mod.x + 18}
                y={mod.y + (isCompact ? 65 : 79)}
                fill={mod.metaText}
                fontSize="11"
                fontWeight="600"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {mod.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </VectorDiagramCanvas>
  );
}
