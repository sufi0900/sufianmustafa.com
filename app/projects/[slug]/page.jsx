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
import DoItWithAIDeepDive from "../doitwithai-tools/DoItWithAIDeepDive";
import { DOITWITHAI_FAQS, R2_ASSETS } from "../doitwithai-tools/doitwithaiData";
import LionxeDeepDive from "../lionxe-framework/LionxeDeepDive";
import { LIONXE_FAQS, LIONXE_ASSETS } from "../lionxe-framework/lionxeData";
import EnterpriseAuditDeepDive from "../enterprise-87-site-audit/EnterpriseAuditDeepDive";
import { AUDIT_FAQS, AUDIT_ASSETS } from "../enterprise-87-site-audit/enterpriseAuditData";
import VoxfolioDeepDive from "../voxfolio-3d/VoxfolioDeepDive";
import { VOXFOLIO_FAQS, VOXFOLIO_ASSETS } from "../voxfolio-3d/voxfolioData";
import BizoveyaDeepDive from "../bizoveya/BizoveyaDeepDive";
import { BIZOVEYA_FAQS, BIZOVEYA_ASSETS } from "../bizoveya/bizoveyaData";
import PcControlDeepDive from "../personal-pc-control-system/PcControlDeepDive";
import { PC_CONTROL_FAQS, PC_CONTROL_ASSETS } from "../personal-pc-control-system/pcControlData";
import PcVoiceAgentDeepDive from "../pc-voice-agent/PcVoiceAgentDeepDive";
import { PC_VOICE_FAQS, PC_VOICE_ASSETS } from "../pc-voice-agent/pcVoiceAgentData";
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
  const isDoItWithAI = project.slug === "doitwithai-tools";
  const isLionxe = project.slug === "lionxe-framework";
  const isEnterpriseAudit = project.slug === "enterprise-87-site-audit";
  const isVoxfolio = project.slug === "voxfolio-3d";
  const isBizoveya = project.slug === "bizoveya";
  const isPcControl = project.slug === "personal-pc-control-system";
  const isPcVoice = project.slug === "pc-voice-agent";

  const title = isDoItWithAI
    ? "DoItWithAI.tools & AI Content Studio — 2.5-Year Solo SaaS & AI SEO Case Study | Sufian Mustafa"
    : isLionxe
    ? "LIONXE™ Quality Framework — 4-Gate, 400-Point Digital Audit Blueprint | Sufian Mustafa"
    : isEnterpriseAudit
    ? "87-Site Enterprise SEO Audit (226,200+ URLs) — 190-Page Forensic Case Study | Sufian Mustafa"
    : isVoxfolio
    ? "Voxfolio 3D — Voice-Directed 3D Portfolio Builder Architecture | Sufian Mustafa"
    : isBizoveya
    ? "Bizoveya — Dual-App AI Governance Platform & MCP Server Architecture | Sufian Mustafa"
    : isPcControl
    ? "Personal PC Control System (v3.20) — Zero-Trust Mobile-to-Windows Remote Bridge | Sufian Mustafa"
    : isPcVoice
    ? "PC Voice Agent (v5.13.0) — Local-First 9B Windows Desktop AI Agent OS | Sufian Mustafa"
    : `${project.title} — Deep Dive | Sufian Mustafa`;

  const description = isDoItWithAI
    ? "Inside the 2.5-year solo engineering and AI SEO build log of DoItWithAI.tools, tracing its evolution from hand-coded topical authority hub to 109 free browser SEO tools and a commercial multi-tenant Content Writer Studio."
    : isLionxe
    ? "Inside LIONXE™, a proprietary 4-gate, 16-criterion (400-point) digital quality and audit framework built by Sufian Mustafa with sequential cascade failure logic, epistemic scoring rules, and real-world enterprise validation."
    : isEnterpriseAudit
    ? "Inside a 190-page, 16-chapter forensic SEO and operations audit of an 87-domain, 226,200+ URL US home services network—exposing crawl bloat, 261 fragmented social accounts, and a 6-phase clean-slate consolidation roadmap."
    : isVoxfolio
    ? "Inside Voxfolio 3D: a 193-file Next.js 15, React Three Fiber, AssemblyAI, and Supabase voice-directed 3D portfolio builder with a unified Zod command bus, 35 voice tools, 4-provider AI gateway, and immutable snapshots."
    : isBizoveya
    ? "Inside Bizoveya (v1.26.0): a 573-file dual-app Next.js 15 pnpm monorepo uniting a business site builder, 3-role governed AI campaign workforce, spending policy gates, 77 Supabase RLS migrations, and a stateless OAuth 2.1 MCP server."
    : isPcControl
    ? "Inside Personal PC Control System (v3.20): a loopback-only FastAPI + SQLite companion, static-exported Next.js 16 mobile PWA, Chrome MV3 extension, direct Win32 SendInput 250ms lease watchdog, and Tailscale Serve private HTTPS."
    : isPcVoice
    ? "Inside PC Voice Agent (v5.13.0): iterated across 100+ versions from v0.1 to v5.13.0, a 54,000+ LOC local-first Windows AI Agent OS featuring 3–5s warm 9B turns, whisper-sensitive close-mic voice calls, unified 3-input chat, structured intent routing, 20-page crash-safe research, and 1,000+ automated tests."
    : project.summary;

  const ogImage = isDoItWithAI
    ? R2_ASSETS.homepageHero
    : isLionxe
    ? LIONXE_ASSETS.platformHero
    : isEnterpriseAudit
    ? AUDIT_ASSETS.heroArchitecture
    : isVoxfolio
    ? VOXFOLIO_ASSETS.heroStudio
    : isBizoveya
    ? BIZOVEYA_ASSETS.heroPlatform
    : isPcControl
    ? PC_CONTROL_ASSETS.heroDashboard
    : isPcVoice
    ? PC_VOICE_ASSETS.heroWorkspace
    : null;

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: isDoItWithAI
        ? "DoItWithAI.tools & AI Content Studio — Flagship Build Log | Sufian Mustafa"
        : isLionxe
        ? "LIONXE™ Quality Framework — 4-Gate, 400-Point Audit Blueprint | Sufian Mustafa"
        : isEnterpriseAudit
        ? "87-Site Enterprise SEO Audit (226,200+ URLs) — Forensic Case Study | Sufian Mustafa"
        : isVoxfolio
        ? "Voxfolio 3D — Voice-Directed 3D Portfolio Builder | Sufian Mustafa"
        : isBizoveya
        ? "Bizoveya — Dual-App AI Governance Platform & MCP Server | Sufian Mustafa"
        : isPcControl
        ? "Personal PC Control System (v3.20) — Mobile-to-Windows Bridge | Sufian Mustafa"
        : isPcVoice
        ? "PC Voice Agent (v5.13.0) — Local-First 9B Windows Desktop AI Agent OS | Sufian Mustafa"
        : `${project.title} — Deep Dive | Sufian Mustafa`,
      description: project.tagline,
      url: canonicalUrl,
      siteName: "Sufian Mustafa",
      locale: "en_US",
      type: "article",
      ...(ogImage
        ? {
            images: [
              {
                url: ogImage.src,
                width: ogImage.width,
                height: ogImage.height,
                alt: ogImage.alt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Deep Dive | Sufian Mustafa`,
      description: project.tagline,
      creator: "@SufianWebDev",
      ...(ogImage ? { images: [ogImage.src] } : {}),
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
  const isDoItWithAI = project.slug === "doitwithai-tools";
  const isLionxe = project.slug === "lionxe-framework";
  const isEnterpriseAudit = project.slug === "enterprise-87-site-audit";
  const isVoxfolio = project.slug === "voxfolio-3d";
  const isBizoveya = project.slug === "bizoveya";
  const isPcControl = project.slug === "personal-pc-control-system";
  const isPcVoice = project.slug === "pc-voice-agent";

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

  if (isDoItWithAI) {
    const techArticleSchema = {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "DoItWithAI.tools & AI Content Studio — 2.5-Year Solo AI SEO & SaaS Build Log",
      description: project.summary,
      url: `${baseUrl}/projects/${project.slug}`,
      image: R2_ASSETS.homepageHero.src,
      datePublished: "2024-07-03",
      dateModified: "2026-12-26",
      author: {
        "@type": "Person",
        "@id": `${baseUrl}/#person`,
        name: "Sufian Mustafa",
        jobTitle: "Founder & AI SEO Builder",
        url: baseUrl,
      },
      about: {
        "@type": "SoftwareApplication",
        name: "DoItWithAI.tools",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: "https://doitwithai.tools",
        offers: {
          "@type": "AggregateOffer",
          lowPrice: "0",
          highPrice: "49",
          priceCurrency: "USD",
        },
      },
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: DOITWITHAI_FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    };

    return (
      <>
        <Script
          id="schema-project-doitwithai-article"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(techArticleSchema) }}
          strategy="afterInteractive"
        />
        <Script
          id="schema-project-doitwithai-faq"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
          strategy="afterInteractive"
        />
        <Script
          id="schema-breadcrumb-doitwithai"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
          strategy="afterInteractive"
        />
        <DoItWithAIDeepDive
          project={project}
          prevProject={prevProject}
          nextProject={nextProject}
        />
      </>
    );
  }

  if (isLionxe) {
    const lionxeArticleSchema = {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "LIONXE™ Quality Framework — 4-Gate, 16-Criterion (400-Point) Digital Audit Blueprint",
      description: project.summary,
      url: `${baseUrl}/projects/${project.slug}`,
      image: LIONXE_ASSETS.platformHero.src,
      datePublished: "2025-09-01",
      dateModified: "2026-12-26",
      author: {
        "@type": "Person",
        "@id": `${baseUrl}/#person`,
        name: "Sufian Mustafa",
        jobTitle: "Founder & AI SEO Builder",
        url: baseUrl,
      },
      about: {
        "@type": "CreativeWork",
        name: "LIONXE™ Quality Framework",
        url: "https://lionxe.com",
        genre: "Digital Quality & Audit Methodology",
      },
    };

    const lionxeFaqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: LIONXE_FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    };

    return (
      <>
        <Script
          id="schema-project-lionxe-article"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(lionxeArticleSchema) }}
          strategy="afterInteractive"
        />
        <Script
          id="schema-project-lionxe-faq"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(lionxeFaqSchema) }}
          strategy="afterInteractive"
        />
        <Script
          id="schema-breadcrumb-lionxe"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
          strategy="afterInteractive"
        />
        <LionxeDeepDive
          project={project}
          prevProject={prevProject}
          nextProject={nextProject}
        />
      </>
    );
  }

  if (isEnterpriseAudit) {
    const auditArticleSchema = {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline:
        "87-Site Enterprise SEO Audit (226,200+ URLs) — 190-Page Forensic Case Study & Consolidation Roadmap",
      description: project.summary,
      url: `${baseUrl}/projects/${project.slug}`,
      image: AUDIT_ASSETS.heroArchitecture.src,
      datePublished: "2025-11-01",
      dateModified: "2026-12-26",
      author: {
        "@type": "Person",
        "@id": `${baseUrl}/#person`,
        name: "Sufian Mustafa",
        jobTitle: "Founder & AI SEO Builder",
        url: baseUrl,
      },
      about: {
        "@type": "CreativeWork",
        name: "87-Site Enterprise SEO & Operations Diagnostic Report",
        genre: "Enterprise SEO Audit Case Study",
      },
    };

    const auditFaqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: AUDIT_FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    };

    return (
      <>
        <Script
          id="schema-project-enterprise-audit-article"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(auditArticleSchema) }}
          strategy="afterInteractive"
        />
        <Script
          id="schema-project-enterprise-audit-faq"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(auditFaqSchema) }}
          strategy="afterInteractive"
        />
        <Script
          id="schema-breadcrumb-enterprise-audit"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
          strategy="afterInteractive"
        />
        <EnterpriseAuditDeepDive
          project={project}
          prevProject={prevProject}
          nextProject={nextProject}
        />
      </>
    );
  }

  if (isVoxfolio) {
    const voxfolioArticleSchema = {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline:
        "Voxfolio 3D: Engineering a Voice-Directed 3D Portfolio Builder With AssemblyAI, React Three Fiber & Supabase",
      description: project.summary,
      url: `${baseUrl}/projects/${project.slug}`,
      image: VOXFOLIO_ASSETS.heroStudio.src,
      datePublished: "2025-10-01",
      dateModified: "2026-12-26",
      author: {
        "@type": "Person",
        "@id": `${baseUrl}/#person`,
        name: "Sufian Mustafa",
        jobTitle: "Founder & AI SEO Builder",
        url: baseUrl,
      },
      about: {
        "@type": "SoftwareApplication",
        name: "Voxfolio 3D",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        url: "https://github.com/sufi0900/voice-directed-3d-portfolio-builder",
      },
    };

    const voxfolioFaqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: VOXFOLIO_FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    };

    return (
      <>
        <Script
          id="schema-project-voxfolio-article"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(voxfolioArticleSchema) }}
          strategy="afterInteractive"
        />
        <Script
          id="schema-project-voxfolio-faq"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(voxfolioFaqSchema) }}
          strategy="afterInteractive"
        />
        <Script
          id="schema-breadcrumb-voxfolio"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
          strategy="afterInteractive"
        />
        <VoxfolioDeepDive
          project={project}
          prevProject={prevProject}
          nextProject={nextProject}
        />
      </>
    );
  }

  if (isBizoveya) {
    const bizoveyaArticleSchema = {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline:
        "Bizoveya: Dual-App AI Governance Platform, 3-Role Campaign Workforce & Stateless JSON-RPC 2.0 MCP Server",
      description: project.summary,
      url: `${baseUrl}/projects/${project.slug}`,
      image: BIZOVEYA_ASSETS.heroPlatform.src,
      datePublished: "2025-12-01",
      dateModified: "2026-12-26",
      author: {
        "@type": "Person",
        "@id": `${baseUrl}/#person`,
        name: "Sufian Mustafa",
        jobTitle: "Founder & AI SEO Builder",
        url: baseUrl,
      },
      about: {
        "@type": "SoftwareApplication",
        name: "Bizoveya",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: "https://github.com/sufi0900/bizoveya",
      },
    };

    const bizoveyaFaqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: BIZOVEYA_FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    };

    return (
      <>
        <Script
          id="schema-project-bizoveya-article"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(bizoveyaArticleSchema) }}
          strategy="afterInteractive"
        />
        <Script
          id="schema-project-bizoveya-faq"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(bizoveyaFaqSchema) }}
          strategy="afterInteractive"
        />
        <Script
          id="schema-breadcrumb-bizoveya"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
          strategy="afterInteractive"
        />
        <BizoveyaDeepDive
          project={project}
          prevProject={prevProject}
          nextProject={nextProject}
        />
      </>
    );
  }

  if (isPcControl) {
    const pcControlArticleSchema = {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline:
        "Personal PC Control System (v3.20): Zero-Trust Mobile-to-Windows Remote Bridge With FastAPI, Next.js 16 & Chrome MV3",
      description: project.summary,
      url: `${baseUrl}/projects/${project.slug}`,
      image: PC_CONTROL_ASSETS.heroDashboard.src,
      datePublished: "2025-10-05",
      dateModified: "2026-12-26",
      author: {
        "@type": "Person",
        "@id": `${baseUrl}/#person`,
        name: "Sufian Mustafa",
        jobTitle: "Founder & AI SEO Builder",
        url: baseUrl,
      },
      about: {
        "@type": "SoftwareApplication",
        name: "Personal PC Control System (PC Assistant v3.20)",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Windows 11, Android",
      },
    };

    const pcControlFaqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: PC_CONTROL_FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    };

    return (
      <>
        <Script
          id="schema-project-pc-control-article"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pcControlArticleSchema) }}
          strategy="afterInteractive"
        />
        <Script
          id="schema-project-pc-control-faq"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pcControlFaqSchema) }}
          strategy="afterInteractive"
        />
        <Script
          id="schema-breadcrumb-pc-control"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
          strategy="afterInteractive"
        />
        <PcControlDeepDive
          project={project}
          prevProject={prevProject}
          nextProject={nextProject}
        />
      </>
    );
  }

  if (isPcVoice) {
    const pcVoiceArticleSchema = {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline:
        "PC Voice Agent (v5.13.0): Engineering a Local-First 9B Windows Desktop AI Agent OS With Electron, FastAPI & Ollama",
      description: project.summary,
      url: `${baseUrl}/projects/${project.slug}`,
      image: PC_VOICE_ASSETS.heroWorkspace.src,
      datePublished: "2025-08-15",
      dateModified: "2026-12-26",
      author: {
        "@type": "Person",
        "@id": `${baseUrl}/#person`,
        name: "Sufian Mustafa",
        jobTitle: "Founder & AI SEO Builder",
        url: baseUrl,
      },
      about: {
        "@type": "SoftwareApplication",
        name: "PC Voice Agent (v5.13.0)",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Windows 11",
      },
    };

    const pcVoiceFaqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: PC_VOICE_FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    };

    return (
      <>
        <Script
          id="schema-project-pc-voice-article"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pcVoiceArticleSchema) }}
          strategy="afterInteractive"
        />
        <Script
          id="schema-project-pc-voice-faq"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pcVoiceFaqSchema) }}
          strategy="afterInteractive"
        />
        <Script
          id="schema-breadcrumb-pc-voice"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
          strategy="afterInteractive"
        />
        <PcVoiceAgentDeepDive
          project={project}
          prevProject={prevProject}
          nextProject={nextProject}
        />
      </>
    );
  }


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
