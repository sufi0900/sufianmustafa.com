"use client";

import React, { useState, useCallback } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Pixel-perfect Dual State-Machine Flow (viewBox 1280 x 1408).
 * - Models the two production SaaS integrity state machines on DoItWithAI.tools:
 *   [*] -> EdgeRequest -> splits into two parallel composite state flows:
 *   1) Creem Billing & Atomic Metering (CreemWebhook -> TierSync -> RowLock -> DurableJob -> LedgerCommit)
 *   2) Tenant Auth & ContentGrit Path (JwtVerify -> WorkspaceRls -> TierFilter -> EdgeKvCache
 *      [with dedicated right-side webhook/admin purge loop back to WorkspaceRls] -> ContentGrit301)
 *   -> converges cleanly into Verified SaaS State [*].
 * - Explicit exact half-height rx/ry on every capsule pill (zero SVG oval-radius distortion).
 * - High-visibility live flowing white signal dashes, breathing halos, hover tooltips,
 *   and click-to-trace state/flow spotlighting.
 */

const FLOW_CONTAINERS = [
  {
    id: "QuotaFlow",
    badge: "FLOW 01",
    title: "Creem Billing & Atomic Metering",
    meta: "Creem · Row Lock",
    metaW: 148,
    accent: "#f59e0b",
    bg: "rgba(38, 25, 6, 0.44)",
    headerBg: "rgba(245, 158, 11, 0.12)",
    border: "#f59e0b",
    text: "#fffbeb",
    metaText: "#fde68a",
    x: 44,
    y: 274,
    w: 580,
    h: 908,
    description:
      "Cryptographically verified Creem MoR webhooks sync Free ($0), Starter ($9), Pro ($19), and Agency ($49) entitlements while PostgreSQL row locks and Durable Objects guarantee abort-safe, race-free quota deductions.",
    lineage: [
      "EdgeRequest",
      "QuotaFlow",
      "CreemWebhook",
      "TierSync",
      "RowLock",
      "DurableJob",
      "LedgerCommit",
      "TerminalEnd",
      "e-start",
      "e-to-quota",
      "e-q1",
      "e-q2",
      "e-q3",
      "e-q4",
      "e-quota-end",
    ],
  },
  {
    id: "TenantFlow",
    badge: "FLOW 02",
    title: "Tenant Auth & ContentGrit Path",
    meta: "RLS · 301 Equity",
    metaW: 148,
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
      "Every Studio request authenticates via edge-verified Supabase JWTs, enforces workspace RLS isolation, strips locked paid payloads before JSON serialization, caches public hubs on Edge KV, and preserves URL equity for ContentGrit 301 consolidation.",
    lineage: [
      "EdgeRequest",
      "TenantFlow",
      "JwtVerify",
      "WorkspaceRls",
      "TierFilter",
      "EdgeKvCache",
      "ContentGrit301",
      "TerminalEnd",
      "e-start",
      "e-to-tenant",
      "e-t1",
      "e-t2",
      "e-t-loop",
      "e-t3",
      "e-t4",
      "e-tenant-end",
    ],
  },
];

const QUOTA_LINEAGE = FLOW_CONTAINERS[0].lineage;
const TENANT_LINEAGE = FLOW_CONTAINERS[1].lineage;
const ALL_LINEAGE = Array.from(new Set([...QUOTA_LINEAGE, ...TENANT_LINEAGE]));

