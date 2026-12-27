"use client";

import React, { useState, useCallback } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Diagram #4: Dual State-Machine Flow — OAuth 2.1 Bearer-Only MCP Dispatch &
 * expectedVersion / Knowledge Approval Invalidation State Flow
 * Bizoveya (v1.26.0) — viewBox 1280 x 1420
 * - Models the two fail-closed state machines protecting external MCP & draft writes:
 *   [*] -> McpDiscovery -> splits into two parallel composite state flows:
 *   - Flow 01: OAuth 2.1 Bearer-Only MCP Dispatch
 *     (OAuthConsent -> CookieOriginGate -> FlagVersionCheck -> ToolDispatch -> StatelessResponse)
 *   - Flow 02: Draft Locks & Knowledge Approval Invalidation
 *     (DraftWriteCall -> VersionLockCheck [with right-side 409 Stale Reload loop] ->
 *      KnowledgeInvalidated -> HumanReApprove -> PrivateDraftReady)
 *   -> converges cleanly into Fail-Closed Multi-Tenant State [*].
 * - Explicit exact half-height rx/ry on every capsule pill (zero SVG oval-radius distortion).
 * - 114px+ bottom clearance above the floating 3x3 cross pan/zoom cluster.
 */

const FLOW_CONTAINERS = [
  {
    id: "McpAuthFlow",
    badge: "FLOW 01",
    title: "OAuth 2.1 Bearer-Only MCP Dispatch",
    meta: "128 KB · No Cookies",
    metaW: 162,
    accent: "#38bdf8",
    bg: "rgba(7, 30, 49, 0.46)",
    headerBg: "rgba(14, 165, 233, 0.12)",
    border: "#0ea5e9",
    text: "#f0f9ff",
    metaText: "#bae6fd",
    x: 44,
    y: 274,
    w: 580,
    h: 908,
    description:
      "Stateless POST-only JSON-RPC 2.0 MCP server (bizoveya-workspaces v0.2.0) enforces OAuth 2.1 Bearer tokens, blocks browser cookies outright, verifies Origin allowlists and 128 KB payload caps, and gates all 14 allowlisted tools behind BIZOVEYA_ENABLE_MCP_SERVER.",
    lineage: [
      "McpDiscovery",
      "McpAuthFlow",
      "OAuthConsent",
      "CookieOriginGate",
      "FlagVersionCheck",
      "ToolDispatch",
      "StatelessResponse",
      "TerminalEnd",
      "e-start",
      "e-to-mcp",
      "e-m1",
      "e-m2",
      "e-m3",
      "e-m4",
      "e-mcp-end",
    ],
  },
  {
    id: "DraftLockFlow",
    badge: "FLOW 02",
    title: "Draft Locks & Knowledge Invalidation",
    meta: "expectedVersion · RBAC",
    metaW: 184,
    accent: "#a78bfa",
    bg: "rgba(24, 18, 56, 0.46)",
    headerBg: "rgba(139, 92, 246, 0.14)",
    border: "#8b5cf6",
    text: "#f5f3ff",
    metaText: "#ddd6fe",
    x: 656,
    y: 274,
    w: 580,
    h: 908,
    description:
      "All 4 MCP write tools land strictly in private draft state. save_campaign_draft and save_agent_preferences require matching expectedVersion tokens (rejecting stale writes), while save_knowledge_draft automatically invalidates prior approval until human RBAC re-approval.",
    lineage: [
      "McpDiscovery",
      "DraftLockFlow",
      "DraftWriteCall",
      "VersionLockCheck",
      "KnowledgeInvalidated",
      "HumanReApprove",
      "PrivateDraftReady",
      "TerminalEnd",
      "e-start",
      "e-to-lock",
      "e-l1",
      "e-l-loop",
      "e-l2",
      "e-l3",
      "e-l4",
      "e-lock-end",
    ],
  },
];

const MCP_LINEAGE = FLOW_CONTAINERS[0].lineage;
const LOCK_LINEAGE = FLOW_CONTAINERS[1].lineage;
const ALL_LINEAGE = Array.from(new Set([...MCP_LINEAGE, ...LOCK_LINEAGE]));

