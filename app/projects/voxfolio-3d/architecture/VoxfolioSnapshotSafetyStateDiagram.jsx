"use client";

import React, { useState, useCallback } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Diagram #4: Dual State-Machine Flow — Two-Turn review_* / confirm_* Voice Gates &
 * Migration 016 Atomic Snapshot, 7-Day Opportunity Variants & Join the Vox Evidence Flow
 * Voxfolio 3D (v27+) — viewBox 1280 x 1420
 * - Models the two fail-closed state machines protecting voice edits and live public surfaces:
 *   [*] -> StudioMutationEntry -> splits into two parallel composite state flows:
 *   - Flow 01: Two-Turn Voice Gates & Revision Lock
 *     (VoiceToolProposal -> SpokenReadBack -> ConfirmTurnGate -> RevisionLockCheck -> PrivateDraftCommitted)
 *   - Flow 02: Atomic Snapshots, Variants & Join the Vox
 *     (AtomicPublishRpc -> FrozenPublicSlug -> OpportunityVariant -> RevocableShareLink -> JoinTheVoxGrounded)
 *   -> converges cleanly into Fail-Closed Verified Portfolio State [*].
 * - Explicit exact half-height rx/ry on every capsule pill (zero SVG oval-radius distortion).
 * - 114px bottom clearance (>= 104px) above the floating 3x3 cross pan/zoom cluster.
 */

const FLOW_CONTAINERS = [
  {
    id: "TwoTurnVoiceGateFlow",
    badge: "FLOW 01",
    title: "Two-Turn Voice Gates & Revision Lock",
    meta: "review_* -> confirm_*",
    metaW: 176,
    accent: "#f59e0b",
    bg: "rgba(38, 25, 6, 0.46)",
    headerBg: "rgba(245, 158, 11, 0.12)",
    border: "#f59e0b",
    text: "#fffbeb",
    metaText: "#fde68a",
    x: 44,
    y: 274,
    w: 580,
    h: 908,
    description:
      "Sensitive voice mutations—exact identity edits, site-wide text replacements, and live publishes—never execute in a single turn. voice-tools.ts enforces spoken read-back, separate-turn confirmation tied to short-lived review IDs, and expectedRevision concurrency locks.",
    lineage: [
      "StudioMutationEntry",
      "TwoTurnVoiceGateFlow",
      "VoiceToolProposal",
      "SpokenReadBack",
      "ConfirmTurnGate",
      "RevisionLockCheck",
      "PrivateDraftCommitted",
      "TerminalEnd",
      "e-start",
      "e-to-voice",
      "e-v1",
      "e-v2",
      "e-v3",
      "e-v4",
      "e-v-loop",
      "e-voice-end",
    ],
  },
  {
    id: "SnapshotVariantVoxFlow",
    badge: "FLOW 02",
    title: "Atomic Snapshots, Variants & Join the Vox",
    meta: "Mig 016 · 007 · 013",
    metaW: 164,
    accent: "#38bdf8",
    bg: "rgba(7, 30, 49, 0.46)",
    headerBg: "rgba(14, 165, 233, 0.12)",
    border: "#0ea5e9",
    text: "#f0f9ff",
    metaText: "#bae6fd",
    x: 656,
    y: 274,
    w: 580,
    h: 908,
    description:
      "Migration 016 freezes immutable /p/[slug] public snapshots via locked Postgres RPC while drafts stay private under owner-only RLS. Opportunity Variants inherit Migration 007 noindex guards and 7-day revocable tokens, and Join the Vox answers strictly from frozen snapshots + approved excerpts.",
    lineage: [
      "StudioMutationEntry",
      "SnapshotVariantVoxFlow",
      "AtomicPublishRpc",
      "FrozenPublicSlug",
      "OpportunityVariant",
      "RevocableShareLink",
      "JoinTheVoxGrounded",
      "TerminalEnd",
      "e-start",
      "e-to-snap",
      "e-s1",
      "e-s2",
      "e-s3",
      "e-s4",
      "e-snap-end",
    ],
  },
];

const VOICE_LINEAGE = FLOW_CONTAINERS[0].lineage;
const SNAP_LINEAGE = FLOW_CONTAINERS[1].lineage;
const ALL_LINEAGE = Array.from(new Set([...VOICE_LINEAGE, ...SNAP_LINEAGE]));

