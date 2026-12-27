"use client";

import React, { useState, useCallback } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Diagram #2: Zero-Trust Tailscale Serve HTTPS & 3-Runtime Loopback Bridge Topology
 * Personal PC Control System (v3.20) — viewBox 1180 x 1204
 * - Dedicated 48px header bands with >= 24px guaranteed air below every hairline.
 * - 96px inter-layer gutters with 34px true-capsule protocol pills (rx=17 ry=17).
 * - 120px bottom clearance above the floating 3x3 cross pan/zoom cluster.
 */
const LAYERS = [
  {
    id: "L1",
    badge: "LAYER 01",
    title: "Android Phone & 6-View Static PWA",
    meta: "Next.js 16 · 517 LOC",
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
      "Static-exported Next.js 16 one-handed mobile workspace (17 files, 517 LOC) served from apps/web/out by FastAPI with zero Node.js runtime on Windows.",
    modules: [
      {
        id: "PWA1",
        x: 64,
        y: 96,
        w: 336,
        h: 84,
        title: "Radial Touchpad & Apps",
        sub: "control.acquire · Focus Switch",
        description:
          "Full-screen mobile touchpad acquiring connection-scoped desktop leases alongside an ordinary_window foreground switcher.",
        lineage: ["L1", "L2", "L3B", "PWA1", "GW1", "GW3", "WIN1", "WIN3", "bus-l1-l2", "bus-win"],
      },
      {
        id: "PWA2",
        x: 422,
        y: 96,
        w: 336,
        h: 84,
        title: "Composer & Voice Orb",
        sub: "8s Seq Ack · Scalar Meter",
        description:
          "Layout-aware mobile keyboard composer with 8-second input_ack enforcement and the lavender Website Voice Orb driven by passive scalar levels.",
        lineage: [
          "L1",
          "L2",
          "L3B",
          "L4",
          "PWA2",
          "GW2",
          "GW3",
          "WIN1",
          "EXT1",
          "EXT2",
          "bus-l1-l2",
          "bus-win",
          "bus-ext",
        ],
      },
      {
        id: "PWA3",
        x: 780,
        y: 96,
        w: 336,
        h: 84,
        title: "Files & APK Handoff",
        sub: "20 MiB Up · 256 MiB APK",
        description:
          "Owner-scoped directory explorer with inline text edits, 20 MiB uploads, downloads, and 256 MiB Android .apk transfer handoff.",
        lineage: ["L1", "L2", "L3B", "L4", "PWA3", "GW1", "GW2", "WIN2", "EXT3", "bus-l1-l2", "bus-win", "bus-ext"],
      },
    ],
  },
  {
    id: "L2",
    badge: "LAYER 02",
    title: "Zero-Trust Perimeter & Loopback Gateway",
    meta: "127.0.0.1:8765 · 27 Routes",
    metaW: 214,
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
      "FastAPI daemon hard-bound to 127.0.0.1:8765 (proxy_headers=False) behind Tailscale Serve private HTTPS, enforcing Origin/Host allowlists, CSRF, and 1-second revocation.",
    modules: [
      {
        id: "GW1",
        x: 64,
        y: 368,
        w: 248,
        h: 84,
        title: "Origin & Host Gate",
        sub: "connection.json · No Proxy",
        description:
          "Validates strict Origin and Host allowlists generated in connection.json while rejecting wildcard CORS and forged proxy headers.",
        lineage: ["L1", "L2", "L3B", "PWA1", "PWA3", "GW1", "WIN2", "WIN3", "bus-l1-l2", "bus-win"],
      },
      {
        id: "GW2",
        x: 332,
        y: 368,
        w: 248,
        h: 84,
        title: "SQLite Auth & CSRF",
        sub: "SHA-256 · HttpOnly Cookie",
        description:
          "Verifies 30-day SHA-256 hashed HttpOnly SameSite=Strict cookies and per-session CSRF tokens in constant time via secrets.compare_digest.",
        lineage: ["L1", "L2", "L3A", "L3B", "PWA2", "PWA3", "GW2", "OWN1", "OWN2", "WIN2", "bus-l1-l2", "bus-owner", "bus-win"],
      },
      {
        id: "GW3",
        x: 600,
        y: 368,
        w: 248,
        h: 84,
        title: "Auth WS /api/events",
        sub: "4KB Cap · 1s Revoke",
        description:
          "Connection-scoped control WebSocket enforcing ws_max_size=4096 bytes, 1-second revocation checks (close codes 4401/4403), and visibility release.",
        lineage: ["L1", "L2", "L3A", "L3B", "L4", "PWA1", "PWA2", "GW3", "OWN2", "WIN1", "EXT2", "bus-l1-l2", "bus-owner", "bus-win", "bus-ext"],
      },
      {
        id: "GW4",
        x: 868,
        y: 368,
        w: 248,
        h: 84,
        title: "HTTP 410 Voice Retire",
        sub: "Zero Opus · Zero Mic Boot",
        description:
          "Legacy /api/voice/* endpoints explicitly return HTTP 410 Gone, eliminating Opus codecs and desktop microphone enumeration at daemon startup.",
        lineage: ["L2", "GW4"],
      },
    ],
  },
  {
    id: "L3A",
    badge: "LAYER 3A",
    title: "Physical Owner CLI & ACL",
    meta: "Owner.ps1",
    metaW: 112,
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
      "Terminal-only Windows operator gate backed by Windows ACL-protected secrets so phone sessions can never self-enroll or approve peer devices.",
    modules: [
      {
        id: "OWN1",
        x: 64,
        y: 640,
        w: 296,
        h: 78,
        title: "8-Digit Pairing Codes",
        sub: "SHA-256 · 300s TTL · 1-Use",
        description:
          "Owner.ps1 code mints an atomic, one-use 8-digit pairing code stored as a SHA-256 digest with a strict 5-minute (300s) expiration window.",
        lineage: ["L2", "L3A", "GW2", "OWN1", "bus-owner"],
      },
      {
        id: "OWN2",
        x: 64,
        y: 734,
        w: 296,
        h: 78,
        title: "Approve & Live Revoke",
        sub: "1s WS Drop · 4401 / 4403",
        description:
          "Owner.ps1 approve grants device cookies; Owner.ps1 revoke terminates HTTP immediately and drops active WebSockets within 1 second.",
        lineage: ["L1", "L2", "L3A", "GW2", "GW3", "OWN2", "bus-l1-l2", "bus-owner"],
      },
    ],
  },
  {
    id: "L3B",
    badge: "LAYER 3B",
    title: "Windows Companion Execution Engine",
    meta: "FastAPI · 15 Files · 2,311 LOC",
    metaW: 236,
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
      "Local Python FastAPI + SQLite runtime executing direct Win32 ctypes desktop input, canonical-path owner-scoped file I/O, and static PWA serving.",
    modules: [
      {
        id: "WIN1",
        x: 420,
        y: 640,
        w: 220,
        h: 172,
        title: "Win32 ctypes Input",
        sub: "user32.dll SendInput",
        sub2: "250ms Lease Watchdog",
        description:
          "Injects layout-aware keystrokes via VkKeyScanExW and GetKeyboardLayout under a 250ms lease watchdog so modifiers never stick.",
        lineage: ["L1", "L2", "L3B", "PWA1", "PWA2", "GW3", "WIN1", "bus-l1-l2", "bus-win"],
      },
      {
        id: "WIN2",
        x: 658,
        y: 640,
        w: 220,
        h: 172,
        title: "Owner-Scoped Files",
        sub: "Canonical Path Lock",
        sub2: "20 MiB Up · 256 MiB APK",
        description:
          "Enforces canonical path containment strictly inside ALLOWED_FILE_ROOTS with 262 KB API caps, 20 MiB uploads, and 256 MiB APK handoff.",
        lineage: ["L1", "L2", "L3B", "PWA3", "GW1", "GW2", "WIN2", "bus-l1-l2", "bus-win"],
      },
      {
        id: "WIN3",
        x: 896,
        y: 640,
        w: 220,
        h: 172,
        title: "Window & Static Host",
        sub: "ordinary_window Focus",
        sub2: "Serves apps/web/out",
        description:
          "Enumerates ordinary desktop windows for foreground focus switching and serves the pre-built Next.js static PWA directly from disk.",
        lineage: ["L1", "L2", "L3B", "PWA1", "GW1", "WIN3", "bus-l1-l2", "bus-win"],
      },
    ],
  },
  {
    id: "L4",
    badge: "LAYER 04",
    title: "Chrome Extension MV3 & Website Bridge",
    meta: "v0.3.20 · 8 Files · 474 LOC",
    metaW: 222,
    accent: "#fb7185",
    bg: "rgba(42, 14, 28, 0.56)",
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
      "Per-site opt-in Chrome Manifest V3 bridge (nativeMessaging + activeTab) isolating tab commands, passive voice-level metering, and upload deduplication.",
    modules: [
      {
        id: "EXT1",
        x: 420,
        y: 996,
        w: 220,
        h: 70,
        title: "4-Tuple Target Lock",
        sub: "Profile · Doc · Epoch · Focus",
        description:
          "Validates Chrome profile, document identity, activation epoch, and active input focus before running any website command.",
        lineage: ["L1", "L2", "L3B", "L4", "PWA2", "GW3", "WIN1", "EXT1", "bus-l1-l2", "bus-win", "bus-ext"],
      },
      {
        id: "EXT2",
        x: 658,
        y: 996,
        w: 220,
        h: 70,
        title: "Passive voice-hook.js",
        sub: "Scalar Levels · 0 Recorders",
        description:
          "Passively taps an enabled website's existing mic stream to emit scalar speech levels for the Voice Orb—zero second MediaRecorder.",
        lineage: ["L1", "L2", "L3B", "L4", "PWA2", "GW3", "EXT2", "bus-l1-l2", "bus-win", "bus-ext"],
      },
      {
        id: "EXT3",
        x: 896,
        y: 996,
        w: 220,
        h: 70,
        title: "Attach Bridge & Keys",
        sub: "Menu Dedupe · Up/Dn/Enter",
        description:
          "Deduplicates nested upload menus, arms linked file-picker triggers, and keeps physical Up, Down, Enter, and Escape keys one tap away.",
        lineage: ["L1", "L2", "L3B", "L4", "PWA3", "WIN2", "EXT3", "bus-l1-l2", "bus-win", "bus-ext"],
      },
    ],
  },
];

