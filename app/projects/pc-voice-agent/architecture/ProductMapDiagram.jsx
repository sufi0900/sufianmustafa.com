"use client";

import React, { useState, useCallback, useEffect } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

const HUB_INFO = {
  id: "hub",
  badge: "Core Agent OS · v5.13.0",
  accent: "#fbbf24",
  title: "PC Voice Agent",
  description:
    "Framework-free Windows 11 local-first Agent OS coordinating an 82-module Node core, serialized 9B Ollama model, loopback FastAPI execution, and 1,000+ automated tests.",
  hint: "Click to trigger a full-canvas overdrive pulse & show all domains",
};

const LEFT_BRANCHES = [
  {
    id: "voice",
    cy: 280,
    title: "Voice & Audio",
    accent: "#10b981",
    bg: "#07241e",
    border: "#10b981",
    text: "#a7f3d0",
    description:
      "Close-mic whisper-ready speech pipeline unifying Text Chat, Recorded Voice Notes, and Live Voice Calls with half-duplex echo protection.",
    items: [
      {
        id: "voice-vad",
        label: "Whisper-Formant VAD",
        description:
          "Processed-signal gain & compression into Silero neural VAD with whisper-formant sensitivity so quiet speech triggers reliably without fan noise.",
      },
      {
        id: "voice-3input",
        label: "3-Input Unified Chat",
        description:
          "Text Chat, Voice Notes, and Live Calls share one reasoning core, one 4-tier memory graph, and one collapsible live action stream.",
      },
      {
        id: "voice-stt",
        label: "Temp-0 Whisper STT",
        description:
          "Deterministic temperature-0 full-recording final decode with acoustic speech-evidence gating eliminates phantom silence hallucinations.",
      },
      {
        id: "voice-dual",
        label: "Speak-Short / Show-Rich",
        description:
          "Speaks concise 1–2 sentence summaries aloud via local neural TTS while rendering full tables, receipts, and file links in the workspace.",
      },
    ],
  },
  {
    id: "windows",
    cy: 635,
    title: "Windows & Tabs",
    accent: "#f59e0b",
    bg: "#261b07",
    border: "#f59e0b",
    text: "#fde68a",
    description:
      "Deterministic Windows 11 UI Automation and multi-profile browser orchestration across Chrome, Edge, Brave, and isolated Playwright pools.",
    items: [
      {
        id: "win-mv3",
        label: "Chrome / Edge / Brave MV3",
        description:
          "Custom Manifest V3 extension enumerating live profile, window, and tab targets ([B#]) before switching, extracting notes, or taking screenshots.",
      },
      {
        id: "win-playwright",
        label: "Per-Chat Playwright Pools",
        description:
          "Dedicated Playwright browser pools isolated per chat session prevent cookie bleed, tab collisions, or cross-task navigation interference.",
      },
      {
        id: "win-uia",
        label: "Win32 UIA & Screenshots",
        description:
          "Native pywinauto desktop inspection, open-window enumeration ([W#]), and targeted window screenshots governed by adapter capability contracts.",
      },
      {
        id: "win-atomic",
        label: "Atomic File I/O",
        description:
          "Crash-safe atomic workspace file writes and contextual user-approval prompts before destructive or external OS changes.",
      },
    ],
  },
];

