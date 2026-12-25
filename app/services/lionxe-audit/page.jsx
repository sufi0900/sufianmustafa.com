/* eslint-disable react/no-unescaped-entities */
import React from "react";
import Link from "next/link";
import Script from "next/script";
import {
  Shield,
  CheckCircle2,
  ArrowUpRight,
  ChevronRight,
  Clock,
  FileSearch,
  Layers,
  AlertTriangle,
} from "lucide-react";

function getBaseUrl() {
  if (process.env.NODE_ENV === "production") return "https://sufianmustafa.com";
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  return "http://localhost:3000";
}

export const metadata = {
  title: "Async Technical & AI SEO Audit (LIONXE™) — Sufian Mustafa",
  description:
    "Forensic async technical SEO and AI search (AEO/GEO) audit using the 4-gate LIONXE™ rubric—delivered with a prioritized 90-day roadmap and Loom walkthrough.",
  alternates: {
    canonical: `${getBaseUrl()}/services/lionxe-audit`,
  },
  openGraph: {
    title: "Async Technical & AI SEO Audit (LIONXE™) — Sufian Mustafa",
    description:
      "Uncover crawl bottlenecks, keyword cannibalization, entity schema gaps, and AI search blockers with an async forensic audit.",
    url: `${getBaseUrl()}/services/lionxe-audit`,
    siteName: "Sufian Mustafa",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Async Technical & AI SEO Audit (LIONXE™) — Sufian Mustafa",
    description:
      "Forensic async technical SEO and AI search (AEO/GEO) diagnostic delivered in 5–7 business days.",
    creator: "@SufianWebDev",
  },
};

const AUDIT_GATES = [
  {
    gate: "Gate 1 · Logic & Longevity",
    detail:
      "Evaluates URL architecture, domain consolidation vs. fragmentation, and whether your site structure compounds or creates long-term technical debt.",
  },
  {
    gate: "Gate 2 · Internal Optimization",
    detail:
      "Audits crawl budget, XML sitemaps, canonical rules, Core Web Vitals, internal link depth, and JSON-LD structured data coverage.",
  },
  {
    gate: "Gate 3 · Non-Negotiable Integrity",
    detail:
      "Flags doorway-page patterns, keyword cannibalization, thin programmatic pages, and spam or compliance risks before search updates hit.",
  },
  {
    gate: "Gate 4 · Exceptional Execution",
    detail:
      "Reviews answer-first structure, E-E-A-T signals, and AEO/GEO readiness so Google AI Overviews, ChatGPT, and Perplexity can cite your pages accurately.",
  },
];

const DELIVERABLES = [
  "Full technical crawl, indexation, redirect, and canonical health breakdown",
  "Keyword cannibalization and duplicate/thin URL mapping across your domain",
  "AEO & GEO citation-readiness review for Google AI Overviews, ChatGPT, and Perplexity",
  "Tailored JSON-LD Schema.org entity graph blueprint for your key templates",
  "Prioritized 90-day fix roadmap ranked by impact vs. engineering effort",
  "Recorded Loom video walkthrough explaining every critical finding clearly",
];

export default function LionxeAuditPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Async Technical & AI SEO Audit (LIONXE™ Methodology)",
    description:
      "Forensic async technical SEO and AI search audit covering crawlability, indexation, cannibalization, JSON-LD entity graphs, and AEO/GEO readiness.",
    url: `${getBaseUrl()}/services/lionxe-audit`,
    provider: {
      "@type": "Person",
      name: "Sufian Mustafa",
      jobTitle: "Founder & AI SEO Builder",
      url: "https://sufianmustafa.com",
    },
  };

  return (
    <div className="min-h-screen bg-[#050a18] text-slate-200 selection:bg-amber-500/30">
      <Script
        id="schema-lionxe-audit"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        strategy="afterInteractive"
      />

      <section className="pt-14 pb-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-6"
        >
          <Link href="/" className="hover:text-amber-400 transition-colors">
            Home
          </Link>
          <ChevronRight size={13} />
          <Link href="/services" className="hover:text-amber-400 transition-colors">
            Services
          </Link>
          <ChevronRight size={13} />
          <span className="text-amber-400">Async Technical &amp; AI SEO Audit</span>
        </nav>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/25 text-amber-300 text-xs font-bold uppercase tracking-wider mb-5">
          <Shield size={13} />
          LIONXE™ 4-Gate Diagnostic
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.1] mb-5">
          Async Technical &amp; AI SEO Audit
        </h1>

        <p className="text-lg text-slate-300 max-w-3xl leading-relaxed mb-8">
          A deep, manual forensic audit built on the same methodology I used to diagnose an
          87-website, 226,200+ URL network. You get a clear written report, prioritized fix
          roadmap, and Loom walkthrough—without automated PDF fluff or endless calls.
        </p>

        {/* Scope & Timeline Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          <div className="rounded-xl border border-white/[0.1] bg-[#0a1122] p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Clock size={14} />
              Turnaround
            </div>
            <div className="text-lg font-black text-white mt-1.5">5–7 Business Days</div>
            <p className="text-xs text-slate-400 mt-1">Async delivery via report + Loom</p>
          </div>
          <div className="rounded-xl border border-white/[0.1] bg-[#0a1122] p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <FileSearch size={14} />
              Pricing
            </div>
            <div className="text-lg font-black text-white mt-1.5">Custom Quote</div>
            <p className="text-xs text-slate-400 mt-1">Scoped transparently by site size</p>
          </div>
          <div className="rounded-xl border border-white/[0.1] bg-[#0a1122] p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Layers size={14} />
              Proven Methodology
            </div>
            <div className="text-lg font-black text-white mt-1.5">LIONXE™ 4-Gate</div>
            <p className="text-xs text-slate-400 mt-1">16 structural evaluation criteria</p>
          </div>
        </div>

        {/* 4 Gates */}
        <div className="mb-12">
          <h2 className="text-2xl font-black text-white mb-5">
            What the 4-Gate Audit Evaluates
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {AUDIT_GATES.map((g) => (
              <div
                key={g.gate}
                className="rounded-xl border border-white/[0.09] bg-[#0a1122] p-6"
              >
                <h3 className="text-base font-bold text-amber-300 mb-2">{g.gate}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{g.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Deliverables */}
        <div className="rounded-2xl border border-white/[0.1] bg-[#0a1122] p-7 mb-12">
          <h2 className="text-2xl font-black text-white mb-5">Exact Deliverables</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {DELIVERABLES.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 size={16} className="text-amber-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Proof + CTA */}
        <div className="rounded-2xl border border-white/[0.1] bg-[#0a1122] p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
              <AlertTriangle size={13} />
              See the Proof First
            </div>
            <h2 className="text-2xl font-black text-white">
              Want an Honest Diagnostic of Your Site?
            </h2>
            <p className="text-sm text-slate-300 mt-2 max-w-xl">
              Review the{" "}
              <Link
                href="/projects/enterprise-87-site-audit"
                className="text-amber-300 hover:underline font-semibold"
              >
                87-Site Enterprise SEO Audit
              </Link>{" "}
              and{" "}
              <Link
                href="/projects/lionxe-framework"
                className="text-amber-300 hover:underline font-semibold"
              >
                LIONXE™ Quality Framework
              </Link>{" "}
              deep dives, or send your URL for a custom scope quote.
            </p>
          </div>
          <Link
            href="/contact?service=lionxe-audit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm shrink-0 transition-colors duration-200"
          >
            Request Audit Quote
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
