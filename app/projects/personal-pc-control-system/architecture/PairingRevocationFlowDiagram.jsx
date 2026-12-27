"use client";

import React, { useState, useCallback } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Diagram #4: Dual State-Machine Flow — Owner.ps1 Pairing/1s Revocation & 250ms Watchdog Safety
 * Personal PC Control System (v3.20) — viewBox 1280 x 1408
 * - Models the two fail-closed state machines protecting the Windows host:
 *   [*] -> TailscaleConnect -> splits into two parallel composite state flows:
 *   - Flow 01: Owner.ps1 Pairing & 1s Revocation (CodeMint -> PairingReq -> OwnerApprove -> CookieSession -> LiveRevoke)
 *   - Flow 02: Input Lease & Watchdog Safety (LeaseAcquire -> SendInputFrame -> WatchdogTick -> AckMonitor
 *     with dedicated right-side 250ms silence / 8s stall recovery loop -> SafeRelease)
 *   -> converges cleanly into Fail-Closed Host State [*].
 * - Explicit exact half-height rx/ry on every capsule pill (zero SVG oval-radius distortion).
 * - 118px bottom clearance above the floating 3x3 cross pan/zoom cluster.
 */

const FLOW_CONTAINERS = [
  {
    id: "PairingFlow",
    badge: "FLOW 01",
    title: "Owner.ps1 Pairing & 1s Revocation",
    meta: "SHA-256 · 300s TTL",
    metaW: 158,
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
      "Physical Windows terminal pairing mints one-use 8-digit SHA-256 codes (300s TTL), requires explicit Owner.ps1 approve to issue 30-day HttpOnly cookies, and supports 1-second live WebSocket revocation (4401/4403).",
    lineage: [
      "TailscaleConnect",
      "PairingFlow",
      "CodeMint",
      "PairingReq",
      "OwnerApprove",
      "CookieSession",
      "LiveRevoke",
      "TerminalEnd",
      "e-start",
      "e-to-pair",
      "e-p1",
      "e-p2",
      "e-p3",
      "e-p4",
      "e-pair-end",
    ],
  },
  {
    id: "WatchdogFlow",
    badge: "FLOW 02",
    title: "Input Lease & Watchdog Safety",
    meta: "250ms · 8s Ack",
    metaW: 142,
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
      "Connection-scoped desktop leases guard direct Win32 SendInput with a 250ms watchdog timer, document.hidden auto-release, 4,096-byte WS cap, and an 8-second input_ack control.stop guard so modifier keys never stick.",
    lineage: [
      "TailscaleConnect",
      "WatchdogFlow",
      "LeaseAcquire",
      "SendInputFrame",
      "WatchdogTick",
      "AckMonitor",
      "SafeRelease",
      "TerminalEnd",
      "e-start",
      "e-to-watch",
      "e-w1",
      "e-w2",
      "e-w-loop",
      "e-w3",
      "e-w4",
      "e-watch-end",
    ],
  },
];

const PAIR_LINEAGE = FLOW_CONTAINERS[0].lineage;
const WATCH_LINEAGE = FLOW_CONTAINERS[1].lineage;
const ALL_LINEAGE = Array.from(new Set([...PAIR_LINEAGE, ...WATCH_LINEAGE]));

