import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, LayoutGrid } from "lucide-react";
import "./projects.css";

export default function ProjectAdjacentNav({ prevProject, nextProject }) {
  return (
    <nav className="work-detail-nav" aria-label="Adjacent projects">
      {prevProject ? (
        <Link
          href={`/projects/${prevProject.slug}`}
          className="work-detail-nav-card work-detail-nav-card--prev"
          style={{ "--nav-accent": prevProject.color || "#E3B341" }}
        >
          <div className="work-detail-nav-top">
            <span className="work-detail-nav-arrow" aria-hidden="true">
              <ArrowLeft size={14} />
            </span>
            <span className="work-detail-nav-dir">Previous Project</span>
            {prevProject.num && (
              <span className="work-detail-nav-badge">
                {prevProject.num}
                {prevProject.category ? ` · ${prevProject.category}` : ""}
              </span>
            )}
          </div>
          <span className="work-detail-nav-title">{prevProject.title}</span>
          {prevProject.tagline && (
            <span className="work-detail-nav-tagline">{prevProject.tagline}</span>
          )}
        </Link>
      ) : (
        <Link
          href="/projects"
          className="work-detail-nav-card work-detail-nav-card--prev work-detail-nav-card--index"
          style={{ "--nav-accent": "#E3B341" }}
        >
          <div className="work-detail-nav-top">
            <span className="work-detail-nav-arrow" aria-hidden="true">
              <LayoutGrid size={14} />
            </span>
            <span className="work-detail-nav-dir">Portfolio Index</span>
            <span className="work-detail-nav-badge">07 Flagships</span>
          </div>
          <span className="work-detail-nav-title">Explore All 7 Flagship Projects</span>
          <span className="work-detail-nav-tagline">
            Compare all AI SaaS products, local-first agent systems, and research blueprints.
          </span>
        </Link>
      )}

      {nextProject ? (
        <Link
          href={`/projects/${nextProject.slug}`}
          className="work-detail-nav-card work-detail-nav-card--next"
          style={{ "--nav-accent": nextProject.color || "#E3B341" }}
        >
          <div className="work-detail-nav-top">
            {nextProject.num && (
              <span className="work-detail-nav-badge">
                {nextProject.num}
                {nextProject.category ? ` · ${nextProject.category}` : ""}
              </span>
            )}
            <span className="work-detail-nav-dir">Next Project</span>
            <span className="work-detail-nav-arrow" aria-hidden="true">
              <ArrowRight size={14} />
            </span>
          </div>
          <span className="work-detail-nav-title">{nextProject.title}</span>
          {nextProject.tagline && (
            <span className="work-detail-nav-tagline">{nextProject.tagline}</span>
          )}
        </Link>
      ) : (
        <Link
          href="/projects"
          className="work-detail-nav-card work-detail-nav-card--next work-detail-nav-card--index"
          style={{ "--nav-accent": "#E3B341" }}
        >
          <div className="work-detail-nav-top">
            <span className="work-detail-nav-badge">07 Flagships</span>
            <span className="work-detail-nav-dir">Portfolio Index</span>
            <span className="work-detail-nav-arrow" aria-hidden="true">
              <LayoutGrid size={14} />
            </span>
          </div>
          <span className="work-detail-nav-title">Explore All 7 Flagship Projects</span>
          <span className="work-detail-nav-tagline">
            Return to the full flagship index across AI SaaS, applied systems, and SEO research.
          </span>
        </Link>
      )}
    </nav>
  );
}
