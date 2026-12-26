"use client";

import React, { useState, useCallback, useEffect } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

const HUB_INFO = {
  id: "hub",
  badge: "Flagship SaaS · AI SEO & Content OS",
  accent: "#fbbf24",
  title: "DoItWithAI.tools",
  description:
    "Full-stack AI SEO and Authority Content platform uniting 109 free browser tools, 960+ structured prompts, a website-aware Content Writer Studio, 37+ Supabase migrations, and live Creem billing on Cloudflare Workers.",
  hint: "Click to trigger a full-canvas overdrive pulse & show all domains",
};

const LEFT_BRANCHES = [
  {
    id: "studio",
    cy: 280,
    title: "Content Studio",
    accent: "#10b981",
    bg: "#07241e",
    border: "#10b981",
    text: "#a7f3d0",
    description:
      "Commercial website-aware Authority Content Writer Studio connecting real sitemaps, brand marks, live SERP scoring, and multi-channel publishing.",
    items: [
      {
        id: "studio-brand",
        label: "Brand Voice & Logo Sync",
        description:
          "Connects a domain once to calibrate tone and auto-fetch the live site logo for every generated visual and contextual CTA.",
      },
      {
        id: "studio-rag",
        label: "Sitemap pgvector RAG",
        description:
          "Crawls live XML sitemaps (171–413+ URLs per domain) into Supabase pgvector so internal links always point to real indexed pages.",
      },
      {
        id: "studio-visuals",
        label: "Infographic Studio V5",
        description:
          "Generates 1200×630 featured visuals and editorial section infographics carrying the real fetched brand logo.",
      },
      {
        id: "studio-export",
        label: "WordPress & 10-Ch Pack",
        description:
          "Publishes directly to WordPress and repurposes authority drafts across 10+ social and email distribution channels.",
      },
    ],
  },
  {
    id: "moat",
    cy: 635,
    title: "Free Utility Moat",
    accent: "#f59e0b",
    bg: "#261b07",
    border: "#f59e0b",
    text: "#fde68a",
    description:
      "Practical, bookmarkable organic acquisition engine built to earn links and demonstrate craft in an AI-summary search landscape.",
    items: [
      {
        id: "moat-tools",
        label: "109 Browser SEO Tools",
        description:
          "Client-first interactive calculators, schema builders, SERP simulators, and technical SEO utilities free to use without signup friction.",
      },
      {
        id: "moat-prompts",
        label: "960+ Workflow Prompts",
        description:
          "Structured AI SEO, Local SEO, On-Page E-E-A-T, and short-form video script prompt systems paired directly with browser tools.",
      },
      {
        id: "moat-zip",
        label: "Offline .ZIP Tool Packs",
        description:
          "Portable offline HTML5 SEO starter bundles engineered as white-hat downloadable resources for educators and publishers.",
      },
      {
        id: "moat-hub",
        label: "AI SEO Pillar Hub",
        description:
          "Question-led cornerstone guides (including the 2-month 'What is AI SEO?' pillar) structured for Google and AI answer engines.",
      },
    ],
  },
];

const RIGHT_BRANCHES = [
  {
    id: "workbenches",
    cy: 175,
    title: "3 SEO Workbenches",
    accent: "#a78bfa",
    bg: "#1d143d",
    border: "#8b5cf6",
    text: "#ddd6fe",
    description:
      "Unified On-Page, Technical, and Off-Page Studio workbenches with same-domain lock, auto-restore history cards, and editorial planning.",
    items: [
      {
        id: "wb-onpage",
        label: "On-Page & Live SERP",
        description:
          "Real-time Google SERP scoring (e.g., 82/100), NLP term coverage benchmarks, and 1-click on-page optimization fixes.",
      },
      {
        id: "wb-tech",
        label: "Technical & CWV Audit",
        description:
          "Unites 7 technical diagnostic tools plus Core Web Vitals inspection inside one persistent domain workspace.",
      },
      {
        id: "wb-offpage",
        label: "Off-Page Backlink Suite",
        description:
          "Combines 10 white-hat authority, outreach, and link-opportunity utilities built for sustainable topical authority.",
      },
      {
        id: "wb-planner",
        label: "Editorial Planner",
        description:
          "Coordinates topic clusters, internal-link coverage, and publishing cadence across multi-domain agency workspaces.",
      },
    ],
  },
  {
    id: "edge",
    cy: 455,
    title: "Edge & Data Core",
    accent: "#38bdf8",
    bg: "#072033",
    border: "#0ea5e9",
    text: "#bae6fd",
    description:
      "Global Cloudflare Workers edge runtime paired with multi-tenant Supabase PostgreSQL, Durable Objects, and automated search indexing.",
    items: [
      {
        id: "edge-cf",
        label: "Cloudflare Workers Edge",
        description:
          "Next.js and TypeScript deployed via OpenNext with multi-layer Edge KV caching and Cloudflare Turnstile bot defense.",
      },
      {
        id: "edge-db",
        label: "37+ Supabase Migrations",
        description:
          "Versioned PostgreSQL schemas with Row-Level Security (RLS), pgvector embeddings, soft-delete recovery, and audit trails.",
      },
      {
        id: "edge-do",
        label: "Durable Object Jobs",
        description:
          "Coordinates long-running multi-step article generation cleanly so duplicate clicks never double-bill and early errors never deduct credits.",
      },
      {
        id: "edge-schema",
        label: "7+ JSON-LD & IndexNow",
        description:
          "Automated IndexNow submission, dynamic OpenGraph cards, and 7+ connected schema types across Organization, Person, Article, and SoftwareApplication.",
      },
    ],
  },
  {
    id: "billing",
    cy: 735,
    title: "Billing & Ops",
    accent: "#fb7185",
    bg: "#2b0d19",
    border: "#f43f5e",
    text: "#fecdd3",
    description:
      "Production SaaS monetization, atomic usage metering, encrypted AI provider routing, and the unified ContentGrit migration path.",
    items: [
      {
        id: "bill-creem",
        label: "Live Creem MoR Billing",
        description:
          "Merchant-of-Record subscriptions across Free ($0), Starter ($9), Pro ($19), and Agency ($49) with cryptographically verified webhooks.",
      },
      {
        id: "bill-ledger",
        label: "Atomic Quota Ledger",
        description:
          "Transactional PostgreSQL row locking with an append-only usage ledger prevents race conditions and guarantees accurate monthly balances.",
      },
      {
        id: "bill-vault",
        label: "AES-256 Provider Pool",
        description:
          "Encrypted multi-provider AI credential vault isolating free and paid routing pools with automatic failover and token ceilings.",
      },
      {
        id: "bill-contentgrit",
        label: "ContentGrit 301 Path",
        description:
          "Planned brand consolidation into ContentGrit (contentgrit.com) preserving identical /tools/*, /prompts/*, and /ai-seo/* URL equity.",
      },
    ],
  },
];

