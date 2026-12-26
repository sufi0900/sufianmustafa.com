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
      blue: "#60a5fa",
      violet: "#a78bfa",
      emerald: "#34d399",
      amber: "#fbbf24",
      cyan: "#22d3ee",
      rose: "#f472b6",
    };
    const color = colorMap[node.tone] || "#60a5fa";
    return isOpen ? (
      <FolderOpen size={18} style={{ color, flexShrink: 0 }} aria-hidden="true" />
    ) : (
      <Folder size={18} style={{ color, flexShrink: 0 }} aria-hidden="true" />
    );
  }

  switch (node.kind) {
    case "json":
      return <FileJson size={17} style={{ color: "#fbbf24", flexShrink: 0 }} aria-hidden="true" />;
    case "python":
      return <Terminal size={17} style={{ color: "#34d399", flexShrink: 0 }} aria-hidden="true" />;
    case "security":
      return <ShieldCheck size={17} style={{ color: "#f472b6", flexShrink: 0 }} aria-hidden="true" />;
    case "test":
      return <FlaskConical size={17} style={{ color: "#22d3ee", flexShrink: 0 }} aria-hidden="true" />;
    case "extension":
      return <Puzzle size={17} style={{ color: "#a78bfa", flexShrink: 0 }} aria-hidden="true" />;
    case "doc":
      return <FileText size={17} style={{ color: "#94a3b8", flexShrink: 0 }} aria-hidden="true" />;
    default:
      return <FileCode2 size={17} style={{ color: "#93c5fd", flexShrink: 0 }} aria-hidden="true" />;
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
        style={{ paddingLeft: `${18 + depth * 26}px` }}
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
                <ChevronDown size={15} />
              ) : (
                <ChevronRight size={15} />
              )
            ) : (
              <span style={{ width: 15, display: "inline-block" }} />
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
          <FolderOpen size={16} style={{ color: "#60a5fa" }} aria-hidden="true" />
          <span className="arch-code-title">{title}</span>
          {subtitle && <span className="arch-scope-pill">{subtitle}</span>}
        </div>
        {copyText && (
          <button type="button" className="arch-copy-btn" onClick={handleCopy}>
            {copied ? (
              <>
                <Check size={13} aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={13} aria-hidden="true" />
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