const RIGHT_BRANCHES = [
  {
    id: "brain",
    cy: 175,
    title: "9B Brain",
    accent: "#a78bfa",
    bg: "#1d143d",
    border: "#8b5cf6",
    text: "#ddd6fe",
    description:
      "Local Qwen 3.5 9B (Q4_K_M) orchestration engineered for 3–5s warm turns on 8 GB VRAM without LangChain or CrewAI overhead.",
    items: [
      {
        id: "brain-router",
        label: "Universal Intent Router",
        description:
          "Temp-0 structured JSON classifier mapping natural English/Hinglish/Urdu commands against live [B#]/[N#]/[W#] targets with a >= 0.65 confidence gate.",
      },
      {
        id: "brain-shortlist",
        label: "2–5 Tool Shortlist",
        description:
          "buildActiveToolsForTurn() dynamically narrows exposed tool schemas per turn so the 9B model avoids schema overload and stays fast.",
      },
      {
        id: "brain-ctx",
        label: "4K Context Budget",
        description:
          "Disciplined 4,096-token context window with warm VRAM residency (OLLAMA_KEEP_ALIVE=2h) eliminates 20s+ prefill stalls on consumer GPUs.",
      },
      {
        id: "brain-queue",
        label: "Serialized GPU Queue",
        description:
          "Strict GPU request serialization prevents VRAM contention between local 9B inference, Whisper decoding, and background jobs.",
      },
    ],
  },
  {
    id: "memory",
    cy: 455,
    title: "Memory & Web",
    accent: "#38bdf8",
    bg: "#072033",
    border: "#0ea5e9",
    text: "#bae6fd",
    description:
      "4-tier cognitive memory paired with credit-protected Smart Search and 20-page crash-recoverable deep web research.",
    items: [
      {
        id: "mem-4tier",
        label: "4-Tier Memory Engine",
        description:
          "Turn Memory Graph (pronoun/focus resolution), Persistent Work Memory, Procedural Skill Memory, and Ranked Archive Retrieval.",
      },
      {
        id: "mem-gate",
        label: "Smart Search Gate",
        description:
          "Credit-protected search gateway with TTL caching and negation-safe follow-up parsing avoids wasteful external queries.",
      },
      {
        id: "mem-resume",
        label: "20-Page Crash Resume",
        description:
          "Multi-wave research writes atomic manifest.json checkpoints to disk after every wave so restarts resume cleanly without losing progress.",
      },
      {
        id: "mem-audit",
        label: "Claim-by-Claim Audit",
        description:
          "Verifies synthesized research claims directly against extracted source passages before streaming cited briefs into the workspace.",
      },
    ],
  },
  {
    id: "safety",
    cy: 735,
    title: "Safety & Proof",
    accent: "#fb7185",
    bg: "#2b0d19",
    border: "#f43f5e",
    text: "#fecdd3",
    description:
      "Code-enforced execution boundaries, loopback-only transport, timing-safe auth, and deterministic zero-lie receipt verification.",
    items: [
      {
        id: "safe-receipt",
        label: "Zero-Lie Receipt Guard",
        description:
          "unverifiedDesktopClaim() inspects model output against actual turn receipts and intercepts fabricated confirmations before delivery.",
      },
      {
        id: "safe-loopback",
        label: "Loopback 127.0.0.1:8776",
        description:
          "Python FastAPI execution service binds strictly to localhost loopback—never exposed on LAN or external network interfaces.",
      },
      {
        id: "safe-token",
        label: "Timing-Safe Token Auth",
        description:
          "Every Electron-to-FastAPI request is authenticated with a per-session x-agent-token verified via constant-time comparison.",
      },
      {
        id: "safe-handoff",
        label: "CAPTCHA / 2FA Handoff",
        description:
          "Detects login walls, CAPTCHAs, and 2FA screens and triggers pause_for_handoff() so the user completes verification safely.",
      },
    ],
  },
];

const LEFT_OFFSETS = [-90, -30, 30, 90];
const RIGHT_OFFSETS = [-87, -29, 29, 87];

/**
 * Diagram #1: Product Map — PC Voice Agent v5.13.0
 * Interactive, animated, zero-overlap native Vector SVG with:
 * - High-visibility continuous live signal flow & ambient node glow on load
 * - Continuous breathing + dual-orbit + radar pulse animation on center hub
 * - Hover / Click ramps up into overdrive glow and accelerated signal velocity
 * - Click Parent Hub -> full-canvas overdrive pulse wave & full illumination
 * - Click Child Domain -> highlights domain + all 4 grandchildren, dims others
 * - Click Grandchild -> spotlights that exact node + its parent lineage
 */