const LEFT_OFFSETS = [-90, -30, 30, 90];
const RIGHT_OFFSETS = [-87, -29, 29, 87];

/**
 * Diagram #1: Product Map — DoItWithAI.tools
 * Interactive, animated, zero-overlap native Vector SVG wrapped in VectorDiagramCanvas.
 * Exact corner radii on all rects; 135px bottom clearance above the 3x3 cross pan/zoom cluster.
 */
export default function DoItWithAIProductMapDiagram({ copySource }) {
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
            filter="url(#dwa-pm-soft-glow)"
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
          filter={!isBranchDimmed ? "url(#dwa-pm-soft-glow)" : undefined}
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
                    filter="url(#dwa-pm-soft-glow)"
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
              filter="url(#dwa-pm-soft-glow)"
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
            fontSize="17"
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
      title="Product Map — DoItWithAI.tools Platform"
      subtitle="Interactive Vector Map"
      viewBoxWidth={1640}
      viewBoxHeight={980}
      minHeight={580}
      maxHeight={720}
      copySource={copySource}
      copyLabel="Mermaid"
      overlay={tooltipOverlay}
      onBackgroundClick={handleBackgroundClick}
      caption="Live signals stream across all five platform pillars. Click the central DoItWithAI.tools hub for an overdrive pulse, click any domain pillar to isolate its capabilities, or hover any node for architecture details."
    >
      {/* Intentionally omit JSX `viewBox` prop so VectorDiagramCanvas owns pan/zoom imperatively */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Interactive Product Map of DoItWithAI.tools showing five coordinated platform domains radiating from the AI SEO and Content OS core"
        style={{
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <defs>
          <radialGradient id="dwa-pm-hub-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.46" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#070d1d" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="dwa-pm-hub-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#172554" />
            <stop offset="52%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>
          <linearGradient id="dwa-pm-hub-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
          <filter id="dwa-pm-soft-glow" x="-35%" y="-35%" width="170%" height="170%">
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
          fill="url(#dwa-pm-hub-glow)"
          className="pm-hub-backdrop-breathe"
        />

        {/* Continuous ambient radar pulse rings */}
        <circle
          cx="820"
          cy="460"
          r="116"
          fill="none"
          stroke="url(#dwa-pm-hub-stroke)"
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
            filter="url(#dwa-pm-soft-glow)"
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
          aria-label="DoItWithAI.tools core hub — click to pulse all domains"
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
            stroke="url(#dwa-pm-hub-stroke)"
            strokeWidth={isHubBoosted ? 6 : 4.4}
            strokeOpacity={isHubBoosted ? 0.96 : 0.72}
            filter="url(#dwa-pm-soft-glow)"
            className={isHubBoosted ? "pm-transition" : "pm-hub-halo-breathe"}
          />

          <circle
            cx="820"
            cy="460"
            r="114"
            fill="url(#dwa-pm-hub-fill)"
            stroke="url(#dwa-pm-hub-stroke)"
            strokeWidth={isHubBoosted ? 3.8 : 3.0}
            className="pm-transition"
          />

          <text
            x="820"
            y="438"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="21"
            fontWeight="800"
            letterSpacing="-0.02em"
          >
            DoItWithAI.tools
          </text>
          <text
            x="820"
            y="468"
            textAnchor="middle"
            fill="#fbbf24"
            fontSize="14.5"
            fontWeight="700"
          >
            AI SEO &amp; Content OS
          </text>
          <text
            x="820"
            y="494"
            textAnchor="middle"
            fill="#cbd5e1"
            fontSize="12.5"
            fontWeight="500"
          >
            109 Tools · Studio · Edge
          </text>
        </g>
      </svg>
    </VectorDiagramCanvas>
  );
}
