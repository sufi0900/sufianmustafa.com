"use client";

import React, { useState, useCallback, useEffect } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

const HUB_INFO = {
  id: "hub",
  badge: "AI Platform · Dual-App Monorepo",
  accent: "#38bdf8",
  title: "Bizoveya v1.26",
  description:
    "573-file Next.js 15 pnpm monorepo uniting a CI-isolated customer site builder, private human-approved site knowledge, a 3-role Zod 4 AI workforce, 14 operator governance consoles, and a stateless OAuth 2.1 MCP server.",
  hint: "Click to trigger a full-canvas overdrive pulse & show all domains",
};

const LEFT_BRANCHES = [
  {
    id: "isolation",
    cy: 280,
    title: "Dual-App Isolation",
    accent: "#10b981",
    bg: "#07241e",
    border: "#10b981",
    text: "#a7f3d0",
    description:
      "Separates customer apps/web (port 3000) from operator apps/admin (port 3001) at the deployment root, cookie middleware, and CI static-analysis boundary.",
    items: [
      {
        id: "iso-web",
        label: "apps/web (Port 3000 · 75)",
        description:
          "Customer Next.js 15.5 app hosting the modular business site builder, TipTap/R3F editor, knowledge approval, campaigns, and 75 API routes.",
      },
      {
        id: "iso-admin",
        label: "apps/admin (Port 3001 · 20)",
        description:
          "Operator-only Next.js 15.5 app deployed to its own Vercel root with 14 governance consoles and 20 audited control-plane routes.",
      },
      {
        id: "iso-ci",
        label: "check-app-boundaries.mjs",
        description:
          "CI boundary enforcer scanning every file across both apps and failing builds on any cross-import or leaked /admin route reference.",
      },
      {
        id: "iso-cookies",
        label: "adminCookieOptions Guard",
        description:
          "Dedicated HttpOnly cookie namespace enforced in apps/admin/src/middleware.ts so customer sessions can never reach admin APIs.",
      },
    ],
  },
  {
    id: "workforce",
    cy: 635,
    title: "3-Role AI Workforce",
    accent: "#f59e0b",
    bg: "#261b07",
    border: "#f59e0b",
    text: "#fde68a",
    description:
      "Strict Zod 4 @bizoveya/agent-contract pipeline where every role reads only human-approved site knowledge and emits private drafts with zero auto-publish.",
    items: [
      {
        id: "wf-coord",
        label: "Coordinator (plan-v1)",
        description:
          "Reads approved site facts via knowledge.read_approved and outputs campaign-plan-v1 with explicit sourceId, sourceVersion, and factId citations.",
      },
      {
        id: "wf-spec",
        label: "Specialist (Blog/Pin/LI)",
        description:
          "Generates private content-proposal-v1 drafts for Blog (24k chars, 40 citations), Pinterest (20 citations), and LinkedIn (30 citations).",
      },
      {
        id: "wf-review",
        label: "Reviewer (quality-review)",
        description:
          "Audits drafts against approved knowledge, returning an approved boolean, up to 50 typed blocker/warning issues, and 80 checkedCitations.",
      },
      {
        id: "wf-data",
        label: "Data-Only Doc Hygiene",
        description:
          "Uploaded PDF and DOCX files (pdf-parse, mammoth) are serialized strictly as untrusted data, never instructions, blocking prompt injection.",
      },
    ],
  },
];