const STATE_NODES = [
  // Top Entry State
  {
    id: "McpDiscovery",
    flow: "Entry State",
    x: 430,
    y: 78,
    w: 420,
    h: 82,
    accent: "#f59e0b",
    border: "#f59e0b",
    cardBg: "#241908",
    metaText: "#fde68a",
    title: "MCP Protected Resource Discovery",
    sub: "/.well-known/oauth-protected-resource/mcp",
    description:
      "External MCP clients discover Bizoveya's OAuth 2.1 authorization metadata and negotiate JSON-RPC 2.0 protocol versions (2026-07-28, 2025-11-25, or 2025-06-18) before any tool invocation.",
    lineage: ALL_LINEAGE,
  },

  // FLOW 01 — OAuth 2.1 Bearer-Only MCP Dispatch (5 aligned states, cx = 334, w = 372)
  {
    id: "OAuthConsent",
    flow: "Flow 01 · State 1",
    x: 148,
    y: 358,
    w: 372,
    h: 82,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "POST /oauth/consent",
    sub: "Scoped OAuth 2.1 Bearer Token Mint",
    description:
      "Explicit workspace owner consent mints a scoped OAuth 2.1 Bearer token bound to workspace RBAC permissions—never reusing browser login cookies.",
    lineage: MCP_LINEAGE,
  },
  {
    id: "CookieOriginGate",
    flow: "Flow 01 · State 2",
    x: 148,
    y: 534,
    w: 372,
    h: 82,
    accent: "#fb7185",
    border: "#f43f5e",
    cardBg: "#280f1a",
    metaText: "#fecdd3",
    title: "Bearer & Origin Allowlist Gate",
    sub: "Cookies Blocked · 128 KB Body Cap",
    description:
      "apps/web/src/features/mcp/handler.ts rejects cookie authentication outright to eliminate CSRF, validates Origin against BIZOVEYA_MCP_ALLOWED_ORIGINS, and enforces a 128 KB payload cap.",
    lineage: MCP_LINEAGE,
  },
  {
    id: "FlagVersionCheck",
    flow: "Flow 01 · State 3",
    x: 148,
    y: 710,
    w: 372,
    h: 82,
    accent: "#f59e0b",
    border: "#f59e0b",
    cardBg: "#241908",
    metaText: "#fde68a",
    title: "Feature Flag & Protocol Check",
    sub: "BIZOVEYA_ENABLE_MCP_SERVER · 3 Versions",
    description:
      "Fails closed when default-OFF BIZOVEYA_ENABLE_MCP_SERVER is disabled and validates JSON-RPC 2.0 protocol headers (2026-07-28 / 2025-11-25 / 2025-06-18).",
    lineage: MCP_LINEAGE,
  },
  {
    id: "ToolDispatch",
    flow: "Flow 01 · State 4",
    x: 148,
    y: 886,
    w: 372,
    h: 82,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "14 Allowlisted MCP Tools",
    sub: "10 Read-Only · 4 Draft-Only Writes",
    description:
      "Dispatches strictly allowlisted tools—including zero-spend preview_agent_context and native-only read_business_draft—scoped through Supabase workspace RBAC and owner RLS.",
    lineage: MCP_LINEAGE,
  },
  {
    id: "StatelessResponse",
    flow: "Flow 01 · State 5",
    x: 148,
    y: 1062,
    w: 372,
    h: 82,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Stateless JSON-RPC 2.0 Reply",
    sub: "No Session State · Zero Auto-Publish",
    description:
      "Returns deterministic JSON-RPC 2.0 payloads with zero server-side MCP session state and zero ability to publish live customer sites or campaigns.",
    lineage: MCP_LINEAGE,
  },

  // FLOW 02 — Draft Locks & Knowledge Approval Invalidation (5 aligned states, cx = 854, w = 332; right lane reserved for 409 retry loop)
  {
    id: "DraftWriteCall",
    flow: "Flow 02 · State 1",
    x: 688,
    y: 358,
    w: 332,
    h: 82,
    accent: "#a78bfa",
    border: "#8b5cf6",
    cardBg: "#181238",
    metaText: "#ddd6fe",
    title: "Draft-Only Write Tool Call",
    sub: "save_campaign · save_knowledge",
    description:
      "Covers all 4 draft-only MCP write tools: save_campaign_draft, save_knowledge_draft, save_agent_preferences, and save_business_draft—all constrained below live publish.",
    lineage: LOCK_LINEAGE,
  },
  {
    id: "VersionLockCheck",
    flow: "Flow 02 · State 2",
    x: 688,
    y: 534,
    w: 332,
    h: 82,
    accent: "#fb7185",
    border: "#f43f5e",
    cardBg: "#280f1a",
    metaText: "#fecdd3",
    title: "expectedVersion Lock Gate",
    sub: "Optimistic Concurrency · 409 on Stale",
    description:
      "save_campaign_draft and save_agent_preferences compare expectedVersion against the stored row version, cleanly rejecting stale concurrent mutations before any silent overwrite.",
    lineage: LOCK_LINEAGE,
  },
  {
    id: "KnowledgeInvalidated",
    flow: "Flow 02 · State 3",
    x: 688,
    y: 710,
    w: 332,
    h: 82,
    accent: "#f59e0b",
    border: "#f59e0b",
    cardBg: "#241908",
    metaText: "#fde68a",
    title: "Approval Stamp Invalidated",
    sub: "save_knowledge_draft Blocks AI Cite",
    description:
      "Any edit through save_knowledge_draft immediately invalidates the prior human approval stamp, preventing Coordinator, Content, and Quality agents from citing unreviewed facts.",
    lineage: LOCK_LINEAGE,
  },
  {
    id: "HumanReApprove",
    flow: "Flow 02 · State 4",
    x: 688,
    y: 886,
    w: 332,
    h: 82,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "Human RBAC Re-Approval",
    sub: "PATCH /sites/[id]/knowledge/approve",
    description:
      "Workspace owner reviews the diff in apps/web and explicitly re-approves the versioned knowledge document before it re-enters the agent-readable corpus.",
    lineage: LOCK_LINEAGE,
  },
  {
    id: "PrivateDraftReady",
    flow: "Flow 02 · State 5",
    x: 688,
    y: 1062,
    w: 332,
    h: 82,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Private Draft Persisted",
    sub: "Supabase RLS · Human Publish Only",
    description:
      "Persists versioned drafts inside Supabase owner-scoped RLS tables (77 migrations), keeping public site and campaign publishing strictly human-triggered.",
    lineage: LOCK_LINEAGE,
  },
];