const STATE_NODES = [
  // Top Entry State
  {
    id: "EdgeRequest",
    flow: "Entry State",
    x: 450,
    y: 78,
    w: 380,
    h: 82,
    accent: "#a78bfa",
    border: "#8b5cf6",
    cardBg: "#181238",
    metaText: "#ddd6fe",
    title: "EdgeRequest",
    sub: "Cloudflare Worker · JWT + Turnstile",
    description:
      "All Studio actions, Creem billing webhooks, and public tool requests enter through the Cloudflare Workers OpenNext edge layer with Turnstile bot checks and rate limits.",
    lineage: ALL_LINEAGE,
  },

  // FLOW 01 — Creem Billing & Atomic Metering (5 aligned states, cx = 334, w = 360)
  {
    id: "CreemWebhook",
    flow: "Flow 01 · State 1",
    x: 154,
    y: 358,
    w: 360,
    h: 82,
    accent: "#f59e0b",
    border: "#f59e0b",
    cardBg: "#241908",
    metaText: "#fde68a",
    title: "CreemWebhook",
    sub: "HMAC Signature · Idempotent Event",
    description:
      "Verifies incoming Creem Merchant-of-Record signatures for upgrades, renewals, refunds, and scheduled cancellations before mutating any entitlement record.",
    lineage: QUOTA_LINEAGE,
  },
  {
    id: "TierSync",
    flow: "Flow 01 · State 2",
    x: 154,
    y: 534,
    w: 360,
    h: 82,
    accent: "#fb7185",
    border: "#f43f5e",
    cardBg: "#280f1a",
    metaText: "#fecdd3",
    title: "TierSync",
    sub: "$0 / $9 / $19 / $49 · Override Guard",
    description:
      "Updates workspace subscription plans while honoring webhook-safe admin override flags so routine billing syncs never clobber manual support grants or bonus credits.",
    lineage: QUOTA_LINEAGE,
  },
  {
    id: "RowLock",
    flow: "Flow 01 · State 3",
    x: 154,
    y: 710,
    w: 360,
    h: 82,
    accent: "#f59e0b",
    border: "#f59e0b",
    cardBg: "#241908",
    metaText: "#fde68a",
    title: "RowLock",
    sub: "PostgreSQL Row-Level Quota Lock",
    description:
      "Acquires a transactional row lock on the customer's monthly usage balance so concurrent clicks or parallel tabs cannot race past plan ceilings or double-charge.",
    lineage: QUOTA_LINEAGE,
  },
  {
    id: "DurableJob",
    flow: "Flow 01 · State 4",
    x: 154,
    y: 886,
    w: 360,
    h: 82,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "DurableJob",
    sub: "Durable Object · Abort-Safe Run",
    description:
      "Coordinates multi-step Studio article and visual generation inside a Cloudflare Durable Object—if an upstream provider fails early, the job aborts cleanly with zero credit deduction.",
    lineage: QUOTA_LINEAGE,
  },
  {
    id: "LedgerCommit",
    flow: "Flow 01 · State 5",
    x: 154,
    y: 1062,
    w: 360,
    h: 82,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "LedgerCommit",
    sub: "Append-Only Ledger + KV Purge",
    description:
      "Commits the verified credit deduction to the append-only PostgreSQL usage ledger and triggers instant Edge KV invalidation so updated balances reflect globally.",
    lineage: QUOTA_LINEAGE,
  },

  // FLOW 02 — Tenant Auth & ContentGrit Path (5 aligned states, cx = 854, w = 332; right lane reserved for loop)
  {
    id: "JwtVerify",
    flow: "Flow 02 · State 1",
    x: 688,
    y: 358,
    w: 332,
    h: 82,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "JwtVerify",
    sub: "Server-Verified Supabase JWT",
    description:
      "Validates the user's Supabase JWT cryptographically inside the edge worker on every API route—never trusting client-supplied user IDs, workspace IDs, or tier claims.",
    lineage: TENANT_LINEAGE,
  },
  {
    id: "WorkspaceRls",
    flow: "Flow 02 · State 2",
    x: 688,
    y: 534,
    w: 332,
    h: 82,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "WorkspaceRls",
    sub: "Multi-Tenant RLS Isolation",
    description:
      "Binds database queries to Supabase Row-Level Security policies so connected domains, indexed sitemaps, brand profiles, drafts, and SEO audit histories never cross accounts.",
    lineage: TENANT_LINEAGE,
  },
  {
    id: "TierFilter",
    flow: "Flow 02 · State 3",
    x: 688,
    y: 710,
    w: 332,
    h: 82,
    accent: "#fb7185",
    border: "#f43f5e",
    cardBg: "#280f1a",
    metaText: "#fecdd3",
    title: "TierFilter",
    sub: "Edge-Side Payload Stripping",
    description:
      "Strips restricted keyword rows, locked prompt previews, and paid SEO fix patches inside the Cloudflare Worker before JSON serialization rather than hiding them with client CSS.",
    lineage: TENANT_LINEAGE,
  },
  {
    id: "EdgeKvCache",
    flow: "Flow 02 · State 4",
    x: 688,
    y: 886,
    w: 332,
    h: 82,
    accent: "#f59e0b",
    border: "#f59e0b",
    cardBg: "#241908",
    metaText: "#fde68a",
    title: "EdgeKvCache",
    sub: "Multi-Layer Edge KV · Fast Hubs",
    description:
      "Serves 109 free SEO tools, 960+ prompts, and AI SEO pillar pages at edge speed while remaining instantly purgeable whenever billing webhooks or ops updates fire.",
    lineage: TENANT_LINEAGE,
  },
  {
    id: "ContentGrit301",
    flow: "Flow 02 · State 5",
    x: 688,
    y: 1062,
    w: 332,
    h: 82,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "ContentGrit301",
    sub: "Zero-Loss 301 Slug Continuity",
    description:
      "Engineered for direct consolidation into ContentGrit (contentgrit.com) with identical /tools/*, /prompts/*, and /ai-seo/* slugs so 2.5+ years of SEO equity transfers cleanly.",
    lineage: TENANT_LINEAGE,
  },
];