const RIGHT_BRANCHES = [
  {
    id: "mcp",
    cy: 175,
    title: "Stateless MCP Server",
    accent: "#a78bfa",
    bg: "#1d143d",
    border: "#8b5cf6",
    text: "#ddd6fe",
    description:
      "POST-only stateless JSON-RPC 2.0 server (bizoveya-workspaces v0.2.0) with OAuth 2.1 Bearer-only auth, 128 KB payload cap, and 14 allowlisted tools.",
    items: [
      {
        id: "mcp-proto",
        label: "JSON-RPC 2.0 (3 Versions)",
        description:
          "Supports MCP protocol versions 2026-07-28, 2025-11-25, and 2025-06-18 in apps/web/src/features/mcp/handler.ts plus plugins/bizoveya/ bundle.",
      },
      {
        id: "mcp-oauth",
        label: "OAuth 2.1 Bearer-Only",
        description:
          "Publishes /.well-known/oauth-protected-resource/mcp and /oauth/consent; strictly blocks cookie auth and enforces Origin + 128 KB cap.",
      },
      {
        id: "mcp-read",
        label: "10 Read-Only MCP Tools",
        description:
          "list_workspaces, list_sites, get_site, read_site_knowledge, read_campaigns, preview_agent_context (zero AI spend), and 4 readiness/draft readers.",
      },
      {
        id: "mcp-write",
        label: "4 Draft-Only Write Tools",
        description:
          "save_campaign_draft, save_agent_preferences (expectedVersion locks), save_knowledge_draft (invalidates approval), and save_business_draft.",
      },
    ],
  },
  {
    id: "governance",
    cy: 455,
    title: "Admin Spend Governance",
    accent: "#38bdf8",
    bg: "#072033",
    border: "#0ea5e9",
    text: "#bae6fd",
    description:
      "14 operator consoles enforcing reviewed pricing policies, single-step Vercel AI SDK v7 execution, default-OFF flags, and mandatory audit reasons.",
    items: [
      {
        id: "gov-consoles",
        label: "14 /admin Consoles",
        description:
          "Dedicated control planes for /models, /model-tests, /bindings, /spending, /deliberations, and /audit isolating operator workflows.",
      },
      {
        id: "gov-sdk",
        label: "generateStage (SDK v7)",
        description:
          "Single-step Vercel AI SDK v7 wrapper with restrictedFetch, 20-second timeout, maxRetries: 0, and exact per-run token accounting.",
      },
      {
        id: "gov-price",
        label: "Reviewed Pricing Gate",
        description:
          "Blocks paid model connectivity tests and live campaign generation until an operator approves pricing policy in /admin/spending.",
      },
      {
        id: "gov-audit",
        label: ">=10-Char Audit Reason",
        description:
          "agentAdminMutationSchema enforces a minimum 10-character reason on every operator save, binding edit, approval, or revocation.",
      },
    ],
  },
  {
    id: "database",
    cy: 735,
    title: "Supabase RLS & Tests",
    accent: "#fb7185",
    bg: "#2b0d1b",
    border: "#f43f5e",
    text: "#fecdd3",
    description:
      "Owner-scoped Row-Level Security across 77 ordered SQL migrations backed by 720 automated Vitest assertions across 127 test files.",
    items: [
      {
        id: "db-mig",
        label: "77 Ordered SQL Migrations",
        description:
          "Deterministic Supabase schema evolution from 001_projects.sql through 077_local_rehearsal_snapshot.sql with zero drift.",
      },
      {
        id: "db-rls",
        label: "Workspace RBAC & RLS",
        description:
          "Database-enforced owner-scoped Row-Level Security policies protecting sites, private knowledge facts, drafts, and audit records.",
      },
      {
        id: "db-tests",
        label: "720 Vitest (127 Files)",
        description:
          "Automated test coverage across Zod 4 agent schemas, MCP Bearer-only auth, boundary isolation, optimistic locks, and spending gates.",
      },
      {
        id: "db-locks",
        label: "expectedVersion Locks",
        description:
          "Optimistic concurrency version tokens on campaign drafts and agent preferences prevent silent stale-write overwrites.",
      },
    ],
  },
];

const LEFT_OFFSETS = [-90, -30, 30, 90];
const RIGHT_OFFSETS = [-87, -29, 29, 87];

/**
 * Diagram #1: Product Map — Bizoveya (v1.26.0)
 * Interactive, animated, zero-overlap native Vector SVG wrapped in VectorDiagramCanvas.
 * Exact corner radii on all rects; 135px bottom clearance above the 3x3 cross pan/zoom cluster.
 */