const STATE_NODES = [
  // Top Entry State
  {
    id: "TailscaleConnect",
    flow: "Entry State",
    x: 450,
    y: 78,
    w: 380,
    h: 82,
    accent: "#a78bfa",
    border: "#8b5cf6",
    cardBg: "#181238",
    metaText: "#ddd6fe",
    title: "TailscaleConnect",
    sub: "Private HTTPS -> 127.0.0.1:8765",
    description:
      "Every mobile PWA request enters over WireGuard-backed Tailscale Serve private HTTPS into loopback FastAPI (proxy_headers=False) after clearing strict Origin/Host allowlists.",
    lineage: ALL_LINEAGE,
  },

  // FLOW 01 — Owner.ps1 Pairing & 1s Revocation (5 aligned states, cx = 334, w = 360)
  {
    id: "CodeMint",
    flow: "Flow 01 · State 1",
    x: 154,
    y: 358,
    w: 360,
    h: 82,
    accent: "#f59e0b",
    border: "#f59e0b",
    cardBg: "#241908",
    metaText: "#fde68a",
    title: "Owner.ps1 code",
    sub: "8-Digit One-Use · 300s TTL",
    description:
      "Mints an atomic, one-use 8-digit pairing code stored strictly as a SHA-256 digest in SQLite with a 5-minute (300s) expiration window using Windows ACL-protected secrets.",
    lineage: PAIR_LINEAGE,
  },
  {
    id: "PairingReq",
    flow: "Flow 01 · State 2",
    x: 154,
    y: 534,
    w: 360,
    h: 82,
    accent: "#fb7185",
    border: "#f43f5e",
    cardBg: "#280f1a",
    metaText: "#fecdd3",
    title: "POST /api/pairing/request",
    sub: "SHA-256 Digest · Pending Queue",
    description:
      "Android Chrome submits the 8-digit code; the companion verifies the SHA-256 digest and TTL without granting access until physical Windows approval occurs.",
    lineage: PAIR_LINEAGE,
  },
  {
    id: "OwnerApprove",
    flow: "Flow 01 · State 3",
    x: 154,
    y: 710,
    w: 360,
    h: 82,
    accent: "#f59e0b",
    border: "#f59e0b",
    cardBg: "#241908",
    metaText: "#fde68a",
    title: "Owner.ps1 approve",
    sub: "Physical PC Terminal Gate",
    description:
      "Requires explicit Owner.ps1 approve <REQUEST_ID> on the Windows terminal; paired phone sessions can never self-enroll or approve peer devices.",
    lineage: PAIR_LINEAGE,
  },
  {
    id: "CookieSession",
    flow: "Flow 01 · State 4",
    x: 154,
    y: 886,
    w: 360,
    h: 82,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "30-Day Session Cookie",
    sub: "HttpOnly · SameSite=Strict · CSRF",
    description:
      "Issues a 30-day SHA-256 hashed HttpOnly SameSite=Strict cookie paired with a per-session CSRF token checked via secrets.compare_digest.",
    lineage: PAIR_LINEAGE,
  },
  {
    id: "LiveRevoke",
    flow: "Flow 01 · State 5",
    x: 154,
    y: 1062,
    w: 360,
    h: 82,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Owner.ps1 revoke",
    sub: "1s WS Drop · Close 4401 / 4403",
    description:
      "Invalidates HTTP access immediately and closes active /api/events WebSockets on the next 1-second check with close codes 4401/4403 to wipe client state.",
    lineage: PAIR_LINEAGE,
  },

  // FLOW 02 — Input Lease & Watchdog Safety (5 aligned states, cx = 854, w = 332; right lane reserved for loop)
  {
    id: "LeaseAcquire",
    flow: "Flow 02 · State 1",
    x: 688,
    y: 358,
    w: 332,
    h: 82,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "control.acquire",
    sub: "Connection-Scoped Desktop Lease",
    description:
      "Binds mouse and keyboard authority strictly to the active authenticated WebSocket connection so concurrent tabs cannot fight over desktop focus.",
    lineage: WATCH_LINEAGE,
  },
  {
    id: "SendInputFrame",
    flow: "Flow 02 · State 2",
    x: 688,
    y: 534,
    w: 332,
    h: 82,
    accent: "#38bdf8",
    border: "#0ea5e9",
    cardBg: "#0a2238",
    metaText: "#bae6fd",
    title: "Win32 SendInput",
    sub: "VkKeyScanExW · 4KB WS Cap",
    description:
      "Dispatches layout-aware keystrokes and pointer moves through user32.dll SendInput while enforcing ws_max_size=4096 bytes per frame.",
    lineage: WATCH_LINEAGE,
  },
  {
    id: "WatchdogTick",
    flow: "Flow 02 · State 3",
    x: 688,
    y: 710,
    w: 332,
    h: 82,
    accent: "#fb7185",
    border: "#f43f5e",
    cardBg: "#280f1a",
    metaText: "#fecdd3",
    title: "250ms Lease Watchdog",
    sub: "Heartbeat & document.hidden",
    description:
      "Monitors active desktop lease heartbeats every 250ms and releases immediately if mobile Chrome backgrounds or loses Tailscale connectivity.",
    lineage: WATCH_LINEAGE,
  },
  {
    id: "AckMonitor",
    flow: "Flow 02 · State 4",
    x: 688,
    y: 886,
    w: 332,
    h: 82,
    accent: "#f59e0b",
    border: "#f59e0b",
    cardBg: "#241908",
    metaText: "#fde68a",
    title: "8s input_ack Guard",
    sub: "Monotonic Seq · control.stop",
    description:
      "Tracks monotonic typing sequence acknowledgments and halts buffered input with control.stop if input_ack stalls past 8 seconds or 4KB backpressure.",
    lineage: WATCH_LINEAGE,
  },
  {
    id: "SafeRelease",
    flow: "Flow 02 · State 5",
    x: 688,
    y: 1062,
    w: 332,
    h: 82,
    accent: "#10b981",
    border: "#10b981",
    cardBg: "#0a2520",
    metaText: "#a7f3d0",
    title: "Zero-Drift Release",
    sub: "All Modifiers & Keys Cleared",
    description:
      "Releases all virtual Shift/Ctrl/Alt/Win modifiers and mouse buttons cleanly on control.release, watchdog expiry, or live revocation.",
    lineage: WATCH_LINEAGE,
  },
];

