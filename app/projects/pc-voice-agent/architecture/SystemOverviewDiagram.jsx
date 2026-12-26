"use client";

import React, { useState, useCallback } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Pixel-perfect 5-Layer Local-First System Overview (viewBox 1180 x 1164).
 * - Dedicated 48px header bands with tier badge + single-line title + right capsule pill
 *   (explicit rx=13 ry=13 so SVG never distorts pills into ovals) and 18px guaranteed air
 *   below every header hairline.
 * - Generous 92px inter-layer gutters with tall 34px true-capsule protocol pills (rx=17 ry=17)
 *   and non-crossing live animated signal buses.
 * - High-visibility live flowing white signal dashes, breathing halos, hover tooltips,
 *   and click-to-trace lineage spotlighting.
 */
const LAYERS = [
  {
    id: "L1",
    badge: "LAYER 01",
    title: "Desktop Shell & React Workspace",
    meta: "Electron 41",
    metaW: 124,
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
    h: 168,
    description:
      "Electron 41 desktop shell and React workspace uniting Text Chat, Recorded Voice Notes, and Live Voice Calls. Context-isolated with zero direct OS access.",
    modules: [
      {
        id: "UI1",
        x: 64,
        y: 90,
        w: 336,
        h: 84,
        title: "3-Input Composer",
        sub: "Text · Voice Note · Live Call",
        description:
          "Unifies Text Chat, Recorded Voice Notes, and Live Voice Calls into one reasoning core and one 4-tier memory graph.",
        lineage: ["L1", "L2", "UI1", "CORE1", "bus-l1-l2"],
      },
      {
        id: "UI2",
        x: 422,
        y: 90,
        w: 336,
        h: 84,
        title: "Live Action Streams",
        sub: "Collapsible Steps & Receipts",
        description:
          "Renders collapsible real-time tool steps, deterministic receipts, and rich tables while local TTS speaks concise 1–2 sentence summaries.",
        lineage: ["L1", "L2", "UI2", "CORE4", "bus-l1-l2"],
      },
      {
        id: "UI3",
        x: 780,
        y: 90,
        w: 336,
        h: 84,
        title: "Inspector Drawer",
        sub: "Scheduled · Outputs · Sources",
        description:
          "Right-side workspace drawer surfacing occurrence-tracked scheduled runs, saved outputs, and audited 20-page research sources.",
        lineage: ["L1", "L2", "UI3", "CORE3", "bus-l1-l2"],
      },
    ],
  },
  {
    id: "L2",
    badge: "LAYER 02",
    title: "Node.js Conversation & Memory Core",
    meta: "82 Modules · 36.2K LOC",
    metaW: 206,
    accent: "#a78bfa",
    bg: "rgba(25, 17, 56, 0.58)",
    headerBg: "rgba(139, 92, 246, 0.12)",
    cardBg: "#181238",
    border: "#8b5cf6",
    text: "#f5f3ff",
    metaText: "#ddd6fe",
    x: 44,
    y: 284,
    w: 1092,
    h: 168,
    description:
      "Framework-free 82-module Node.js core coordinating deterministic intent routing, dynamic 2–5 tool shortlisting, 4-tier memory, crash-safe research, and receipt grounding.",
    modules: [
      {
        id: "CORE1",
        x: 64,
        y: 350,
        w: 248,
        h: 84,
        title: "Universal Intent Router",
        sub: "temp: 0 · conf ≥ 0.65",
        description:
          "universal-intent-classifier.cjs maps English/Hinglish/Urdu phrasing into structured JSON, validates live [B#]/[N#]/[W#] targets, and bypasses OS tools on conceptual or negative turns.",
        lineage: ["L1", "L2", "L3A", "UI1", "CORE1", "LLM1", "bus-l1-l2", "bus-gpu"],
      },
      {
        id: "CORE2",
        x: 332,
        y: 350,
        w: 248,
        h: 84,
        title: "4-Tier Cognitive Memory",
        sub: "Turn · Work · Skills · Archive",
        description:
          "Custom 4-tier memory packs pronoun/focus resolution, persistent work notes, reusable procedural skills, and ranked archives inside a strict 4,096-token budget.",
        lineage: ["L1", "L2", "L3A", "UI1", "CORE2", "LLM1", "bus-l1-l2", "bus-gpu"],
      },
      {
        id: "CORE3",
        x: 600,
        y: 350,
        w: 248,
        h: 84,
        title: "Research & Scheduler",
        sub: "20-Page Resume · Durable Jobs",
        description:
          "Credit-protected Smart Search Gate, multi-wave 20-page research with atomic manifest.json checkpoints, claim-by-claim auditing, and occurrence-tracked jobs.",
        lineage: ["L1", "L2", "L3B", "UI3", "CORE3", "PY2", "bus-l1-l2", "bus-http"],
      },
      {
        id: "CORE4",
        x: 868,
        y: 350,
        w: 248,
        h: 84,
        title: "Zero-Lie Receipt Guard",
        sub: "2–5 Active Tools / Turn",
        description:
          "buildActiveToolsForTurn() narrows exposed tool schemas per turn while unverifiedDesktopClaim() intercepts fabricated confirmations unless backed by real receipts.",
        lineage: [
          "L1",
          "L2",
          "L3B",
          "L4",
          "UI2",
          "CORE4",
          "PY1",
          "PY2",
          "PY3",
          "OS1",
          "OS2",
          "bus-l1-l2",
          "bus-http",
          "bus-mv3",
          "bus-uia",
        ],
      },
    ],
  },
  {
    id: "L3A",
    badge: "LAYER 3A",
    title: "Local Inference",
    meta: "Ollama",
    metaW: 74,
    accent: "#f59e0b",
    bg: "rgba(38, 25, 6, 0.56)",
    headerBg: "rgba(245, 158, 11, 0.12)",
    cardBg: "#241908",
    border: "#f59e0b",
    text: "#fffbeb",
    metaText: "#fde68a",
    x: 44,
    y: 544,
    w: 336,
    h: 256,
    description:
      "Serialized local GPU queue preventing VRAM contention between 9B LLM turns, Whisper STT decoding, and background jobs on consumer 8 GB GPUs.",
    modules: [
      {
        id: "LLM1",
        x: 64,
        y: 610,
        w: 296,
        h: 78,
        title: "qwen3.5:9b-q4_K_M",
        sub: "4K Context · Keep-Alive 2h",
        description:
          "Quantized 9B model kept warm in VRAM for 2 hours (OLLAMA_KEEP_ALIVE=2h) to eliminate 20s+ prefill stalls and sustain 3–5s warm turns.",
        lineage: ["L2", "L3A", "CORE1", "CORE2", "LLM1", "bus-gpu"],
      },
      {
        id: "LLM2",
        x: 64,
        y: 704,
        w: 296,
        h: 78,
        title: "Optional Cloud Switcher",
        sub: "OFF by Default (Local-First)",
        description:
          "Optional provider failover when local-only mode is explicitly toggled off by the user; remains disabled by default.",
        lineage: ["L2", "L3A", "CORE1", "LLM2", "bus-gpu"],
      },
    ],
  },
  {
    id: "L3B",
    badge: "LAYER 3B",
    title: "Python FastAPI Execution Service",
    meta: "127.0.0.1:8776 · 14.1K LOC",
    metaW: 224,
    accent: "#38bdf8",
    bg: "rgba(7, 30, 49, 0.58)",
    headerBg: "rgba(14, 165, 233, 0.12)",
    cardBg: "#0a2238",
    border: "#0ea5e9",
    text: "#f0f9ff",
    metaText: "#bae6fd",
    x: 400,
    y: 544,
    w: 736,
    h: 256,
    description:
      "Loopback-only FastAPI + Uvicorn service authenticated with per-session constant-time x-agent-token verification for speech, Playwright pools, and Windows 11 OS control.",
    modules: [
      {
        id: "PY1",
        x: 420,
        y: 610,
        w: 220,
        h: 172,
        title: "Audio & Speech",
        sub: "Silero VAD · Whisper STT",
        sub2: "Half-Duplex Neural TTS",
        description:
          "Close-mic whisper-formant VAD, deterministic temp-0 full-recording Whisper STT decode, and half-duplex local neural TTS.",
        lineage: ["L1", "L2", "L3B", "UI1", "CORE4", "PY1", "bus-l1-l2", "bus-http"],
      },
      {
        id: "PY2",
        x: 658,
        y: 610,
        w: 220,
        h: 172,
        title: "Browser Pools",
        sub: "Per-Chat Playwright Pools",
        sub2: "CAPTCHA / 2FA Handoff",
        description:
          "Per-chat isolated Playwright browser pools prevent cookie bleed and tab collisions, pausing cleanly on CAPTCHA or 2FA barriers.",
        lineage: [
          "L2",
          "L3B",
          "L4",
          "CORE3",
          "CORE4",
          "PY2",
          "OS1",
          "bus-http",
          "bus-mv3",
        ],
      },
      {
        id: "PY3",
        x: 896,
        y: 610,
        w: 220,
        h: 172,
        title: "Windows 11 OS",
        sub: "pywinauto Win32 UIA",
        sub2: "Crash-Safe Atomic I/O",
        description:
          "Native Windows 11 window enumeration, targeted screenshots, and crash-safe atomic workspace writes under adapter capability contracts.",
        lineage: ["L2", "L3B", "L4", "CORE4", "PY3", "OS2", "bus-http", "bus-uia"],
      },
    ],
  },
  {
    id: "L4",
    badge: "LAYER 04",
    title: "Windows 11 Desktop & Multi-Profile Browsers",
    meta: "Indexed Targets",
    metaW: 142,
    accent: "#fb7185",
    bg: "rgba(42, 12, 24, 0.56)",
    headerBg: "rgba(244, 63, 94, 0.12)",
    cardBg: "#280f1a",
    border: "#f43f5e",
    text: "#fff1f2",
    metaText: "#fecdd3",
    x: 400,
    y: 892,
    w: 736,
    h: 168,
    description:
      "Live Windows 11 desktop environment and multi-profile browser fleet indexed deterministically as [B#], [W#], and [N#] targets.",
    modules: [
      {
        id: "OS1",
        x: 420,
        y: 958,
        w: 338,
        h: 84,
        title: "Chrome · Edge · Brave MV3 [B#]",
        sub: "Multi-Profile Tabs · Unsaved-Form Guard",
        description:
          "Manifest V3 extension indexing live Chrome, Edge, and Brave profile tabs ([B#]) with unsaved-form protection before navigation or close.",
        lineage: ["L2", "L3B", "L4", "CORE4", "PY2", "OS1", "bus-http", "bus-mv3"],
      },
      {
        id: "OS2",
        x: 778,
        y: 958,
        w: 338,
        h: 84,
        title: "Open Windows [W#] & Notes [N#]",
        sub: "Win32 UIA Targets · Atomic Workspace",
        description:
          "Enumerates live Windows 11 desktop apps ([W#]) and structured saved notes ([N#]) for verified inspection and user-approved actions.",
        lineage: ["L2", "L3B", "L4", "CORE4", "PY3", "OS2", "bus-http", "bus-uia"],
      },
    ],
  },
];

