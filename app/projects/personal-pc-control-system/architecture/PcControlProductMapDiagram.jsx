"use client";

import React, { useState, useCallback, useEffect } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

const HUB_INFO = {
  id: "hub",
  badge: "Applied Systems · Zero-Trust Bridge",
  accent: "#38bdf8",
  title: "PC Assistant v3.20",
  description:
    "Deterministic mobile-to-Windows remote control bridge uniting a loopback-only Python FastAPI companion (127.0.0.1:8765), static-exported Next.js 16 mobile PWA, and Chrome MV3 extension over Tailscale Serve HTTPS.",
  hint: "Click to trigger a full-canvas overdrive pulse & show all domains",
};

const LEFT_BRANCHES = [
  {
    id: "perimeter",
    cy: 280,
    title: "Zero-Trust Perimeter",
    accent: "#10b981",
    bg: "#07241e",
    border: "#10b981",
    text: "#a7f3d0",
    description:
      "Treats the network as hostile by default: loopback-only binding, private WireGuard HTTPS via Tailscale Serve, physical PC terminal pairing, and 1-second live revocation.",
    items: [
      {
        id: "perim-tailscale",
        label: "Tailscale Serve HTTPS",
        description:
          "Private WireGuard-backed HTTPS termination over the user's tailnet—never Tailscale Funnel and zero open router ports.",
      },
      {
        id: "perim-loopback",
        label: "127.0.0.1:8765 Loopback",
        description:
          "FastAPI binds strictly to loopback with proxy_headers=False and strict non-wildcard Origin/Host allowlists in connection.json.",
      },
      {
        id: "perim-pairing",
        label: "Owner.ps1 8-Digit Pairing",
        description:
          "Atomic one-use 8-digit SHA-256 pairing codes (5-minute TTL) requiring explicit Windows terminal approval via Owner.ps1.",
      },
      {
        id: "perim-revoke",
        label: "1s WS Revoke & CSRF",
        description:
          "30-day SHA-256 HttpOnly SameSite=Strict cookies, constant-time secrets.compare_digest CSRF checks, and 1-second live WS kill switch.",
      },
    ],
  },
  {
    id: "workspace",
    cy: 635,
    title: "Win32 & 6-View PWA",
    accent: "#f59e0b",
    bg: "#261b07",
    border: "#f59e0b",
    text: "#fde68a",
    description:
      "One-handed Android 11 Chrome PWA backed by direct user32.dll ctypes SendInput, hardware watchdogs, owner-scoped files, and open window focus control.",
    items: [
      {
        id: "ws-touchpad",
        label: "250ms SendInput Lease",
        description:
          "Connection-scoped touchpad lease calling Win32 SendInput directly with automatic release after 250ms silence or tab backgrounding.",
      },
      {
        id: "ws-keyboard",
        label: "Sequenced Keyboard Ack",
        description:
          "Layout-aware VkKeyScanExW typing with monotonic sequence IDs, 8-second input_ack timeout, and 4,096-byte WS backpressure cap.",
      },
      {
        id: "ws-files",
        label: "Owner-Scoped Files & APK",
        description:
          "Directory explorer restricted strictly to owner-granted folders with 20 MiB uploads and 256 MiB Android .apk transfer handoff.",
      },
      {
        id: "ws-apps",
        label: "Open Apps Switcher",
        description:
          "Enumerates ordinary Windows desktop windows via ordinary_window heuristics to focus target applications cleanly under lease control.",
      },
    ],
  },
];

const RIGHT_BRANCHES = [
  {
    id: "mv3",
    cy: 175,
    title: "Chrome MV3 Bridge",
    accent: "#a78bfa",
    bg: "#1d143d",
    border: "#8b5cf6",
    text: "#ddd6fe",
    description:
      "Manifest V3 extension (v0.3.20) with per-site opt-in host permissions, 4-tuple target isolation, passive scalar voice metering, and upload deduplication.",
    items: [
      {
        id: "mv3-isolation",
        label: "4-Tuple Target Isolation",
        description:
          "Verifies Chrome profile, document identity, activation epoch, and active input focus before firing any website command.",
      },
      {
        id: "mv3-voice",
        label: "voice-hook.js Scalar Orb",
        description:
          "Passively observes an enabled website's existing mic stream and forwards only scalar speech levels—zero second MediaRecorder.",
      },
      {
        id: "mv3-upload",
        label: "Upload Menu Dedupe",
        description:
          "Deduplicates nested upload menus and prefers linked or focused file-picker triggers without blindly clicking ambiguous DOM elements.",
      },
      {
        id: "mv3-fallback",
        label: "Physical Key Fallback",
        description:
          "Always keeps physical Up, Down, Enter, and Escape keys one tap away when custom web DOMs resist automated file pickers.",
      },
    ],
  },
  {
    id: "runtimes",
    cy: 455,
    title: "3-Runtime Stack",
    accent: "#38bdf8",
    bg: "#072033",
    border: "#0ea5e9",
    text: "#bae6fd",
    description:
      "40 focused source files totaling 3,302 LOC across Python, static Next.js 16, and Chrome MV3—requiring zero Node.js runtime on Windows.",
    items: [
      {
        id: "rt-python",
        label: "FastAPI + SQLite (2.3K)",
        description:
          "15 Python files (2,311 LOC) handling loopback REST/WS routes, SHA-256 SQLite auth store, Win32 ctypes, and Owner.ps1.",
      },
      {
        id: "rt-pwa",
        label: "Next.js 16 Static PWA",
        description:
          "17 React/TypeScript files (517 LOC) static-exported to apps/web/out and served directly by FastAPI with zero Node overhead.",
      },
      {
        id: "rt-mv3",
        label: "Chrome MV3 (v0.3.20)",
        description:
          "8 extension files (474 LOC) using nativeMessaging, activeTab, and per-site opt-in host permissions.",
      },
      {
        id: "rt-routes",
        label: "27 REST + WS Routes",
        description:
          "26 scoped HTTP endpoints plus authenticated WS /api/events enforcing 4,096-byte frame limits and per-route payload ceilings.",
      },
    ],
  },
  {
    id: "verification",
    cy: 735,
    title: "Verification & Limits",
    accent: "#fb7185",
    bg: "#2b0d1b",
    border: "#f43f5e",
    text: "#fecdd3",
    description:
      "Separates automated Linux workspace verification from tracked on-device Windows 11, AudioRelay, and Android 11 acceptance gates.",
    items: [
      {
        id: "ver-pytest",
        label: "98 Backend Pytest",
        description:
          "Automated tests verifying pairing codes, SHA-256 cookies, allowlists, HTTP 410 voice retirement, watchdogs, and file bounds.",
      },
      {
        id: "ver-ui",
        label: "20 Mobile UI Viewports",
        description:
          "Responsive layout, composer sheet, and keyboard/touchpad fallback verification across four mobile screen sizes.",
      },
      {
        id: "ver-e2e",
        label: "Chromium Fake-Mic E2E",
        description:
          "Real browser test proving nonzero scalar speech levels, exact-track mute/resume, stale-gen rejection, and zero MediaRecorders.",
      },
      {
        id: "ver-410",
        label: "HTTP 410 Voice Retire",
        description:
          "Legacy /api/voice/* companion recording endpoints cleanly return HTTP 410 Gone with zero Opus/mic startup coupling.",
      },
    ],
  },
];

