"use client";

import React, { useState, useCallback } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Diagram #2: 5-Layer Production SaaS & Edge Topology — DoItWithAI.tools (viewBox 1180 x 1204)
 * - Dedicated 48px header bands with >= 24px guaranteed air below every hairline.
 * - 96px inter-layer gutters with 34px true-capsule protocol pills (rx=17 ry=17).
 * - 120px bottom clearance above the floating 3x3 cross pan/zoom cluster.
 */
const LAYERS = [
  {
    id: "L1",
    badge: "LAYER 01",
    title: "Web App, 109 Free Tools & Studio UI",
    meta: "Next.js · TypeScript",
    metaW: 176,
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
      "Customer-facing Next.js App Router interface uniting 109 free browser SEO tools, 960+ structured prompts, the Authority Content Writer Studio, and 3-in-1 SEO Workbenches.",
    modules: [
      {
        id: "UI1",
        x: 64,
        y: 96,
        w: 336,
        h: 84,
        title: "109 Free Tools & Hub",
        sub: "960+ Prompts · Pillar Guides",
        description:
          "Client-first interactive SEO utilities, AI SEO pillar guides, and workflow prompt libraries built as an organic acquisition moat.",
        lineage: ["L1", "L2", "UI1", "EDGE2", "EDGE4", "bus-l1-l2"],
      },
      {
        id: "UI2",
        x: 422,
        y: 96,
        w: 336,
        h: 84,
        title: "Authority Content Studio",
        sub: "Cloud Editor · Brand Visuals",
        description:
          "Multi-domain Workspace Hub and live cloud writer pairing sitemap-grounded internal links, live SERP scoring, and WordPress publishing.",
        lineage: [
          "L1",
          "L2",
          "L3A",
          "L3B",
          "UI2",
          "EDGE1",
          "EDGE3",
          "AI1",
          "AI2",
          "DB1",
          "DB2",
          "DB3",
          "bus-l1-l2",
          "bus-ai",
          "bus-data",
        ],
      },
      {
        id: "UI3",
        x: 780,
        y: 96,
        w: 336,
        h: 84,
        title: "3-in-1 SEO Workbenches",
        sub: "On-Page · Technical · Off-Page",
        description:
          "Persistent domain-locked On-Page, Technical (7 tools + CWV), and Off-Page (10 tools) workbenches with auto-restore history cards.",
        lineage: ["L1", "L2", "L3B", "UI3", "EDGE1", "DB1", "DB2", "bus-l1-l2", "bus-data"],
      },
    ],
  },
  {
    id: "L2",
    badge: "LAYER 02",
    title: "Cloudflare Workers Edge & OpenNext Runtime",
    meta: "@opennextjs/cloudflare",
    metaW: 196,
    accent: "#a78bfa",
    bg: "rgba(25, 17, 56, 0.58)",
    headerBg: "rgba(139, 92, 246, 0.12)",
    cardBg: "#181238",
    border: "#8b5cf6",
    text: "#f5f3ff",
    metaText: "#ddd6fe",
    x: 44,
    y: 296,
    w: 1092,
    h: 176,
    description:
      "Global edge execution layer enforcing server-verified JWT authentication, edge-side tier filtering, multi-layer KV caching, Durable Object job coordination, and IndexNow pings.",
    modules: [
      {
        id: "EDGE1",
        x: 64,
        y: 368,
        w: 248,
        h: 84,
        title: "JWT Auth & Tier Gate",
        sub: "Edge-Filtered Payloads",
        description:
          "Verifies Supabase JWTs on every route and strips locked keyword rows or paid SEO fixes on the server before JSON serialization.",
        lineage: ["L1", "L2", "L3B", "UI2", "UI3", "EDGE1", "DB1", "DB3", "bus-l1-l2", "bus-data"],
      },
      {
        id: "EDGE2",
        x: 332,
        y: 368,
        w: 248,
        h: 84,
        title: "Multi-Layer Edge KV",
        sub: "Webhook Cache Purge",
        description:
          "Serves public hubs and entitlement lookups at edge latency while Creem webhooks and admin actions trigger instant global purges.",
        lineage: ["L1", "L2", "L4", "UI1", "EDGE2", "OPS1", "OPS2", "bus-l1-l2", "bus-ops"],
      },
      {
        id: "EDGE3",
        x: 600,
        y: 368,
        w: 248,
        h: 84,
        title: "Durable Object Jobs",
        sub: "Crash-Safe Long Runs",
        description:
          "Coordinates multi-step Studio article and infographic jobs so duplicate clicks cannot double-bill and early errors never deduct credits.",
        lineage: [
          "L1",
          "L2",
          "L3A",
          "L3B",
          "UI2",
          "EDGE3",
          "AI1",
          "AI2",
          "DB3",
          "bus-l1-l2",
          "bus-ai",
          "bus-data",
        ],
      },
      {
        id: "EDGE4",
        x: 868,
        y: 368,
        w: 248,
        h: 84,
        title: "SEO & Indexing Layer",
        sub: "7+ JSON-LD · IndexNow",
        description:
          "Emits connected Organization, Person, Article, SoftwareApplication, and FAQPage schemas with automated IndexNow pings and dynamic OG cards.",
        lineage: ["L1", "L2", "UI1", "EDGE4", "bus-l1-l2"],
      },
    ],
  },
  {
    id: "L3A",
    badge: "LAYER 3A",
    title: "AI & Visual Routing",
    meta: "Encrypted Vault",
    metaW: 132,
    accent: "#f59e0b",
    bg: "rgba(38, 25, 6, 0.56)",
    headerBg: "rgba(245, 158, 11, 0.12)",
    cardBg: "#241908",
    border: "#f59e0b",
    text: "#fffbeb",
    metaText: "#fde68a",
    x: 44,
    y: 568,
    w: 336,
    h: 264,
    description:
      "AES-256-GCM encrypted multi-provider AI routing with separate free and paid pools, automatic failover, per-action token ceilings, and brand-logo visual generation.",
    modules: [
      {
        id: "AI1",
        x: 64,
        y: 640,
        w: 296,
        h: 78,
        title: "Tier-Isolated LLM Pools",
        sub: "Free / Paid · Token Ceilings",
        description:
          "Decrypts provider credentials inside Workers with strict free vs. paid pool isolation, automatic degradation failover, and hard token caps.",
        lineage: ["L1", "L2", "L3A", "UI2", "EDGE3", "AI1", "bus-l1-l2", "bus-ai"],
      },
      {
        id: "AI2",
        x: 64,
        y: 734,
        w: 296,
        h: 78,
        title: "Infographic Studio V5",
        sub: "Brand Logo · 1200×630 Art",
        description:
          "Auto-fetches the connected site's logo and embeds it directly into generated 1200×630 featured headers and editorial section infographics.",
        lineage: ["L1", "L2", "L3A", "UI2", "EDGE3", "AI2", "bus-l1-l2", "bus-ai"],
      },
    ],
  },
  {
    id: "L3B",
    badge: "LAYER 3B",
    title: "Supabase PostgreSQL & Semantic Core",
    meta: "37+ Migrations · pgvector",
    metaW: 214,
    accent: "#38bdf8",
    bg: "rgba(7, 30, 49, 0.58)",
    headerBg: "rgba(14, 165, 233, 0.12)",
    cardBg: "#0a2238",
    border: "#0ea5e9",
    text: "#f0f9ff",
    metaText: "#bae6fd",
    x: 400,
    y: 568,
    w: 736,
    h: 264,
    description:
      "Multi-tenant PostgreSQL database across 37+ versioned SQL migrations enforcing Row-Level Security, pgvector sitemap retrieval, and row-locked atomic usage metering.",
    modules: [
      {
        id: "DB1",
        x: 420,
        y: 640,
        w: 220,
        h: 172,
        title: "Multi-Tenant RLS",
        sub: "Workspaces · Brand Profiles",
        sub2: "Cloud Drafts · Soft Delete",
        description:
          "Strict Supabase Row-Level Security isolates customer domains, brand voice profiles, audit history cards, and recoverable drafts.",
        lineage: ["L1", "L2", "L3B", "UI2", "UI3", "EDGE1", "DB1", "bus-l1-l2", "bus-data"],
      },
      {
        id: "DB2",
        x: 658,
        y: 640,
        w: 220,
        h: 172,
        title: "pgvector Site Index",
        sub: "XML Sitemap Crawl",
        sub2: "171–413+ URLs / Domain",
        description:
          "Stores live crawled sitemap URLs and semantic embeddings per domain so internal links always resolve to real published pages.",
        lineage: ["L1", "L2", "L3B", "UI2", "UI3", "EDGE1", "DB2", "bus-l1-l2", "bus-data"],
      },
      {
        id: "DB3",
        x: 896,
        y: 640,
        w: 220,
        h: 172,
        title: "Atomic Quota Ledger",
        sub: "Row-Locked Balances",
        sub2: "Append-Only Usage Log",
        description:
          "Transactional row-level locking on monthly usage balances backed by an append-only ledger eliminates concurrent double-charge races.",
        lineage: [
          "L2",
          "L3B",
          "L4",
          "EDGE1",
          "EDGE3",
          "DB3",
          "OPS1",
          "OPS2",
          "bus-data",
          "bus-creem",
          "bus-ops",
        ],
      },
    ],
  },
  {
    id: "L4",
    badge: "LAYER 04",
    title: "Commercial Billing, Ops & Distribution",
    meta: "Creem MoR · ContentGrit",
    metaW: 204,
    accent: "#fb7185",
    bg: "rgba(43, 13, 25, 0.56)",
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
      "Live Creem Merchant-of-Record monetization, dedicated internal operations console with webhook-protected overrides, and distribution rails leading into ContentGrit.",
    modules: [
      {
        id: "OPS1",
        x: 420,
        y: 1000,
        w: 338,
        h: 68,
        title: "Live Creem MoR Billing",
        sub: "Free · $9 · $19 · $49 Tiers",
        description:
          "Cryptographically verified Creem webhooks manage upgrades, renewals, refunds, and scheduled cancellations with instant KV cache sync.",
        lineage: ["L2", "L3B", "L4", "EDGE2", "DB3", "OPS1", "bus-creem"],
      },
      {
        id: "OPS2",
        x: 778,
        y: 1000,
        w: 338,
        h: 68,
        title: "Ops Console & Distribution",
        sub: "Plan Overrides · WP · .ZIP Packs",
        description:
          "Separate internal ops console for protected plan overrides, bonus credits, KV purges, WordPress publishing, and offline .ZIP packs.",
        lineage: ["L2", "L3B", "L4", "EDGE2", "DB3", "OPS2", "bus-ops"],
      },
    ],
  },
];

