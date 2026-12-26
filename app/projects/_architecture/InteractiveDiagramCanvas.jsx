"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Maximize2,
  Minimize2,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

const MIN_SCALE = 0.55;
const MAX_SCALE = 2.6;
const ZOOM_STEP = 0.22;
const PAN_STEP = 64;

export default function InteractiveDiagramCanvas({
  title,
  subtitle,
  caption,
  children,
}) {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, ox: 0, oy: 0 });

  const clampScale = (next) =>
    Math.min(MAX_SCALE, Math.max(MIN_SCALE, Number(next.toFixed(2))));

  const handleZoomIn = () => setScale((s) => clampScale(s + ZOOM_STEP));
  const handleZoomOut = () => setScale((s) => clampScale(s - ZOOM_STEP));
  const handleReset = useCallback(() => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  const nudge = (dx, dy) =>
    setOffset((prev) => ({ x: prev.x + dx, y: prev.y + dy }));

  const onPointerDown = (e) => {
    if (e.target.closest("button")) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      ox: offset.x,
      oy: offset.y,
    };
  };

  const onPointerMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setOffset({
      x: dragStartRef.current.ox + dx,
      y: dragStartRef.current.oy + dy,
    });
  };

  const onPointerUp = (e) => {
    if (!dragging) return;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    setDragging(false);
  };

  const onWheel = (e) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const delta = e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP;
    setScale((s) => clampScale(s + delta));
  };

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreen]);

  const renderViewport = (isModal) => (
    <div
      className={`arch-viewport ${dragging ? "arch-viewport--dragging" : ""}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onWheel={onWheel}
      role="region"
      aria-label={`${title} interactive diagram`}
    >
      <div
        className="arch-stage"
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
        }}
      >
        {children}
      </div>

      <div className="arch-controls" aria-label="Diagram pan and zoom controls">
        <div className="arch-pan-pad">
          <span />
          <button
            type="button"
            className="arch-ctrl-btn"
            onClick={() => nudge(0, PAN_STEP)}
            aria-label="Pan up"
            title="Pan up"
          >
            <ArrowUp size={13} aria-hidden="true" />
          </button>
          <span />
          <button
            type="button"
            className="arch-ctrl-btn"
            onClick={() => nudge(PAN_STEP, 0)}
            aria-label="Pan left"
            title="Pan left"
          >
            <ArrowLeft size={13} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="arch-ctrl-btn"
            onClick={() => nudge(0, -PAN_STEP)}
            aria-label="Pan down"
            title="Pan down"
          >
            <ArrowDown size={13} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="arch-ctrl-btn"
            onClick={() => nudge(-PAN_STEP, 0)}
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
          <span className="arch-zoom-readout">{Math.round(scale * 100)}%</span>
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
            title="Reset pan and zoom"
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
          <span className="arch-diagram-hint">Drag to pan · Ctrl + scroll to zoom</span>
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
              <span className="arch-diagram-hint">Press Esc to close</span>
            </div>
            {renderViewport(true)}
            {caption && <div className="arch-diagram-caption">{caption}</div>}
          </div>
        </div>
      )}
    </>
  );
}