const EDGES = [
  // Start [*] -> TailscaleConnect
  {
    id: "e-start",
    d: "M 640 42 L 640 76",
    accent: "#a78bfa",
    arrowDir: "down",
    arrowX: 640,
    arrowY: 74,
  },

  // TailscaleConnect -> PairingFlow & WatchdogFlow (114px split gutter)
  {
    id: "e-to-pair",
    d: "M 540 160 C 540 216, 334 216, 334 272",
    accent: "#f59e0b",
    arrowDir: "down",
    arrowX: 334,
    arrowY: 269,
    label: "Pairing & Session Lifecycle",
    pillX: 334,
    pillY: 216,
    pillW: 232,
    description:
      "Routes new device enrollment and live session revocation through Flow 01 using physical Windows Owner.ps1 terminal authorization.",
  },
  {
    id: "e-to-watch",
    d: "M 740 160 C 740 216, 946 216, 946 272",
    accent: "#38bdf8",
    arrowDir: "down",
    arrowX: 946,
    arrowY: 269,
    label: "Authenticated WS /api/events",
    pillX: 946,
    pillY: 216,
    pillW: 244,
    description:
      "Routes authenticated touchpad and keyboard frames through Flow 02 under connection-scoped leases, 250ms watchdogs, and 8s input_ack checks.",
  },

  // FLOW 01 Internal Transitions (cx = 334, 94px gaps between every card)
  {
    id: "e-p1",
    d: "M 334 440 L 334 532",
    accent: "#fb7185",
    arrowDir: "down",
    arrowX: 334,
    arrowY: 529,
    label: "Submit 8-Digit Code",
    pillX: 334,
    pillY: 484,
    pillW: 196,
  },
  {
    id: "e-p2",
    d: "M 334 616 L 334 708",
    accent: "#f59e0b",
    arrowDir: "down",
    arrowX: 334,
    arrowY: 705,
    label: "Verify SHA-256 + 300s TTL",
    pillX: 334,
    pillY: 660,
    pillW: 234,
  },
  {
    id: "e-p3",
    d: "M 334 792 L 334 884",
    accent: "#38bdf8",
    arrowDir: "down",
    arrowX: 334,
    arrowY: 881,
    label: "Issue Cookie & CSRF",
    pillX: 334,
    pillY: 836,
    pillW: 196,
  },
  {
    id: "e-p4",
    d: "M 334 968 L 334 1060",
    accent: "#10b981",
    arrowDir: "down",
    arrowX: 334,
    arrowY: 1057,
    label: "Revoke -> Wipe Client",
    pillX: 334,
    pillY: 1012,
    pillW: 210,
  },

  // FLOW 02 Internal Transitions (cx = 854, 94px gaps between every card)
  {
    id: "e-w1",
    d: "M 854 440 L 854 532",
    accent: "#38bdf8",
    arrowDir: "down",
    arrowX: 854,
    arrowY: 529,
    label: "Verify Cookie + CSRF",
    pillX: 854,
    pillY: 484,
    pillW: 204,
  },
  {
    id: "e-w2",
    d: "M 854 616 L 854 708",
    accent: "#fb7185",
    arrowDir: "down",
    arrowX: 854,
    arrowY: 705,
    label: "Reset 250ms Watchdog",
    pillX: 854,
    pillY: 660,
    pillW: 214,
  },
  {
    id: "e-w3",
    d: "M 854 792 L 854 884",
    accent: "#f59e0b",
    arrowDir: "down",
    arrowX: 854,
    arrowY: 881,
    label: "Confirm Seq input_ack",
    pillX: 854,
    pillY: 836,
    pillW: 214,
  },
  // Dedicated Right-Side Recovery Loop (AckMonitor -> SendInputFrame)
  {
    id: "e-w-loop",
    d: "M 1020 927 L 1126 927 C 1138 927, 1138 917, 1138 905 L 1138 597 C 1138 585, 1138 575, 1126 575 L 1022 575",
    accent: "#f59e0b",
    dashed: true,
    arrowDir: "left",
    arrowX: 1024,
    arrowY: 575,
    label: "250ms / 8s Recovery",
    pillX: 1128,
    pillY: 751,
    pillW: 178,
    description:
      "When 250ms watchdog silence or an 8-second input_ack stall occurs, held keys release immediately and control.stop halts queued input before clean re-acquire.",
  },
  {
    id: "e-w4",
    d: "M 854 968 L 854 1060",
    accent: "#10b981",
    arrowDir: "down",
    arrowX: 854,
    arrowY: 1057,
    label: "Release on Idle / Hide",
    pillX: 854,
    pillY: 1012,
    pillW: 208,
  },

  // Bottom Convergence -> Fail-Closed Host State [*]
  {
    id: "e-pair-end",
    d: "M 334 1182 C 334 1268, 456 1268, 518 1268",
    accent: "#10b981",
    arrowDir: "right",
    arrowX: 515,
    arrowY: 1268,
  },
  {
    id: "e-watch-end",
    d: "M 854 1182 C 854 1268, 824 1268, 762 1268",
    accent: "#10b981",
    arrowDir: "left",
    arrowX: 765,
    arrowY: 1268,
  },
];