const STATE_NODES = [
  // Top Entry State
  {
    id: "StudioMutationEntry",
    flow: "Entry State",
    x: 430,
    y: 78,
    w: 420,
    h: 82,
    accent: "#a78bfa",
    border: "#8b5cf6",
    cardBg: "#181238",
    metaText: "#ddd6fe",
    title: "Voice / Studio Mutation Intent",
    sub: "src/domain/commands.ts · expectedRevision",
    description:
      "Every manual Studio action, text prompt, or 24 kHz AssemblyAI voice tool call enters through the unified Zod 4 command bus before branching into two-turn draft safety or atomic public publishing.",
    lineage: ALL_LINEAGE,
  },

  // FLOW 01 — Two-Turn Voice Gates & Revision Lock (5 aligned states, x = 148, w = 372, h = 82)
  {
    id: "VoiceToolProposal",
    flow: "Flow 01 · State 1",
    x: 148,
    y: 358,
    w: 372,
    h: 82,
    accent: "#f59e0b",
    border: "#f59e0b",
    cardBg: "#241908",
    metaText: "#fde68a",
    title: "Allowlisted Voice Tool Proposal",
    sub: "27 Studio + 8 Onboarding Tools",
    description:
      "AssemblyAI voice sessions can only invoke allowlisted tools in voice-tools.ts at safe turn boundaries—never raw DOM manipulation or unrestricted SQL writes.",
    lineage: VOICE_LINEAGE,
  },
  {
    id: "SpokenReadBack",
    flow: "Flow 01 · State 2",
    x: 148,
    y: 534,
    w: 372,
    h: 82,
    accent: "#fb7185",
    border: "#f43f5e",
    cardBg: "#280f1a",
    metaText: "#fecdd3",
    title: "Spoken Read-Back & Review Hold",
    sub: "review_site_replace · review_publication",
    description:
      "High-impact mutations pause in a pending review state with a short-lived review ID while the agent speaks back the exact target spelling, replacement scope, or publication diff.",
    lineage: VOICE_LINEAGE,
  },
  {
    id: "ConfirmTurnGate",
    flow: "Flow 01 · State 3",
    x: 148,
    y: 710,
    w: 372,
    h: 82,
    accent: "#fb7185",
    border: "#f43f5e",
    cardBg: "#280f1a",
    metaText: "#fecdd3",
    title: "Separate-Turn Confirm Gate",
    sub: "confirm_exact_edit · confirm_publication",
    description:
      "Execution requires an explicit approval utterance on a subsequent turn matching the active review ID—blocking single-turn mis-transcriptions or unintended live publishes.",
    lineage: VOICE_LINEAGE,
  },
  {
    id: "RevisionLockCheck",
    flow: "Flow 01 · State 4",
    x: 148,
    y: 886,
    w: 372,
    h: 82,
    accent: "#a78bfa",
    border: "#8b5cf6",
    cardBg: "#181238",
    metaText: "#ddd6fe",
    title: "Optimistic Revision Lock Check",
    sub: "expectedRevision · Variant Publish Blocked",
    description:
      "Verifies expectedRevision against the latest Supabase row to prevent cross-tab overwrites and blocks Opportunity Variants from ever triggering canonical voice publish.",
    lineage: VOICE_LINEAGE,
  },
  {
    id: "PrivateDraftCommitted",
    flow: "Flow 01 · State 5",
    x: 148,
    y: 1062,
    w: 372,
    h: 82,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Versioned Private Draft & Undo",
    sub: "SiteDocument · 1-Click undo_last_change",
    description:
      "Commits the validated SiteCommand batch into owner-only RLS draft storage, emits a CommandReceipt, and appends an immutable revision entry supporting instant 1-click undo.",
    lineage: VOICE_LINEAGE,
  },

  // FLOW 02 — Atomic Snapshots, Variants & Join the Vox (5 aligned states, x = 760, w = 372, h = 82)
  {
    id: "AtomicPublishRpc",
    flow: "Flow 02 · State 1",
    x: 760,
    y: 358,
    w: 372,
    h: 82,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "Migration 016 Atomic Publish RPC",
    sub: "Row Lock · Supersede Prior Release",
    description:
      "Executes a single locked PostgreSQL transaction that verifies expectedRevision, supersedes the prior live snapshot, and writes a fresh immutable publication record.",
    lineage: SNAP_LINEAGE,
  },
  {
    id: "FrozenPublicSlug",
    flow: "Flow 02 · State 2",
    x: 760,
    y: 534,
    w: 372,
    h: 82,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Frozen /p/[slug] Public Snapshot",
    sub: "Immutable Read · Owner Drafts Isolated",
    description:
      "Public visitors only ever read the frozen release snapshot on /p/[slug]; ongoing Studio edits, CV drafts, and restored revisions never leak to the live URL.",
    lineage: SNAP_LINEAGE,
  },
  {
    id: "OpportunityVariant",
    flow: "Flow 02 · State 3",
    x: 760,
    y: 710,
    w: 372,
    h: 82,
    accent: "#a78bfa",
    border: "#8b5cf6",
    cardBg: "#181238",
    metaText: "#ddd6fe",
    title: "Opportunity Variant Fork (Mig 007)",
    sub: "noindex Guard · compare_opportunity_source",
    description:
      "Spawns an isolated role-tailored project fork anchored to a canonical revision with field-by-field diffing and mandatory Migration 007 noindex search-engine privacy.",
    lineage: SNAP_LINEAGE,
  },
  {
    id: "RevocableShareLink",
    flow: "Flow 02 · State 4",
    x: 760,
    y: 886,
    w: 372,
    h: 82,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "Revocable 7-Day Share Link",
    sub: "Mig 008 / 012 · Pinned Variant Snapshot",
    description:
      "Issues a time-bounded 7-day private recruiter token pinned to one immutable variant snapshot that the owner can revoke instantly without touching the canonical portfolio.",
    lineage: SNAP_LINEAGE,
  },
  {
    id: "JoinTheVoxGrounded",
    flow: "Flow 02 · State 5",
    x: 760,
    y: 1062,
    w: 372,
    h: 82,
    accent: "#fb7185",
    border: "#f43f5e",
    cardBg: "#280f1a",
    metaText: "#fecdd3",
    title: "Join the Vox Grounded Q&A",
    sub: "Mig 013 Rate Limits · No Approved Answer",
    description:
      "Opt-in public visitor voice/text agent throttled by PostgreSQL pseudonymous hashes; answers strictly from frozen snapshots + approved excerpts with explicit 'no approved answer' fallback.",
    lineage: SNAP_LINEAGE,
  },
];