export default function BizoveyaProductMapDiagram({ copySource }) {
  const [selection, setSelection] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [pulseWave, setPulseWave] = useState(false);

  useEffect(() => {
    if (!pulseWave) return;
    const timer = setTimeout(() => setPulseWave(false), 1200);
    return () => clearTimeout(timer);
  }, [pulseWave]);

  const handleHubClick = useCallback((e) => {
    e.stopPropagation();
    setSelection(null);
    setPulseWave(false);
    requestAnimationFrame(() => setPulseWave(true));
  }, []);

  const handleBranchClick = useCallback((e, branchId) => {
    e.stopPropagation();
    setSelection((prev) =>
      prev?.type === "branch" && prev.branchId === branchId
        ? null
        : { type: "branch", branchId }
    );
  }, []);

  const handleLeafClick = useCallback((e, branchId, leafId) => {
    e.stopPropagation();
    setSelection((prev) =>
      prev?.type === "leaf" && prev.leafId === leafId
        ? null
        : { type: "leaf", branchId, leafId }
    );
  }, []);

  const handleBackgroundClick = useCallback(() => {
    setSelection(null);
  }, []);

  const getBranchState = (branchId) => {
    if (!selection) return "default";
    if (selection.branchId === branchId) return "active";
    return "dimmed";
  };

  const getLeafState = (branchId, leafId) => {
    if (!selection) return "default";
    if (selection.type === "branch") {
      return selection.branchId === branchId ? "active" : "dimmed";
    }
    if (selection.type === "leaf") {
      return selection.leafId === leafId ? "spotlight" : "dimmed";
    }
    return "default";
  };

  const isHubBoosted = hovered?.id === "hub" || pulseWave;

  const renderBranch = (branch, side) => {
    const isLeft = side === "left";
    const offsets = isLeft ? LEFT_OFFSETS : RIGHT_OFFSETS;
    const branchState = getBranchState(branch.id);
    const isBranchHovered = hovered?.id === branch.id;
    const isBranchActive = branchState === "active";
    const isBranchDimmed = branchState === "dimmed";
    const isBranchBoosted = isBranchActive || isBranchHovered || isHubBoosted;

    // Coordinates (1640 x 980 canvas, center hub at 820, 460)
    const hubAnchorX = isLeft ? 706 : 934;
    const pillarX = isLeft ? 424 : 1000;
    const pillarW = 216;
    const pillarH = 62;
    const pillarHubSideX = isLeft ? pillarX + pillarW : pillarX;
    const pillarLeafSideX = isLeft ? pillarX : pillarX + pillarW;

    const leafX = isLeft ? 38 : 1278;
    const leafW = 324;
    const leafH = 46;
    const leafEdgeX = isLeft ? leafX + leafW : leafX;

    const hubCtrl1 = isLeft ? 672 : 968;
    const hubCtrl2 = isLeft ? 672 : 968;
    const hubPath = `M ${hubAnchorX} 460 C ${hubCtrl1} 460, ${hubCtrl2} ${branch.cy}, ${pillarHubSideX} ${branch.cy}`;

    return (
      <g
        key={branch.id}
        className={`pm-branch-group ${pulseWave ? "pm-branch-group--wave" : ""}`}
      >
        {/* Soft Colored Glow Underlay on Hub -> Pillar Curve */}
        {!isBranchDimmed && (
          <path
            d={hubPath}
            fill="none"
            stroke={branch.accent}
            strokeWidth={isBranchBoosted ? 6.5 : 4.6}
            strokeOpacity={isBranchBoosted ? 0.36 : 0.2}
            filter="url(#bz-pm-soft-glow)"
            className="pm-curve"
          />
        )}

        {/* Base Curve: Hub -> Domain Pillar */}
        <path
          d={hubPath}
          fill="none"
          stroke={branch.accent}
          strokeWidth={isBranchBoosted ? 3.8 : 2.9}
          strokeOpacity={isBranchDimmed ? 0.16 : isBranchBoosted ? 1 : 0.88}
          className="pm-curve"
        />

        {/* Animated Live Signal Flow Overlay: Hub -> Domain Pillar */}
        {!isBranchDimmed && (
          <path
            d={hubPath}
            fill="none"
            stroke="#ffffff"
            strokeWidth={isBranchBoosted ? 3.1 : 2.4}
            strokeOpacity={isBranchBoosted ? 0.98 : 0.82}
            strokeDasharray="10 14"
            strokeLinecap="round"
            className={
              isBranchBoosted ? "pm-flow-line pm-flow-line--turbo" : "pm-flow-line"
            }
          />
        )}

        {/* Connector Anchor Dot on Pillar */}
        <circle
          cx={pillarHubSideX}
          cy={branch.cy}
          r={isBranchBoosted ? 5.8 : 4.6}
          fill={branch.accent}
          opacity={isBranchDimmed ? 0.2 : 1}
          filter={!isBranchDimmed ? "url(#bz-pm-soft-glow)" : undefined}
          className="pm-transition"
        />

        {/* 4 Grandchild Leaf Nodes + Curves */}
        {branch.items.map((item, idx) => {
          const ly = branch.cy + offsets[idx];
          const leafState = getLeafState(branch.id, item.id);
          const isSpotlight = leafState === "spotlight";
          const isLeafActive = leafState === "active" || isSpotlight;
          const isLeafDimmed = leafState === "dimmed";
          const isLeafHovered = hovered?.id === item.id;
          const isLeafBoosted =
            isSpotlight || isLeafActive || isLeafHovered || isBranchHovered || isHubBoosted;

          const leafCtrl = isLeft ? 393 : 1247;
          const leafPath = `M ${pillarLeafSideX} ${branch.cy} C ${leafCtrl} ${branch.cy}, ${leafCtrl} ${ly}, ${leafEdgeX} ${ly}`;

          return (
            <g key={item.id}>
              {/* Base Curve: Pillar -> Grandchild */}
              <path
                d={leafPath}
                fill="none"
                stroke={branch.accent}
                strokeWidth={isSpotlight ? 3.2 : isLeafBoosted ? 2.6 : 2.1}
                strokeOpacity={
                  isLeafDimmed ? 0.12 : isSpotlight ? 1 : isLeafBoosted ? 0.95 : 0.74
                }
                className="pm-curve"
              />

              {/* Animated Live Flow Overlay: Pillar -> Grandchild */}
              {!isLeafDimmed && (
                <path
                  d={leafPath}
                  fill="none"
                  stroke={isSpotlight || isLeafHovered ? "#ffffff" : branch.text}
                  strokeWidth={isSpotlight ? 2.8 : isLeafBoosted ? 2.3 : 1.85}
                  strokeOpacity={isSpotlight ? 1 : isLeafBoosted ? 0.92 : 0.72}
                  strokeDasharray="8 14"
                  strokeLinecap="round"
                  className={
                    isSpotlight
                      ? "pm-flow-line pm-flow-line--spotlight"
                      : isLeafBoosted
                      ? "pm-flow-line pm-flow-line--turbo"
                      : "pm-flow-line pm-flow-line--leaf"
                  }
                />
              )}

              {/* Interactive Grandchild Card */}
              <g
                data-node-interactive="true"
                role="button"
                tabIndex={0}
                aria-label={`${item.label} — ${branch.title}`}
                className={`pm-node ${isSpotlight ? "pm-node--spotlight" : ""} ${
                  isLeafActive ? "pm-node--active" : ""
                } ${isLeafDimmed ? "pm-node--dimmed" : ""}`}
                onClick={(e) => handleLeafClick(e, branch.id, item.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleLeafClick(e, branch.id, item.id);
                  }
                }}
                onMouseEnter={() =>
                  setHovered({
                    id: item.id,
                    badge: `${branch.title} · Capability`,
                    accent: branch.accent,
                    title: item.label,
                    description: item.description,
                    hint: isSpotlight
                      ? "Click again to show all domains"
                      : "Click to spotlight this capability",
                  })
                }
                onMouseLeave={() => setHovered(null)}
              >
                {!isLeafDimmed && (
                  <rect
                    x={leafX - 3}
                    y={ly - leafH / 2 - 3}
                    width={leafW + 6}
                    height={leafH + 6}
                    rx="13"
                    ry="13"
                    fill="none"
                    stroke={branch.accent}
                    strokeWidth={isSpotlight ? 3.2 : isLeafBoosted ? 2.4 : 1.6}
                    strokeOpacity={isSpotlight ? 0.9 : isLeafBoosted ? 0.68 : 0.32}
                    filter="url(#bz-pm-soft-glow)"
                    className={isLeafBoosted ? "pm-transition" : "pm-node-breathe"}
                  />
                )}

                <rect
                  x={leafX}
                  y={ly - leafH / 2}
                  width={leafW}
                  height={leafH}
                  rx="11"
                  ry="11"
                  fill={
                    isSpotlight
                      ? branch.bg
                      : isLeafBoosted
                      ? "#142344"
                      : "#0e1932"
                  }
                  stroke={branch.border}
                  strokeOpacity={isSpotlight ? 1 : isLeafBoosted ? 0.98 : 0.72}
                  strokeWidth={isSpotlight ? 2.5 : isLeafBoosted ? 2.0 : 1.5}
                  className="pm-transition"
                />

                <circle
                  cx={leafX + 22}
                  cy={ly}
                  r={isSpotlight ? 5.2 : isLeafBoosted ? 4.6 : 4.0}
                  fill={branch.accent}
                  className={!isLeafDimmed ? "pm-dot-pulse" : "pm-transition"}
                />

                <text
                  x={leafX + 38}
                  y={ly + 5.5}
                  fill={isSpotlight || isLeafBoosted ? "#ffffff" : "#f1f5f9"}
                  fontSize="15"
                  fontWeight={isSpotlight ? "700" : "600"}
                  letterSpacing="-0.005em"
                >
                  {item.label}
                </text>
              </g>
            </g>
          );
        })}

        {/* Interactive Child Domain Pillar */}
        <g
          data-node-interactive="true"
          role="button"
          tabIndex={0}
          aria-label={`${branch.title} domain — click to highlight capabilities`}
          className={`pm-node ${isBranchActive ? "pm-node--active" : ""} ${
            isBranchDimmed ? "pm-node--dimmed" : ""
          }`}
          onClick={(e) => handleBranchClick(e, branch.id)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleBranchClick(e, branch.id);
            }
          }}
          onMouseEnter={() =>
            setHovered({
              id: branch.id,
              badge: "Domain Pillar · 4 Capabilities",
              accent: branch.accent,
              title: branch.title,
              description: branch.description,
              hint: isBranchActive
                ? "Click again to show all domains"
                : "Click to highlight all 4 capabilities in this domain",
            })
          }
          onMouseLeave={() => setHovered(null)}
        >
          {!isBranchDimmed && (
            <rect
              x={pillarX - 4}
              y={branch.cy - pillarH / 2 - 4}
              width={pillarW + 8}
              height={pillarH + 8}
              rx="17"
              ry="17"
              fill="none"
              stroke={branch.accent}
              strokeWidth={isBranchBoosted ? 3.5 : 2.2}
              strokeOpacity={isBranchBoosted ? 0.88 : 0.48}
              filter="url(#bz-pm-soft-glow)"
              className={isBranchBoosted ? "pm-transition" : "pm-node-breathe"}
            />
          )}

          <rect
            x={pillarX}
            y={branch.cy - pillarH / 2}
            width={pillarW}
            height={pillarH}
            rx="14"
            ry="14"
            fill={branch.bg}
            stroke={branch.border}
            strokeWidth={isBranchBoosted ? 2.8 : 2.15}
            className="pm-transition"
          />

          <text
            x={pillarX + pillarW / 2}
            y={branch.cy + 6.5}
            textAnchor="middle"
            fill={isBranchBoosted ? "#ffffff" : branch.text}
            fontSize="16.5"
            fontWeight="700"
            letterSpacing="-0.01em"
          >
            {branch.title}
          </text>
        </g>
      </g>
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
      <span>
        {selection.type === "branch"
          ? "Domain spotlight active — click again or press canvas to reset"
          : "Capability spotlight active — click again or press canvas to reset"}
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
      title="Product Map — Bizoveya v1.26 Dual-App Platform"
      subtitle="Interactive Vector Map"
      viewBoxWidth={1640}
      viewBoxHeight={980}
      minHeight={580}
      maxHeight={720}
      copySource={copySource}
      copyLabel="Mermaid"
      overlay={tooltipOverlay}
      onBackgroundClick={handleBackgroundClick}
      caption="Live signals stream across all five Bizoveya domains. Click the central Bizoveya v1.26 hub for an overdrive pulse, click any domain pillar to isolate its capabilities, or hover any node for architecture details."
    >
      {/* Intentionally omit JSX viewBox prop so VectorDiagramCanvas owns pan/zoom imperatively */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Interactive Product Map of Bizoveya v1.26 showing five coordinated platform domains radiating from the dual-app AI governance core"
        style={{
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <defs>
          <radialGradient id="bz-pm-hub-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.46" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#070d1d" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="bz-pm-hub-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#172554" />
            <stop offset="52%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>
          <linearGradient id="bz-pm-hub-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
          <filter id="bz-pm-soft-glow" x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ambient radial glow behind center hub */}
        <circle
          cx="820"
          cy="460"
          r="245"
          fill="url(#bz-pm-hub-glow)"
          className="pm-hub-backdrop-breathe"
        />

        {/* Continuous ambient radar pulse rings */}
        <circle
          cx="820"
          cy="460"
          r="116"
          fill="none"
          stroke="url(#bz-pm-hub-stroke)"
          strokeWidth="2.8"
          className="pm-hub-ambient-pulse"
        />
        <circle
          cx="820"
          cy="460"
          r="116"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="2.2"
          className="pm-hub-ambient-pulse pm-hub-ambient-pulse--delayed"
        />

        {/* Full-canvas overdrive pulse wave on hub click */}
        {pulseWave && (
          <circle
            cx="820"
            cy="460"
            r="116"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="4"
            filter="url(#bz-pm-soft-glow)"
            className="pm-pulse-wave"
          />
        )}

        {/* LEFT BRANCHES (2 domains) */}
        {LEFT_BRANCHES.map((branch) => renderBranch(branch, "left"))}

        {/* RIGHT BRANCHES (3 domains) */}
        {RIGHT_BRANCHES.map((branch) => renderBranch(branch, "right"))}

        {/* CENTER PARENT HUB */}
        <g
          data-node-interactive="true"
          role="button"
          tabIndex={0}
          aria-label="Bizoveya v1.26 core hub — click to pulse all domains"
          className="pm-node pm-hub-node"
          onClick={handleHubClick}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleHubClick(e);
            }
          }}
          onMouseEnter={() => setHovered(HUB_INFO)}
          onMouseLeave={() => setHovered(null)}
        >
          <circle
            cx="820"
            cy="460"
            r="131"
            fill="none"
            stroke="#38bdf8"
            strokeOpacity={isHubBoosted ? 0.92 : 0.62}
            strokeWidth={isHubBoosted ? 2.4 : 1.9}
            strokeDasharray="8 8"
            strokeLinecap="round"
            className={isHubBoosted ? "pm-hub-orbit pm-hub-orbit--fast" : "pm-hub-orbit"}
          />

          <circle
            cx="820"
            cy="460"
            r="122"
            fill="none"
            stroke="#fbbf24"
            strokeOpacity={isHubBoosted ? 0.95 : 0.62}
            strokeWidth={isHubBoosted ? 2.8 : 2.1}
            strokeDasharray="24 54"
            strokeLinecap="round"
            className={
              isHubBoosted
                ? "pm-hub-orbit-reverse pm-hub-orbit-reverse--fast"
                : "pm-hub-orbit-reverse"
            }
          />

          <circle
            cx="820"
            cy="460"
            r="116"
            fill="none"
            stroke="url(#bz-pm-hub-stroke)"
            strokeWidth={isHubBoosted ? 6 : 4.4}
            strokeOpacity={isHubBoosted ? 0.96 : 0.72}
            filter="url(#bz-pm-soft-glow)"
            className={isHubBoosted ? "pm-transition" : "pm-hub-halo-breathe"}
          />

          <circle
            cx="820"
            cy="460"
            r="114"
            fill="url(#bz-pm-hub-fill)"
            stroke="url(#bz-pm-hub-stroke)"
            strokeWidth={isHubBoosted ? 3.8 : 3.0}
            className="pm-transition"
          />

          <text
            x="820"
            y="438"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="22"
            fontWeight="800"
            letterSpacing="-0.02em"
          >
            Bizoveya v1.26
          </text>
          <text
            x="820"
            y="468"
            textAnchor="middle"
            fill="#fbbf24"
            fontSize="14.5"
            fontWeight="700"
          >
            Dual-App AI Platform
          </text>
          <text
            x="820"
            y="494"
            textAnchor="middle"
            fill="#cbd5e1"
            fontSize="12.5"
            fontWeight="500"
          >
            573 Files · 23.4k LOC
          </text>
        </g>
      </svg>
    </VectorDiagramCanvas>
  );
}
