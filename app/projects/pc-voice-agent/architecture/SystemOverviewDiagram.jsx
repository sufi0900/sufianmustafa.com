"use client";

import React, { useState, useCallback } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

/**
 * Faithful 5-Layer Flowchart TB geometry (1180 x 940 natural proportions)
 * Preserves the exact original hierarchy, centered-card rhythm, and direct
 * top-to-bottom flow while upgrading to native vector typography, strategic
 * per-layer color identity, live animated signal paths, hover tooltips,
 * and interactive layer/module lineage spotlighting.
 */
const LAYERS = [
  {
    id: "L1",
    tag: "L1",
    title: "Desktop Shell & React Workspace (Electron 41)",
    accent: "#10b981",
    bg: "rgba(7, 36, 30, 0.36)",
    cardBg: "#09211f",
    border: "#10b981",
    text: "#a7f3d0",
    x: 160,
    y: 26,
    w: 860,
    h: 132,
    description:
      "Electron 41 desktop shell and React workspace uniting Text Chat, Recorded Voice Notes, and Live Voice Calls. Context-isolated with zero direct OS access.",
    modules: [
      {
        id: "UI1",
        x: 183,
        y: 68,
        w: 258,
        h: 72,
        title: "3-Input Composer",
        sub: "Text · Voice Note · Live Call",
        description:
          "Unifies Text Chat, Recorded Voice Notes, and Live Voice Calls into one reasoning core and one 4-tier memory graph.",
        lineage: ["L1", "L2", "UI1", "CORE1", "bus-l1-l2"],
      },
      {
        id: "UI2",
        x: 461,
        y: 68,
        w: 258,
        h: 72,
        title: "Live Action Streams",
        sub: "Collapsible Steps & Receipts",
        description:
          "Renders collapsible real-time tool steps, deterministic receipts, and rich tables while local TTS speaks concise summaries.",
        lineage: ["L1", "L2", "UI2", "CORE4", "bus-l1-l2"],
      },
      {
        id: "UI3",
        x: 739,
        y: 68,
        w: 258,
        h: 72,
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
    tag: "L2",
    title: "Node.js Conversation & Memory Core (82 Modules · 36.2K LOC)",
    accent: "#a78bfa",
    bg: "rgba(29, 20, 61, 0.38)",
    cardBg: "#171136",
    border: "#8b5cf6",
    text: "#ddd6fe",
    x: 44,
    y: 222,
    w: 1092,
    h: 136,
    description:
      "Framework-free 82-module Node.js core coordinating deterministic intent routing, dynamic 2–5 tool shortlisting, 4-tier memory, crash-safe research, and receipt grounding.",
    modules: [
      {
        id: "CORE1",
        x: 67,
        y: 266,
        w: 248,
        h: 74,
        title: "Universal Intent Router",
        sub: "temp: 0 · conf ≥ 0.65",
        description:
          "universal-intent-classifier.cjs maps English/Hinglish/Urdu phrasing into structured JSON, validates live [B#]/[N#]/[W#] targets, and bypasses OS tools on conceptual or negative turns.",
        lineage: ["L1", "L2", "L3A", "UI1", "CORE1", "LLM1", "bus-l1-l2", "bus-gpu"],
      },
      {
        id: "CORE2",
        x: 333,
        y: 266,
        w: 248,
        h: 74,
        title: "4-Tier Cognitive Memory",
        sub: "Turn · Work · Skills · Archive",
        description:
          "Custom 4-tier memory packs pronoun/focus resolution, persistent work notes, reusable procedural skills, and ranked archives inside a strict 4,096-token budget.",
        lineage: ["L1", "L2", "L3A", "UI1", "CORE2", "LLM1", "bus-l1-l2", "bus-gpu"],
      },
      {
        id: "CORE3",
        x: 599,
        y: 266,
        w: 248,
        h: 74,
        title: "Research & Scheduler",
        sub: "20-Page Resume · Durable Jobs",
        description:
          "Credit-protected Smart Search Gate, multi-wave 20-page research with atomic manifest.json checkpoints, claim-by-claim auditing, and occurrence-tracked jobs.",
        lineage: ["L1", "L2", "L3B", "UI3", "CORE3", "PY2", "bus-l1-l2", "bus-http"],
      },
      {
        id: "CORE4",
        x: 865,
        y: 266,
        w: 248,
        h: 74,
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
    tag: "L3A",
    title: "Local Inference (Ollama)",
    accent: "#f59e0b",
    bg: "rgba(38, 27, 7, 0.38)",
    cardBg: "#1f1707",
    border: "#f59e0b",
    text: "#fde68a",
    x: 44,
    y: 432,
    w: 304,
    h: 224,
    description:
      "Serialized local GPU queue preventing VRAM contention between 9B LLM turns, Whisper STT decoding, and background jobs on consumer 8 GB GPUs.",
    modules: [
      {
        id: "LLM1",
        x: 66,
        y: 476,
        w: 260,
        h: 72,
        title: "qwen3.5:9b-q4_K_M",
        sub: "4K Context · Keep-Alive 2h",
        description:
          "Quantized 9B model kept warm in VRAM for 2 hours (OLLAMA_KEEP_ALIVE=2h) to eliminate 20s+ prefill stalls and sustain 3–5s warm turns.",
        lineage: ["L2", "L3A", "CORE1", "CORE2", "LLM1", "bus-gpu"],
      },
      {
        id: "LLM2",
        x: 66,
        y: 564,
        w: 260,
        h: 72,
        title: "Optional Cloud Switcher",
        sub: "OFF by Default",
        description:
          "Optional provider failover when local-only mode is explicitly toggled off by the user; remains disabled by default.",
        lineage: ["L2", "L3A", "CORE1", "LLM2", "bus-gpu"],
      },
    ],
  },
  {
    id: "L3B",
    tag: "L3B",
    title: "Python FastAPI Execution Service (127.0.0.1:8776 · 14.1K LOC)",
    accent: "#38bdf8",
    bg: "rgba(7, 32, 51, 0.4)",
    cardBg: "#081e32",
    border: "#0ea5e9",
    text: "#bae6fd",
    x: 378,
    y: 432,
    w: 758,
    h: 224,
    description:
      "Loopback-only FastAPI + Uvicorn service authenticated with per-session constant-time x-agent-token verification for speech, Playwright pools, and Windows 11 OS control.",
    modules: [
      {
        id: "PY1",
        x: 400,
        y: 500,
        w: 228,
        h: 112,
        title: "Audio & Speech",
        sub: "Silero VAD · Whisper",
        sub2: "Local Neural TTS",
        description:
          "Close-mic whisper-formant VAD, deterministic temp-0 full-recording Whisper STT decode, and half-duplex local neural TTS.",
        lineage: ["L1", "L2", "L3B", "UI1", "CORE4", "PY1", "bus-l1-l2", "bus-http"],
      },
      {
        id: "PY2",
        x: 644,
        y: 500,
        w: 228,
        h: 112,
        title: "Browser Pools",
        sub: "Isolated Playwright",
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
        x: 888,
        y: 500,
        w: 228,
        h: 112,
        title: "Windows 11 OS",
        sub: "pywinauto UIA",
        sub2: "Atomic File I/O",
        description:
          "Native Windows 11 window enumeration, targeted screenshots, and crash-safe atomic workspace writes under adapter capability contracts.",
        lineage: ["L2", "L3B", "L4", "CORE4", "PY3", "OS2", "bus-http", "bus-uia"],
      },
    ],
  },
  {
    id: "L4",
    tag: "L4",
    title: "Windows 11 Desktop & Multi-Profile Browsers",
    accent: "#fb7185",
    bg: "rgba(43, 13, 25, 0.38)",
    cardBg: "#220c16",
    border: "#f43f5e",
    text: "#fecdd3",
    x: 446,
    y: 726,
    w: 690,
    h: 134,
    description:
      "Live Windows 11 desktop environment and multi-profile browser fleet indexed deterministically as [B#], [W#], and [N#] targets.",
    modules: [
      {
        id: "OS1",
        x: 467,
        y: 770,
        w: 314,
        h: 72,
        title: "Chrome · Edge · Brave MV3 [B#]",
        sub: "Multi-Profile Tabs · Unsaved-Form Guard",
        description:
          "Manifest V3 extension indexing live Chrome, Edge, and Brave profile tabs ([B#]) with unsaved-form protection before navigation or close.",
        lineage: ["L2", "L3B", "L4", "CORE4", "PY2", "OS1", "bus-http", "bus-mv3"],
      },
      {
        id: "OS2",
        x: 801,
        y: 770,
        w: 314,
        h: 72,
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
    d: "M 590 158 L 590 222",
    label: "Context-Isolated Preload IPC",
    pillX: 590,
    pillY: 190,
    pillW: 232,
    accent: "#10b981",
    endX: 590,
    endY: 217,
    layers: ["L1", "L2"],
    description:
      "Electron preload bridge enforces strict context isolation—exposing only typed IPC channels between the React workspace and the Node core.",
  },
  {
    id: "bus-gpu",
    d: "M 191 340 L 191 432",
    label: "Serialized GPU Queue",
    pillX: 191,
    pillY: 395,
    pillW: 184,
    accent: "#f59e0b",
    endX: 191,
    endY: 427,
    layers: ["L2", "L3A"],
    description:
      "Strict request serialization prevents VRAM contention between local Qwen 3.5 9B inference, Whisper decoding, and background jobs.",
  },
  {
    id: "bus-http",
    d: "M 989 340 C 989 384, 890 388, 890 432",
    label: "Loopback HTTP + x-agent-token",
    pillX: 940,
    pillY: 395,
    pillW: 244,
    accent: "#38bdf8",
    endX: 890,
    endY: 427,
    layers: ["L2", "L3B"],
    description:
      "Localhost-only HTTP/streaming bridge on 127.0.0.1:8776 authenticated on every call via constant-time comparison against x-agent-token.",
  },
  {
    id: "bus-mv3",
    d: "M 758 612 C 758 672, 624 672, 624 770",
    label: null,
    accent: "#fb7185",
    endX: 624,
    endY: 765,
    layers: ["L3B", "L4"],
    description:
      "Routes browser tasks to per-chat isolated Playwright pools and queries live multi-profile Chrome, Edge, and Brave tabs via MV3.",
  },
  {
    id: "bus-uia",
    d: "M 1002 612 C 1002 672, 958 672, 958 770",
    label: null,
    accent: "#fb7185",
    endX: 958,
    endY: 765,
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
      viewBoxHeight={940}
      minHeight={680}
      maxHeight={840}
      copySource={copySource}
      copyLabel="Mermaid"
      overlay={tooltipOverlay}
      onBackgroundClick={handleBackgroundClick}
      caption="Strict loopback isolation separates the Electron UI, Node reasoning core, Ollama GPU queue, Python FastAPI execution service, and multi-profile Chrome/Edge/Brave MV3 bridge. Click any layer or module to trace live paths."
    >
      {/* Intentionally omit JSX `viewBox` prop so VectorDiagramCanvas owns pan/zoom imperatively */}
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
        </defs>

        {/* 1. LAYER CONTAINERS (Rendered first so connectors & module cards sit cleanly above) */}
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
                  badge: `${layer.tag} · Architecture Tier`,
                  accent: layer.accent,
                  title: layer.title,
                  description: layer.description,
                  hint: isLayerSelected
                    ? "Click again to show all 5 layers"
                    : "Click to highlight this layer & its connected channels",
                })
              }
              onMouseLeave={() => setHovered(null)}
            >
              {!layerDimmed && (
                <rect
                  x={layer.x - 2.5}
                  y={layer.y - 2.5}
                  width={layer.w + 5}
                  height={layer.h + 5}
                  rx="16"
                  fill="none"
                  stroke={layer.accent}
                  strokeWidth={isLayerBoosted ? 3 : 1.6}
                  strokeOpacity={isLayerBoosted ? 0.65 : 0.25}
                  filter="url(#so-soft-glow)"
                  className={isLayerBoosted ? "pm-transition" : "pm-node-breathe"}
                />
              )}

              <rect
                x={layer.x}
                y={layer.y}
                width={layer.w}
                height={layer.h}
                rx="14"
                fill={layer.bg}
                stroke={layer.border}
                strokeWidth={isLayerBoosted ? 2.2 : 1.4}
                strokeOpacity={isLayerBoosted ? 0.95 : 0.52}
                className="pm-transition"
              />

              <text
                x={layer.x + layer.w / 2}
                y={layer.y + 26}
                textAnchor="middle"
                fill={isLayerBoosted ? "#ffffff" : layer.text}
                fontSize="14.5"
                fontWeight="700"
                letterSpacing="-0.01em"
              >
                {layer.title}
              </text>
            </g>
          );
        })}

        {/* 2. ANIMATED FLOW ARROWS & PROTOCOL PILLS */}
        {BUSES.map((bus) => {
          const lit = isBusHighlighted(bus);
          const boosted = isBusBoosted(bus);
          const dimmed = Boolean(selection) && !lit;

          return (
            <g
              key={bus.id}
              data-node-interactive={bus.label ? "true" : undefined}
              className={`pm-node ${dimmed ? "pm-node--dimmed" : ""}`}
              onMouseEnter={() =>
                setHovered({
                  id: bus.id,
                  badge: "Inter-Layer Channel",
                  accent: bus.accent,
                  title: bus.label || "Direct Execution Path",
                  description: bus.description,
                  hint: "Click any module to trace this path end-to-end",
                })
              }
              onMouseLeave={() => setHovered(null)}
            >
              {!dimmed && (
                <path
                  d={bus.d}
                  fill="none"
                  stroke={bus.accent}
                  strokeWidth={boosted ? 6.5 : 4.5}
                  strokeOpacity={boosted ? 0.38 : 0.18}
                  filter="url(#so-soft-glow)"
                  className="pm-curve"
                />
              )}

              <path
                d={bus.d}
                fill="none"
                stroke={bus.accent}
                strokeWidth={boosted ? 3.4 : 2.5}
                strokeOpacity={dimmed ? 0.16 : boosted ? 1 : 0.85}
                className="pm-curve"
              />

              {!dimmed && (
                <path
                  d={bus.d}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth={boosted ? 2.6 : 2.0}
                  strokeOpacity={boosted ? 0.98 : 0.8}
                  strokeDasharray="9 13"
                  strokeLinecap="round"
                  className={boosted ? "pm-flow-line pm-flow-line--turbo" : "pm-flow-line"}
                />
              )}

              <polygon
                points={`${bus.endX - 5.5},${bus.endY - 5} ${bus.endX + 5.5},${bus.endY - 5} ${bus.endX},${bus.endY + 5}`}
                fill={bus.accent}
                opacity={dimmed ? 0.2 : 1}
              />

              {bus.label && (
                <>
                  <rect
                    x={bus.pillX - bus.pillW / 2}
                    y={bus.pillY - 14}
                    width={bus.pillW}
                    height={28}
                    rx="999"
                    fill="#070e20"
                    stroke={bus.accent}
                    strokeWidth={boosted ? 2 : 1.35}
                    strokeOpacity={boosted ? 0.98 : 0.68}
                    className="pm-transition"
                  />
                  <circle
                    cx={bus.pillX - bus.pillW / 2 + 14}
                    cy={bus.pillY}
                    r="3.4"
                    fill={bus.accent}
                    className={!dimmed ? "pm-dot-pulse" : undefined}
                  />
                  <text
                    x={bus.pillX + 6}
                    y={bus.pillY + 4}
                    textAnchor="middle"
                    fill={boosted ? "#ffffff" : "#e2e8f0"}
                    fontSize="12"
                    fontWeight="700"
                  >
                    {bus.label}
                  </text>
                </>
              )}
            </g>
          );
        })}

        {/* 3. CENTERED MODULE CARDS (Rendered on top of arrows for crisp connections) */}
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
            const isTall = mod.h >= 100;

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
                    badge: `${layer.tag} · Component`,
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
                    fill="none"
                    stroke={layer.accent}
                    strokeWidth={isSpotlight ? 3 : isModBoosted ? 2.2 : 1.4}
                    strokeOpacity={isSpotlight ? 0.9 : isModBoosted ? 0.65 : 0.28}
                    filter="url(#so-soft-glow)"
                    className={isModBoosted ? "pm-transition" : "pm-node-breathe"}
                  />
                )}

                <rect
                  x={mod.x}
                  y={mod.y}
                  width={mod.w}
                  height={mod.h}
                  rx="11"
                  fill={isSpotlight ? layer.cardBg : isModBoosted ? "#132140" : "#0b1429"}
                  stroke={layer.border}
                  strokeWidth={isSpotlight ? 2.4 : isModBoosted ? 1.9 : 1.4}
                  strokeOpacity={isSpotlight ? 1 : isModBoosted ? 0.96 : 0.72}
                  className="pm-transition"
                />

                {/* Subtle top-left live pulse dot */}
                <circle
                  cx={mod.x + 15}
                  cy={mod.y + 15}
                  r={isSpotlight ? 4 : 3.2}
                  fill={layer.accent}
                  className={!modDimmed ? "pm-dot-pulse" : "pm-transition"}
                />

                <text
                  x={cx}
                  y={mod.y + (isTall ? 38 : 30)}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="14.5"
                  fontWeight="700"
                  letterSpacing="-0.01em"
                >
                  {mod.title}
                </text>

                <text
                  x={cx}
                  y={mod.y + (isTall ? 66 : 53)}
                  textAnchor="middle"
                  fill={isSpotlight || isModBoosted ? layer.text : "#cbd5e1"}
                  fontSize="12.5"
                  fontWeight="500"
                >
                  {mod.sub}
                </text>

                {mod.sub2 && (
                  <text
                    x={cx}
                    y={mod.y + 88}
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