export default function ProductMapDiagram({ copySource }) {
  // selection: null | { type: "branch", branchId } | { type: "leaf", branchId, leafId }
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
            filter="url(#pm-soft-glow)"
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
          filter={!isBranchDimmed ? "url(#pm-soft-glow)" : undefined}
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

              {/* Interactive Grandchild Pill */}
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
                {/* Luminous Halo (ambient on load, intensifies on hover/click) */}
                {!isLeafDimmed && (
                  <rect
                    x={leafX - 3}
                    y={ly - leafH / 2 - 3}
                    width={leafW + 6}
                    height={leafH + 6}
                    rx="13"
                    fill="none"
                    stroke={branch.accent}
                    strokeWidth={isSpotlight ? 3.2 : isLeafBoosted ? 2.4 : 1.6}
                    strokeOpacity={isSpotlight ? 0.9 : isLeafBoosted ? 0.68 : 0.32}
                    filter="url(#pm-soft-glow)"
                    className={isLeafBoosted ? "pm-transition" : "pm-node-breathe"}
                  />
                )}

                <rect
                  x={leafX}
                  y={ly - leafH / 2}
                  width={leafW}
                  height={leafH}
                  rx="11"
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
          {/* Luminous Pillar Halo (always visible on load, ramps up on hover/click) */}
          {!isBranchDimmed && (
            <rect
              x={pillarX - 4}
              y={branch.cy - pillarH / 2 - 4}
              width={pillarW + 8}
              height={pillarH + 8}
              rx="17"
              fill="none"
              stroke={branch.accent}
              strokeWidth={isBranchBoosted ? 3.5 : 2.2}
              strokeOpacity={isBranchBoosted ? 0.88 : 0.48}
              filter="url(#pm-soft-glow)"
              className={isBranchBoosted ? "pm-transition" : "pm-node-breathe"}
            />
          )}

          <rect
            x={pillarX}
            y={branch.cy - pillarH / 2}
            width={pillarW}
            height={pillarH}
            rx="14"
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
      title="Product Map — PC Voice Agent v5.13.0"
      subtitle="Interactive Vector Map"
      viewBoxWidth={1640}
      viewBoxHeight={980}
      minHeight={580}
      maxHeight={720}
      copySource={copySource}
      copyLabel="Mermaid"
      overlay={tooltipOverlay}
      onBackgroundClick={handleBackgroundClick}
      caption="Live signals stream across all five capability domains. Click the central PC Voice Agent hub for an overdrive pulse, click any domain pillar to isolate its capabilities, or hover any node for architecture details."
    >
      {/* Intentionally omit JSX `viewBox` prop so VectorDiagramCanvas owns pan/zoom imperatively */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Interactive Product Map of PC Voice Agent v5.13.0 showing five coordinated capability domains radiating from the local Agent OS core"
        style={{
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <defs>
          <radialGradient id="pm-hub-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.46" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#070d1d" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pm-hub-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#172554" />
            <stop offset="52%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>
          <linearGradient id="pm-hub-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
          <filter id="pm-soft-glow" x="-35%" y="-35%" width="170%" height="170%">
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
          fill="url(#pm-hub-glow)"
          className="pm-hub-backdrop-breathe"
        />

        {/* Continuous ambient radar pulse rings radiating from the center hub */}
        <circle
          cx="820"
          cy="460"
          r="116"
          fill="none"
          stroke="url(#pm-hub-stroke)"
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

        {/* Dramatic full-canvas overdrive pulse wave when user clicks center hub */}
        {pulseWave && (
          <circle
            cx="820"
            cy="460"
            r="116"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="4"
            filter="url(#pm-soft-glow)"
            className="pm-pulse-wave"
          />
        )}

        {/* LEFT BRANCHES (2 domains) */}
        {LEFT_BRANCHES.map((branch) => renderBranch(branch, "left"))}

        {/* RIGHT BRANCHES (3 domains) */}
        {RIGHT_BRANCHES.map((branch) => renderBranch(branch, "right"))}

        {/* CENTER PARENT HUB (Rendered last so it stays cleanly on top) */}
        <g
          data-node-interactive="true"
          role="button"
          tabIndex={0}
          aria-label="PC Voice Agent v5.13.0 core hub — click to pulse all domains"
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
          {/* Outer rotating dashed energy orbit */}
          <circle
            cx="820"
            cy="460"
            r="131"
            fill="none"
            stroke="#818cf8"
            strokeOpacity={isHubBoosted ? 0.92 : 0.62}
            strokeWidth={isHubBoosted ? 2.4 : 1.9}
            strokeDasharray="8 8"
            strokeLinecap="round"
            className={isHubBoosted ? "pm-hub-orbit pm-hub-orbit--fast" : "pm-hub-orbit"}
          />

          {/* Inner counter-rotating golden energy arcs */}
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

          {/* Permanent breathing luminous halo around the hub border */}
          <circle
            cx="820"
            cy="460"
            r="116"
            fill="none"
            stroke="url(#pm-hub-stroke)"
            strokeWidth={isHubBoosted ? 6 : 4.4}
            strokeOpacity={isHubBoosted ? 0.96 : 0.72}
            filter="url(#pm-soft-glow)"
            className={isHubBoosted ? "pm-transition" : "pm-hub-halo-breathe"}
          />

          {/* Core Hub Circle */}
          <circle
            cx="820"
            cy="460"
            r="114"
            fill="url(#pm-hub-fill)"
            stroke="url(#pm-hub-stroke)"
            strokeWidth={isHubBoosted ? 3.8 : 3.0}
            className="pm-transition"
          />

          <text
            x="820"
            y="438"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="23"
            fontWeight="800"
            letterSpacing="-0.02em"
          >
            PC Voice Agent
          </text>
          <text
            x="820"
            y="468"
            textAnchor="middle"
            fill="#fbbf24"
            fontSize="15"
            fontWeight="700"
          >
            v5.13.0 · Agent OS
          </text>
          <text
            x="820"
            y="494"
            textAnchor="middle"
            fill="#cbd5e1"
            fontSize="13"
            fontWeight="500"
          >
            Local-First · 9B · 3–5s
          </text>
        </g>
      </svg>
    </VectorDiagramCanvas>
  );
}