const BUSES = [
  {
    id: "bus-l1-l2",
    fromLayer: "L1",
    toLayer: "L2",
    d: "M 590 200 L 590 290",
    endX: 590,
    endY: 290,
    pillX: 590,
    pillY: 248,
    pillW: 368,
    label: "Tailscale Serve HTTPS · WireGuard (No Funnel)",
    accent: "#a78bfa",
    description:
      "End-to-end encrypted private tailnet HTTPS termination targeting 127.0.0.1:8765 with strict Origin/Host checks and zero open router ports.",
  },
  {
    id: "bus-owner",
    fromLayer: "L2",
    toLayer: "L3A",
    d: "M 212 472 L 212 562",
    endX: 212,
    endY: 562,
    pillX: 212,
    pillY: 520,
    pillW: 228,
    label: "Owner CLI · Windows ACL",
    accent: "#f59e0b",
    description:
      "Terminal-only Owner.ps1 channel protected by Windows ACL secrets for 8-digit pairing codes, device approval, and 1-second session revocation.",
  },
  {
    id: "bus-win",
    fromLayer: "L2",
    toLayer: "L3B",
    d: "M 768 472 L 768 562",
    endX: 768,
    endY: 562,
    pillX: 768,
    pillY: 520,
    pillW: 268,
    label: "Win32 ctypes · Scoped File I/O",
    accent: "#38bdf8",
    description:
      "Authenticated loopback dispatch to user32.dll SendInput leases, canonical owner-scoped file roots, and ordinary_window foreground switching.",
  },
  {
    id: "bus-ext",
    fromLayer: "L3B",
    toLayer: "L4",
    d: "M 768 832 L 768 922",
    endX: 768,
    endY: 922,
    pillX: 768,
    pillY: 880,
    pillW: 306,
    label: "nativeMessaging · Extension Bridge Key",
    accent: "#fb7185",
    description:
      "Constant-time keyed bridge between the Windows companion and Chrome MV3 v0.3.20 carrying 4-tuple tab commands, attach triggers, and scalar voice levels.",
  },
];