const TERMINAL_NODE = {
  id: "TerminalEnd",
  flow: "Convergent Terminal State",
  x: 400,
  y: 1242,
  w: 480,
  h: 64,
  accent: "#10b981",
  border: "#10b981",
  cardBg: "#0a2520",
  metaText: "#a7f3d0",
  title: "Fail-Closed Verified Portfolio State [*]",
  sub: "17 Supabase RLS Migrations · 177 Vitest Tests (38 Files)",
  description:
    "Every voice mutation, draft revision, immutable /p/[slug] release, 7-day variant share, and Join the Vox session terminates in an audited, RLS-isolated state.",
  lineage: ALL_LINEAGE,
};

// Edges with >= 90px vertical gaps and exact half-height rx=15, ry=15 on 30px pills
const STATE_EDGES = [
  // Top entry [*] -> StudioMutationEntry
  {
    id: "e-start",
    path: "M 640 36 L 640 78",
    color: "#a78bfa",
    marker: "vx-ss-arrow-violet",
  },
  // Entry -> Flow 01 & Flow 02
  {
    id: "e-to-voice",
    path: "M 540 160 L 540 214 L 334 214 L 334 274",
    color: "#f59e0b",
    marker: "vx-ss-arrow-amber",
    pill: { x: 222, y: 199, w: 224, h: 30, text: "Draft & Voice Mutations", color: "#fde68a", border: "#f59e0b" },
  },
  {
    id: "e-to-snap",
    path: "M 740 160 L 740 214 L 946 214 L 946 274",
    color: "#38bdf8",
    marker: "vx-ss-arrow-sky",
    pill: { x: 834, y: 199, w: 224, h: 30, text: "Publish, Variants & Vox", color: "#bae6fd", border: "#0ea5e9" },
  },

  // Flow 01 vertical transitions (gaps: 440..534, 616..710, 792..886, 968..1062 -> 94px each, pill h=30 -> 32px air)
  {
    id: "e-v1",
    path: "M 334 440 L 334 534",
    color: "#f59e0b",
    marker: "vx-ss-arrow-amber",
    pill: { x: 234, y: 472, w: 200, h: 30, text: "Short-Lived reviewId", color: "#fde68a", border: "#f59e0b" },
  },
  {
    id: "e-v2",
    path: "M 334 616 L 334 710",
    color: "#fb7185",
    marker: "vx-ss-arrow-rose",
    pill: { x: 224, y: 648, w: 220, h: 30, text: "Separate-Turn Approval", color: "#fecdd3", border: "#f43f5e" },
  },
  {
    id: "e-v3",
    path: "M 334 792 L 334 886",
    color: "#a78bfa",
    marker: "vx-ss-arrow-violet",
    pill: { x: 232, y: 824, w: 204, h: 30, text: "Zod 4 Parse + Lock", color: "#ddd6fe", border: "#8b5cf6" },
  },
  {
    id: "e-v4",
    path: "M 334 968 L 334 1062",
    color: "#10b981",
    marker: "vx-ss-arrow-emerald",
    pill: { x: 234, y: 1000, w: 200, h: 30, text: "Commit Draft + Undo", color: "#a7f3d0", border: "#10b981" },
  },
  // Stale revision reject loop on left margin inside Flow 01 (x = 84)
  {
    id: "e-v-loop",
    path: "M 148 927 L 82 927 L 82 575 L 148 575",
    color: "#fb7185",
    marker: "vx-ss-arrow-rose",
    dashed: true,
  },

  // Flow 02 vertical transitions (cx = 946)
  {
    id: "e-s1",
    path: "M 946 440 L 946 534",
    color: "#38bdf8",
    marker: "vx-ss-arrow-sky",
    pill: { x: 848, y: 472, w: 196, h: 30, text: "Immutable Freeze", color: "#bae6fd", border: "#0ea5e9" },
  },
  {
    id: "e-s2",
    path: "M 946 616 L 946 710",
    color: "#a78bfa",
    marker: "vx-ss-arrow-violet",
    pill: { x: 842, y: 648, w: 208, h: 30, text: "Fork / Diff (Mig 007)", color: "#ddd6fe", border: "#8b5cf6" },
  },
  {
    id: "e-s3",
    path: "M 946 792 L 946 886",
    color: "#38bdf8",
    marker: "vx-ss-arrow-sky",
    pill: { x: 834, y: 824, w: 224, h: 30, text: "7-Day Token (008/012)", color: "#bae6fd", border: "#0ea5e9" },
  },
  {
    id: "e-s4",
    path: "M 946 968 L 946 1062",
    color: "#fb7185",
    marker: "vx-ss-arrow-rose",
    pill: { x: 834, y: 1000, w: 224, h: 30, text: "Mig 013 Hashed Limit", color: "#fecdd3", border: "#f43f5e" },
  },

  // Convergent exit edges into TerminalEnd
  {
    id: "e-voice-end",
    path: "M 334 1182 L 334 1274 L 400 1274",
    color: "#10b981",
    marker: "vx-ss-arrow-emerald",
  },
  {
    id: "e-snap-end",
    path: "M 946 1182 L 946 1274 L 880 1274",
    color: "#10b981",
    marker: "vx-ss-arrow-emerald",
  },
];

