"use client";

import React, { useState, useCallback } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Diagram #2: Dual-App Monorepo, CI Isolation, Stateless MCP & Supabase RLS Topology
 * Bizoveya (v1.26.0) — viewBox 1180 x 1204
 * - Dedicated 48px header bands with 24px guaranteed air below every hairline.
 * - 96px inter-layer gutters with 34px true-capsule protocol pills (rx=17 ry=17).
 * - 120px bottom clearance above the floating 3x3 cross pan/zoom cluster.
 */
const LAYERS = [
  {
    id: "L1",
    badge: "LAYER 01",
    title: "External Clients & Isolated Surfaces",
    meta: "3 Entry Surfaces",
    metaW: 158,
    accent: "#10b981",
    bg: "rgba(6, 36, 30, 0.56)",
    headerBg: "rgba(16, 185, 129, 0.11)",
    cardBg: "#0a2520",
    border: "#10b981",
    text: "#ecfdf5",
    metaText: "#a7f3d0",
    x: 44,
    y: 24,
    w: 1092,
    h: 176,
    description:
      "Separates customer browser traffic, external OAuth 2.1 MCP clients, and operator admin browsers before requests ever touch application routing.",
    modules: [
      {
        id: "CLI1",
        x: 64,
        y: 96,
        w: 336,
        h: 84,
        title: "Customer Browser",
        sub: "apps/web · Port 3000",
        description:
          "Business owners editing modular sites, uploading PDF/DOCX brand docs, approving knowledge facts, and running private AI campaigns.",
        lineage: [
          "L1",
          "L2A",
          "L3",
          "L4",
          "CLI1",
          "WEB1",
          "WEB2",
          "CORE1",
          "CORE2",
          "DB1",
          "DB2",
          "DB3",
          "bus-web",
          "bus-contract",
          "bus-rls",
        ],
      },
      {
        id: "CLI2",
        x: 422,
        y: 96,
        w: 336,
        h: 84,
        title: "External MCP Clients",
        sub: "OAuth 2.1 Bearer · JSON-RPC",
        description:
          "AI assistants connecting via plugins/bizoveya/ with scoped OAuth 2.1 Bearer tokens (cookies rejected) and a hard 128 KB payload cap.",
        lineage: [
          "L1",
          "L2A",
          "L3",
          "L4",
          "CLI2",
          "WEB3",
          "CORE1",
          "CORE3",
          "DB1",
          "DB2",
          "DB3",
          "bus-mcp",
          "bus-contract",
          "bus-rls",
        ],
      },
      {
        id: "CLI3",
        x: 780,
        y: 96,
        w: 336,
        h: 84,
        title: "Operator Browser",
        sub: "apps/admin · Port 3001",
        description:
          "Platform operators signing into the isolated /admin deployment root via dedicated adminCookieOptions middleware.",
        lineage: [
          "L1",
          "L2B",
          "L3",
          "L4",
          "CLI3",
          "ADM1",
          "ADM2",
          "CORE1",
          "CORE2",
          "CORE4",
          "DB1",
          "DB3",
          "bus-adm",
          "bus-gov",
          "bus-rls",
        ],
      },
    ],
  },
  {
    id: "L2A",
    badge: "LAYER 2A",
    title: "Customer Platform (apps/web)",
    meta: "75 API Routes · Port 3000",
    metaW: 204,
    accent: "#38bdf8",
    bg: "rgba(7, 30, 49, 0.58)",
    headerBg: "rgba(14, 165, 233, 0.12)",
    cardBg: "#0a2238",
    border: "#0ea5e9",
    text: "#f0f9ff",
    metaText: "#bae6fd",
    x: 44,
    y: 296,
    w: 696,
    h: 176,
    description:
      "Customer Next.js 15.5 application hosting the Business Site Studio, Private Site Knowledge rooms, 3-role AI campaigns, and the stateless JSON-RPC 2.0 MCP server.",
    modules: [
      {
        id: "WEB1",
        x: 64,
        y: 368,
        w: 208,
        h: 84,
        title: "Business Site Studio",
        sub: "TipTap · R3F · Drafts",
        description:
          "Modular site builder across 6 design families, 8 section types, and 19 layouts with immutable snapshot publishing and draft isolation.",
        lineage: ["L1", "L2A", "L3", "L4", "CLI1", "WEB1", "CORE1", "DB1", "DB3", "bus-web", "bus-contract", "bus-rls"],
      },
      {
        id: "WEB2",
        x: 288,
        y: 368,
        w: 208,
        h: 84,
        title: "Knowledge & Campaigns",
        sub: "PDF/DOCX · 3-Role AI",
        description:
          "Ingests PDF/DOCX uploads via pdf-parse and mammoth into human-approved facts that feed the Coordinator, Specialist, and Reviewer.",
        lineage: [
          "L1",
          "L2A",
          "L3",
          "L4",
          "CLI1",
          "WEB2",
          "CORE1",
          "CORE2",
          "DB2",
          "DB3",
          "bus-web",
          "bus-contract",
          "bus-rls",
        ],
      },
      {
        id: "WEB3",
        x: 512,
        y: 368,
        w: 208,
        h: 84,
        title: "Stateless MCP Handler",
        sub: "10 Read · 4 Draft Write",
        description:
          "POST-only JSON-RPC 2.0 server (bizoveya-workspaces v0.2.0) supporting 3 MCP protocol versions with Bearer-only OAuth 2.1 auth.",
        lineage: [
          "L1",
          "L2A",
          "L3",
          "L4",
          "CLI2",
          "WEB3",
          "CORE1",
          "CORE3",
          "DB1",
          "DB2",
          "DB3",
          "bus-mcp",
          "bus-contract",
          "bus-rls",
        ],
      },
    ],
  },
  {
    id: "L2B",
    badge: "LAYER 2B",
    title: "Operator Governance (apps/admin)",
    meta: "14 Consoles · 20 Routes",
    metaW: 186,
    accent: "#f59e0b",
    bg: "rgba(38, 25, 6, 0.56)",
    headerBg: "rgba(245, 158, 11, 0.12)",
    cardBg: "#241908",
    border: "#f59e0b",
    text: "#fffbeb",
    metaText: "#fde68a",
    x: 760,
    y: 296,
    w: 376,
    h: 176,
    description:
      "Independently deployed operator Next.js 15.5 app (port 3001) enforcing adminCookieOptions, reviewed pricing gates, and mandatory >=10-char audit reasons.",
    modules: [
      {
        id: "ADM1",
        x: 780,
        y: 368,
        w: 162,
        h: 84,
        title: "Models & Spend",
        sub: "Pricing Policy Gate",
        description:
          "Manages /admin/models, /admin/model-tests, and /admin/spending—blocking paid AI calls until an operator approves pricing policy.",
        lineage: ["L1", "L2B", "L3", "L4", "CLI3", "ADM1", "CORE2", "DB3", "bus-adm", "bus-gov", "bus-rls"],
      },
      {
        id: "ADM2",
        x: 954,
        y: 368,
        w: 162,
        h: 84,
        title: "Audit & Bindings",
        sub: ">=10-Char Reason",
        description:
          "Controls /admin/bindings, /admin/deliberations, and /admin/audit using agentAdminMutationSchema to log every operator change.",
        lineage: ["L1", "L2B", "L3", "L4", "CLI3", "ADM2", "CORE1", "CORE4", "DB1", "DB3", "bus-adm", "bus-gov", "bus-rls"],
      },
    ],
  },
  {
    id: "L3",
    badge: "LAYER 03",
    title: "Shared Contracts, AI SDK v7 & CI Boundary Perimeter",
    meta: "packages/ & scripts/",
    metaW: 182,
    accent: "#a78bfa",
    bg: "rgba(25, 17, 56, 0.58)",
    headerBg: "rgba(139, 92, 246, 0.12)",
    cardBg: "#181238",
    border: "#8b5cf6",
    text: "#f5f3ff",
    metaText: "#ddd6fe",
    x: 44,
    y: 568,
    w: 1092,
    h: 264,
    description:
      "Shared monorepo contract layer uniting Zod 4 role schemas, single-step Vercel AI SDK v7 execution, MCP plugin packaging, and CI boundary + Vitest verification.",
    modules: [
      {
        id: "CORE1",
        x: 64,
        y: 640,
        w: 248,
        h: 172,
        title: "@bizoveya/agent-contract",
        sub: "Zod 4 Strict Schemas",
        sub2: "plan · proposal · review",
        description:
          "Single source of truth for campaignPlanSchema, campaignDraftBundleSchema, campaignQualitySchema, and agentAdminMutationSchema.",
        lineage: ["L2A", "L2B", "L3", "L4", "WEB2", "WEB3", "ADM2", "CORE1", "CORE2", "DB2", "DB3", "bus-contract", "bus-gov", "bus-rls"],
      },
      {
        id: "CORE2",
        x: 332,
        y: 640,
        w: 248,
        h: 172,
        title: "Vercel AI SDK v7",
        sub: "generateStage Wrapper",
        sub2: "20s · maxRetries: 0",
        description:
          "Wraps @ai-sdk/google, @ai-sdk/openai, and @ai-sdk/openai-compatible behind restrictedFetch, 20-second timeouts, zero retries, and token accounting.",
        lineage: ["L2A", "L2B", "L3", "L4", "WEB2", "ADM1", "CORE1", "CORE2", "DB3", "bus-contract", "bus-gov", "bus-rls"],
      },
      {
        id: "CORE3",
        x: 600,
        y: 640,
        w: 248,
        h: 172,
        title: "plugins/bizoveya/",
        sub: "MCP Bundle v0.2.0",
        sub2: "3 Protocol Versions",
        description:
          "Packaged MCP client bundle matching /.well-known/oauth-protected-resource/mcp across protocol versions 2026-07-28, 2025-11-25, and 2025-06-18.",
        lineage: ["L1", "L2A", "L3", "CLI2", "WEB3", "CORE3", "bus-mcp", "bus-contract"],
      },
      {
        id: "CORE4",
        x: 868,
        y: 640,
        w: 248,
        h: 172,
        title: "CI & Vitest Gate",
        sub: "check-app-boundaries",
        sub2: "720 Tests · 127 Files",
        description:
          "Fails CI on any web <-> admin import or route leak and verifies 720 Vitest assertions across contracts, MCP auth, and RLS locks.",
        lineage: ["L2A", "L2B", "L3", "ADM2", "CORE4", "bus-gov"],
      },
    ],
  },
  {
    id: "L4",
    badge: "LAYER 04",
    title: "Supabase PostgreSQL & Row-Level Security",
    meta: "77 Ordered SQL Migrations",
    metaW: 214,
    accent: "#fb7185",
    bg: "rgba(43, 13, 27, 0.56)",
    headerBg: "rgba(244, 63, 94, 0.12)",
    cardBg: "#280f1a",
    border: "#f43f5e",
    text: "#fff1f2",
    metaText: "#fecdd3",
    x: 400,
    y: 928,
    w: 736,
    h: 156,
    description:
      "Multi-tenant PostgreSQL layer governed by 77 ordered migrations (001_projects.sql through 077_local_rehearsal_snapshot.sql) enforcing owner-scoped RLS and concurrency locks.",
    modules: [
      {
        id: "DB1",
        x: 420,
        y: 1000,
        w: 222,
        h: 66,
        title: "Workspace RBAC & RLS",
        sub: "001 .. 077 Migrations",
        description:
          "Enforces tenant membership, owner-scoped Row-Level Security policies, and isolated publication snapshots directly in PostgreSQL.",
        lineage: ["L1", "L2A", "L2B", "L3", "L4", "CLI1", "CLI2", "CLI3", "WEB1", "WEB3", "ADM2", "DB1", "bus-rls"],
      },
      {
        id: "DB2",
        x: 658,
        y: 1000,
        w: 222,
        h: 66,
        title: "Approved Knowledge",
        sub: "Invalidates on Edit",
        description:
          "Stores versioned workspace facts with approval stamps that automatically invalidate on save_knowledge_draft until re-approved.",
        lineage: ["L1", "L2A", "L3", "L4", "CLI1", "CLI2", "WEB2", "WEB3", "CORE1", "DB2", "bus-rls"],
      },
      {
        id: "DB3",
        x: 896,
        y: 1000,
        w: 222,
        h: 66,
        title: "Drafts & Audit Log",
        sub: "expectedVersion Locks",
        description:
          "Persists private site/campaign drafts with optimistic expectedVersion checks alongside immutable operator spending and audit trails.",
        lineage: ["L1", "L2A", "L2B", "L3", "L4", "WEB1", "WEB2", "WEB3", "ADM1", "ADM2", "CORE2", "DB3", "bus-rls"],
      },
    ],
  },
];