const EDGES = [
  // Start [*] -> EdgeRequest
  {
    id: "e-start",
    d: "M 640 42 L 640 76",
    accent: "#a78bfa",
    arrowDir: "down",
    arrowX: 640,
    arrowY: 74,
  },

  // EdgeRequest -> QuotaFlow & TenantFlow (114px generous split gutter)
  {
    id: "e-to-quota",
    d: "M 540 160 C 540 216, 334 216, 334 272",
    accent: "#f59e0b",
    arrowDir: "down",
    arrowX: 334,
    arrowY: 269,
    label: "Webhook / Metered Job",
    pillX: 334,
    pillY: 216,
    pillW: 218,
    description:
      "Routes Creem subscription webhooks and credit-metered Studio jobs into Flow 01 for signature verification, row-locked metering, and Durable Object coordination.",
  },
  {
    id: "e-to-tenant",
    d: "M 740 160 C 740 216, 946 216, 946 272",
    accent: "#38bdf8",
    arrowDir: "down",
    arrowX: 946,
    arrowY: 269,
    label: "Authenticated / Public Route",
    pillX: 946,
    pillY: 216,
    pillW: 244,
    description:
      "Routes workspace API calls and public SEO utility hubs into Flow 02 for JWT verification, RLS scoping, edge-side tier filtering, and ContentGrit URL continuity.",
  },

  // FLOW 01 Internal Transitions (cx = 334, generous 94px gaps between every card)
  {
    id: "e-q1",
    d: "M 334 440 L 334 532",
    accent: "#fb7185",
    arrowDir: "down",
    arrowX: 334,
    arrowY: 529,
    label: "HMAC Signature Verified",
    pillX: 334,
    pillY: 484,
    pillW: 224,
  },
  {
    id: "e-q2",
    d: "M 334 616 L 334 708",
    accent: "#f59e0b",
    arrowDir: "down",
    arrowX: 334,
    arrowY: 705,
    label: "Lock Monthly Quota Row",
    pillX: 334,
    pillY: 660,
    pillW: 220,
  },
  {
    id: "e-q3",
    d: "M 334 792 L 334 884",
    accent: "#38bdf8",
    arrowDir: "down",
    arrowX: 334,
    arrowY: 881,
    label: "Coordinate Long Job",
    pillX: 334,
    pillY: 836,
    pillW: 204,
  },
  {
    id: "e-q4",
    d: "M 334 968 L 334 1060",
    accent: "#10b981",
    arrowDir: "down",
    arrowX: 334,
    arrowY: 1057,
    label: "Job Succeeded -> Commit",
    pillX: 334,
    pillY: 1012,
    pillW: 226,
  },

  // FLOW 02 Internal Transitions (cx = 854, generous 94px gaps between every card)
  {
    id: "e-t1",
    d: "M 854 440 L 854 532",
    accent: "#38bdf8",
    arrowDir: "down",
    arrowX: 854,
    arrowY: 529,
    label: "Bind Authenticated Tenant",
    pillX: 854,
    pillY: 484,
    pillW: 232,
  },
  {
    id: "e-t2",
    d: "M 854 616 L 854 708",
    accent: "#fb7185",
    arrowDir: "down",
    arrowX: 854,
    arrowY: 705,
    label: "Filter Paid Payloads",
    pillX: 854,
    pillY: 660,
    pillW: 202,
  },
  {
    id: "e-t3",
    d: "M 854 792 L 854 884",
    accent: "#f59e0b",
    arrowDir: "down",
    arrowX: 854,
    arrowY: 881,
    label: "Serve & Cache at Edge",
    pillX: 854,
    pillY: 836,
    pillW: 214,
  },
  // Dedicated Right-Side Instant Invalidation Loop (EdgeKvCache -> WorkspaceRls)
  {
    id: "e-t-loop",
    d: "M 1020 927 L 1126 927 C 1138 927, 1138 917, 1138 905 L 1138 597 C 1138 585, 1138 575, 1126 575 L 1022 575",
    accent: "#f59e0b",
    dashed: true,
    arrowDir: "left",
    arrowX: 1024,
    arrowY: 575,
    label: "Webhook / KV Purge",
    pillX: 1128,
    pillY: 751,
    pillW: 176,
    description:
      "Instant global Edge KV cache invalidation triggered by Creem billing webhooks or Ops Console plan overrides, forcing fresh RLS reads on the next request.",
  },
  {
    id: "e-t4",
    d: "M 854 968 L 854 1060",
    accent: "#10b981",
    arrowDir: "down",
    arrowX: 854,
    arrowY: 1057,
    label: "Preserve 301 Slug Map",
    pillX: 854,
    pillY: 1012,
    pillW: 216,
  },

  // Bottom Convergence -> Verified SaaS State [*]
  {
    id: "e-quota-end",
    d: "M 334 1182 C 334 1268, 460 1268, 526 1268",
    accent: "#10b981",
    arrowDir: "right",
    arrowX: 523,
    arrowY: 1268,
  },
  {
    id: "e-tenant-end",
    d: "M 854 1182 C 854 1268, 820 1268, 754 1268",
    accent: "#10b981",
    arrowDir: "left",
    arrowX: 757,
    arrowY: 1268,
  },
];