export default function VoxfolioSnapshotSafetyStateDiagram({ copySource }) {
  const [hovered, setHovered] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  const activeLineage = selectedId
    ? selectedId === TERMINAL_NODE.id
      ? TERMINAL_NODE.lineage
      : FLOW_CONTAINERS.find((f) => f.id === selectedId)?.lineage ||
        STATE_NODES.find((s) => s.id === selectedId)?.lineage ||
        null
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
      title="Diagram 4 · Two-Turn Voice Safety Gates, Atomic Snapshot RPC & Join the Vox State Flow"
      subtitle="Fail-closed dual state machines: review_*/confirm_* + expectedRevision locks alongside Migration 016 snapshots, 7-day variants & grounded visitor Q&A"
      viewBoxWidth={1280}
      viewBoxHeight={1420}
      copySource={copySource}
      height={660}
      legend={
        <>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#f59e0b" }} />
            Voice Proposal &amp; Review Hold
          </span>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#fb7185" }} />
            Two-Turn Confirm &amp; Grounded Vox
          </span>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#38bdf8" }} />
            Mig 016 Atomic RPC &amp; 7-Day Share
          </span>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#a78bfa" }} />
            Revision Locks &amp; Mig 007 Variants
          </span>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#10b981" }} />
            Verified RLS &amp; Frozen State
          </span>
        </>
      }
      overlay={
        hovered && (
          <div className="pm-tooltip" role="status" aria-live="polite">
            <div className="pm-tooltip-top">
              <span className="pm-tooltip-dot" style={{ background: hovered.accent }} />
              <span className="pm-tooltip-branch">{hovered.flow || hovered.badge}</span>
              <span className="pm-tooltip-tag">Click to spotlight state path</span>
            </div>
            <div className="pm-tooltip-title">{hovered.title}</div>
            <p className="pm-tooltip-desc">{hovered.description}</p>
          </div>
        )
      }
    >
      <svg
        width="1280"
        height="1420"
        role="img"
        aria-label="Voxfolio 3D two-turn voice safety gates, Migration 016 atomic snapshot RPC, and Join the Vox state diagram"
        onClick={(e) => {
          if (e.target.tagName === "svg") setSelectedId(null);
        }}
      >
        <defs>
          <filter id="vx-ss-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {[
            ["vx-ss-arrow-amber", "#f59e0b"],
            ["vx-ss-arrow-sky", "#38bdf8"],
            ["vx-ss-arrow-violet", "#a78bfa"],
            ["vx-ss-arrow-emerald", "#10b981"],
            ["vx-ss-arrow-rose", "#fb7185"],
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

        {/* Initial UML State Dot [*] */}
        <circle cx="640" cy="24" r="12" fill="#0b1220" stroke="#a78bfa" strokeWidth="2.2" />
        <circle cx="640" cy="24" r="5.5" fill="#a78bfa" />

        {/* Two Parallel Composite Flow Containers */}
        {FLOW_CONTAINERS.map((flow) => {
          const dimmed = isDimmed(flow.id);
          return (
            <g
              key={flow.id}
              style={{
                cursor: "pointer",
                opacity: dimmed ? 0.16 : 1,
                transition: "opacity 0.22s ease",
              }}
              onMouseEnter={() => setHovered(flow)}
              onMouseLeave={() => setHovered(null)}
              onClick={(e) => {
                e.stopPropagation();
                handleToggle(flow.id);
              }}
            >
              <rect
                x={flow.x}
                y={flow.y}
                width={flow.w}
                height={flow.h}
                rx="18"
                ry="18"
                fill={flow.bg}
                stroke={flow.border}
                strokeWidth="1.5"
                strokeOpacity="0.68"
              />
              {/* Dedicated 48px Header Band */}
              <path
                d={`M ${flow.x + 18} ${flow.y} H ${flow.x + flow.w - 18} A 18 18 0 0 1 ${flow.x + flow.w} ${flow.y + 18} V ${flow.y + 48} H ${flow.x} V ${flow.y + 18} A 18 18 0 0 1 ${flow.x + 18} ${flow.y} Z`}
                fill={flow.headerBg}
              />
              <line
                x1={flow.x}
                y1={flow.y + 48}
                x2={flow.x + flow.w}
                y2={flow.y + 48}
                stroke={flow.border}
                strokeOpacity="0.38"
                strokeWidth="1"
              />
              {/* Badge Pill (h=24 -> rx=12, ry=12) */}
              <rect
                x={flow.x + 14}
                y={flow.y + 12}
                width={74}
                height={24}
                rx="12"
                ry="12"
                fill="#0b1220"
                stroke={flow.accent}
                strokeWidth="1.2"
              />
              <text
                x={flow.x + 51}
                y={flow.y + 28}
                textAnchor="middle"
                fill={flow.metaText}
                fontSize="10.5"
                fontWeight="800"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                letterSpacing="0.05em"
              >
                {flow.badge}
              </text>
              <text
                x={flow.x + 100}
                y={flow.y + 29}
                fill={flow.text}
                fontSize="13.5"
                fontWeight="800"
                fontFamily="var(--font-inter), system-ui, sans-serif"
              >
                {flow.title}
              </text>
              {/* Right Meta Pill (h=24 -> rx=12, ry=12) */}
              <rect
                x={flow.x + flow.w - flow.metaW - 14}
                y={flow.y + 12}
                width={flow.metaW}
                height={24}
                rx="12"
                ry="12"
                fill="rgba(11, 18, 32, 0.86)"
                stroke={flow.border}
                strokeOpacity="0.55"
                strokeWidth="1"
              />
              <text
                x={flow.x + flow.w - flow.metaW / 2 - 14}
                y={flow.y + 28}
                textAnchor="middle"
                fill={flow.metaText}
                fontSize="10"
                fontWeight="700"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {flow.meta}
              </text>
            </g>
          );
        })}

        {/* Transition Edges, Live Signal Flow & 30px True-Capsule Pills */}
        {STATE_EDGES.map((edge) => {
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
                strokeOpacity="0.84"
                strokeDasharray={edge.dashed ? "6 5" : undefined}
                markerEnd={`url(#${edge.marker})`}
              />
              {!edge.dashed && (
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
              )}
              {edge.pill && (
                <g>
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
                    y={edge.pill.y + 19}
                    textAnchor="middle"
                    fill={edge.pill.color}
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    {edge.pill.text}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Rotated Label for Stale Revision Reject Loop */}
        <g style={{ opacity: isDimmed("e-v-loop") ? 0.14 : 0.92, transition: "opacity 0.22s ease" }}>
          <text
            x="67"
            y="750"
            textAnchor="middle"
            fill="#fecdd3"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            transform="rotate(-90 67 750)"
          >
            409 STALE REVISION · ABORT &amp; RELOAD
          </text>
        </g>

        {/* 11 Interactive State Nodes (1 Entry + 5 Flow 01 + 5 Flow 02) */}
        {STATE_NODES.map((node) => {
          const dimmed = isDimmed(node.id);
          const isSelected = selectedId === node.id;
          return (
            <g
              key={node.id}
              style={{
                cursor: "pointer",
                opacity: dimmed ? 0.16 : 1,
                transition: "opacity 0.22s ease",
              }}
              onMouseEnter={() => setHovered(node)}
              onMouseLeave={() => setHovered(null)}
              onClick={(e) => {
                e.stopPropagation();
                handleToggle(node.id);
              }}
            >
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="14"
                ry="14"
                fill={node.cardBg}
                stroke={node.border}
                strokeWidth={isSelected ? 2.6 : 1.6}
                filter={isSelected ? "url(#vx-ss-soft-glow)" : undefined}
              />
              <rect
                x={node.x + 1}
                y={node.y + 12}
                width="4"
                height={node.h - 24}
                rx="2"
                ry="2"
                fill={node.accent}
              />
              <circle cx={node.x + 20} cy={node.y + 22} r="4" fill={node.accent} />
              <text
                x={node.x + 31}
                y={node.y + 26}
                fill={node.metaText}
                fontSize="10"
                fontWeight="700"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                letterSpacing="0.04em"
              >
                {node.flow.toUpperCase()}
              </text>
              <text
                x={node.x + 18}
                y={node.y + 49}
                fill="#f8fafc"
                fontSize="14.5"
                fontWeight="800"
                fontFamily="var(--font-inter), system-ui, sans-serif"
              >
                {node.title}
              </text>
              <text
                x={node.x + 18}
                y={node.y + 68}
                fill={node.metaText}
                fontSize="11.5"
                fontWeight="600"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {node.sub}
              </text>
            </g>
          );
        })}

        {/* Bottom Convergent Terminal State (y = 1242..1306 -> 114px clearance >= 104px) */}
        <g
          style={{
            cursor: "pointer",
            opacity: isDimmed(TERMINAL_NODE.id) ? 0.18 : 1,
            transition: "opacity 0.22s ease",
          }}
          onMouseEnter={() => setHovered(TERMINAL_NODE)}
          onMouseLeave={() => setHovered(null)}
          onClick={(e) => {
            e.stopPropagation();
            handleToggle(TERMINAL_NODE.id);
          }}
        >
          <rect
            x={TERMINAL_NODE.x}
            y={TERMINAL_NODE.y}
            width={TERMINAL_NODE.w}
            height={TERMINAL_NODE.h}
            rx={TERMINAL_NODE.h / 2}
            ry={TERMINAL_NODE.h / 2}
            fill={TERMINAL_NODE.cardBg}
            stroke={TERMINAL_NODE.border}
            strokeWidth={selectedId === TERMINAL_NODE.id ? 2.6 : 1.8}
            filter="url(#vx-ss-soft-glow)"
          />
          <text
            x={TERMINAL_NODE.x + TERMINAL_NODE.w / 2}
            y={TERMINAL_NODE.y + 27}
            textAnchor="middle"
            fill="#f8fafc"
            fontSize="14.5"
            fontWeight="800"
            fontFamily="var(--font-inter), system-ui, sans-serif"
          >
            {TERMINAL_NODE.title}
          </text>
          <text
            x={TERMINAL_NODE.x + TERMINAL_NODE.w / 2}
            y={TERMINAL_NODE.y + 47}
            textAnchor="middle"
            fill={TERMINAL_NODE.metaText}
            fontSize="11.5"
            fontWeight="600"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            {TERMINAL_NODE.sub}
          </text>
        </g>
      </svg>
    </VectorDiagramCanvas>
  );
}