const BUSES = [
  {
    id: "bus-web",
    label: "HTTPS · Customer Session",
    accent: "#38bdf8",
    d: "M 232 200 L 232 296",
    endX: 232,
    endY: 291,
    pillX: 232,
    pillY: 248,
    pillW: 214,
    description:
      "Customer browser requests terminate on apps/web (port 3000) under standard Supabase SSR workspace sessions.",
  },
  {
    id: "bus-mcp",
    label: "POST · Bearer-Only (128 KB)",
    accent: "#a78bfa",
    d: "M 590 200 L 590 296",
    endX: 590,
    endY: 291,
    pillX: 590,
    pillY: 248,
    pillW: 232,
    description:
      "Stateless JSON-RPC 2.0 MCP traffic validated by OAuth 2.1 Bearer tokens, Origin matching, and a 128 KB body cap (cookies blocked).",
  },
  {
    id: "bus-adm",
    label: "adminCookieOptions Only",
    accent: "#f59e0b",
    d: "M 948 200 L 948 296",
    endX: 948,
    endY: 291,
    pillX: 948,
    pillY: 248,
    pillW: 214,
    description:
      "Operator requests route to the isolated apps/admin Vercel root (port 3001) gated by dedicated adminCookieOptions middleware.",
  },
  {
    id: "bus-contract",
    label: "Zod 4 @bizoveya/agent-contract",
    accent: "#38bdf8",
    d: "M 392 472 L 392 568",
    endX: 392,
    endY: 563,
    pillX: 392,
    pillY: 520,
    pillW: 256,
    description:
      "All customer AI campaign runs and MCP tool payloads validate strictly through shared Zod 4 schemas and single-step generateStage.",
  },
  {
    id: "bus-gov",
    label: "generateStage · Pricing Gate",
    accent: "#f59e0b",
    d: "M 948 472 L 948 568",
    endX: 948,
    endY: 563,
    pillX: 948,
    pillY: 520,
    pillW: 236,
    description:
      "Operator pricing policies, model bindings, and audit mutations govern live AI SDK v7 execution and CI verification.",
  },
  {
    id: "bus-rls",
    label: "Supabase SSR · Owner RLS & expectedVersion",
    accent: "#fb7185",
    d: "M 768 832 L 768 928",
    endX: 768,
    endY: 923,
    pillX: 768,
    pillY: 880,
    pillW: 344,
    description:
      "Every workspace query, knowledge approval, draft write, and operator audit record persists through 77 RLS-enforced SQL migrations.",
  },
];