export default function PcControlSystemDiagram({ copySource }) {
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
    return selection.lineage.includes(layerId);
  };

  const isModuleHighlighted = (layerId, modId) => {
    if (!selection) return true;
    if (selection.type === "layer") return selection.layerId === layerId;
    return selection.lineage.includes(modId);
  };

  const isBusHighlighted = (bus) => {
    if (!selection) return true;
    if (selection.type === "layer") {
      return bus.fromLayer === selection.layerId || bus.toLayer === selection.layerId;
    }
    return selection.lineage.includes(bus.id);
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
      title="System Overview — Zero-Trust Tailscale Serve & 3-Runtime Loopback Bridge"
      subtitle="Interactive Vector Topology"
      viewBoxWidth={1180}
      viewBoxHeight={1204}
      minHeight={760}
      maxHeight={980}
      copySource={copySource}
      copyLabel="Mermaid"
      overlay={tooltipOverlay}
      onBackgroundClick={handleBackgroundClick}
      caption="Live signals flow from the 6-view Next.js mobile PWA over private Tailscale Serve HTTPS into the 127.0.0.1:8765 FastAPI loopback gateway, splitting across Owner.ps1 terminal ACL auth, Win32 ctypes / owner-scoped file execution, and the Chrome MV3 v0.3.20 bridge. Click any layer or card to trace lineage."
    >
      {/* Intentionally omit JSX `viewBox` prop so VectorDiagramCanvas owns pan/zoom imperatively */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Zero-trust mobile-to-Windows topology of Personal PC Control System v3.20 across Android 6-view PWA, Tailscale Serve HTTPS, 127.0.0.1:8765 FastAPI gateway, Owner.ps1 CLI, Win32 ctypes engine, and Chrome MV3 extension"
        style={{
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <defs>
          <filter id="pcc-so-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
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
                  filter="url(#pcc-so-soft-glow)"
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

        {/* Bottom-Left Zero-Trust Guarantees Card (aligned with Layer 04) */}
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
            ZERO-TRUST GUARANTEES
          </text>
          <rect
            x={274}
            y={939}
            width={88}
            height={26}
            rx="13"
            ry="13"
            fill="rgba(15, 23, 42, 0.92)"
            stroke="rgba(148, 163, 184, 0.36)"
            strokeWidth="1.1"
          />
          <text
            x={318}
            y={955.5}
            textAnchor="middle"
            fill="#cbd5e1"
            fontSize="10.5"
            fontWeight="700"
            style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}
          >
            v3.20 AUDIT
          </text>

          <circle cx={68} cy={1004} r="4.2" fill="#10b981" className="pm-dot-pulse" />
          <text x={82} y={1008} fill="#e2e8f0" fontSize="13" fontWeight="600">
            Zero open router ports or Funnel
          </text>

          <circle cx={68} cy={1034} r="4.2" fill="#38bdf8" className="pm-dot-pulse" />
          <text x={82} y={1038} fill="#e2e8f0" fontSize="13" fontWeight="600">
            Zero Node.js runtime on Windows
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
                  filter="url(#pcc-so-soft-glow)"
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
                    filter="url(#pcc-so-soft-glow)"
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