const BUSES = [
  {
    id: "bus-l1-l2",
    from: "L1",
    to: "L2",
    accent: "#10b981",
    label: "HTTPS · Server-Verified JWT · Turnstile",
    d: "M 590 200 L 590 296",
    pillX: 590,
    pillY: 248,
    pillW: 312,
    endX: 590,
    endY: 291,
    description:
      "Every Studio and SEO workbench request passes through Cloudflare Turnstile bot checks and edge-verified Supabase JWT authentication.",
  },
  {
    id: "bus-ai",
    from: "L2",
    to: "L3A",
    accent: "#f59e0b",
    label: "AES-256 Pool + Failover",
    d: "M 212 472 L 212 568",
    pillX: 212,
    pillY: 520,
    pillW: 214,
    endX: 212,
    endY: 563,
    description:
      "Encrypted multi-provider AI routing separating free and paid pools with automatic failover and per-action token ceilings.",
  },
  {
    id: "bus-data",
    from: "L2",
    to: "L3B",
    accent: "#38bdf8",
    label: "RLS SQL · pgvector · Row Lock",
    d: "M 768 472 L 768 568",
    pillX: 768,
    pillY: 520,
    pillW: 256,
    endX: 768,
    endY: 563,
    description:
      "Multi-tenant PostgreSQL queries with Row-Level Security, pgvector sitemap matching, and transactional quota row locking.",
  },
  {
    id: "bus-creem",
    from: "L3B",
    to: "L4",
    accent: "#fb7185",
    label: "Signed Creem Webhooks",
    d: "M 588 832 L 588 928",
    pillX: 588,
    pillY: 880,
    pillW: 212,
    endX: 588,
    endY: 923,
    description:
      "HMAC-verified Creem subscription events updating entitlement tables idempotently and invalidating Edge KV caches.",
  },
  {
    id: "bus-ops",
    from: "L3B",
    to: "L4",
    accent: "#a78bfa",
    label: "Admin JWT · KV Purge",
    d: "M 946 832 L 946 928",
    pillX: 946,
    pillY: 880,
    pillW: 204,
    endX: 946,
    endY: 923,
    description:
      "Internal operations console commands for webhook-protected plan overrides, quota resets, and instant Edge KV cache clearing.",
  },
];

