// app/projects/[slug]/page.jsx — Dedicated Deep-Dive & Build-Log Page for Each Flagship Project
import React from "react";
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Wrench,
} from "lucide-react";
import { PROJECTS, getProjectBySlug } from "../projectsData";
import "../projects.css";

function getBaseUrl() {
  if (process.env.NODE_ENV === "production") return "https://sufianmustafa.com";
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  return "http://localhost:3000";
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }) {
  const project = getProjectBySlug(params.slug);
  if (!project) return { title: "Project Not Found — Sufian Mustafa" };

  const baseUrl = getBaseUrl();
  const canonicalUrl = `${baseUrl}/projects/${project.slug}`;

  return {
    title: `${project.title} — Deep Dive | Sufian Mustafa`,
    description: project.summary,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${project.title} — Deep Dive | Sufian Mustafa`,
      description: project.tagline,
      url: canonicalUrl,
      siteName: "Sufian Mustafa",
      locale: "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Deep Dive | Sufian Mustafa`,
      description: project.tagline,
      creator: "@SufianWebDev",
    },
  };
}

export default function ProjectDeepDivePage({ params }) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const baseUrl = getBaseUrl();
  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  const isExternal = project.liveUrl?.startsWith("http");

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: `${baseUrl}/projects/${project.slug}`,
    genre: project.genre,
    dateCreated: project.dateCreated,
    author: {
      "@type": "Person",
      name: "Sufian Mustafa",
      jobTitle: "Founder & AI SEO Builder",
      url: baseUrl,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${baseUrl}/projects` },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${baseUrl}/projects/${project.slug}`,
      },
    ],
  };

  return (
    <div className="work-root" style={{ "--case-color": project.color }}>
      <Script
        id={`schema-project-${project.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id={`schema-breadcrumb-${project.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        strategy="afterInteractive"
      />

      <main className="work-detail-container">
        <Link href="/projects" className="work-back-link">
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Back to all 7 projects</span>
        </Link>

        {/* Hero */}
        <header className="work-detail-hero">
          <div className="work-card-top">
            <div className="work-card-badges">
              <span className="work-card-num">Project {project.num}</span>
              <span className="work-card-category">{project.category}</span>
            </div>
            <span className="work-card-status">{project.status}</span>
          </div>

          <h1 className="work-detail-title">{project.title}</h1>
          <p className="work-detail-tagline">{project.tagline}</p>

          <div className="work-card-metrics">
            {project.metrics.map((m) => (
              <div key={m.label} className="work-metric-tile">
                <span className="work-metric-val">{m.value}</span>
                <span className="work-metric-lbl">{m.label}</span>
              </div>
            ))}
          </div>

          <div className="work-detail-cta-row">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="work-btn-primary"
              >
                <span>{project.liveLabel || `Open ${project.title}`}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            <Link href="/contact" className="work-btn-ghost">
              <span>Discuss this build</span>
            </Link>
          </div>
        </header>

        {/* Overview & Why */}
        <section className="work-detail-section">
          <div className="work-detail-eyebrow">Overview</div>
          <h2 className="work-detail-h2">What it is &amp; why it was built</h2>
          <p className="work-detail-p">{project.what}</p>
          <p className="work-detail-p" style={{ marginTop: "12px" }}>
            {project.why}
          </p>
        </section>

        {/* Grouped Sub-Systems */}
        <section className="work-detail-section">
          <div className="work-detail-eyebrow">System Scope</div>
          <h2 className="work-detail-h2">What&apos;s inside this project</h2>
          <div className="work-subsystems-grid">
            {project.whatsInside.map((sub) => (
              <div key={sub.name} className="work-subsystem-card">
                <h3 className="work-subsystem-name">{sub.name}</h3>
                <p className="work-subsystem-detail">{sub.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Architecture & Execution */}
        <section className="work-detail-section">
          <div className="work-detail-eyebrow">Architecture</div>
          <h2 className="work-detail-h2">How it works</h2>
          <ul className="work-detail-list">
            {project.how.map((step, i) => (
              <li key={i}>
                <CheckCircle2 size={15} className="work-detail-list-icon" aria-hidden="true" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Engineering Hurdles & Full Build Log */}
        <section className="work-detail-section">
          <div className="work-detail-eyebrow">Engineering Build Log</div>
          <h2 className="work-detail-h2">Key hurdles &amp; technical lessons</h2>
          <ul className="work-detail-list">
            {project.hurdles.map((hurdle, i) => (
              <li key={i}>
                <Wrench size={15} className="work-detail-list-icon" aria-hidden="true" />
                <span>{hurdle}</span>
              </li>
            ))}
          </ul>
          <div className="work-buildlog-note">
            <strong>Full long-form build log in progress:</strong> This dedicated deep-dive page
            will expand with architecture breakdowns, screenshots, and full write-ups of every
            engineering hurdle solved while building {project.title}.
          </div>
        </section>

        {/* Stack & Proof */}
        <section className="work-detail-section">
          <div className="work-detail-eyebrow">Stack &amp; Signal</div>
          <h2 className="work-detail-h2">Tools &amp; what it proves</h2>
          <div className="work-stack" style={{ marginBottom: "16px" }}>
            {project.stack.map((tech) => (
              <span key={tech} className="work-stack-chip">
                {tech}
              </span>
            ))}
          </div>
          <p className="work-detail-p">{project.proves}</p>
        </section>

        {/* Prev / Next Navigation */}
        <nav className="work-detail-nav" aria-label="Adjacent projects">
          {prevProject ? (
            <Link href={`/projects/${prevProject.slug}`} className="work-detail-nav-card">
              <span className="work-detail-nav-dir">← Previous Project</span>
              <span className="work-detail-nav-title">{prevProject.title}</span>
            </Link>
          ) : (
            <div />
          )}
          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="work-detail-nav-card work-detail-nav-card--next"
            >
              <span className="work-detail-nav-dir">Next Project →</span>
              <span className="work-detail-nav-title">{nextProject.title}</span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </main>
    </div>
  );
}
