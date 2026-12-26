"use client";

import React, { useState, useCallback } from "react";
import VectorDiagramCanvas from "../../_architecture/VectorDiagramCanvas";

const LAYERS = [
  {
    id: "L1",
    tag: "LAYER 01",
    title: "Desktop Shell & React Workspace (Electron 41)",
    meta: "Context-Isolated UI · Zero Direct OS Access",
    accent: "#10b981",
    bg: "rgba(7, 36, 30, 0.42)",
    cardBg: "#091f1d",
    border: "#10b981",
    text: "#a7f3d0",
    x: 56,
    y: 34,
    w: 1528,
    h: 162,
    description:
      "Electron 41 desktop shell and React workspace uniting Text Chat, Recorded Voice Notes, and Live Voice Calls. Never touches OS or browser primitives directly.",
    modules: [
      {
        id: "UI1",
        x: 84,
        y: 94,
        w: 472,
        h: 82,
        title: "3-Input Unified Composer",
        sub: "Text Chat · Recorded Voice Notes · Live Voice Calls",
        description:
          "All three input modalities feed into one shared conversation core, one 4-tier memory graph, and one interleaved tool stream.",
        lineage: ["L1", "L2", "UI1", "CORE1", "bus-l1-l2"],
      },
      {
        id: "UI2",
        x: 584,
        y: 94,
        w: 472,
        h: 82,
        title: "Live Action Streams",
        sub: "Collapsible Steps · Verified Receipts · Rich Tables",
        description:
          "Streams real-time tool execution steps, deterministic receipts, and structured tables while local TTS speaks concise 1–2 sentence summaries.",
        lineage: ["L1", "L2", "UI2", "CORE4", "bus-l1-l2"],
      },
      {
        id: "UI3",
        x: 1084,
        y: 94,
        w: 472,
        h: 82,
        title: "Right-Side Inspector Drawer",
        sub: "Scheduled Jobs · Saved Outputs · Research Sources",
        description:
          "Persistent inspector surfacing occurrence-tracked scheduled runs, exported workspace files, and audited 20-page research citations.",
        lineage: ["L1", "L2", "UI3", "CORE3", "bus-l1-l2"],
      },
    ],
  },
  {
    id: "L2",
    tag: "LAYER 02",
    title: "Node.js Conversation & Memory Core",
    meta: "82 CommonJS Modules · ~36.2K LOC · 4K Context Budget",
    accent: "#a78bfa",
    bg: "rgba(29, 20, 61, 0.44)",
    cardBg: "#161133",
    border: "#8b5cf6",
    text: "#ddd6fe",
    x: 56,
    y: 280,
    w: 1528,
    h: 170,
    description:
      "Framework-free 82-module Node.js cognitive engine handling intent routing, dynamic 2–5 tool shortlisting, 4-tier memory, crash-safe research, and zero-lie receipt grounding.",
    modules: [
      {
        id: "CORE1",
        x: 84,
        y: 340,
        w: 348,
        h: 90,
        title: "Universal Intent Router",
        sub: "temp: 0 · conf ≥ 0.65 · [B#]/[N#]/[W#]",
        description:
          "universal-intent-classifier.cjs maps natural English/Hinglish/Urdu phrasing into structured JSON, validates live targets, and bypasses OS tools on conceptual or negative turns.",
        lineage: ["L1", "L2", "L3A", "UI1", "CORE1", "LLM1", "bus-l1-l2", "bus-gpu"],
      },
      {
        id: "CORE2",
        x: 458,
        y: 340,
        w: 348,
        h: 90,
        title: "4-Tier Cognitive Memory",
        sub: "Turn Graph · Work · Skills · Archive",
        description:
          "Custom 4-tier memory packs pronoun/focus resolution, persistent work notes, reusable procedural skills, and ranked archives inside a strict 4,096-token budget.",
        lineage: ["L1", "L2", "L3A", "UI1", "CORE2", "LLM1", "bus-l1-l2", "bus-gpu"],
      },
      {
        id: "CORE3",
        x: 832,
        y: 340,
        w: 348,
        h: 90,
        title: "Research & Scheduler",
        sub: "20-Page Crash Resume · Durable Jobs",
        description:
          "Credit-protected Smart Search Gate, multi-wave 20-page research with atomic manifest.json checkpoints, claim-by-claim auditing, and occurrence-tracked jobs.",
        lineage: ["L1", "L2", "L3B", "UI3", "CORE3", "PY2", "bus-l1-l2", "bus-http"],
      },
      {
        id: "CORE4",
        x: 1206,
        y: 340,
        w: 348,
        h: 90,
        title: "Zero-Lie Receipt Guard",
        sub: "2–5 Active Tools / Turn · Verifier",
        description:
          "buildActiveToolsForTurn() narrows tool schemas per turn while unverifiedDesktopClaim() blocks fabricated confirmations unless backed by real execution receipts.",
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
    tag: "LAYER 03A",
    title: "Local Inference (Ollama)",
    meta: "8 GB VRAM · 3–5s Warm",
    accent: "#f59e0b",
    bg: "rgba(38, 27, 7, 0.44)",
    cardBg: "#1e1607",
    border: "#f59e0b",
    text: "#fde68a",
    x: 56,
    y: 552,
    w: 456,
    h: 226,
    description:
      "Serialized local GPU inference queue preventing VRAM contention between 9B LLM turns, Whisper STT decoding, and background jobs on consumer 8 GB GPUs.",
    modules: [
      {
        id: "LLM1",
        x: 82,
        y: 610,
        w: 404,
        h: 68,
        title: "qwen3.5:9b-q4_K_M",
        sub: "4K Context · OLLAMA_KEEP_ALIVE=2h",
        description:
          "Quantized 9B model kept warm in VRAM for 2 hours to eliminate 20s+ prefill stalls and sustain 3–5 second warm desktop turns.",
        lineage: ["L2", "L3A", "CORE1", "CORE2", "LLM1", "bus-gpu"],
      },
      {
        id: "LLM2",
        x: 82,
        y: 692,
        w: 404,
        h: 68,
        title: "Optional Cloud Switcher",
        sub: "OFF by Default · Local-First Strict",
        description:
          "Optional provider failover when local-only mode is explicitly toggled off by the user; remains completely disabled by default.",
        lineage: ["L2", "L3A", "CORE1", "LLM2", "bus-gpu"],
      },
    ],
  },
  {
    id: "L3B",
    tag: "LAYER 03B",
    title: "Python FastAPI Execution Service",
    meta: "127.0.0.1:8776 · ~14.1K LOC · Timing-Safe Auth",
    accent: "#38bdf8",
    bg: "rgba(7, 32, 51, 0.46)",
    cardBg: "#081c2e",
    border: "#0ea5e9",
    text: "#bae6fd",
    x: 544,
    y: 552,
    w: 1040,
    h: 226,
    description:
      "Loopback-only FastAPI + Uvicorn service authenticated with per-session constant-time x-agent-token verification for speech, browser pools, and Windows 11 OS actions.",
    modules: [
      {
        id: "PY1",
        x: 572,
        y: 616,
        w: 312,
        h: 136,
        title: "Audio & Speech",
        sub: "Silero Whisper-Formant VAD",
        sub2: "Temp-0 Whisper STT · Local TTS",
        description:
          "Close-mic gain/compression into Silero neural VAD, deterministic temperature-0 full-recording Whisper decode, and half-duplex local neural TTS.",
        lineage: ["L1", "L2", "L3B", "UI1", "CORE4", "PY1", "bus-l1-l2", "bus-http"],
      },
      {
        id: "PY2",
        x: 908,
        y: 616,
        w: 312,
        h: 136,
        title: "Browser Pools",
        sub: "Per-Chat Isolated Playwright",
        sub2: "CAPTCHA / 2FA Handoff Gates",
        description:
          "Isolated Playwright browser pools per chat prevent cookie bleed and tab collisions, pausing cleanly via pause_for_handoff() on CAPTCHA or 2FA barriers.",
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
        x: 1244,
        y: 616,
        w: 312,
        h: 136,
        title: "Windows 11 OS",
        sub: "pywinauto Win32 UIA",
        sub2: "Screenshots · Atomic File I/O",
        description:
          "Native Windows 11 window inspection, targeted screenshots, and crash-safe atomic workspace writes governed by adapter-capability-contracts.cjs.",
        lineage: ["L2", "L3B", "L4", "CORE4", "PY3", "OS2", "bus-http", "bus-uia"],
      },
    ],
  },
  {
    id: "L4",
    tag: "LAYER 04",
    title: "Windows 11 Desktop & Multi-Profile Browsers",
    meta: "Live Indexed Targets · [B#] [W#] [N#]",
    accent: "#fb7185",
    bg: "rgba(43, 13, 25, 0.44)",
    cardBg: "#210b15",
    border: "#f43f5e",
    text: "#fecdd3",
    x: 56,
    y: 874,
    w: 1528,
    h: 162,
    description:
      "Real Windows 11 desktop environment and multi-profile browser fleet indexed live as deterministic [B#], [W#], and [N#] targets so the agent never guesses.",
    modules: [
      {
        id: "OS1",
        x: 84,
        y: 934,
        w: 720,
        h: 82,
        title: "Chrome · Edge · Brave MV3 Tabs [B#]",
        sub: "Multi-Profile Tab Registry · Unsaved-Form Guard · DOM Notes",
        description:
          "Custom Manifest V3 extension across Chrome, Edge, and Brave enumerating live profile, window, and tab targets ([B#]) with unsaved-form protection.",
        lineage: ["L2", "L3B", "L4", "CORE4", "PY2", "OS1", "bus-http", "bus-mv3"],
      },
      {
        id: "OS2",
        x: 836,
        y: 934,
        w: 720,
        h: 82,
        title: "Open Windows [W#] & Saved Notes [N#]",
        sub: "Live Win32 Apps · Targeted Window Captures · Atomic Workspace",
        description:
          "Enumerates active Windows 11 desktop windows ([W#]) and structured page/work notes ([N#]) for deterministic inspection and contextual user-approved actions.",
        lineage: ["L2", "L3B", "L4", "CORE4", "PY3", "OS2", "bus-http", "bus-uia"],
      },
    ],
  },
];

const BUSES = [
  {
    id: "bus-l1-l2",
    d: "M 820 196 L 820 280",
    label: "Context-Isolated Preload IPC",
    pillX: 820,
    pillY: 238,
    pillW: 268,
    accent: "#10b981",
    endX: 820,
    endY: 274,
    layers: ["L1", "L2"],
    description:
      "Electron preload bridge enforces strict context isolation—exposing only typed IPC channels between the React workspace and the 82-module Node core.",
  },
  {
    id: "bus-gpu",
    d: "M 258 450 C 258 498, 284 504, 284 552",
    label: "Serialized GPU Queue",
    pillX: 271,
    pillY: 501,
    pillW: 214,
    accent: "#f59e0b",
    endX: 284,
    endY: 546,
    layers: ["L2", "L3A"],
    description:
      "Strict request serialization prevents VRAM contention between local Qwen 3.5 9B turns, Whisper decoding, and background jobs on 8 GB GPUs.",
  },
  {
    id: "bus-http",
    d: "M 1380 450 C 1380 500, 1064 500, 1064 552",
    label: "Loopback HTTP (127.0.0.1:8776) + x-agent-token",
    pillX: 1222,
    pillY: 501,
    pillW: 374,
    accent: "#38bdf8",
    endX: 1064,
    endY: 546,
    layers: ["L2", "L3B"],
    description:
      "Localhost-only HTTP/streaming bridge authenticated on every call via constant-time comparison against a per-session x-agent-token.",
  },
  {
    id: "bus-mv3",
    d: "M 1064 778 C 1064 824, 620 826, 620 874",
    label: "MV3 Bridge & Isolated Playwright",
    pillX: 842,
    pillY: 826,
    pillW: 282,
    accent: "#fb7185",
    endX: 620,
    endY: 868,
    layers: ["L3B", "L4"],
    description:
      "Routes browser automation into per-chat Playwright pools and queries live multi-profile Chrome, Edge, and Brave tabs via the MV3 extension.",
  },
  {
    id: "bus-uia",
    d: "M 1400 778 C 1400 826, 1340 826, 1340 874",
    label: "Win32 UIA & Workspace FS",
    pillX: 1370,
    pillY: 826,
    pillW: 244,
    accent: "#fb7185",
    endX: 1340,
    endY: 868,
    layers: ["L3B", "L4"],
    description:
      "Executes native pywinauto window enumeration, targeted screenshots, and crash-safe atomic workspace writes under adapter capability contracts.",
  },
];

/**
 * Diagram #2: 5-Layer System Overview — PC Voice Agent v5.13.0
 * Native interactive Vector SVG with:
 * - High-visibility live signal flow streaming across all 5 architectural tiers on load
 * - Ambient luminous layer borders, breathing card halos, and pulsing live status dots
 * - Click any Layer -> highlights the entire tier + connected protocol buses
 * - Click any Module -> traces & spotlights its full upstream/downstream execution lineage
 * - Hover any Layer, Module, or Protocol Bus -> floating glassmorphic engineering tooltip
 */
export default function SystemOverviewDiagram({ copySource }) {
  // selection: null | { type: "layer", layerId } | { type: "module", moduleId, lineage }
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
          : "Execution lineage trace active — click again or press canvas to reset"}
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
      subtitle="Interactive Architecture Stack"
      viewBoxWidth={1640}
      viewBoxHeight={1160}
      minHeight={620}
      maxHeight={780}
      copySource={copySource}
      copyLabel="Mermaid"
      overlay={tooltipOverlay}
      onBackgroundClick={handleBackgroundClick}
      caption="Click any module card to trace its live upstream and downstream execution lineage across all 5 tiers, click a layer header to isolate that tier, or hover any protocol bus for loopback security details."
    >
      {/* Intentionally omit JSX `viewBox` prop so VectorDiagramCanvas owns pan/zoom imperatively */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Interactive 5-Layer System Overview of PC Voice Agent v5.13.0 across Electron UI, Node.js Core, Ollama 9B, FastAPI Loopback Service, and Windows 11 OS"
        style={{
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <defs>
          <filter id="so-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ANIMATED PROTOCOL BUSES (Rendered beneath layer headers & pills) */}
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
                  badge: "Inter-Layer Protocol Bus",
                  accent: bus.accent,
                  title: bus.label,
                  description: bus.description,
                  hint: "Click any module to trace this bus end-to-end",
                })
              }
              onMouseLeave={() => setHovered(null)}
            >
              {/* Soft Colored Glow Underlay */}
              {!dimmed && (
                <path
                  d={bus.d}
                  fill="none"
                  stroke={bus.accent}
                  strokeWidth={boosted ? 7 : 5}
                  strokeOpacity={boosted ? 0.42 : 0.22}
                  filter="url(#so-soft-glow)"
                  className="pm-curve"
                />
              )}

              {/* Base Bus Path */}
              <path
                d={bus.d}
                fill="none"
                stroke={bus.accent}
                strokeWidth={boosted ? 3.8 : 2.8}
                strokeOpacity={dimmed ? 0.16 : boosted ? 1 : 0.86}
                className="pm-curve"
              />

              {/* Animated Live Signal Dashes */}
              {!dimmed && (
                <path
                  d={bus.d}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth={boosted ? 3.0 : 2.3}
                  strokeOpacity={boosted ? 0.98 : 0.82}
                  strokeDasharray="10 14"
                  strokeLinecap="round"
                  className={boosted ? "pm-flow-line pm-flow-line--turbo" : "pm-flow-line"}
                />
              )}

              {/* Target Arrowhead Triangle */}
              <polygon
                points={`${bus.endX - 6},${bus.endY - 5} ${bus.endX + 6},${bus.endY - 5} ${bus.endX},${bus.endY + 5}`}
                fill={bus.accent}
                opacity={dimmed ? 0.2 : 1}
              />

              {/* Protocol Label Pill */}
              <rect
                x={bus.pillX - bus.pillW / 2}
                y={bus.pillY - 16}
                width={bus.pillW}
                height={32}
                rx="999"
                fill="#081024"
                stroke={bus.accent}
                strokeWidth={boosted ? 2.1 : 1.4}
                strokeOpacity={boosted ? 0.98 : 0.68}
                className="pm-transition"
              />
              <circle
                cx={bus.pillX - bus.pillW / 2 + 16}
                cy={bus.pillY}
                r="3.8"
                fill={bus.accent}
                className={!dimmed ? "pm-dot-pulse" : undefined}
              />
              <text
                x={bus.pillX + 6}
                y={bus.pillY + 4.5}
                textAnchor="middle"
                fill={boosted ? "#ffffff" : "#e2e8f0"}
                fontSize="12.5"
                fontWeight="700"
                letterSpacing="0.01em"
              >
                {bus.label}
              </text>
            </g>
          );
        })}

        {/* 5 ARCHITECTURAL LAYERS & THEIR INTERACTIVE MODULES */}
        {LAYERS.map((layer) => {
          const layerLit = isLayerHighlighted(layer.id);
          const layerDimmed = Boolean(selection) && !layerLit;
          const isLayerSelected =
            selection?.type === "layer" && selection.layerId === layer.id;
          const isLayerHovered = hovered?.id === layer.id;
          const isLayerBoosted = isLayerSelected || isLayerHovered;

          return (
            <g
              key={layer.id}
              className={`pm-transition ${layerDimmed ? "pm-node--dimmed" : ""}`}
            >
              {/* Layer Ambient Glow Halo */}
              {!layerDimmed && (
                <rect
                  x={layer.x - 3}
                  y={layer.y - 3}
                  width={layer.w + 6}
                  height={layer.h + 6}
                  rx="20"
                  fill="none"
                  stroke={layer.accent}
                  strokeWidth={isLayerBoosted ? 3.2 : 1.8}
                  strokeOpacity={isLayerBoosted ? 0.65 : 0.28}
                  filter="url(#so-soft-glow)"
                  className={isLayerBoosted ? "pm-transition" : "pm-node-breathe"}
                />
              )}

              {/* Clickable Layer Container */}
              <g
                data-node-interactive="true"
                role="button"
                tabIndex={0}
                aria-label={`${layer.tag}: ${layer.title} — click to isolate layer`}
                className="pm-node"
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
                    badge: `${layer.tag} · Runtime Tier`,
                    accent: layer.accent,
                    title: layer.title,
                    description: layer.description,
                    hint: isLayerSelected
                      ? "Click again to show all 5 layers"
                      : "Click to spotlight this entire layer & its protocol buses",
                  })
                }
                onMouseLeave={() => setHovered(null)}
              >
                <rect
                  x={layer.x}
                  y={layer.y}
                  width={layer.w}
                  height={layer.h}
                  rx="18"
                  fill={layer.bg}
                  stroke={layer.border}
                  strokeWidth={isLayerBoosted ? 2.4 : 1.5}
                  strokeOpacity={isLayerBoosted ? 0.96 : 0.56}
                  className="pm-transition"
                />

                {/* Layer Tag Badge */}
                <rect
                  x={layer.x + 22}
                  y={layer.y + 15}
                  width={layer.tag.length > 8 ? 88 : 80}
                  height={24}
                  rx="7"
                  fill={layer.cardBg}
                  stroke={layer.accent}
                  strokeWidth="1.2"
                  strokeOpacity="0.8"
                />
                <text
                  x={layer.x + 22 + (layer.tag.length > 8 ? 44 : 40)}
                  y={layer.y + 31}
                  textAnchor="middle"
                  fill={layer.text}
                  fontSize="11.5"
                  fontWeight="800"
                  letterSpacing="0.06em"
                >
                  {layer.tag}
                </text>

                {/* Layer Title */}
                <text
                  x={layer.x + (layer.tag.length > 8 ? 122 : 114)}
                  y={layer.y + 32}
                  fill="#f8fafc"
                  fontSize="16.5"
                  fontWeight="800"
                  letterSpacing="-0.01em"
                >
                  {layer.title}
                </text>

                {/* Right-Aligned Meta Chip (hidden on narrow L3A if needed, fits cleanly on all 5) */}
                {layer.w >= 500 && (
                  <text
                    x={layer.x + layer.w - 24}
                    y={layer.y + 31}
                    textAnchor="end"
                    fill={layer.text}
                    fontSize="12.5"
                    fontWeight="600"
                    opacity="0.86"
                  >
                    {layer.meta}
                  </text>
                )}
              </g>

              {/* Layer Child Module Cards */}
              {layer.modules.map((mod) => {
                const modLit = isModuleHighlighted(layer.id, mod.id);
                const modDimmed = Boolean(selection) && !modLit;
                const isSpotlight =
                  selection?.type === "module" && selection.moduleId === mod.id;
                const isModHovered = hovered?.id === mod.id;
                const isModBoosted =
                  isSpotlight || isModHovered || isLayerSelected || (selection?.type === "module" && modLit);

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
                        badge: `${layer.tag} · Module`,
                        accent: layer.accent,
                        title: mod.title,
                        description: mod.description,
                        hint: isSpotlight
                          ? "Click again to show full topology"
                          : "Click to trace this module's cross-layer execution lineage",
                      })
                    }
                    onMouseLeave={() => setHovered(null)}
                  >
                    {/* Luminous Module Halo */}
                    {!modDimmed && (
                      <rect
                        x={mod.x - 3}
                        y={mod.y - 3}
                        width={mod.w + 6}
                        height={mod.h + 6}
                        rx="15"
                        fill="none"
                        stroke={layer.accent}
                        strokeWidth={isSpotlight ? 3.2 : isModBoosted ? 2.4 : 1.5}
                        strokeOpacity={isSpotlight ? 0.92 : isModBoosted ? 0.66 : 0.3}
                        filter="url(#so-soft-glow)"
                        className={isModBoosted ? "pm-transition" : "pm-node-breathe"}
                      />
                    )}

                    {/* Module Card Surface */}
                    <rect
                      x={mod.x}
                      y={mod.y}
                      width={mod.w}
                      height={mod.h}
                      rx="13"
                      fill={isSpotlight ? layer.cardBg : isModBoosted ? "#121f3d" : "#0b1429"}
                      stroke={layer.border}
                      strokeWidth={isSpotlight ? 2.6 : isModBoosted ? 2.0 : 1.45}
                      strokeOpacity={isSpotlight ? 1 : isModBoosted ? 0.96 : 0.72}
                      className="pm-transition"
                    />

                    {/* Live Pulsing Accent Indicator Dot */}
                    <circle
                      cx={mod.x + 22}
                      cy={mod.y + (isTall ? 32 : 28)}
                      r={isSpotlight ? 5.2 : isModBoosted ? 4.6 : 4.0}
                      fill={layer.accent}
                      className={!modDimmed ? "pm-dot-pulse" : "pm-transition"}
                    />

                    {/* Module Title */}
                    <text
                      x={mod.x + 38}
                      y={mod.y + (isTall ? 38 : 33.5)}
                      fill="#ffffff"
                      fontSize="16"
                      fontWeight="700"
                      letterSpacing="-0.01em"
                    >
                      {mod.title}
                    </text>

                    {/* Module Subtitle Line 1 */}
                    <text
                      x={mod.x + 22}
                      y={mod.y + (isTall ? 74 : 58)}
                      fill={isSpotlight || isModBoosted ? layer.text : "#cbd5e1"}
                      fontSize="13.5"
                      fontWeight="500"
                    >
                      {mod.sub}
                    </text>

                    {/* Optional Second Subtitle Line (for tall Layer 03B cards) */}
                    {mod.sub2 && (
                      <text
                        x={mod.x + 22}
                        y={mod.y + 102}
                        fill="#94a3b8"
                        fontSize="13"
                        fontWeight="500"
                      >
                        {mod.sub2}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    </VectorDiagramCanvas>
  );
}