export default function DoItWithAISystemDiagram({ copySource }) {
  const [selection, setSelection] = useState(null);
  const [hovered, setHovered] = useState(null);

  const handleLayerClick = useCallback((e, layerId) => {
    e.stopPropagation();
    setSelection((prev) =>
      prev?.type === "layer" && prev.layerId === layerId
        ? null
        : { type: "layer", layerId }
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
    if (selection.type === "layer") {
      return bus.from === selection.layerId || bus.to === selection.layerId;
    }
    if (selection.type === "module") {
      return selection.lineage.includes(bus.id);
    }
    return true;
  };

  const isBusBoosted = (bus) => {
    if (hovered?.id === bus.id) return true;
    if (hovered?.lineage?.includes(bus.id)) return true;
    if (selection && isBusHighlighted(bus)) return true;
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
          : "Component lineage trace active — click again or press canvas to reset"}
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
      title="System Overview — 5-Layer Cloudflare Edge & Supabase SaaS Topology"
      subtitle="Interactive Vector Topology"
      viewBoxWidth={1180}
      viewBoxHeight={1204}
      minHeight={760}
      maxHeight={980}
      copySource={copySource}
      copyLabel="Mermaid"
      overlay={tooltipOverlay}
      onBackgroundClick={handleBackgroundClick}
      caption="Live signals flow from Next.js & 109 free tools through Cloudflare Workers, Durable Objects, encrypted AI routing, Supabase pgvector/RLS, and live Creem MoR billing. Click any layer or component card to trace its end-to-end lineage."
    >
      {/* Intentionally omit JSX `viewBox` prop so VectorDiagramCanvas owns pan/zoom imperatively */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="5-layer production SaaS architecture of DoItWithAI.tools across Next.js, Cloudflare Workers OpenNext, Encrypted AI Routing, Supabase PostgreSQL pgvector, and Creem MoR billing"
        style={{
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <defs>
          <filter id="dwa-so-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 1. LAYER CONTAINERS */}
        {LAYERS.map((layer) => {
          const lit = isLayerHighlighted(layer.id);
          const dimmed = Boolean(selection) && !lit;
          const isSelected = selection?.type === "layer" && selection.layerId === layer.id;
          const isHovered = hovered?.id === layer.id;
          const boosted = isSelected || isHovered;

          return (
            <g
              key={layer.id}
              data-node-interactive="true"
              role="button"
              tabIndex={0}
              aria-label={`${layer.badge} — ${layer.title}`}
              className={`pm-node ${dimmed ? "pm-node--dimmed" : ""}`}
              onClick={(e) => handleLayerClick(e, layer.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleLayerClick(e, layer.id);
                }
              }}
              onMouseEnter={() =>
                setHovered({
                  id: layer.id,
                  badge: `${layer.badge} · ${layer.meta}`,
                  accent: layer.accent,
                  title: layer.title,
                  description: layer.description,
                  hint: isSelected
                    ? "Click again to show full topology"
                    : "Click to isolate this architectural layer",
                })
              }
              onMouseLeave={() => setHovered(null)}
            >
              {!dimmed && (
                <rect
                  x={layer.x - 3}
                  y={layer.y - 3}
                  width={layer.w + 6}
                  height={layer.h + 6}
                  rx="19"
                  ry="19"
                  fill="none"
                  stroke={layer.accent}
                  strokeWidth={boosted ? 3.2 : 1.6}
                  strokeOpacity={boosted ? 0.72 : 0.24}
                  filter="url(#dwa-so-soft-glow)"
                  className={boosted ? "pm-transition" : "pm-node-breathe"}
                />
              )}

              <rect
                x={layer.x}
                y={layer.y}
                width={layer.w}
                height={layer.h}
                rx="16"
                ry="16"
                fill={layer.bg}
                stroke={layer.border}
                strokeWidth={boosted ? 2.4 : 1.65}
                strokeOpacity={boosted ? 1 : 0.8}
                className="pm-transition"
              />

              {/* Dedicated 48px Header Band */}
              <path
                d={`M ${layer.x + 16} ${layer.y + 1} L ${layer.x + layer.w - 16} ${layer.y + 1} Q ${
                  layer.x + layer.w - 1
                } ${layer.y + 1} ${layer.x + layer.w - 1} ${layer.y + 16} L ${
                  layer.x + layer.w - 1
                } ${layer.y + 48} L ${layer.x + 1} ${layer.y + 48} L ${layer.x + 1} ${
                  layer.y + 16
                } Q ${layer.x + 1} ${layer.y + 1} ${layer.x + 16} ${layer.y + 1} Z`}
                fill={layer.headerBg}
              />

              <line
                x1={layer.x + 1}
                y1={layer.y + 48}
                x2={layer.x + layer.w - 1}
                y2={layer.y + 48}
                stroke={layer.border}
                strokeOpacity="0.28"
                strokeWidth="1"
              />

              {/* Left Layer Tier Badge (h=26 -> rx=13 ry=13) */}
              <rect
                x={layer.x + 16}
                y={layer.y + 11}
                width={84}
                height={26}
                rx="13"
                ry="13"
                fill="rgba(7, 13, 29, 0.9)"
                stroke={layer.border}
                strokeWidth="1.2"
                strokeOpacity="0.72"
              />
              <text
                x={layer.x + 58}
                y={layer.y + 27.5}
                textAnchor="middle"
                fill={layer.metaText}
                fontSize="10.5"
                fontWeight="800"
                letterSpacing="0.06em"
                style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}
              >
                {layer.badge}
              </text>

              {/* Layer Title */}
              <text
                x={layer.x + 114}
                y={layer.y + 29.5}
                textAnchor="start"
                fill={layer.text}
                fontSize="15.5"
                fontWeight="800"
                letterSpacing="-0.01em"
              >
                {layer.title}
              </text>

              {/* Right Meta Capsule (h=26 -> rx=13 ry=13) */}
              <rect
                x={layer.x + layer.w - layer.metaW - 16}
                y={layer.y + 11}
                width={layer.metaW}
                height={26}
                rx="13"
                ry="13"
                fill="rgba(7, 13, 29, 0.92)"
                stroke={layer.border}
                strokeWidth="1.2"
                strokeOpacity="0.6"
              />
              <text
                x={layer.x + layer.w - layer.metaW / 2 - 16}
                y={layer.y + 27.5}
                textAnchor="middle"
                fill={layer.metaText}
                fontSize="11.5"
                fontWeight="700"
                style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}
              >
                {layer.meta}
              </text>
            </g>
          );
        })}

        {/* Bottom-Left Runtime Guarantees Card (aligned with Layer 04) */}
        <g opacity={selection ? 0.35 : 1} className="pm-transition">
          <rect
            x={44}
            y={928}
            width={336}
            height={156}
            rx="16"
            ry="16"
            fill="rgba(12, 22, 45, 0.72)"
            stroke="rgba(148, 163, 184, 0.28)"
            strokeWidth="1.4"
          />
          <line
            x1={45}
            y1={976}
            x2={379}
            y2={976}
            stroke="rgba(148, 163, 184, 0.16)"
            strokeWidth="1"
          />
          <text
            x={64}
            y={957}
            textAnchor="start"
            fill="#94a3b8"
            fontSize="11.5"
            fontWeight="800"
            letterSpacing="0.08em"
          >
            PRODUCTION GUARANTEES
          </text>
          <rect
            x={280}
            y={939}
            width={82}
            height={26}
            rx="13"
            ry="13"
            fill="rgba(15, 23, 42, 0.92)"
            stroke="rgba(148, 163, 184, 0.36)"
            strokeWidth="1.1"
          />
          <text
            x={321}
            y={955.5}
            textAnchor="middle"
            fill="#cbd5e1"
            fontSize="10.5"
            fontWeight="700"
            style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}
          >
            LIVE SAAS
          </text>

          <circle cx={68} cy={1004} r="4.2" fill="#10b981" className="pm-dot-pulse" />
          <text x={82} y={1008} fill="#e2e8f0" fontSize="13" fontWeight="600">
            Edge-filtered tier payloads
          </text>

          <circle cx={68} cy={1034} r="4.2" fill="#38bdf8" className="pm-dot-pulse" />
          <text x={82} y={1038} fill="#e2e8f0" fontSize="13" fontWeight="600">
            Row-locked atomic quota ledger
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
                  filter="url(#dwa-so-soft-glow)"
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
                    filter="url(#dwa-so-soft-glow)"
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
                  fontSize="15"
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
                  fontSize="12.5"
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
                    fontSize="12.5"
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
