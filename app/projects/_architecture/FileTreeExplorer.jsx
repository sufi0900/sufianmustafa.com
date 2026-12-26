"use client";

import React, { useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  FileCode2,
  FileJson,
  FileText,
  FlaskConical,
  Folder,
  FolderOpen,
  Puzzle,
  ShieldCheck,
  Terminal,
} from "lucide-react";

function NodeIcon({ node, isOpen }) {
  if (node.type === "folder") {
    const colorMap = {
      blue: "#58a6ff",
      violet: "#a371f7",
      emerald: "#3fb950",
      amber: "#d29922",
      cyan: "#39c5cf",
      rose: "#f778ba",
    };
    const color = colorMap[node.tone] || "#58a6ff";
    return isOpen ? (
      <FolderOpen size={15} style={{ color, flexShrink: 0 }} aria-hidden="true" />
    ) : (
      <Folder size={15} style={{ color, flexShrink: 0 }} aria-hidden="true" />
    );
  }

  switch (node.kind) {
    case "json":
      return <FileJson size={15} style={{ color: "#d29922", flexShrink: 0 }} aria-hidden="true" />;
    case "python":
      return <Terminal size={15} style={{ color: "#3fb950", flexShrink: 0 }} aria-hidden="true" />;
    case "security":
      return <ShieldCheck size={15} style={{ color: "#f778ba", flexShrink: 0 }} aria-hidden="true" />;
    case "test":
      return <FlaskConical size={15} style={{ color: "#39c5cf", flexShrink: 0 }} aria-hidden="true" />;
    case "extension":
      return <Puzzle size={15} style={{ color: "#a371f7", flexShrink: 0 }} aria-hidden="true" />;
    case "doc":
      return <FileText size={15} style={{ color: "#8b949e", flexShrink: 0 }} aria-hidden="true" />;
    default:
      return <FileCode2 size={15} style={{ color: "#79c0ff", flexShrink: 0 }} aria-hidden="true" />;
  }
}

function TreeRow({ node, depth, openMap, onToggle }) {
  const isFolder = node.type === "folder";
  const hasChildren = isFolder && Array.isArray(node.children) && node.children.length > 0;
  const isOpen = openMap[node.path] !== false;

  return (
    <>
      <div
        className={`arch-tree-row ${isFolder ? "arch-tree-row--folder" : ""}`}
        style={{ paddingLeft: `${14 + depth * 22}px` }}
        onClick={hasChildren ? () => onToggle(node.path) : undefined}
        role={hasChildren ? "button" : undefined}
        tabIndex={hasChildren ? 0 : undefined}
        onKeyDown={
          hasChildren
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onToggle(node.path);
                }
              }
            : undefined
        }
        aria-expanded={hasChildren ? isOpen : undefined}
      >
        <div className="arch-tree-left">
          <span className="arch-tree-caret" aria-hidden="true">
            {hasChildren ? (
              isOpen ? (
                <ChevronDown size={13} />
              ) : (
                <ChevronRight size={13} />
              )
            ) : (
              <span style={{ width: 13, display: "inline-block" }} />
            )}
          </span>
          <NodeIcon node={node} isOpen={isOpen} />
          <span className={`arch-tree-name ${isFolder ? "arch-tree-name--folder" : ""}`}>
            {node.name}
          </span>
          {node.badge && <span className="arch-tree-badge">{node.badge}</span>}
        </div>
        {node.note && <span className="arch-tree-note">{node.note}</span>}
      </div>

      {hasChildren &&
        isOpen &&
        node.children.map((child) => (
          <TreeRow
            key={child.path}
            node={child}
            depth={depth + 1}
            openMap={openMap}
            onToggle={onToggle}
          />
        ))}
    </>
  );
}

export default function FileTreeExplorer({ title, subtitle, nodes, copyText }) {
  const [openMap, setOpenMap] = useState({});
  const [copied, setCopied] = useState(false);

  const togglePath = (path) => {
    setOpenMap((prev) => ({
      ...prev,
      [path]: prev[path] === false ? true : false,
    }));
  };

  const handleCopy = async () => {
    if (!copyText) return;
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="arch-tree-card">
      <div className="arch-code-head">
        <div className="arch-diagram-title-wrap">
          <FolderOpen size={14} style={{ color: "#58a6ff" }} aria-hidden="true" />
          <span className="arch-code-title">{title}</span>
          {subtitle && <span className="arch-scope-pill">{subtitle}</span>}
        </div>
        {copyText && (
          <button type="button" className="arch-copy-btn" onClick={handleCopy}>
            {copied ? (
              <>
                <Check size={12} aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={12} aria-hidden="true" />
                <span>Copy Tree</span>
              </>
            )}
          </button>
        )}
      </div>

      <div className="arch-tree-body" role="tree" aria-label={title}>
        {nodes.map((node) => (
          <TreeRow
            key={node.path}
            node={node}
            depth={0}
            openMap={openMap}
            onToggle={togglePath}
          />
        ))}
      </div>
    </div>
  );
}