export default function BizoveyaSystemDiagram({ copySource }) {
  const [selection, setSelection] = useState(null);
  const [hovered, setHovered] = useState(null);

  const handleLayerClick = useCallback((e, layer) => {
    e.stopPropagation();
    setSelection((prev) =>
      prev?.type === "layer" && prev.layerId === layer.id
        ? null
        : { type: "layer", layerId: layer.id }
    );
  }, []);

  const handleModuleClick = useCallback((e, mod) => {
    e.stopPropagation();
    setSelection((prev) =>
      prev?.type === "module" && prev.moduleId === mod.id
        ? null
        : { type: "module", moduleId: mod.id, lineage: mod.lineage }
    );
  }, []);

  const handleBackgroundClick = useCallback(() => {
    setSelection(null);
  }, []);

  const isLayerHighlighted = (layerId) => {
    if (!selection) return true;
    if (selection.type === "layer") return selection.layerId === layerId;
    if (selection.type === "module") return selection.lineage.includes(layerId);
    return true;
  };

  const isModuleHighlighted = (layerId, modId) => {
    if (!selection) return true;
    if (selection.type === "layer") return selection.layerId === layerId;
    if (selection.type === "module") return selection.lineage.includes(modId);
    return true;
  };

  const isBusHighlighted = (bus) => {
    if (!selection) return true;
    if (selection.type === "layer") return true;
    if (selection.type === "module") return selection.lineage.includes(bus.id);
    return true;
  };

  const isBusBoosted = (bus) => {
    if (hovered?.id === bus.id) return true;
    if (hovered?.lineage?.includes(bus.id)) return true;
    if (selection?.type === "module" && selection.lineage.includes(bus.id)) return true;
    return false;
  };

  const tooltipOverlay = hovered ? (
    <div
      className="pm-tooltip"
      role="status"
      aria-live="polite"
      style={{ "--pm-accent": hovered.accent }}
    >
      <div className="pm-tooltip-badge">
        <span className="pm-tooltip-dot" />
        <span>{hovered.badge}</span>
      </div>
      <div className="pm-tooltip-title">{hovered.title}</div>
      <p className="pm-tooltip-desc">{hovered.description}</p>
      <div className="pm-tooltip-hint">{hovered.hint}</div>
    </div>
  ) : selection ? (
    <div className="pm-selection-pill">
      <span>
        {selection.type === "layer"
          ? "Layer spotlight active — click again or press canvas to reset"
          : "Component lineage traced — click again or press canvas to reset"}
      </span>
      <button
        type="button"
        className="pm-selection-reset"
        onClick={() => setSelection(null)}
      >
        Show All
      </button>
    </div>
  ) : null;

  return (
    <VectorDiagramCanvas
      title="System Overview — Dual-App Monorepo, CI Isolation & Supabase RLS"
      subtitle="Interactive Topology"
      viewBoxWidth={1180}
      viewBoxHeight={1204}
      minHeight={660}
      maxHeight={820}
      copySource={copySource}
      copyLabel="Mermaid"
      overlay={tooltipOverlay}
      onBackgroundClick={handleBackgroundClick}
      caption="Click any component card (such as Stateless MCP Handler or Models & Spend) to trace its exact end-to-end isolation path across apps/web, apps/admin, @bizoveya/agent-contract, and Supabase RLS."
    >
      {/* Intentionally omit JSX viewBox prop so VectorDiagramCanvas owns pan/zoom imperatively */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Interactive System Overview of Bizoveya v1.26 showing CI-isolated apps/web and apps/admin, shared Zod 4 contracts, Vercel AI SDK v7, stateless MCP server, and 77 Supabase RLS migrations"
        style={{
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <defs>
          <filter id="bz-so-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 1. LAYER CONTAINER SHELLS (Dedicated 48px Header Bands) */}
        {LAYERS.map((layer) => {
          const lit = isLayerHighlighted(layer.id);
          const dimmed = Boolean(selection) && !lit;
          const isLayerSelected = selection?.type === "layer" && selection.layerId === layer.id;
          const isLayerHovered = hovered?.id === layer.id;
          const boosted = isLayerSelected || isLayerHovered;

          return (
            <g
              key={layer.id}
              data-node-interactive="true"
              role="button"
              tabIndex={0}
              aria-label={`${layer.badge}: ${layer.title}`}
              className={`pm-node ${dimmed ? "pm-node--dimmed" : ""}`}
              onClick={(e) => handleLayerClick(e, layer)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleLayerClick(e, layer);
                }
              }}
              onMouseEnter={() =>
                setHovered({
                  id: layer.id,
                  badge: `${layer.badge} · Architecture Zone`,
                  accent: layer.accent,
                  title: layer.title,
                  description: layer.description,
                  hint: isLayerSelected
                    ? "Click again to show full topology"
                    : "Click to isolate this architecture layer",
                })
              }
              onMouseLeave={() => setHovered(null)}
            >
              <rect
                x={layer.x}
                y={layer.y}
                width={layer.w}
                height={layer.h}
                rx="18"
                ry="18"
                fill={layer.bg}
                stroke={layer.border}
                strokeWidth={boosted ? 2.4 : 1.5}
                strokeOpacity={dimmed ? 0.18 : boosted ? 0.96 : 0.56}
                className="pm-transition"
              />

              {/* Dedicated 48px Header Band */}
              <path
                d={`M ${layer.x + 18} ${layer.y} L ${layer.x + layer.w - 18} ${layer.y} Q ${layer.x + layer.w} ${layer.y} ${layer.x + layer.w} ${layer.y + 18} L ${layer.x + layer.w} ${layer.y + 48} L ${layer.x} ${layer.y + 48} L ${layer.x} ${layer.y + 18} Q ${layer.x} ${layer.y} ${layer.x + 18} ${layer.y} Z`}
                fill={layer.headerBg}
              />

              <line
                x1={layer.x + 1}
                y1={layer.y + 48}
                x2={layer.x + layer.w - 1}
                y2={layer.y + 48}
                stroke={layer.border}
                strokeOpacity={dimmed ? 0.14 : 0.34}
                strokeWidth="1"
              />

              {/* Layer Badge Capsule (h=26 -> rx=13 ry=13) */}
              <rect
                x={layer.x + 16}
                y={layer.y + 11}
                width={82}
                height={26}
                rx="13"
                ry="13"
                fill="#070e20"
                stroke={layer.border}
                strokeOpacity="0.82"
                strokeWidth="1.2"
              />
              <text
                x={layer.x + 57}
                y={layer.y + 28}
                textAnchor="middle"
                fill={layer.accent}
                fontSize="10.5"
                fontWeight="800"
                letterSpacing="0.06em"
              >
                {layer.badge}
              </text>

              <text
                x={layer.x + 112}
                y={layer.y + 29}
                fill={layer.text}
                fontSize="14.5"
                fontWeight="700"
                letterSpacing="-0.01em"
              >
                {layer.title}
              </text>

              {/* Right Meta Capsule (h=26 -> rx=13 ry=13) */}
              <rect
                x={layer.x + layer.w - layer.metaW - 14}
                y={layer.y + 11}
                width={layer.metaW}
                height={26}
                rx="13"
                ry="13"
                fill="rgba(7, 14, 32, 0.84)"
                stroke={layer.border}
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <text
                x={layer.x + layer.w - layer.metaW / 2 - 14}
                y={layer.y + 28}
                textAnchor="middle"
                fill={layer.metaText}
                fontSize="11"
                fontWeight="600"
                style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}
              >
                {layer.meta}
              </text>
            </g>
          );
        })}

        {/* CI Boundary Vertical Wall between Layer 2A (apps/web) and Layer 2B (apps/admin) */}
        <line
          x1="750"
          y1="298"
          x2="750"
          y2="470"
          stroke="#fb7185"
          strokeWidth="2"
          strokeDasharray="6 6"
          strokeOpacity="0.82"
        />

        {/* Bottom-Left Invariants Legend Card (x=44..380, y=928..1084) */}
        <g>
          <rect
            x={44}
            y={928}
            width={336}
            height={156}
            rx="18"
            ry="18"
            fill="rgba(12, 22, 45, 0.72)"
            stroke="rgba(148, 163, 184, 0.34)"
            strokeWidth="1.35"
          />
          <line
            x1={45}
            y1={976}
            x2={379}
            y2={976}
            stroke="rgba(148, 163, 184, 0.24)"
            strokeWidth="1"
          />
          <text
            x={64}
            y={957}
            fill="#f8fafc"
            fontSize="13.5"
            fontWeight="700"
            letterSpacing="0.02em"
          >
            ISOLATION INVARIANTS
          </text>
          <rect
            x={268}
            y={939}
            width={96}
            height={26}
            rx="13"
            ry="13"
            fill="rgba(15, 23, 42, 0.92)"
            stroke="rgba(148, 163, 184, 0.36)"
            strokeWidth="1.1"
          />
          <text
            x={316}
            y={955.5}
            textAnchor="middle"
            fill="#cbd5e1"
            fontSize="10.5"
            fontWeight="700"
            style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}
          >
            v1.26 AUDIT
          </text>

          <circle cx={68} cy={1004} r="4.2" fill="#10b981" className="pm-dot-pulse" />
          <text x={82} y={1008} fill="#e2e8f0" fontSize="13" fontWeight="600">
            Zero web &lt;-&gt; admin imports (CI)
          </text>

          <circle cx={68} cy={1034} r="4.2" fill="#38bdf8" className="pm-dot-pulse" />
          <text x={82} y={1038} fill="#e2e8f0" fontSize="13" fontWeight="600">
            Default-OFF BIZOVEYA_ENABLE_*
          </text>

          <circle cx={68} cy={1064} r="4.2" fill="#fbbf24" className="pm-dot-pulse" />
          <text x={82} y={1068} fill="#cbd5e1" fontSize="12.5" fontWeight="500">
            Click any layer or card to trace flow
          </text>
        </g>

        {/* 2. ANIMATED INTER-LAYER BUSES & TRUE-CAPSULE PROTOCOL PILLS (96px gutters) */}
        {BUSES.map((bus) => {
          const lit = isBusHighlighted(bus);
          const boosted = isBusBoosted(bus);
          const dimmed = Boolean(selection) && !lit;

          return (
            <g
              key={bus.id}
              data-node-interactive="true"
              className={`pm-node ${dimmed ? "pm-node--dimmed" : ""}`}
              onMouseEnter={() =>
                setHovered({
                  id: bus.id,
                  badge: "Inter-Layer Channel",
                  accent: bus.accent,
                  title: bus.label,
                  description: bus.description,
                  hint: "Click any component to trace this channel end-to-end",
                })
              }
              onMouseLeave={() => setHovered(null)}
            >
              {!dimmed && (
                <path
                  d={bus.d}
                  fill="none"
                  stroke={bus.accent}
                  strokeWidth={boosted ? 7.5 : 5.2}
                  strokeOpacity={boosted ? 0.42 : 0.22}
                  filter="url(#bz-so-soft-glow)"
                  className="pm-curve"
                />
              )}

              <path
                d={bus.d}
                fill="none"
                stroke={bus.accent}
                strokeWidth={boosted ? 3.6 : 2.7}
                strokeOpacity={dimmed ? 0.16 : boosted ? 1 : 0.88}
                className="pm-curve"
              />

              {!dimmed && (
                <path
                  d={bus.d}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth={boosted ? 2.6 : 2.0}
                  strokeOpacity={boosted ? 0.98 : 0.86}
                  strokeDasharray="9 13"
                  strokeLinecap="round"
                  className={boosted ? "pm-flow-line pm-flow-line--turbo" : "pm-flow-line"}
                />
              )}

              <polygon
                points={`${bus.endX - 6.5},${bus.endY - 5} ${bus.endX + 6.5},${bus.endY - 5} ${bus.endX},${bus.endY + 5}`}
                fill={bus.accent}
                opacity={dimmed ? 0.2 : 1}
              />

              {/* True-Capsule Protocol Pill (h=34 -> rx=17 ry=17) */}
              <rect
                x={bus.pillX - bus.pillW / 2}
                y={bus.pillY - 17}
                width={bus.pillW}
                height={34}
                rx="17"
                ry="17"
                fill="#070e20"
                stroke={bus.accent}
                strokeWidth={boosted ? 2.2 : 1.5}
                strokeOpacity={boosted ? 0.98 : 0.78}
                className="pm-transition"
              />
              <circle
                cx={bus.pillX - bus.pillW / 2 + 18}
                cy={bus.pillY}
                r="4"
                fill={bus.accent}
                className={!dimmed ? "pm-dot-pulse" : undefined}
              />
              <text
                x={bus.pillX + 7}
                y={bus.pillY + 4.5}
                textAnchor="middle"
                fill={boosted ? "#ffffff" : "#f8fafc"}
                fontSize="12.5"
                fontWeight="700"
              >
                {bus.label}
              </text>
            </g>
          );
        })}

        {/* 3. MODULE CARDS */}
        {LAYERS.map((layer) =>
          layer.modules.map((mod) => {
            const modLit = isModuleHighlighted(layer.id, mod.id);
            const modDimmed = Boolean(selection) && !modLit;
            const isSpotlight =
              selection?.type === "module" && selection.moduleId === mod.id;
            const isLayerSelected =
              selection?.type === "layer" && selection.layerId === layer.id;
            const isModHovered = hovered?.id === mod.id;
            const isModBoosted =
              isSpotlight ||
              isModHovered ||
              isLayerSelected ||
              (selection?.type === "module" && modLit);

            const cx = mod.x + mod.w / 2;
            const isTall = mod.h >= 120;
            const isCompact = mod.h <= 72;

            return (
              <g
                key={mod.id}
                data-node-interactive="true"
                role="button"
                tabIndex={0}
                aria-label={`${mod.title} — ${layer.title}`}
                className={`pm-node ${modDimmed ? "pm-node--dimmed" : ""}`}
                onClick={(e) => handleModuleClick(e, mod)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleModuleClick(e, mod);
                  }
                }}
                onMouseEnter={() =>
                  setHovered({
                    id: mod.id,
                    lineage: mod.lineage,
                    badge: `${layer.badge} · Component`,
                    accent: layer.accent,
                    title: mod.title,
                    description: mod.description,
                    hint: isSpotlight
                      ? "Click again to show full topology"
                      : "Click to trace this component's upstream & downstream flow",
                  })
                }
                onMouseLeave={() => setHovered(null)}
              >
                {!modDimmed && (
                  <rect
                    x={mod.x - 2.5}
                    y={mod.y - 2.5}
                    width={mod.w + 5}
                    height={mod.h + 5}
                    rx="13"
                    ry="13"
                    fill="none"
                    stroke={layer.accent}
                    strokeWidth={isSpotlight ? 3 : isModBoosted ? 2.2 : 1.3}
                    strokeOpacity={isSpotlight ? 0.92 : isModBoosted ? 0.65 : 0.25}
                    filter="url(#bz-so-soft-glow)"
                    className={isModBoosted ? "pm-transition" : "pm-node-breathe"}
                  />
                )}

                <rect
                  x={mod.x}
                  y={mod.y}
                  width={mod.w}
                  height={mod.h}
                  rx="11"
                  ry="11"
                  fill={isSpotlight ? layer.cardBg : isModBoosted ? "#132242" : "#0c162d"}
                  stroke={layer.border}
                  strokeWidth={isSpotlight ? 2.4 : isModBoosted ? 1.9 : 1.4}
                  strokeOpacity={isSpotlight ? 1 : isModBoosted ? 0.96 : 0.72}
                  className="pm-transition"
                />

                <rect
                  x={mod.x + 14}
                  y={mod.y + 1.5}
                  width={mod.w - 28}
                  height={2.5}
                  rx="1.25"
                  ry="1.25"
                  fill={layer.accent}
                  opacity={isModBoosted ? 0.98 : 0.62}
                />

                <circle
                  cx={mod.x + mod.w - 14}
                  cy={mod.y + 16}
                  r={isSpotlight ? 3.8 : 3.0}
                  fill={layer.accent}
                  className={!modDimmed ? "pm-dot-pulse" : "pm-transition"}
                />

                <text
                  x={cx}
                  y={mod.y + (isTall ? 48 : isCompact ? 29 : 36)}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="14.5"
                  fontWeight="700"
                  letterSpacing="-0.01em"
                >
                  {mod.title}
                </text>

                {isTall && (
                  <line
                    x1={mod.x + 22}
                    y1={mod.y + 68}
                    x2={mod.x + mod.w - 22}
                    y2={mod.y + 68}
                    stroke={layer.border}
                    strokeOpacity="0.24"
                    strokeWidth="1"
                  />
                )}

                <text
                  x={cx}
                  y={mod.y + (isTall ? 104 : isCompact ? 51 : 60)}
                  textAnchor="middle"
                  fill={isSpotlight || isModBoosted ? layer.metaText : "#cbd5e1"}
                  fontSize="12"
                  fontWeight="500"
                >
                  {mod.sub}
                </text>

                {mod.sub2 && (
                  <text
                    x={cx}
                    y={mod.y + 136}
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize="12"
                    fontWeight="500"
                  >
                    {mod.sub2}
                  </text>
                )}
              </g>
            );
          })
        )}
      </svg>
    </VectorDiagramCanvas>
  );
}