const LEFT_OFFSETS = [-90, -30, 30, 90];
const RIGHT_OFFSETS = [-87, -29, 29, 87];

/**
 * Diagram #1: Product Map — Personal PC Control System (v3.20)
 * Interactive, animated, zero-overlap native Vector SVG wrapped in VectorDiagramCanvas.
 * Exact corner radii on all rects; 135px bottom clearance above the 3x3 cross pan/zoom cluster.
 */
export default function PcControlProductMapDiagram({ copySource }) {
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
            filter="url(#pcc-pm-soft-glow)"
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
          filter={!isBranchDimmed ? "url(#pcc-pm-soft-glow)" : undefined}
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
                    filter="url(#pcc-pm-soft-glow)"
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
              filter="url(#pcc-pm-soft-glow)"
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
      title="Product Map — PC Assistant v3.20 Platform"
      subtitle="Interactive Vector Map"
      viewBoxWidth={1640}
      viewBoxHeight={980}
      minHeight={580}
      maxHeight={720}
      copySource={copySource}
      copyLabel="Mermaid"
      overlay={tooltipOverlay}
      onBackgroundClick={handleBackgroundClick}
      caption="Live signals stream across all five platform pillars. Click the central PC Assistant v3.20 hub for an overdrive pulse, click any domain pillar to isolate its capabilities, or hover any node for architecture details."
    >
      {/* Intentionally omit JSX `viewBox` prop so VectorDiagramCanvas owns pan/zoom imperatively */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Interactive Product Map of PC Assistant v3.20 showing five coordinated platform domains radiating from the zero-trust mobile-to-Windows bridge core"
        style={{
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <defs>
          <radialGradient id="pcc-pm-hub-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.46" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#070d1d" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pcc-pm-hub-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#172554" />
            <stop offset="52%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>
          <linearGradient id="pcc-pm-hub-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
          <filter id="pcc-pm-soft-glow" x="-35%" y="-35%" width="170%" height="170%">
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
          fill="url(#pcc-pm-hub-glow)"
          className="pm-hub-backdrop-breathe"
        />

        {/* Continuous ambient radar pulse rings */}
        <circle
          cx="820"
          cy="460"
          r="116"
          fill="none"
          stroke="url(#pcc-pm-hub-stroke)"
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
            filter="url(#pcc-pm-soft-glow)"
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
          aria-label="PC Assistant v3.20 core hub — click to pulse all domains"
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
            stroke="url(#pcc-pm-hub-stroke)"
            strokeWidth={isHubBoosted ? 6 : 4.4}
            strokeOpacity={isHubBoosted ? 0.96 : 0.72}
            filter="url(#pcc-pm-soft-glow)"
            className={isHubBoosted ? "pm-transition" : "pm-hub-halo-breathe"}
          />

          <circle
            cx="820"
            cy="460"
            r="114"
            fill="url(#pcc-pm-hub-fill)"
            stroke="url(#pcc-pm-hub-stroke)"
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
            PC Assistant v3.20
          </text>
          <text
            x="820"
            y="468"
            textAnchor="middle"
            fill="#fbbf24"
            fontSize="14.5"
            fontWeight="700"
          >
            Zero-Trust PC Bridge
          </text>
          <text
            x="820"
            y="494"
            textAnchor="middle"
            fill="#cbd5e1"
            fontSize="12.5"
            fontWeight="500"
          >
            3 Runtimes · 3,302 LOC
          </text>
        </g>
      </svg>
    </VectorDiagramCanvas>
  );
}