export default function BillingMeteringFlowDiagram({ copySource }) {
  const [selection, setSelection] = useState(null);
  const [hovered, setHovered] = useState(null);

  const handleSelect = useCallback((e, id, lineage) => {
    e.stopPropagation();
    setSelection((prev) => (prev?.id === id ? null : { id, lineage }));
  }, []);

  const handleBackgroundClick = useCallback(() => {
    setSelection(null);
  }, []);

  const isHighlighted = (id) => {
    if (!selection) return true;
    return selection.lineage.includes(id);
  };

  const isEdgeBoosted = (edgeId) => {
    if (hovered?.id === edgeId) return true;
    if (hovered?.lineage?.includes(edgeId)) return true;
    if (selection && selection.lineage.includes(edgeId)) return true;
    return false;
  };

  const renderArrowhead = (edge, dimmed) => {
    const opacity = dimmed ? 0.2 : 1;
    if (edge.arrowDir === "down") {
      return (
        <polygon
          points={`${edge.arrowX - 6},${edge.arrowY - 5} ${edge.arrowX + 6},${edge.arrowY - 5} ${edge.arrowX},${edge.arrowY + 5}`}
          fill={edge.accent}
          opacity={opacity}
        />
      );
    }
    if (edge.arrowDir === "left") {
      return (
        <polygon
          points={`${edge.arrowX + 6},${edge.arrowY - 5.5} ${edge.arrowX + 6},${edge.arrowY + 5.5} ${edge.arrowX - 4},${edge.arrowY}`}
          fill={edge.accent}
          opacity={opacity}
        />
      );
    }
    return (
      <polygon
        points={`${edge.arrowX - 6},${edge.arrowY - 5.5} ${edge.arrowX - 6},${edge.arrowY + 5.5} ${edge.arrowX + 4},${edge.arrowY}`}
        fill={edge.accent}
        opacity={opacity}
      />
    );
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
      <span>State flow spotlight active — click again or press canvas to reset</span>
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
      title="Creem Billing Metering & Multi-Tenant Continuity"
      subtitle="Interactive State Flow"
      viewBoxWidth={1280}
      viewBoxHeight={1408}
      minHeight={920}
      maxHeight={1220}
      copySource={copySource}
      copyLabel="Mermaid"
      overlay={tooltipOverlay}
      onBackgroundClick={handleBackgroundClick}
      caption="Left: Signed Creem webhooks, PostgreSQL row locks, and Durable Objects guarantee race-free, abort-safe quota metering. Right: Edge-verified JWTs, RLS isolation, pre-JSON tier stripping, and instant KV purges scale cleanly into ContentGrit 301 continuity."
    >
      {/* Omit JSX `viewBox` so VectorDiagramCanvas owns 60fps pan/zoom imperatively */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Interactive Creem Billing Metering and Multi-Tenant Continuity State Flow diagram"
        style={{
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <defs>
          <filter id="bm-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {FLOW_CONTAINERS.map((flow) => (
            <clipPath key={`clip-${flow.id}`} id={`bm-header-clip-${flow.id}`}>
              <rect x={flow.x} y={flow.y} width={flow.w} height={48} rx="14" ry="14" />
              <rect x={flow.x} y={flow.y + 18} width={flow.w} height={30} />
            </clipPath>
          ))}
        </defs>

        {/* START ORB [*] */}
        <g
          className={
            selection && !isHighlighted("EdgeRequest") ? "pm-node pm-node--dimmed" : "pm-node"
          }
        >
          <circle
            cx={640}
            cy={30}
            r="14"
            fill="none"
            stroke="#a78bfa"
            strokeWidth="1.5"
            strokeOpacity="0.45"
            className="pm-node-breathe"
          />
          <circle cx={640} cy={30} r="8" fill="#a78bfa" filter="url(#bm-soft-glow)" />
        </g>

        {/* 1. COMPOSITE STATE CONTAINERS WITH DEDICATED 48PX HEADER BANDS */}
        {FLOW_CONTAINERS.map((flow) => {
          const lit = isHighlighted(flow.id);
          const dimmed = Boolean(selection) && !lit;
          const isSelected = selection?.id === flow.id;
          const isHovered = hovered?.id === flow.id;
          const boosted = isSelected || isHovered;

          return (
            <g
              key={flow.id}
              data-node-interactive="true"
              role="button"
              tabIndex={0}
              aria-label={`${flow.title} — click to isolate state flow`}
              className={`pm-node ${dimmed ? "pm-node--dimmed" : ""}`}
              onClick={(e) => handleSelect(e, flow.id, flow.lineage)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleSelect(e, flow.id, flow.lineage);
                }
              }}
              onMouseEnter={() =>
                setHovered({
                  id: flow.id,
                  lineage: flow.lineage,
                  badge: `${flow.badge} · Composite State`,
                  accent: flow.accent,
                  title: flow.title,
                  description: flow.description,
                  hint: isSelected
                    ? "Click again to show both state flows"
                    : "Click to spotlight this state flow end-to-end",
                })
              }
              onMouseLeave={() => setHovered(null)}
            >
              {!dimmed && (
                <rect
                  x={flow.x - 2.5}
                  y={flow.y - 2.5}
                  width={flow.w + 5}
                  height={flow.h + 5}
                  rx="16"
                  ry="16"
                  fill="none"
                  stroke={flow.accent}
                  strokeWidth={boosted ? 3 : 1.5}
                  strokeOpacity={boosted ? 0.65 : 0.24}
                  filter="url(#bm-soft-glow)"
                  className={boosted ? "pm-transition" : "pm-node-breathe"}
                />
              )}

              <rect
                x={flow.x}
                y={flow.y}
                width={flow.w}
                height={flow.h}
                rx="14"
                ry="14"
                fill={flow.bg}
                stroke={flow.border}
                strokeWidth={boosted ? 2.2 : 1.5}
                strokeOpacity={boosted ? 0.96 : 0.58}
                className="pm-transition"
              />

              <rect
                x={flow.x}
                y={flow.y}
                width={flow.w}
                height={48}
                fill={flow.headerBg}
                clipPath={`url(#bm-header-clip-${flow.id})`}
              />

              <line
                x1={flow.x + 1}
                y1={flow.y + 48}
                x2={flow.x + flow.w - 1}
                y2={flow.y + 48}
                stroke={flow.border}
                strokeOpacity={boosted ? 0.5 : 0.26}
                strokeWidth="1"
              />

              {/* Left Flow Badge */}
              <rect
                x={flow.x + 18}
                y={flow.y + 11}
                width={68}
                height={26}
                rx="7"
                ry="7"
                fill="#070e20"
                stroke={flow.border}
                strokeOpacity="0.62"
                strokeWidth="1"
              />
              <text
                x={flow.x + 52}
                y={flow.y + 27.5}
                textAnchor="middle"
                fill={flow.accent}
                fontSize="10.5"
                fontWeight="800"
                letterSpacing="0.06em"
              >
                {flow.badge}
              </text>

              {/* Single-Line Flow Title */}
              <text
                x={flow.x + 98}
                y={flow.y + 29}
                textAnchor="start"
                fill={boosted ? "#ffffff" : flow.text}
                fontSize="14.5"
                fontWeight="700"
                letterSpacing="-0.01em"
              >
                {flow.title}
              </text>

              {/* Right-Aligned True-Capsule Meta Pill (exact rx=13 ry=13 for h=26) */}
              <rect
                x={flow.x + flow.w - flow.metaW - 18}
                y={flow.y + 11}
                width={flow.metaW}
                height={26}
                rx="13"
                ry="13"
                fill="rgba(7, 14, 32, 0.88)"
                stroke={flow.border}
                strokeOpacity="0.52"
                strokeWidth="1.2"
              />
              <text
                x={flow.x + flow.w - flow.metaW / 2 - 18}
                y={flow.y + 27.5}
                textAnchor="middle"
                fill={flow.metaText}
                fontSize="11.5"
                fontWeight="600"
                style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}
              >
                {flow.meta}
              </text>
            </g>
          );
        })}

        {/* 2. ANIMATED TRANSITIONS & TRUE-CAPSULE TRANSITION PILLS */}
        {EDGES.map((edge) => {
          const lit = isHighlighted(edge.id);
          const boosted = isEdgeBoosted(edge.id);
          const dimmed = Boolean(selection) && !lit;

          return (
            <g
              key={edge.id}
              data-node-interactive={edge.description ? "true" : undefined}
              className={`pm-node ${dimmed ? "pm-node--dimmed" : ""}`}
              onMouseEnter={
                edge.description
                  ? () =>
                      setHovered({
                        id: edge.id,
                        badge: edge.dashed ? "Cache Invalidation" : "Flow Dispatch",
                        accent: edge.accent,
                        title: edge.label,
                        description: edge.description,
                        hint: "Click either flow container to isolate its state path",
                      })
                  : undefined
              }
              onMouseLeave={edge.description ? () => setHovered(null) : undefined}
            >
              {!dimmed && (
                <path
                  d={edge.d}
                  fill="none"
                  stroke={edge.accent}
                  strokeWidth={boosted ? 6.8 : 4.6}
                  strokeOpacity={boosted ? 0.42 : 0.2}
                  strokeDasharray={edge.dashed ? "7 5" : undefined}
                  filter="url(#bm-soft-glow)"
                  className="pm-curve"
                />
              )}

              <path
                d={edge.d}
                fill="none"
                stroke={edge.accent}
                strokeWidth={boosted ? 3.2 : 2.4}
                strokeOpacity={dimmed ? 0.16 : boosted ? 1 : 0.86}
                strokeDasharray={edge.dashed ? "7 5" : undefined}
                className="pm-curve"
              />

              {!dimmed && (
                <path
                  d={edge.d}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth={boosted ? 2.4 : 1.8}
                  strokeOpacity={boosted ? 0.98 : 0.84}
                  strokeDasharray="8 13"
                  strokeLinecap="round"
                  className={boosted ? "pm-flow-line pm-flow-line--turbo" : "pm-flow-line"}
                />
              )}

              {renderArrowhead(edge, dimmed)}

              {/* True-Capsule Transition Pill (exact rx=16 ry=16 for h=32) */}
              {edge.label && (
                <>
                  <rect
                    x={edge.pillX - edge.pillW / 2}
                    y={edge.pillY - 16}
                    width={edge.pillW}
                    height={32}
                    rx="16"
                    ry="16"
                    fill="#070e20"
                    stroke={edge.accent}
                    strokeWidth={boosted ? 2 : 1.45}
                    strokeOpacity={boosted ? 0.98 : 0.8}
                    className="pm-transition"
                  />
                  <circle
                    cx={edge.pillX - edge.pillW / 2 + 15}
                    cy={edge.pillY}
                    r="3.5"
                    fill={edge.accent}
                    className={!dimmed ? "pm-dot-pulse" : undefined}
                  />
                  <text
                    x={edge.pillX + 6}
                    y={edge.pillY + 4.5}
                    textAnchor="middle"
                    fill={boosted ? "#ffffff" : "#f8fafc"}
                    fontSize="12.5"
                    fontWeight="700"
                  >
                    {edge.label}
                  </text>
                </>
              )}
            </g>
          );
        })}

        {/* 3. STATE CARDS */}
        {STATE_NODES.map((node) => {
          const lit = isHighlighted(node.id);
          const dimmed = Boolean(selection) && !lit;
          const isSpotlight = selection?.id === node.id;
          const isHovered = hovered?.id === node.id;
          const boosted = isSpotlight || isHovered || (Boolean(selection) && lit);
          const cx = node.x + node.w / 2;

          return (
            <g
              key={node.id}
              data-node-interactive="true"
              role="button"
              tabIndex={0}
              aria-label={`${node.title} — click to trace state flow`}
              className={`pm-node ${dimmed ? "pm-node--dimmed" : ""}`}
              onClick={(e) => handleSelect(e, node.id, node.lineage)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleSelect(e, node.id, node.lineage);
                }
              }}
              onMouseEnter={() =>
                setHovered({
                  id: node.id,
                  lineage: node.lineage,
                  badge: node.flow,
                  accent: node.accent,
                  title: `${node.title} — ${node.sub}`,
                  description: node.description,
                  hint: isSpotlight
                    ? "Click again to show both state flows"
                    : "Click to isolate this state machine flow",
                })
              }
              onMouseLeave={() => setHovered(null)}
            >
              {!dimmed && (
                <rect
                  x={node.x - 2.5}
                  y={node.y - 2.5}
                  width={node.w + 5}
                  height={node.h + 5}
                  rx="13"
                  ry="13"
                  fill="none"
                  stroke={node.accent}
                  strokeWidth={isSpotlight ? 3 : boosted ? 2.2 : 1.3}
                  strokeOpacity={isSpotlight ? 0.92 : boosted ? 0.65 : 0.25}
                  filter="url(#bm-soft-glow)"
                  className={boosted ? "pm-transition" : "pm-node-breathe"}
                />
              )}

              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="11"
                ry="11"
                fill={isSpotlight ? node.cardBg : boosted ? "#132242" : "#0c162d"}
                stroke={node.border}
                strokeWidth={isSpotlight ? 2.4 : boosted ? 1.9 : 1.45}
                strokeOpacity={isSpotlight ? 1 : boosted ? 0.96 : 0.74}
                className="pm-transition"
              />

              {/* Top accent bar */}
              <rect
                x={node.x + 16}
                y={node.y + 1.5}
                width={node.w - 32}
                height={2.5}
                rx="1.5"
                ry="1.5"
                fill={node.accent}
                opacity={boosted ? 0.98 : 0.64}
              />

              {/* Top-right live pulse dot */}
              <circle
                cx={node.x + node.w - 14}
                cy={node.y + 16}
                r={isSpotlight ? 3.8 : 3.0}
                fill={node.accent}
                className={!dimmed ? "pm-dot-pulse" : "pm-transition"}
              />

              {/* State Title */}
              <text
                x={cx}
                y={node.y + 35}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="15.5"
                fontWeight="700"
                letterSpacing="-0.01em"
              >
                {node.title}
              </text>

              {/* State Subtitle */}
              <text
                x={cx}
                y={node.y + 60}
                textAnchor="middle"
                fill={boosted ? node.metaText : "#cbd5e1"}
                fontSize="12.5"
                fontWeight="500"
              >
                {node.sub}
              </text>
            </g>
          );
        })}

        {/* 4. TERMINAL END CAPSULE [*] (Verified SaaS State) */}
        <g
          data-node-interactive="true"
          className={
            selection && !isHighlighted("TerminalEnd") ? "pm-node pm-node--dimmed" : "pm-node"
          }
          onClick={(e) => handleSelect(e, "TerminalEnd", ALL_LINEAGE)}
          onMouseEnter={() =>
            setHovered({
              id: "TerminalEnd",
              lineage: ALL_LINEAGE,
              badge: "Terminal State [*]",
              accent: "#10b981",
              title: "Verified SaaS State",
              description:
                "Both Creem atomic quota metering and multi-tenant JWT/RLS/Edge KV enforcement converge cleanly with zero race conditions, zero payload leaks, and preserved ContentGrit URL equity.",
              hint: "Click anywhere on the canvas to reset selection",
            })
          }
          onMouseLeave={() => setHovered(null)}
        >
          <rect
            x={528}
            y={1246}
            width={224}
            height={44}
            rx="22"
            ry="22"
            fill="#07241e"
            stroke="#10b981"
            strokeWidth="1.8"
            filter="url(#bm-soft-glow)"
          />
          {/* Double-ring UML terminal state bullseye */}
          <circle cx={554} cy={1268} r="8.5" fill="none" stroke="#10b981" strokeWidth="1.8" />
          <circle cx={554} cy={1268} r="4.4" fill="#10b981" className="pm-dot-pulse" />
          <text
            x={652}
            y={1273}
            textAnchor="middle"
            fill="#ecfdf5"
            fontSize="14"
            fontWeight="700"
          >
            Verified SaaS State
          </text>
        </g>
      </svg>
    </VectorDiagramCanvas>
  );
}
