"use client";

import React, { useState, useRef, useEffect, useCallback, useId } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  Copy,
  Maximize2,
  Minimize2,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

const MERMAID_CDN_PRIMARY =
  "https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.min.js";
const MERMAID_CDN_FALLBACK =
  "https://unpkg.com/mermaid@11.4.1/dist/mermaid.min.js";

let mermaidLoadPromise = null;

function loadMermaid() {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Browser only"));
  }
  if (window.mermaid) {
    return Promise.resolve(window.mermaid);
  }
  if (mermaidLoadPromise) {
    return mermaidLoadPromise;
  }

  mermaidLoadPromise = new Promise((resolve, reject) => {
    const initAndResolve = () => {
      if (!window.mermaid) {
        reject(new Error("Mermaid global unavailable"));
        return;
      }
      window.mermaid.initialize({
        startOnLoad: false,
        securityLevel: "loose",
        theme: "dark",
        flowchart: {
          htmlLabels: true,
          curve: "basis",
          padding: 20,
          nodeSpacing: 44,
          rankSpacing: 56,
          useMaxWidth: false,
        },
        mindmap: {
          padding: 20,
          useMaxWidth: false,
        },
        themeVariables: {
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          fontSize: "14px",
          primaryColor: "#141d34",
          primaryTextColor: "#f1f5f9",
          primaryBorderColor: "#6366f1",
          lineColor: "#94a3b8",
          secondaryColor: "#1a1733",
          tertiaryColor: "#0e2226",
          clusterBkg: "rgba(15, 23, 42, 0.78)",
          clusterBorder: "#334155",
          edgeLabelBackground: "#0b1224",
        },
      });
      resolve(window.mermaid);
    };

    const inject = (src, onFail) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.crossOrigin = "anonymous";
      script.onload = initAndResolve;
      script.onerror = onFail;
      document.head.appendChild(script);
    };

    inject(MERMAID_CDN_PRIMARY, () => {
      inject(MERMAID_CDN_FALLBACK, () => {
        mermaidLoadPromise = null;
        reject(new Error("Failed to load Mermaid"));
      });
    });
  });

  return mermaidLoadPromise;
}

const MIN_ZOOM = 0.45;
const MAX_ZOOM = 4.0;
const ZOOM_FACTOR = 1.25;

function resolveNodeKey(nodeEl, nodeMeta) {
  if (!nodeEl || !nodeMeta) return null;
  const rawId = nodeEl.getAttribute("id") || "";
  const keys = Object.keys(nodeMeta);
  for (const key of keys) {
    if (
      rawId === key ||
      rawId.includes(`-${key}-`) ||
      rawId.endsWith(`-${key}`) ||
      rawId.startsWith(`${key}-`)
    ) {
      return key;
    }
  }
  return null;
}

/**
 * Genuine Mermaid.js v11 interactive diagram canvas.
 * - Mounts the rendered SVG imperatively into a ref so React NEVER wipes the SVG DOM during pan/zoom.
 * - Mutates the native SVG `viewBox` attribute directly at 60fps (zero CSS `transform: scale()` blur).
 * - Optional `enhanced` mode overlays live animated signal dashes onto Mermaid's exact rendered edge
 *   paths and wires hover tooltips + click spotlighting onto Mermaid's exact rendered nodes without
 *   altering layout, hierarchy, or proportions.
 */