const BUSES = [
  {
    id: "bus-l1-l2",
    d: "M 590 192 L 590 282",
    label: "Context-Isolated Preload IPC",
    pillX: 590,
    pillY: 238,
    pillW: 268,
    accent: "#10b981",
    endX: 590,
    endY: 278,
    layers: ["L1", "L2"],
    description:
      "Electron preload bridge enforces strict context isolation—exposing only typed IPC channels between the React workspace and the Node core.",
  },
  {
    id: "bus-gpu",
    d: "M 212 452 L 212 542",
    label: "Serialized GPU Queue",
    pillX: 212,
    pillY: 498,
    pillW: 220,
    accent: "#f59e0b",
    endX: 212,
    endY: 538,
    layers: ["L2", "L3A"],
    description:
      "Strict request serialization prevents VRAM contention between local Qwen 3.5 9B inference, Whisper decoding, and background jobs.",
  },
  {
    id: "bus-http",
    d: "M 768 452 L 768 542",
    label: "Loopback HTTP + x-agent-token",
    pillX: 768,
    pillY: 498,
    pillW: 284,
    accent: "#38bdf8",
    endX: 768,
    endY: 538,
    layers: ["L2", "L3B"],
    description:
      "Localhost-only HTTP/streaming bridge on 127.0.0.1:8776 authenticated on every call via constant-time comparison against x-agent-token.",
  },
  {
    id: "bus-mv3",
    d: "M 768 800 C 768 846, 589 846, 589 890",
    label: "MV3 Tabs [B#]",
    pillX: 656,
    pillY: 846,
    pillW: 168,
    accent: "#fb7185",
    endX: 589,
    endY: 886,
    layers: ["L3B", "L4"],
    description:
      "Routes browser tasks to per-chat isolated Playwright pools and queries live multi-profile Chrome, Edge, and Brave tabs via MV3.",
  },
  {
    id: "bus-uia",
    d: "M 1006 800 C 1006 846, 947 846, 947 890",
    label: "Win32 UIA [W#]/[N#]",
    pillX: 976,
    pillY: 846,
    pillW: 204,
    accent: "#fb7185",
    endX: 947,
    endY: 886,
    layers: ["L3B", "L4"],
    description:
      "Executes native pywinauto window enumeration, targeted screenshots, and crash-safe atomic workspace file writes.",
  },
];