const TRANSITIONS = [
  // Top start dot -> McpDiscovery
  {
    id: "e-start",
    path: "M 640 36 L 640 78",
    color: "#f59e0b",
    marker: "bz-mo-arrow-amber",
    lineage: ALL_LINEAGE,
  },
  // McpDiscovery -> Flow 01 & Flow 02 (branched cleanly above container headers)
  {
    id: "e-to-mcp",
    path: "M 540 160 L 540 214 L 334 214 L 334 274",
    color: "#38bdf8",
    marker: "bz-mo-arrow-sky",
    pill: { x: 244, y: 199, w: 180, h: 30, text: "Bearer Token Auth", color: "#bae6fd", border: "#0ea5e9" },
    lineage: MCP_LINEAGE,
  },
  {
    id: "e-to-lock",
    path: "M 740 160 L 740 214 L 854 214 L 854 274",
    color: "#a78bfa",
    marker: "bz-mo-arrow-violet",
    pill: { x: 856, y: 199, w: 188, h: 30, text: "Draft Write Mutation", color: "#ddd6fe", border: "#8b5cf6" },
    lineage: LOCK_LINEAGE,
  },

  // Flow 01 vertical transitions (cx = 334, 94px gaps, pills at y = mid - 15)
  {
    id: "e-m1",
    path: "M 334 440 L 334 534",
    color: "#fb7185",
    marker: "bz-mo-arrow-rose",
    pill: { x: 222, y: 472, w: 224, h: 30, text: "POST /api/mcp (JSON-RPC)", color: "#fecdd3", border: "#f43f5e" },
    lineage: MCP_LINEAGE,
  },
  {
    id: "e-m2",
    path: "M 334 616 L 334 710",
    color: "#f59e0b",
    marker: "bz-mo-arrow-amber",
    pill: { x: 230, y: 648, w: 208, h: 30, text: "Bearer OK · <= 128 KB", color: "#fde68a", border: "#f59e0b" },
    lineage: MCP_LINEAGE,
  },
  {
    id: "e-m3",
    path: "M 334 792 L 334 886",
    color: "#38bdf8",
    marker: "bz-mo-arrow-sky",
    pill: { x: 234, y: 824, w: 200, h: 30, text: "Flag ON · Version OK", color: "#bae6fd", border: "#0ea5e9" },
    lineage: MCP_LINEAGE,
  },
  {
    id: "e-m4",
    path: "M 334 968 L 334 1062",
    color: "#10b981",
    marker: "bz-mo-arrow-emerald",
    pill: { x: 226, y: 1000, w: 216, h: 30, text: "Workspace RBAC + RLS", color: "#a7f3d0", border: "#10b981" },
    lineage: MCP_LINEAGE,
  },

  // Flow 02 vertical transitions (cx = 854, 94px gaps)
  {
    id: "e-l1",
    path: "M 854 440 L 854 534",
    color: "#fb7185",
    marker: "bz-mo-arrow-rose",
    pill: { x: 752, y: 472, w: 204, h: 30, text: "Check expectedVersion", color: "#fecdd3", border: "#f43f5e" },
    lineage: LOCK_LINEAGE,
  },
  // Right-side optimistic concurrency 409 Stale Reload loop (VersionLockCheck -> DraftWriteCall)
  {
    id: "e-l-loop",
    path: "M 1020 575 L 1142 575 L 1142 399 L 1020 399",
    color: "#fb7185",
    marker: "bz-mo-arrow-rose",
    dashed: true,
    pill: { x: 1058, y: 472, w: 162, h: 30, text: "409 Stale · Reload", color: "#fecdd3", border: "#f43f5e" },
    lineage: LOCK_LINEAGE,
  },
  {
    id: "e-l2",
    path: "M 854 616 L 854 710",
    color: "#f59e0b",
    marker: "bz-mo-arrow-amber",
    pill: { x: 744, y: 648, w: 220, h: 30, text: "Match · Reset Approval", color: "#fde68a", border: "#f59e0b" },
    lineage: LOCK_LINEAGE,
  },
  {
    id: "e-l3",
    path: "M 854 792 L 854 886",
    color: "#38bdf8",
    marker: "bz-mo-arrow-sky",
    pill: { x: 750, y: 824, w: 208, h: 30, text: "AI Citation Blocked", color: "#bae6fd", border: "#0ea5e9" },
    lineage: LOCK_LINEAGE,
  },
  {
    id: "e-l4",
    path: "M 854 968 L 854 1062",
    color: "#10b981",
    marker: "bz-mo-arrow-emerald",
    pill: { x: 744, y: 1000, w: 220, h: 30, text: "Approved Corpus Ready", color: "#a7f3d0", border: "#10b981" },
    lineage: LOCK_LINEAGE,
  },

  // Bottom convergence into TerminalEnd (cx = 640, cy = 1274)
  {
    id: "e-mcp-end",
    path: "M 334 1182 L 334 1274 L 621 1274",
    color: "#10b981",
    marker: "bz-mo-arrow-emerald",
    pill: { x: 374, y: 1214, w: 196, h: 30, text: "Zero Cookie / CSRF", color: "#a7f3d0", border: "#10b981" },
    lineage: MCP_LINEAGE,
  },
  {
    id: "e-lock-end",
    path: "M 854 1182 L 854 1274 L 659 1274",
    color: "#10b981",
    marker: "bz-mo-arrow-emerald",
    pill: { x: 696, y: 1214, w: 204, h: 30, text: "Zero Stale Overwrite", color: "#a7f3d0", border: "#10b981" },
    lineage: LOCK_LINEAGE,
  },
];

