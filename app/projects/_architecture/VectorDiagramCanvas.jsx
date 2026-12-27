"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Maximize2,
  Minimize2,
  RefreshCw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import "./diagramMotion.css";

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 4.0;
const ZOOM_FACTOR = 1.25;

/**
 * Reusable 60fps interactive native SVG diagram canvas.
 * - Mutates the native SVG `viewBox` attribute directly via refs (zero CSS scale blur).
 * - Child SVGs omit a JSX `viewBox` prop so React re-renders (hover/click states) NEVER reset pan/zoom.
 * - Supports interactive clickable/hoverable SVG nodes alongside smooth background click-and-drag panning.
 */
export default function VectorDiagramCanvas({
  title,
  subtitle = "Interactive Vector",
  caption,
  viewBoxWidth = 1640,
  viewBoxHeight = 980,
  minHeight = 580,
  maxHeight = 720,
  copySource,
  mermaidSource,
  copyLabel = "Mermaid",
  overlay = null,
  legend = null,
  onBackgroundClick,
  onResetSelection,
  children,
}) {
  const effectiveCopySource = copySource || mermaidSource;
  const effectiveBackgroundClick = onBackgroundClick || onResetSelection;
  const [copied, setCopied] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [zoomPct, setZoomPct] = useState(100);
  const [computedHeight, setComputedHeight] = useState(minHeight);

  const inlineViewportRef = useRef(null);
  const modalViewportRef = useRef(null);
  const inlineStageRef = useRef(null);
  const modalStageRef = useRef(null);

  const baseBoxRef = useRef({ x: 0, y: 0, w: viewBoxWidth, h: viewBoxHeight });
  const currentBoxRef = useRef({ x: 0, y: 0, w: viewBoxWidth, h: viewBoxHeight });
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    startVx: 0,
    startVy: 0,
    scalePerPx: 1,
    vp: null,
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

  // Initialize base viewBox and compute ideal container height from aspect ratio
  useEffect(() => {
    const natural = { x: 0, y: 0, w: viewBoxWidth, h: viewBoxHeight };
    baseBoxRef.current = natural;
    applyViewBoxToDom(natural);
    setZoomPct(100);

    const updateHeight = () => {
      const vpW = inlineViewportRef.current?.clientWidth || 1120;
      const aspectH = Math.round((viewBoxHeight / viewBoxWidth) * vpW);
      setComputedHeight(Math.max(minHeight, Math.min(maxHeight, aspectH)));
    };

    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, [viewBoxWidth, viewBoxHeight, minHeight, maxHeight, applyViewBoxToDom]);

  // Sync current viewBox when fullscreen modal opens
  useEffect(() => {
    if (!fullscreen) return;
    const id = requestAnimationFrame(() => {
      applyViewBoxToDom(currentBoxRef.current);
    });
    const onKey = (e) => {
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("keydown", onKey);
    };
  }, [fullscreen, applyViewBoxToDom]);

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
    if (e.button !== 0 || e.target.closest("button, [role='button'], [data-node-interactive], g[style*='cursor']")) return;
    const vp = isModal ? modalViewportRef.current : inlineViewportRef.current;
    if (!vp) return;
    const rect = vp.getBoundingClientRect();
    const cur = currentBoxRef.current;
    const scalePerPx = Math.max(cur.w / (rect.width || 1), cur.h / (rect.height || 1));

    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    vp.classList.add("arch-viewport--dragging");
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      startVx: cur.x,
      startVy: cur.y,
      scalePerPx,
      vp,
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
    const wasDrag = dragRef.current.moved;
    const vp = dragRef.current.vp;
    dragRef.current.active = false;
    dragRef.current.vp = null;
    vp?.classList.remove("arch-viewport--dragging");
    try {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    } catch {
      // ignore if already released
    }
    if (!wasDrag && effectiveBackgroundClick) {
      effectiveBackgroundClick();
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

  const handleCopySource = async () => {
    if (!effectiveCopySource) return;
    try {
      await navigator.clipboard.writeText(effectiveCopySource.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const renderViewport = (isModal) => (
    <div
      ref={isModal ? modalViewportRef : inlineViewportRef}
      className="arch-viewport"
      style={isModal ? undefined : { height: `${computedHeight}px` }}
      onPointerDown={(e) => onPointerDown(e, isModal)}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onWheel={(e) => onWheel(e, isModal)}
      role="region"
      aria-label={`${title} interactive vector diagram`}
    >
      <div
        ref={isModal ? modalStageRef : inlineStageRef}
        className="arch-svg-stage arch-svg-stage--interactive"
      >
        {children}
      </div>

      {overlay}

      <div
        className="arch-controls arch-controls--cross"
        aria-label="Diagram pan and zoom controls"
      >
        <span className="arch-ctrl-spacer" aria-hidden="true" />
        <button
          type="button"
          className="arch-ctrl-btn"
          onClick={() => nudge(0, -1)}
          aria-label="Pan up"
          title="Pan up"
        >
          <ChevronUp size={15} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="arch-ctrl-btn"
          onClick={handleZoomIn}
          aria-label="Zoom in"
          title="Zoom in"
        >
          <ZoomIn size={15} aria-hidden="true" />
        </button>

        <button
          type="button"
          className="arch-ctrl-btn"
          onClick={() => nudge(-1, 0)}
          aria-label="Pan left"
          title="Pan left"
        >
          <ChevronLeft size={15} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="arch-ctrl-btn"
          onClick={handleReset}
          aria-label="Reset diagram view"
          title={`Reset view (${zoomPct}%)`}
        >
          <RefreshCw size={14} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="arch-ctrl-btn"
          onClick={() => nudge(1, 0)}
          aria-label="Pan right"
          title="Pan right"
        >
          <ChevronRight size={15} aria-hidden="true" />
        </button>

        <span className="arch-ctrl-spacer" aria-hidden="true" />
        <button
          type="button"
          className="arch-ctrl-btn"
          onClick={() => nudge(0, 1)}
          aria-label="Pan down"
          title="Pan down"
        >
          <ChevronDown size={15} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="arch-ctrl-btn"
          onClick={handleZoomOut}
          aria-label="Zoom out"
          title="Zoom out"
        >
          <ZoomOut size={15} aria-hidden="true" />
        </button>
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
            <span className="arch-diagram-hint">
              Click any node to spotlight · Drag canvas to pan · Ctrl + scroll to zoom
            </span>
            <span className="arch-zoom-readout" aria-label="Current zoom level">
              {zoomPct}%
            </span>
            {effectiveCopySource && (
              <button
                type="button"
                className="arch-copy-btn"
                onClick={handleCopySource}
                title={`Copy ${copyLabel} source`}
              >
                {copied ? (
                  <>
                    <Check size={13} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    <span>{copyLabel}</span>
                  </>
                )}
              </button>
            )}
            <button
              type="button"
              className="arch-copy-btn"
              onClick={() => setFullscreen((prev) => !prev)}
              aria-label={fullscreen ? "Exit fullscreen" : "Expand diagram fullscreen"}
              title={fullscreen ? "Exit fullscreen" : "Fullscreen"}
            >
              {fullscreen ? (
                <Minimize2 size={13} aria-hidden="true" />
              ) : (
                <Maximize2 size={13} aria-hidden="true" />
              )}
              <span>{fullscreen ? "Exit" : "Expand"}</span>
            </button>
          </div>
        </div>

        {renderViewport(false)}

        {legend && <div className="arch-legend-bar">{legend}</div>}
        {caption && <div className="arch-diagram-caption">{caption}</div>}
      </div>

      {fullscreen && (
        <div
          className="arch-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} fullscreen diagram`}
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
              <div className="arch-diagram-actions">
                <span className="arch-diagram-hint">Press Esc to close</span>
                <button
                  type="button"
                  className="arch-ctrl-btn"
                  onClick={() => setFullscreen(false)}
                  aria-label="Close fullscreen"
                >
                  <Minimize2 size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
            {renderViewport(true)}
            {legend && <div className="arch-legend-bar">{legend}</div>}
            {caption && <div className="arch-diagram-caption">{caption}</div>}
          </div>
        </div>
      )}
    </>
  );
}
