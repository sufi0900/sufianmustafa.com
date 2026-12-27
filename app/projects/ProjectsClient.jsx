/* eslint-disable @next/next/no-img-element */
/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Globe2,
  Layers,
  Network,
  Shield,
  Sparkles,
  Zap,
} from "lucide-react";
import { PROJECT_CATEGORIES, PROJECTS } from "./projectsData";
import "./projects.css";
import "./projectsArchBtn.css";

export default function ProjectsClient() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [previewSlug, setPreviewSlug] = useState(null);

  const visibleProjects =
    activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categoryId === activeCategory);

  const togglePreview = (slug) => {
    setPreviewSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <div className="work-root">
      {/* ── Hero ── */}
      <header className="work-hero">
        <div className="work-eyebrow">
          <Zap size={13} aria-hidden="true" /> Flagship Projects &amp; Systems
        </div>
        <h1 className="work-h1">Real systems, built from first principles.</h1>
        <p className="work-lede">
          Seven flagship builds spanning commercial AI SEO SaaS, local-first desktop AI agents,
          mobile-to-PC systems, enterprise research, and original frameworks. Every card groups
          its full sub-system architecture and opens into a dedicated deep-dive page.
        </p>

        {/* Category Filter Tabs */}
        <div className="work-filters" role="tablist" aria-label="Filter projects by category">
          {PROJECT_CATEGORIES.map((cat) => {
            const count =
              cat.id === "all"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.categoryId === cat.id).length;
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`work-filter-btn ${isActive ? "work-filter-btn--active" : ""}`}
              >
                <span>{cat.label}</span>
                <span className="work-filter-count">{count}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* ── Flagship Project Cards Grid ── */}
      <main className="work-grid-wrap">
        <div className="work-grid">
          {visibleProjects.map((project) => {
            const isOpen = previewSlug === project.slug;
            const isExternal = project.liveUrl?.startsWith("http");

            return (
              <article
                key={project.slug}
                className={`work-card ${project.featured ? "work-card--featured" : ""}`}
                style={{ "--case-color": project.color }}
              >
                {/* Top Meta Row */}
                <div className="work-card-top">
                  <div className="work-card-badges">
                    <span className="work-card-num">{project.num}</span>
                    <span className="work-card-category">{project.category}</span>
                  </div>
                  <span className="work-card-status">{project.status}</span>
                </div>

                {/* Title & Summary */}
                <div className="work-card-head">
                  <h2 className="work-card-title">
                    <Link href={`/projects/${project.slug}`} className="work-card-title-link">
                      {project.title}
                    </Link>
                  </h2>
                  <p className="work-card-tagline">{project.tagline}</p>
                  <p className="work-card-summary">{project.summary}</p>
                </div>

                {/* Grouped Sub-Systems ("What's Inside") */}
                <div className="work-card-inside">
                  <span className="work-card-inside-label">What&apos;s inside</span>
                  <div className="work-card-chips">
                    {project.whatsInside.map((item) => (
                      <span key={item.name} className="work-card-chip">
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Proof Metrics Row */}
                <div className="work-card-metrics">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="work-metric-tile">
                      <span className="work-metric-val">{m.value}</span>
                      <span className="work-metric-lbl">{m.label}</span>
                    </div>
                  ))}
                </div>

                {/* Smooth CSS-Grid Quick Preview Accordion */}
                <div
                  className={`work-preview-collapse ${
                    isOpen ? "work-preview-collapse--open" : ""
                  }`}
                  aria-hidden={!isOpen}
                >
                  <div className="work-preview-inner">
                    <div className="work-preview-block">
                      <span className="work-preview-label">Why it was built</span>
                      <p className="work-preview-text">{project.why}</p>
                    </div>
                    <div className="work-preview-block">
                      <span className="work-preview-label">Core stack</span>
                      <div className="work-stack">
                        {project.stack.map((t) => (
                          <span key={t} className="work-stack-chip">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Actions Footer */}
                <div className="work-card-actions">
                  <div className="work-card-primary-actions">
                    <Link href={`/projects/${project.slug}`} className="work-btn-primary">
                      <span>Read Deep Dive</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/projects/${project.slug}/architecture`}
                      className="work-btn-arch"
                    >
                      <Network size={14} aria-hidden="true" />
                      <span>Architecture</span>
                    </Link>
                  </div>

                  <div className="work-card-secondary-actions">
                    <button
                      type="button"
                      onClick={() => togglePreview(project.slug)}
                      className="work-btn-ghost"
                      aria-expanded={isOpen}
                    >
                      <span>{isOpen ? "Hide Preview" : "Quick Preview"}</span>
                      <ChevronDown
                        size={14}
                        className={`work-chevron ${isOpen ? "work-chevron--open" : ""}`}
                        aria-hidden="true"
                      />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="work-btn-icon"
                        aria-label={project.liveLabel || `Open ${project.title}`}
                        title={project.liveLabel || `Open ${project.title}`}
                      >
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </main>

      {/* ── Ecosystem Summary ── */}
      <section className="work-ecosystem">
        <div className="work-eco-badge">
          <Sparkles size={13} aria-hidden="true" /> Connected Builder Ecosystem
        </div>
        <h2 className="work-ecosystem-title">One builder. Seven compounding systems.</h2>
        <p className="work-ecosystem-body">
          SEO drives distribution. Full-stack engineering turns strategy into software. Applied AI
          agents expand what one builder can ship. Click any project above to explore its
          architecture, sub-systems, and engineering build log.
        </p>
        <div className="work-ecosystem-links">
          <Link href="/about" className="work-eco-link" style={{ "--eco-color": "#E3B341" }}>
            <Layers size={15} aria-hidden="true" /> Read the 14-Chapter Story{" "}
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
          <a
            href="https://doitwithai.tools"
            target="_blank"
            rel="noopener noreferrer"
            className="work-eco-link"
            style={{ "--eco-color": "#38BDF8" }}
          >
            <Globe2 size={15} aria-hidden="true" /> DoItWithAI.tools{" "}
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <a
            href="https://lionxe.com"
            target="_blank"
            rel="noopener noreferrer"
            className="work-eco-link"
            style={{ "--eco-color": "#60A5FA" }}
          >
            <Shield size={15} aria-hidden="true" /> LIONXE™ Blueprint{" "}
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
