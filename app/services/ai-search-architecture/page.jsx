/* eslint-disable react/no-unescaped-entities */
import React from "react";
import Link from "next/link";
import Script from "next/script";
import {
  Globe,
  CheckCircle2,
  ArrowUpRight,
  ChevronRight,
  Clock,
  Code2,
  Zap,
} from "lucide-react";

function getBaseUrl() {
  if (process.env.NODE_ENV === "production") return "https://sufianmustafa.com";
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  return "http://localhost:3000";
}

export const metadata = {
  title: "AI SEO & Next.js Search Architecture Sprint — Sufian Mustafa",
  description:
    "Hands-on Next.js technical SEO, 7+ JSON-LD entity schemas, 3-tier edge caching (SWR + Redis + Cloudflare), and AEO/GEO search architecture by Sufian Mustafa.",
  alternates: {
    canonical: `${getBaseUrl()}/services/ai-search-architecture`,
  },
  openGraph: {
    title: "AI SEO & Next.js Search Architecture Sprint — Sufian Mustafa",
    description:
      "Ship technical SEO, structured entity graphs, Core Web Vitals, and AI search readiness directly in your Next.js codebase.",
    url: `${getBaseUrl()}/services/ai-search-architecture`,
    siteName: "Sufian Mustafa",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI SEO & Next.js Search Architecture Sprint — Sufian Mustafa",
    description:
      "Hands-on 2–3 week Next.js technical SEO and AEO/GEO implementation sprint.",
    creator: "@SufianWebDev",
  },
};

const PILLARS = [
  {
    title: "Next.js App Router & SSR/ISR Search Layer",
    detail:
      "Clean server-rendered HTML, dynamic generateMetadata pipelines, canonical consistency, and crawlable dynamic routes without client-only blank shells.",
  },
  {
    title: "7+ JSON-LD Entity & Knowledge Graphs",
    detail:
      "Structured Organization, Person, SoftwareApplication, CreativeWork, FAQPage, ItemList, and BreadcrumbList schemas wired directly into templates.",
  },
  {
    title: "3-Tier Caching & Core Web Vitals",
    detail:
      "Layered SWR client caching, Upstash Redis server caching, and Cloudflare Workers/CDN edge rules to keep latency low and CLS near zero.",
  },
  {
    title: "AEO / GEO & Pillar-Cluster Topology",
    detail:
      "Answer-first content layouts, clean internal linking hubs, and dynamic XML sitemaps designed for Google, ChatGPT, and Perplexity citations.",
  },
];

const DELIVERABLES = [
  "Production pull requests implementing technical SEO and metadata fixes",
  "Automated JSON-LD entity schemas across core templates and dynamic routes",
  "Dynamic XML sitemap and robots configuration with zero duplicate/broken paths",
  "Caching and Core Web Vitals tuning (LCP, INP, CLS)",
  "Topical pillar-cluster URL and internal linking blueprint",
  "Clean developer handoff notes and Loom walkthrough of all changes",
];

export default function AiSearchArchitecturePage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI SEO & Next.js Search Architecture Sprint",
    description:
      "Hands-on Next.js technical SEO, JSON-LD entity graph engineering, 3-tier edge caching, and AEO/GEO search architecture.",
    url: `${getBaseUrl()}/services/ai-search-architecture`,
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
        id="schema-ai-search-arch"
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
          <span className="text-amber-400">AI SEO &amp; Next.js Architecture</span>
        </nav>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/25 text-amber-300 text-xs font-bold uppercase tracking-wider mb-5">
          <Globe size={13} />
          Hands-On Engineering Sprint
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.1] mb-5">
          AI SEO &amp; Next.js Search Architecture Sprint
        </h1>

        <p className="text-lg text-slate-300 max-w-3xl leading-relaxed mb-8">
          For teams who don&apos;t just want another slide deck—I step directly into your Next.js
          or React codebase to implement technical SEO, structured entity graphs, fast caching,
          and AEO/GEO-ready templates.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          <div className="rounded-xl border border-white/[0.1] bg-[#0a1122] p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Clock size={14} />
              Timeline
            </div>
            <div className="text-lg font-black text-white mt-1.5">2–3 Weeks</div>
            <p className="text-xs text-slate-400 mt-1">Focused, async-first build sprint</p>
          </div>
          <div className="rounded-xl border border-white/[0.1] bg-[#0a1122] p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Code2 size={14} />
              Pricing
            </div>
            <div className="text-lg font-black text-white mt-1.5">Custom Quote</div>
            <p className="text-xs text-slate-400 mt-1">Scoped by codebase &amp; deliverables</p>
          </div>
          <div className="rounded-xl border border-white/[0.1] bg-[#0a1122] p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Zap size={14} />
              Live Benchmark
            </div>
            <div className="text-lg font-black text-white mt-1.5">DoItWithAI.tools</div>
            <p className="text-xs text-slate-400 mt-1">100+ tools, Studio &amp; 3-tier cache</p>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-black text-white mb-5">
            Core Engineering Layers Included
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PILLARS.map((p) => (
              <div
                key={p.title}
                className="rounded-xl border border-white/[0.09] bg-[#0a1122] p-6"
              >
                <h3 className="text-base font-bold text-amber-300 mb-2">{p.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.1] bg-[#0a1122] p-7 mb-12">
          <h2 className="text-2xl font-black text-white mb-5">Sprint Deliverables</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {DELIVERABLES.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 size={16} className="text-amber-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-white/[0.1] bg-[#0a1122] p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-2xl font-black text-white">
              Ready to Upgrade Your Search Architecture?
            </h2>
            <p className="text-sm text-slate-300 mt-2 max-w-xl">
              Inspect the architecture behind{" "}
              <Link
                href="/projects/doitwithai-tools"
                className="text-amber-300 hover:underline font-semibold"
              >
                DoItWithAI.tools &amp; AI Content Studio
              </Link>
              , or share your repo stack and goals for a scoped sprint quote.
            </p>
          </div>
          <Link
            href="/contact?service=ai-search-architecture"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm shrink-0 transition-colors duration-200"
          >
            Request Sprint Quote
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