export default function PairingRevocationFlowDiagram({ copySource }) {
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
      title="Owner.ps1 Pairing/Revocation & 250ms Watchdog State Flow"
      subtitle="Interactive State Flow"
      viewBoxWidth={1280}
      viewBoxHeight={1408}
      minHeight={920}
      maxHeight={1220}
      copySource={copySource}
      copyLabel="Mermaid"
      overlay={tooltipOverlay}
      onBackgroundClick={handleBackgroundClick}
      caption="Left: Physical Owner.ps1 terminal pairing (8-digit SHA-256, 300s TTL), 30-day HttpOnly cookies, and 1-second live WebSocket revocation (4401/4403). Right: Connection-scoped desktop leases, 250ms Win32 SendInput watchdog, and 8s input_ack control.stop recovery."
    >
      {/* Omit JSX `viewBox` so VectorDiagramCanvas owns 60fps pan/zoom imperatively */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Interactive Dual State Flow diagram showing Owner.ps1 8-digit pairing with 1-second live revocation alongside 250ms Win32 SendInput watchdog and 8-second input_ack recovery"
        style={{
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <defs>
          <filter id="pcc-pr-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {FLOW_CONTAINERS.map((flow) => (
            <clipPath key={`clip-${flow.id}`} id={`pcc-pr-header-clip-${flow.id}`}>
              <rect x={flow.x} y={flow.y} width={flow.w} height={48} rx="14" ry="14" />
              <rect x={flow.x} y={flow.y + 18} width={flow.w} height={30} />
            </clipPath>
          ))}
        </defs>

        {/* START ORB [*] */}
        <g
          className={
            selection && !isHighlighted("TailscaleConnect") ? "pm-node pm-node--dimmed" : "pm-node"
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
          <circle cx={640} cy={30} r="8" fill="#a78bfa" filter="url(#pcc-pr-soft-glow)" />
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
                  filter="url(#pcc-pr-soft-glow)"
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
                clipPath={`url(#pcc-pr-header-clip-${flow.id})`}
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
                        badge: edge.dashed ? "Watchdog Recovery" : "State Dispatch",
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
                  filter="url(#pcc-pr-soft-glow)"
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
                  filter="url(#pcc-pr-soft-glow)"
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
                rx="1.25"
                ry="1.25"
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

        {/* 4. TERMINAL END CAPSULE [*] (Fail-Closed Host State) */}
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
              title: "Fail-Closed Host State",
              description:
                "Both Owner.ps1 physical pairing/revocation and 250ms/8s Win32 watchdog recovery converge cleanly with zero orphaned sessions, zero stuck keys, and strict loopback isolation.",
              hint: "Click anywhere on the canvas to reset selection",
            })
          }
          onMouseLeave={() => setHovered(null)}
        >
          <rect
            x={520}
            y={1246}
            width={240}
            height={44}
            rx="22"
            ry="22"
            fill="#07241e"
            stroke="#10b981"
            strokeWidth="1.8"
            filter="url(#pcc-pr-soft-glow)"
          />
          {/* Double-ring UML terminal state bullseye */}
          <circle cx={546} cy={1268} r="8.5" fill="none" stroke="#10b981" strokeWidth="1.8" />
          <circle cx={546} cy={1268} r="4.4" fill="#10b981" className="pm-dot-pulse" />
          <text
            x={652}
            y={1273}
            textAnchor="middle"
            fill="#ecfdf5"
            fontSize="14"
            fontWeight="700"
          >
            Fail-Closed Host State
          </text>
        </g>
      </svg>
    </VectorDiagramCanvas>
  );
}