export default function SystemOverviewDiagram({ copySource }) {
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
    if (selection.type === "layer") return bus.layers.includes(selection.layerId);
    if (selection.type === "module") return selection.lineage.includes(bus.id);
    return true;
  };

  const isBusBoosted = (bus) => {
    if (hovered?.id === bus.id) return true;
    if (hovered?.lineage?.includes(bus.id)) return true;
    if (hovered?.layerId && bus.layers.includes(hovered.layerId)) return true;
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
          : "Execution lineage active — click again or press canvas to reset"}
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
      title="System Overview — 5-Layer Local-First Topology"
      subtitle="Interactive Flowchart"
      viewBoxWidth={1180}
      viewBoxHeight={1164}
      minHeight={760}
      maxHeight={980}
      copySource={copySource}
      copyLabel="Mermaid"
      overlay={tooltipOverlay}
      onBackgroundClick={handleBackgroundClick}
      caption="Strict loopback isolation separates the Electron UI, Node reasoning core, Ollama GPU queue, Python FastAPI execution service, and multi-profile Chrome/Edge/Brave MV3 bridge. Click any layer or component to trace live paths."
    >
      {/* Omit JSX `viewBox` so VectorDiagramCanvas owns 60fps pan/zoom imperatively */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Interactive 5-Layer System Overview flowchart of PC Voice Agent v5.13.0"
        style={{
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <defs>
          <filter id="so-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {LAYERS.map((layer) => (
            <clipPath key={`clip-${layer.id}`} id={`so-header-clip-${layer.id}`}>
              <rect x={layer.x} y={layer.y} width={layer.w} height={48} rx="14" ry="14" />
              <rect x={layer.x} y={layer.y + 18} width={layer.w} height={30} />
            </clipPath>
          ))}
        </defs>

        {/* 1. LAYER CONTAINERS WITH DEDICATED 48PX HEADER BANDS */}
        {LAYERS.map((layer) => {
          const layerLit = isLayerHighlighted(layer.id);
          const layerDimmed = Boolean(selection) && !layerLit;
          const isLayerSelected =
            selection?.type === "layer" && selection.layerId === layer.id;
          const isLayerHovered = hovered?.id === layer.id;
          const isLayerBoosted = isLayerSelected || isLayerHovered;

          return (
            <g
              key={`${layer.id}-bg`}
              data-node-interactive="true"
              role="button"
              tabIndex={0}
              aria-label={`${layer.title} — click to isolate layer`}
              className={`pm-node ${layerDimmed ? "pm-node--dimmed" : ""}`}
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
                  layerId: layer.id,
                  badge: `${layer.badge} · Architecture Tier`,
                  accent: layer.accent,
                  title: `${layer.title} (${layer.meta})`,
                  description: layer.description,
                  hint: isLayerSelected
                    ? "Click again to show all 5 layers"
                    : "Click to isolate this tier and its connected channels",
                })
              }
              onMouseLeave={() => setHovered(null)}
            >
              {/* Soft breathing outer aura */}
              {!layerDimmed && (
                <rect
                  x={layer.x - 2.5}
                  y={layer.y - 2.5}
                  width={layer.w + 5}
                  height={layer.h + 5}
                  rx="16"
                  ry="16"
                  fill="none"
                  stroke={layer.accent}
                  strokeWidth={isLayerBoosted ? 3 : 1.5}
                  strokeOpacity={isLayerBoosted ? 0.65 : 0.24}
                  filter="url(#so-soft-glow)"
                  className={isLayerBoosted ? "pm-transition" : "pm-node-breathe"}
                />
              )}

              {/* Container body */}
              <rect
                x={layer.x}
                y={layer.y}
                width={layer.w}
                height={layer.h}
                rx="14"
                ry="14"
                fill={layer.bg}
                stroke={layer.border}
                strokeWidth={isLayerBoosted ? 2.2 : 1.5}
                strokeOpacity={isLayerBoosted ? 0.96 : 0.58}
                className="pm-transition"
              />

              {/* Dedicated 48px Header Band (clipped cleanly to top corners) */}
              <rect
                x={layer.x}
                y={layer.y}
                width={layer.w}
                height={48}
                fill={layer.headerBg}
                clipPath={`url(#so-header-clip-${layer.id})`}
              />

              {/* Crisp Header Divider Hairline */}
              <line
                x1={layer.x + 1}
                y1={layer.y + 48}
                x2={layer.x + layer.w - 1}
                y2={layer.y + 48}
                stroke={layer.border}
                strokeOpacity={isLayerBoosted ? 0.5 : 0.26}
                strokeWidth="1"
              />

              {/* Left Tier Badge Pill */}
              <rect
                x={layer.x + 18}
                y={layer.y + 11}
                width={74}
                height={26}
                rx="7"
                ry="7"
                fill="#070e20"
                stroke={layer.border}
                strokeOpacity="0.62"
                strokeWidth="1"
              />
              <text
                x={layer.x + 55}
                y={layer.y + 27.5}
                textAnchor="middle"
                fill={layer.accent}
                fontSize="10.5"
                fontWeight="800"
                letterSpacing="0.06em"
              >
                {layer.badge}
              </text>

              {/* Single-Line Layer Title (left-aligned, zero wrapping possible) */}
              <text
                x={layer.x + 104}
                y={layer.y + 29}
                textAnchor="start"
                fill={isLayerBoosted ? "#ffffff" : layer.text}
                fontSize="15"
                fontWeight="700"
                letterSpacing="-0.01em"
              >
                {layer.title}
              </text>

              {/* Right-Aligned Spec Meta Pill (exact rx=13 ry=13 true capsule, never an oval!) */}
              <rect
                x={layer.x + layer.w - layer.metaW - 18}
                y={layer.y + 11}
                width={layer.metaW}
                height={26}
                rx="13"
                ry="13"
                fill="rgba(7, 14, 32, 0.88)"
                stroke={layer.border}
                strokeOpacity="0.52"
                strokeWidth="1.2"
              />
              <text
                x={layer.x + layer.w - layer.metaW / 2 - 18}
                y={layer.y + 27.5}
                textAnchor="middle"
                fill={layer.metaText}
                fontSize="11.5"
                fontWeight="600"
                style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}
              >
                {layer.meta}
              </text>
            </g>
          );
        })}

        {/* 1B. BALANCED BOTTOM-LEFT RUNTIME GUARANTEES CARD (Aligned cleanly with L3A & L4) */}
        <g className={selection ? "pm-node pm-node--dimmed" : "pm-node"}>
          <rect
            x={44}
            y={892}
            width={336}
            height={168}
            rx="14"
            ry="14"
            fill="rgba(11, 20, 41, 0.72)"
            stroke="rgba(148, 163, 184, 0.28)"
            strokeWidth="1.3"
            strokeDasharray="6 5"
          />
          <line
            x1={45}
            y1={940}
            x2={379}
            y2={940}
            stroke="rgba(148, 163, 184, 0.16)"
            strokeWidth="1"
          />
          <text
            x={64}
            y={921}
            textAnchor="start"
            fill="#94a3b8"
            fontSize="11.5"
            fontWeight="800"
            letterSpacing="0.08em"
          >
            RUNTIME GUARANTEES
          </text>
          <rect
            x={296}
            y={903}
            width={66}
            height={26}
            rx="13"
            ry="13"
            fill="rgba(15, 23, 42, 0.92)"
            stroke="rgba(148, 163, 184, 0.36)"
            strokeWidth="1.1"
          />
          <text
            x={329}
            y={919.5}
            textAnchor="middle"
            fill="#cbd5e1"
            fontSize="11"
            fontWeight="700"
            style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}
          >
            v5.13.0
          </text>

          <circle cx={68} cy={968} r="4.2" fill="#f59e0b" className="pm-dot-pulse" />
          <text x={82} y={972} fill="#e2e8f0" fontSize="13" fontWeight="600">
            Local-first default · 8 GB VRAM
          </text>

          <circle cx={68} cy={1000} r="4.2" fill="#38bdf8" className="pm-dot-pulse" />
          <text x={82} y={1004} fill="#e2e8f0" fontSize="13" fontWeight="600">
            Loopback-only 127.0.0.1:8776
          </text>

          <circle cx={68} cy={1032} r="4.2" fill="#10b981" className="pm-dot-pulse" />
          <text x={82} y={1036} fill="#cbd5e1" fontSize="12.5" fontWeight="500">
            Click any layer or card to trace flow
          </text>
        </g>

        {/* 2. ANIMATED INTER-LAYER BUSES & TRUE-CAPSULE PROTOCOL PILLS (92px gutters) */}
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
              {/* Luminous ambient halo */}
              {!dimmed && (
                <path
                  d={bus.d}
                  fill="none"
                  stroke={bus.accent}
                  strokeWidth={boosted ? 7.5 : 5.2}
                  strokeOpacity={boosted ? 0.42 : 0.22}
                  filter="url(#so-soft-glow)"
                  className="pm-curve"
                />
              )}

              {/* Primary colored signal bus */}
              <path
                d={bus.d}
                fill="none"
                stroke={bus.accent}
                strokeWidth={boosted ? 3.6 : 2.7}
                strokeOpacity={dimmed ? 0.16 : boosted ? 1 : 0.88}
                className="pm-curve"
              />

              {/* Live flowing white signal dashes */}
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

              {/* Crisp arrowhead terminating cleanly at target tier top border */}
              <polygon
                points={`${bus.endX - 6.5},${bus.endY - 5} ${bus.endX + 6.5},${bus.endY - 5} ${bus.endX},${bus.endY + 5}`}
                fill={bus.accent}
                opacity={dimmed ? 0.2 : 1}
              />

              {/* True-Capsule Protocol Pill (exact rx=17 ry=17 = half height 34, straight top/bottom) */}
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

        {/* 3. CRISP MODULE CARDS (Guaranteed zero text overlap, uniform heights per tier) */}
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
                {/* Breathing luminous card halo */}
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
                    filter="url(#so-soft-glow)"
                    className={isModBoosted ? "pm-transition" : "pm-node-breathe"}
                  />
                )}

                {/* Card surface */}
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

                {/* Top accent bar */}
                <rect
                  x={mod.x + 14}
                  y={mod.y + 1.5}
                  width={mod.w - 28}
                  height={2.5}
                  rx="1.5"
                  ry="1.5"
                  fill={layer.accent}
                  opacity={isModBoosted ? 0.98 : 0.62}
                />

                {/* Top-right live pulse dot (never collides with centered text) */}
                <circle
                  cx={mod.x + mod.w - 14}
                  cy={mod.y + 16}
                  r={isSpotlight ? 3.8 : 3.0}
                  fill={layer.accent}
                  className={!modDimmed ? "pm-dot-pulse" : "pm-transition"}
                />

                {/* Card Title */}
                <text
                  x={cx}
                  y={mod.y + (isTall ? 48 : 36)}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="15"
                  fontWeight="700"
                  letterSpacing="-0.01em"
                >
                  {mod.title}
                </text>

                {/* Optional subtle inner divider on tall L3B cards */}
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

                {/* Card Subtitle Line 1 */}
                <text
                  x={cx}
                  y={mod.y + (isTall ? 104 : 60)}
                  textAnchor="middle"
                  fill={isSpotlight || isModBoosted ? layer.metaText : "#cbd5e1"}
                  fontSize="12.5"
                  fontWeight="500"
                >
                  {mod.sub}
                </text>

                {/* Card Subtitle Line 2 (tall L3B cards) */}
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