export default function MermaidDiagramCanvas({
  title,
  subtitle,
  caption,
  definition,
  minHeight = 460,
  maxHeight = 760,
  enhanced = false,
  nodeMeta = null,
}) {
  const reactId = useId().replace(/:/g, "");
  const [svgMarkup, setSvgMarkup] = useState("");
  const [status, setStatus] = useState("loading");
  const [copied, setCopied] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [zoomPct, setZoomPct] = useState(100);
  const [computedHeight, setComputedHeight] = useState(minHeight);
  const [hoveredInfo, setHoveredInfo] = useState(null);
  const [selectedKey, setSelectedKey] = useState(null);

  const inlineViewportRef = useRef(null);
  const modalViewportRef = useRef(null);
  const inlineStageRef = useRef(null);
  const modalStageRef = useRef(null);

  // Imperative viewBox state (never triggers SVG re-mount!)
  const baseBoxRef = useRef({ x: 0, y: 0, w: 1000, h: 520 });
  const currentBoxRef = useRef({ x: 0, y: 0, w: 1000, h: 520 });
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    startVx: 0,
    startVy: 0,
    scalePerPx: 1,
  });

  const applyViewBoxToDom = useCallback((box) => {
    currentBoxRef.current = box;
    const vbStr = `${box.x.toFixed(2)} ${box.y.toFixed(2)} ${box.w.toFixed(2)} ${box.h.toFixed(2)}`;
    [inlineStageRef.current, modalStageRef.current].forEach((stage) => {
      const svgEl = stage?.querySelector("svg");
      if (!svgEl) return;
      svgEl.setAttribute("viewBox", vbStr);
      svgEl.setAttribute("width", "100%");
      svgEl.setAttribute("height", "100%");
      svgEl.setAttribute("preserveAspectRatio", "xMidYMid meet");
      svgEl.style.maxWidth = "none";
      svgEl.style.width = "100%";
      svgEl.style.height = "100%";
      svgEl.style.display = "block";
    });
  }, []);

  // Sync selected node highlight state across inline & modal SVGs without re-mounting SVG
  const syncSelectionClasses = useCallback((activeKey) => {
    [inlineStageRef.current, modalStageRef.current].forEach((stage) => {
      const svgEl = stage?.querySelector("svg");
      if (!svgEl) return;
      if (activeKey) {
        svgEl.setAttribute("data-mmd-has-selection", "true");
      } else {
        svgEl.removeAttribute("data-mmd-has-selection");
      }
      svgEl.querySelectorAll("g.node").forEach((nodeEl) => {
        const key = nodeEl.getAttribute("data-node-key");
        if (activeKey && key === activeKey) {
          nodeEl.classList.add("mmd-node--selected");
        } else {
          nodeEl.classList.remove("mmd-node--selected");
        }
      });
      svgEl.querySelectorAll("path.mmd-flow-overlay").forEach((overlayPath) => {
        if (activeKey) {
          overlayPath.classList.add("pm-flow-line--turbo");
        } else {
          overlayPath.classList.remove("pm-flow-line--turbo");
        }
      });
    });
  }, []);

  useEffect(() => {
    if (!enhanced) return;
    syncSelectionClasses(selectedKey);
  }, [enhanced, selectedKey, syncSelectionClasses]);

  // Post-process Mermaid's exact rendered SVG to add live signal flow & node interactivity
  const enhanceMermaidSvg = useCallback(
    (svgEl) => {
      if (!enhanced || !svgEl) return;

      // 1. Overlay live animated white signal dashes directly onto Mermaid's exact edge paths
      const edgePaths = svgEl.querySelectorAll(
        "path.flowchart-link, .edgePath path.path, .edgePaths path"
      );
      edgePaths.forEach((pathEl) => {
        if (pathEl.classList.contains("mmd-flow-overlay")) return;
        const d = pathEl.getAttribute("d");
        if (!d) return;

        const overlay = document.createElementNS("http://www.w3.org/2000/svg", "path");
        overlay.setAttribute("d", d);
        overlay.setAttribute("fill", "none");
        overlay.setAttribute("stroke", "#ffffff");
        overlay.setAttribute("stroke-width", "2.1");
        overlay.setAttribute("stroke-opacity", "0.86");
        overlay.setAttribute("stroke-dasharray", "9 13");
        overlay.setAttribute("stroke-linecap", "round");
        overlay.setAttribute("class", "mmd-flow-overlay pm-flow-line");
        pathEl.parentNode?.insertBefore(overlay, pathEl.nextSibling);
      });

      // 2. Wire hover tooltips & click spotlighting onto Mermaid's exact rendered nodes
      svgEl.querySelectorAll("g.node").forEach((nodeEl) => {
        const key = resolveNodeKey(nodeEl, nodeMeta);
        if (key) {
          nodeEl.setAttribute("data-node-key", key);
        }
        nodeEl.setAttribute("data-node-interactive", "true");

        nodeEl.addEventListener("mouseenter", () => {
          svgEl.setAttribute("data-mmd-hovering", "true");
          if (key && nodeMeta?.[key]) {
            setHoveredInfo({
              ...nodeMeta[key],
              hint: "Click node to spotlight · Click canvas to reset",
            });
          }
        });

        nodeEl.addEventListener("mouseleave", () => {
          svgEl.removeAttribute("data-mmd-hovering");
          setHoveredInfo(null);
        });

        nodeEl.addEventListener("click", (evt) => {
          evt.stopPropagation();
          if (!key) return;
          setSelectedKey((prev) => (prev === key ? null : key));
        });
      });

      syncSelectionClasses(selectedKey);
    },
    [enhanced, nodeMeta, selectedKey, syncSelectionClasses]
  );

  // 1. Render Mermaid markup once on client
  useEffect(() => {
    let cancelled = false;

    async function renderDiagram() {
      try {
        setStatus("loading");
        const mermaid = await loadMermaid();
        const renderId = `mmd_${reactId}_${Math.floor(Math.random() * 1e6)}`;
        const { svg } = await mermaid.render(renderId, definition.trim());
        if (cancelled) return;
        setSvgMarkup(svg);
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    }

    renderDiagram();
    return () => {
      cancelled = true;
    };
  }, [definition, reactId]);

  // 2. Mount SVG into inline stage ONCE and measure real bounds
  useEffect(() => {
    if (status !== "ready" || !svgMarkup) return;
    const stage = inlineStageRef.current;
    if (!stage) return;

    stage.innerHTML = svgMarkup;
    const svgEl = stage.querySelector("svg");
    if (!svgEl) return;

    enhanceMermaidSvg(svgEl);

    let bx = 0;
    let by = 0;
    let bw = 1000;
    let bh = 520;

    const rawVb = svgEl.getAttribute("viewBox");
    if (rawVb) {
      const parts = rawVb
        .trim()
        .split(/[\s,]+/)
        .map(Number);
      if (
        parts.length === 4 &&
        parts.every((n) => Number.isFinite(n)) &&
        parts[2] > 0 &&
        parts[3] > 0
      ) {
        [bx, by, bw, bh] = parts;
      }
    } else {
      try {
        const bbox = svgEl.getBBox();
        if (bbox.width > 0 && bbox.height > 0) {
          bx = bbox.x;
          by = bbox.y;
          bw = bbox.width;
          bh = bbox.height;
        }
      } catch {
        // fallback defaults
      }
    }

    // Generous breathing padding so diagram nodes NEVER touch top, bottom, or side edges
    const padX = Math.max(48, bw * 0.08);
    const padY = Math.max(48, bh * 0.12);
    const natural = {
      x: bx - padX,
      y: by - padY,
      w: bw + padX * 2,
      h: bh + padY * 2,
    };

    baseBoxRef.current = natural;
    applyViewBoxToDom(natural);
    setZoomPct(100);

    // Compute natural viewport height matched to this specific diagram's shape
    const viewportWidth = inlineViewportRef.current?.clientWidth || 1100;
    const aspectH = Math.round((natural.h / natural.w) * viewportWidth);
    const idealH = Math.max(
      minHeight,
      Math.min(maxHeight, Math.max(aspectH, Math.round(natural.h * 0.95)))
    );
    setComputedHeight(idealH);
  }, [status, svgMarkup, minHeight, maxHeight, applyViewBoxToDom, enhanceMermaidSvg]);

  // 3. Mount SVG into modal stage when fullscreen opens
  useEffect(() => {
    if (!fullscreen || status !== "ready" || !svgMarkup) return;
    const modalStage = modalStageRef.current;
    if (!modalStage) return;
    modalStage.innerHTML = svgMarkup;
    const svgEl = modalStage.querySelector("svg");
    if (svgEl) {
      enhanceMermaidSvg(svgEl);
    }
    applyViewBoxToDom(currentBoxRef.current);
  }, [fullscreen, status, svgMarkup, applyViewBoxToDom, enhanceMermaidSvg]);

  const applyZoom = useCallback(
    (factor, focalNormX = 0.5, focalNormY = 0.5) => {
      const prev = currentBoxRef.current;
      const base = baseBoxRef.current;
      const currentZoom = base.w / prev.w;
      const nextZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, currentZoom * factor));
      const nextW = base.w / nextZoom;
      const nextH = base.h / nextZoom;
      const nextX = prev.x + (prev.w - nextW) * focalNormX;
      const nextY = prev.y + (prev.h - nextH) * focalNormY;
      applyViewBoxToDom({ x: nextX, y: nextY, w: nextW, h: nextH });
      setZoomPct(Math.round(nextZoom * 100));
    },
    [applyViewBoxToDom]
  );

  const handleZoomIn = () => applyZoom(ZOOM_FACTOR);
  const handleZoomOut = () => applyZoom(1 / ZOOM_FACTOR);

  const handleReset = useCallback(() => {
    applyViewBoxToDom({ ...baseBoxRef.current });
    setZoomPct(100);
  }, [applyViewBoxToDom]);

  const nudge = (dirX, dirY) => {
    const prev = currentBoxRef.current;
    applyViewBoxToDom({
      ...prev,
      x: prev.x + dirX * prev.w * 0.14,
      y: prev.y + dirY * prev.h * 0.14,
    });
  };

  const onPointerDown = (e, isModal) => {
    if (e.button !== 0 || e.target.closest("button, [data-node-interactive]")) return;
    const vp = isModal ? modalViewportRef.current : inlineViewportRef.current;
    if (!vp) return;
    const rect = vp.getBoundingClientRect();
    const cur = currentBoxRef.current;
    const scalePerPx = Math.max(cur.w / (rect.width || 1), cur.h / (rect.height || 1));

    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setDragging(true);
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      startVx: cur.x,
      startVy: cur.y,
      scalePerPx,
    };
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active) return;
    const d = dragRef.current;
    const dxPx = e.clientX - d.startX;
    const dyPx = e.clientY - d.startY;
    if (Math.abs(dxPx) > 4 || Math.abs(dyPx) > 4) {
      d.moved = true;
    }
    const cur = currentBoxRef.current;
    applyViewBoxToDom({
      ...cur,
      x: d.startVx - dxPx * d.scalePerPx,
      y: d.startVy - dyPx * d.scalePerPx,
    });
  };

  const onPointerUp = (e) => {
    if (!dragRef.current.active) return;
    const wasClick = !dragRef.current.moved;
    dragRef.current.active = false;
    try {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    } catch {
      // ignore if pointer already released
    }
    setDragging(false);
    if (wasClick && enhanced && selectedKey) {
      setSelectedKey(null);
    }
  };

  const onWheel = (e, isModal) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const vp = isModal ? modalViewportRef.current : inlineViewportRef.current;
    const rect = vp?.getBoundingClientRect();
    const fx = rect ? Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)) : 0.5;
    const fy = rect ? Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)) : 0.5;
    applyZoom(e.deltaY < 0 ? 1.18 : 1 / 1.18, fx, fy);
  };

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreen]);

  const handleCopySource = async () => {
    try {
      await navigator.clipboard.writeText(definition.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const renderViewport = (isModal) => (
    <div
      ref={isModal ? modalViewportRef : inlineViewportRef}
      className={`arch-viewport ${dragging ? "arch-viewport--dragging" : ""} ${
        enhanced ? "mmd-enhanced" : ""
      }`}
      style={isModal ? undefined : { height: `${computedHeight}px` }}
      onPointerDown={(e) => onPointerDown(e, isModal)}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onWheel={(e) => onWheel(e, isModal)}
      role="region"
      aria-label={`${title} interactive vector diagram`}
    >
      {status === "loading" && (
        <div className="arch-diagram-loading">Rendering interactive architecture diagram...</div>
      )}

      {status === "error" && (
        <pre className="arch-pre" style={{ width: "100%", height: "100%" }}>
          {definition.trim()}
        </pre>
      )}

      <div
        ref={isModal ? modalStageRef : inlineStageRef}
        className={`arch-svg-stage ${enhanced ? "arch-svg-stage--interactive" : ""}`}
        style={{ display: status === "ready" ? "flex" : "none" }}
      />

      {enhanced && hoveredInfo ? (
        <div
          className="pm-tooltip"
          role="status"
          aria-live="polite"
          style={{ "--pm-accent": hoveredInfo.accent || "#fbbf24" }}
        >
          <div className="pm-tooltip-badge">
            <span className="pm-tooltip-dot" />
            <span>{hoveredInfo.badge}</span>
          </div>
          <div className="pm-tooltip-title">{hoveredInfo.title}</div>
          <p className="pm-tooltip-desc">{hoveredInfo.description}</p>
          <div className="pm-tooltip-hint">{hoveredInfo.hint}</div>
        </div>
      ) : enhanced && selectedKey ? (
        <div className="pm-selection-pill">
          <span>Component spotlight active — click again or press canvas to reset</span>
          <button
            type="button"
            className="pm-selection-reset"
            onClick={() => setSelectedKey(null)}
          >
            Show All
          </button>
        </div>
      ) : null}

      <div className="arch-controls" aria-label="Diagram pan and zoom controls">
        <div className="arch-pan-pad">
          <span />
          <button
            type="button"
            className="arch-ctrl-btn"
            onClick={() => nudge(0, -1)}
            aria-label="Pan up"
            title="Pan up"
          >
            <ArrowUp size={13} aria-hidden="true" />
          </button>
          <span />
          <button
            type="button"
            className="arch-ctrl-btn"
            onClick={() => nudge(-1, 0)}
            aria-label="Pan left"
            title="Pan left"
          >
            <ArrowLeft size={13} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="arch-ctrl-btn"
            onClick={() => nudge(0, 1)}
            aria-label="Pan down"
            title="Pan down"
          >
            <ArrowDown size={13} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="arch-ctrl-btn"
            onClick={() => nudge(1, 0)}
            aria-label="Pan right"
            title="Pan right"
          >
            <ArrowRight size={13} aria-hidden="true" />
          </button>
        </div>

        <div className="arch-ctrl-group">
          <button
            type="button"
            className="arch-ctrl-btn"
            onClick={handleZoomOut}
            aria-label="Zoom out"
            title="Zoom out"
          >
            <ZoomOut size={14} aria-hidden="true" />
          </button>
          <span className="arch-zoom-readout">{zoomPct}%</span>
          <button
            type="button"
            className="arch-ctrl-btn"
            onClick={handleZoomIn}
            aria-label="Zoom in"
            title="Zoom in"
          >
            <ZoomIn size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="arch-ctrl-btn"
            onClick={handleReset}
            aria-label="Reset view"
            title="Fit to view"
          >
            <RotateCcw size={13} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="arch-ctrl-btn"
            onClick={() => setFullscreen((f) => !f)}
            aria-label={isModal ? "Exit fullscreen" : "Expand fullscreen"}
            title={isModal ? "Exit fullscreen (Esc)" : "Fullscreen"}
          >
            {isModal ? (
              <Minimize2 size={13} aria-hidden="true" />
            ) : (
              <Maximize2 size={13} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="arch-diagram-card">
        <div className="arch-diagram-header">
          <div className="arch-diagram-title-wrap">
            <h3 className="arch-diagram-title">{title}</h3>
            {subtitle && <span className="arch-scope-pill">{subtitle}</span>}
          </div>
          <div className="arch-diagram-actions">
            <span className="arch-diagram-hint">Drag anywhere to pan · Ctrl + scroll to zoom</span>
            <button
              type="button"
              className="arch-copy-btn"
              onClick={handleCopySource}
              title="Copy Mermaid source"
            >
              {copied ? (
                <>
                  <Check size={12} aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={12} aria-hidden="true" />
                  <span>Mermaid</span>
                </>
              )}
            </button>
          </div>
        </div>
        {renderViewport(false)}
        {caption && <div className="arch-diagram-caption">{caption}</div>}
      </div>

      {fullscreen && (
        <div
          className="arch-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setFullscreen(false);
          }}
        >
          <div className="arch-modal-card">
            <div className="arch-diagram-header">
              <div className="arch-diagram-title-wrap">
                <h3 className="arch-diagram-title">{title}</h3>
                {subtitle && <span className="arch-scope-pill">{subtitle}</span>}
              </div>
              <span className="arch-diagram-hint">Crisp vector zoom · Press Esc to close</span>
            </div>
            {renderViewport(true)}
            {caption && <div className="arch-diagram-caption">{caption}</div>}
          </div>
        </div>
      )}
    </>
  );
}