export default function BizoveyaMcpOAuthStateDiagram({ copySource }) {
  const [hovered, setHovered] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  const activeLineage = selectedId
    ? (() => {
        if (selectedId === "TerminalEnd") return ALL_LINEAGE;
        const container = FLOW_CONTAINERS.find((c) => c.id === selectedId);
        if (container) return container.lineage;
        const node = STATE_NODES.find((n) => n.id === selectedId);
        return node ? node.lineage : null;
      })()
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
      title="Diagram 4 · OAuth 2.1 Bearer-Only MCP Dispatch & Draft Lock / Knowledge Invalidation State Flow"
      subtitle="Stateless JSON-RPC 2.0 Bearer auth, 128 KB cap, expectedVersion optimistic locks & automatic knowledge approval invalidation"
      viewBoxWidth={1280}
      viewBoxHeight={1420}
      copySource={copySource}
      height={640}
      legend={
        <>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#38bdf8" }} />
            OAuth 2.1 Bearer-Only MCP
          </span>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#a78bfa" }} />
            Draft-Only Writes &amp; Version Locks
          </span>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#fb7185" }} />
            Fail-Closed Reject / 409 Retry
          </span>
          <span className="arch-legend-item">
            <span className="arch-legend-dot" style={{ background: "#10b981" }} />
            RBAC Approved &amp; RLS Persisted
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
        aria-label="Bizoveya OAuth 2.1 Bearer-only MCP dispatch and expectedVersion knowledge approval invalidation dual state-machine diagram"
        onClick={(e) => {
          if (e.target.tagName === "svg") setSelectedId(null);
        }}
      >
        <defs>
          <filter id="bz-mo-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {[
            ["bz-mo-arrow-amber", "#f59e0b"],
            ["bz-mo-arrow-sky", "#38bdf8"],
            ["bz-mo-arrow-violet", "#a78bfa"],
            ["bz-mo-arrow-rose", "#fb7185"],
            ["bz-mo-arrow-emerald", "#10b981"],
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

        {/* Initial State [*] */}
        <g style={{ opacity: isDimmed("McpDiscovery") ? 0.25 : 1, transition: "opacity 0.2s ease" }}>
          <circle cx={640} cy={26} r={10} fill="#f59e0b" filter="url(#bz-mo-soft-glow)" />
          <text
            x={660}
            y={30}
            fill="#fde68a"
            fontSize="12"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            [*] External MCP Client
          </text>
        </g>

        {/* Composite Flow Containers */}
        {FLOW_CONTAINERS.map((box) => {
          const dimmed = isDimmed(box.id);
          const isSelected = selectedId === box.id;
          return (
            <g
              key={box.id}
              style={{
                cursor: "pointer",
                opacity: dimmed ? 0.16 : 1,
                transition: "opacity 0.22s ease",
              }}
              onMouseEnter={() => setHovered(box)}
              onMouseLeave={() => setHovered(null)}
              onClick={(e) => {
                e.stopPropagation();
                handleToggle(box.id);
              }}
            >
              <rect
                x={box.x}
                y={box.y}
                width={box.w}
                height={box.h}
                rx="18"
                ry="18"
                fill={box.bg}
                stroke={box.border}
                strokeWidth={isSelected ? 2.4 : 1.5}
                strokeOpacity={isSelected ? 0.98 : 0.65}
              />
              {/* Dedicated 48px Header Band */}
              <path
                d={`M ${box.x + 18} ${box.y} H ${box.x + box.w - 18} A 18 18 0 0 1 ${box.x + box.w} ${box.y + 18} V ${box.y + 48} H ${box.x} V ${box.y + 18} A 18 18 0 0 1 ${box.x + 18} ${box.y} Z`}
                fill={box.headerBg}
              />
              <line
                x1={box.x}
                y1={box.y + 48}
                x2={box.x + box.w}
                y2={box.y + 48}
                stroke={box.border}
                strokeOpacity="0.38"
                strokeWidth="1"
              />
              {/* Flow Badge Pill (h=24 -> rx=12, ry=12) */}
              <rect
                x={box.x + 14}
                y={box.y + 12}
                width={74}
                height={24}
                rx="12"
                ry="12"
                fill="#0b1220"
                stroke={box.accent}
                strokeWidth="1.2"
              />
              <text
                x={box.x + 51}
                y={box.y + 28}
                textAnchor="middle"
                fill={box.metaText}
                fontSize="10.5"
                fontWeight="800"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                letterSpacing="0.06em"
              >
                {box.badge}
              </text>
              <text
                x={box.x + 100}
                y={box.y + 29}
                fill={box.text}
                fontSize="14"
                fontWeight="800"
                fontFamily="var(--font-inter), system-ui, sans-serif"
              >
                {box.title}
              </text>
              {/* Right Meta Pill (h=24 -> rx=12, ry=12) */}
              <rect
                x={box.x + box.w - box.metaW - 14}
                y={box.y + 12}
                width={box.metaW}
                height={24}
                rx="12"
                ry="12"
                fill="rgba(11, 18, 32, 0.86)"
                stroke={box.border}
                strokeOpacity="0.55"
                strokeWidth="1"
              />
              <text
                x={box.x + box.w - box.metaW / 2 - 14}
                y={box.y + 28}
                textAnchor="middle"
                fill={box.metaText}
                fontSize="10.5"
                fontWeight="700"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {box.meta}
              </text>
            </g>
          );
        })}

        {/* Transition Edges + Live Signal Dashes + Exact-Radius Capsule Pills */}
        {TRANSITIONS.map((edge) => {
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
                strokeOpacity="0.82"
                strokeDasharray={edge.dashed ? "6 5" : undefined}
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
                    fontSize="11.5"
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

        {/* State Cards */}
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
                strokeWidth={isSelected ? 2.5 : 1.6}
                filter={isSelected ? "url(#bz-mo-soft-glow)" : undefined}
              />
              {/* Left Accent Bar */}
              <rect
                x={node.x + 1}
                y={node.y + 12}
                width="4"
                height={node.h - 24}
                rx="2"
                ry="2"
                fill={node.accent}
              />
              {/* Breathing Status Dot */}
              <circle cx={node.x + 22} cy={node.y + 25} r="4.5" fill={node.accent} />
              <text
                x={node.x + 34}
                y={node.y + 29}
                fill={node.metaText}
                fontSize="10.5"
                fontWeight="700"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                letterSpacing="0.04em"
              >
                {node.flow.toUpperCase()}
              </text>
              <text
                x={node.x + 20}
                y={node.y + 52}
                fill="#f8fafc"
                fontSize="15"
                fontWeight="800"
                fontFamily="var(--font-inter), system-ui, sans-serif"
              >
                {node.title}
              </text>
              <text
                x={node.x + 20}
                y={node.y + 71}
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

        {/* Terminal Fail-Closed Multi-Tenant State [*] */}
        <g
          style={{
            cursor: "pointer",
            opacity: isDimmed("TerminalEnd") ? 0.2 : 1,
            transition: "opacity 0.22s ease",
          }}
          onMouseEnter={() =>
            setHovered({
              id: "TerminalEnd",
              flow: "Terminal Invariant",
              title: "Fail-Closed Multi-Tenant State [*]",
              accent: "#10b981",
              description:
                "Every MCP invocation and draft write terminates with zero cookie/CSRF exposure, zero stale overwrites, invalidated unreviewed knowledge blocked from AI citations, and zero autonomous live publishing.",
            })
          }
          onMouseLeave={() => setHovered(null)}
          onClick={(e) => {
            e.stopPropagation();
            handleToggle("TerminalEnd");
          }}
        >
          <circle
            cx={640}
            cy={1274}
            r={16}
            fill="#0a2520"
            stroke="#10b981"
            strokeWidth="2.4"
            filter="url(#bz-mo-soft-glow)"
          />
          <circle cx={640} cy={1274} r={8} fill="#10b981" />
          <text
            x={640}
            y={1310}
            textAnchor="middle"
            fill="#a7f3d0"
            fontSize="12.5"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            [*] Fail-Closed Multi-Tenant State · Zero Cookies · Zero Stale Overwrites · Zero Auto-Publish
          </text>
        </g>
      </svg>
    </VectorDiagramCanvas>
  );
}
