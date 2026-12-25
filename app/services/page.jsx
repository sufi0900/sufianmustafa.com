/* eslint-disable react/no-unescaped-entities */
import React from "react";
import Link from "next/link";
import Script from "next/script";
import {
  Shield,
  Zap,
  Cpu,
  Search,
  CheckCircle2,
  ArrowUpRight,
  Layers,
  HelpCircle,
  ChevronRight,
  Clock,
  Briefcase,
  Code2,
} from "lucide-react";

function getBaseUrl() {
  if (process.env.NODE_ENV === "production") return "https://sufianmustafa.com";
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  return "http://localhost:3000";
}

function generateOGImageURL(params) {
  const baseURL = `${getBaseUrl()}/api/og`;
  const searchParams = new URLSearchParams(params);
  return `${baseURL}?${searchParams.toString()}`;
}

export const metadata = {
  title: "Services & Collaboration — Sufian Mustafa | Founder & AI SEO Builder",
  description:
    "Async technical & AI SEO audits (LIONXE™ methodology), Next.js search architecture sprints, and custom AI chatbots, MCP servers, and workflow automation by Sufian Mustafa.",
  keywords: [
    "Technical SEO Audit",
    "AI SEO Consultant",
    "GEO Generative Engine Optimization",
    "AEO Answer Engine Optimization",
    "LIONXE Audit",
    "Next.js SEO Architecture",
    "Custom AI Chatbots",
    "MCP Server Development",
    "Sufian Mustafa Services",
    "Founder & AI SEO Builder",
  ].join(", "),
  authors: [{ name: "Sufian Mustafa", url: "https://sufianmustafa.com" }],
  creator: "Sufian Mustafa",
  publisher: "Sufian Mustafa",
  metadataBase: new URL(getBaseUrl()),
  openGraph: {
    title: "Services & Collaboration — Sufian Mustafa | Founder & AI SEO Builder",
    description:
      "Async-first technical & AI SEO audits, hands-on Next.js search architecture sprints, and custom AI systems backed by real shipped products.",
    url: `${getBaseUrl()}/services`,
    siteName: "Sufian Mustafa",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: generateOGImageURL({
          title: "Services & Collaboration",
          subtitle: "Async SEO Audits · Next.js AI Search · Custom AI Systems",
          category: "Services",
          theme: "gold",
        }),
        width: 1200,
        height: 630,
        alt: "Services & Collaboration — Sufian Mustafa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services & Collaboration — Sufian Mustafa | Founder & AI SEO Builder",
    description:
      "Async technical & AI SEO audits, Next.js search architecture sprints, and custom AI chatbots & automation.",
    creator: "@SufianWebDev",
  },
  alternates: {
    canonical: `${getBaseUrl()}/services`,
  },
};

const SERVICES = [
  {
    id: "lionxe-audit",
    badge: "Async Diagnostic",
    title: "Async Technical & AI SEO Audit",
    subtitle:
      "Forensic audit of crawlability, indexation, cannibalization, JSON-LD entity graphs, and AEO/GEO readiness using the 4-gate LIONXE™ rubric.",
    timeline: "5–7 Business Days · Async Delivery",
    pricingNote: "Custom quote based on site size & scope",
    tagline: "Find the real structural bottlenecks behind stalled rankings before paying for a redesign.",
    href: "/services/lionxe-audit",
    proofLabel: "Backed by the 87-Site Enterprise Audit",
    proofHref: "/projects/enterprise-87-site-audit",
    deliverables: [
      "Full crawl, indexation, and canonical health review across your live site",
      "Keyword cannibalization and thin/duplicate URL footprint mapping",
      "AEO & GEO readiness audit for Google AI Overviews, ChatGPT, and Perplexity",
      "JSON-LD structured data blueprint tailored to your core entities",
      "Written prioritized 90-day action roadmap + Loom walkthrough video",
    ],
    idealFor:
      "SaaS founders, content publishers, and service businesses with growing or multi-page sites experiencing indexing leaks or flat organic growth.",
  },
  {
    id: "ai-search-architecture",
    badge: "Hands-On Engineering",
    title: "AI SEO & Next.js Search Architecture Sprint",
    subtitle:
      "Direct implementation of technical SEO fixes, structured entity graphs, Core Web Vitals, 3-tier edge caching, and AEO/GEO-ready content architecture.",
    timeline: "2–3 Weeks · Focused Build Sprint",
    pricingNote: "Custom quote based on codebase & scope",
    tagline: "Move from audit notes to shipped production code built for both Google and AI answer engines.",
    href: "/services/ai-search-architecture",
    proofLabel: "Proven on DoItWithAI.tools (100+ Tools & Studio)",
    proofHref: "/projects/doitwithai-tools",
    deliverables: [
      "Next.js App Router SSR/ISR rendering and clean dynamic metadata pipelines",
      "7+ JSON-LD Schema.org entity graphs wired directly into production templates",
      "3-tier caching optimization (SWR + Upstash Redis + Cloudflare Edge/Workers)",
      "Pillar-cluster topical architecture, XML sitemaps, and clean internal linking",
      "Core Web Vitals and zero-CLS layout cleanup ready for production traffic",
    ],
    idealFor:
      "SaaS teams, founders, and web platforms on Next.js/React who want technical SEO and AI search visibility implemented directly in code.",
  },
  {
    id: "custom-ai-systems",
    badge: "Applied AI Build",
    title: "Custom AI Systems, Chatbots & Automation",
    subtitle:
      "Practical applied AI software—custom chatbots, MCP servers, multi-step prompt pipelines, and tailored workflow or control tools.",
    timeline: "Scoped by Build · Async-First",
    pricingNote: "Custom quote based on architecture",
    tagline: "Reliable AI tools and integrations engineered around real workflows—not fragile chat wrappers.",
    href: "/services/custom-ai-systems",
    proofLabel: "Proven via PC Voice Agent, Bizoveya & PC Control",
    proofHref: "/projects/pc-voice-agent",
    deliverables: [
      "Custom domain-aware AI chatbots with structured guardrails (Vercel AI SDK / Supabase)",
      "Model Context Protocol (MCP) servers connecting LLMs to your internal tools and data",
      "Multi-step prompt pipelines with deterministic JSON schemas and scoring loops",
      "Practical browser extensions, web dashboards, or local/cross-device automation utilities",
      "Clean documentation and handoff so your team can run and extend it",
    ],
    idealFor:
      "Founders and small teams who need a focused AI tool, custom chatbot, MCP integration, or internal workflow system shipped cleanly.",
  },
];

const FAQS = [
  {
    q: "How do engagements work—do we need a lot of meetings?",
    a: "Everything is async-first. We align on scope via email or a short written brief, and I deliver written documentation, clean pull requests, and clear Loom walkthrough videos. Calls are optional and kept brief only when needed.",
  },
  {
    q: "How is pricing determined?",
    a: "Every engagement is quoted upfront based on actual scope—such as total URLs for an audit, codebase complexity for a Next.js SEO sprint, or integration count for an AI build. No bloated retainers or surprise add-ons.",
  },
  {
    q: "What is the LIONXE™ 4-Gate Quality Standard?",
    a: "It is the evaluation rubric I distilled from auditing an 87-website, 226,200+ URL network. It checks Logic & Longevity, Internal Optimization, Non-Negotiable Integrity, and Exceptional Execution in sequence so surface fixes never mask structural flaws.",
  },
  {
    q: "Are you also open to full-time or long-term remote roles?",
    a: "Yes. Alongside async client audits and focused build sprints, I am open to select remote AI SEO, Technical SEO, or AI Product Builder roles with product-focused teams.",
  },
];

export default function ServicesPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Services & Collaboration — Sufian Mustafa",
    url: `${getBaseUrl()}/services`,
    description:
      "Async technical & AI SEO audits, Next.js search architecture sprints, and custom AI chatbots, MCP servers, and workflow automation by Sufian Mustafa.",
    mainEntity: {
      "@type": "OfferCatalog",
      name: "AI SEO & Applied AI Services",
      itemListElement: SERVICES.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.subtitle,
          url: `${getBaseUrl()}${service.href}`,
          provider: {
            "@type": "Person",
            name: "Sufian Mustafa",
            jobTitle: "Founder & AI SEO Builder",
            url: "https://sufianmustafa.com",
          },
        },
      })),
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: getBaseUrl() },
      { "@type": "ListItem", position: 2, name: "Services", item: `${getBaseUrl()}/services` },
    ],
  };

  return (
    <div className="min-h-screen bg-[#050a18] text-slate-200 selection:bg-amber-500/30">
      <Script
        id="schema-services"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id="schema-services-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id="schema-services-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        strategy="afterInteractive"
      />

      {/* HERO SECTION */}
      <section className="relative pt-14 pb-16 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] bg-amber-500/10 blur-[130px] rounded-full"
        />

        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-400 mb-6"
          >
            <Link href="/" className="hover:text-amber-400 transition-colors">
              Home
            </Link>
            <ChevronRight size={13} />
            <span className="text-amber-400">Services</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-bold tracking-wider uppercase mb-6">
            <Zap size={13} />
            Async-First · Proof-Backed · Zero Agency Fluff
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08] mb-6">
            AI SEO, Search Architecture &amp;{" "}
            <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
              Custom AI Builds
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-9">
            I work directly with founders and product teams to diagnose technical SEO bottlenecks,
            engineer Next.js platforms for Google &amp; AI search citations, and ship practical AI
            chatbots, MCP servers, and workflow tools.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#offerings"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-colors duration-200"
            >
              View 3 Core Services
              <ChevronRight size={16} />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.12] text-white font-semibold text-sm transition-colors duration-200"
            >
              Request a Custom Quote
              <ArrowUpRight size={16} />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-transparent hover:bg-white/[0.05] border border-white/[0.1] text-slate-300 hover:text-white font-semibold text-sm transition-colors duration-200"
            >
              Inspect Live Projects
            </Link>
          </div>
        </div>
      </section>

      {/* THREE CORE SERVICES */}
      <section id="offerings" className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="mb-12 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            How We Can Work Together
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mt-2">
            Three Focused Ways to Collaborate
          </h2>
          <p className="text-slate-400 mt-3 max-w-2xl mx-auto">
            Every engagement is scoped transparently around your site size or technical architecture,
            delivered async-first with clear documentation and zero filler.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SERVICES.map((s) => (
            <article
              key={s.id}
              className="flex flex-col rounded-2xl border border-white/[0.1] bg-[#0a1122] p-7 transition-colors duration-200 hover:border-amber-400/40"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-400/10 text-amber-300 border border-amber-400/20">
                  {s.badge}
                </span>
              </div>

              <h3 className="text-2xl font-black text-white leading-snug mb-3">
                {s.title}
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed mb-5">
                {s.subtitle}
              </p>

              {/* Scope & Timeline Box (Option A) */}
              <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 mb-6">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <Clock size={15} className="text-amber-400 shrink-0" />
                  <span>{s.timeline}</span>
                </div>
                <p className="text-xs text-slate-400 mt-1.5">{s.pricingNote}</p>
              </div>

              <div className="mb-6 flex-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
                  What&apos;s Included
                </p>
                <ul className="space-y-2.5">
                  {s.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-300 leading-snug"
                    >
                      <CheckCircle2
                        size={15}
                        className="text-amber-400 shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/[0.08] space-y-3">
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong className="text-slate-200">Best for:</strong> {s.idealFor}
                </p>
                <Link
                  href={s.proofHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 transition-colors"
                >
                  <span>{s.proofLabel}</span>
                  <ArrowUpRight size={13} />
                </Link>
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <Link
                    href={s.href}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.08] text-xs font-bold text-white transition-colors duration-200"
                  >
                    Full Scope
                  </Link>
                  <Link
                    href={`/contact?service=${s.id}`}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-xs font-bold text-slate-950 transition-colors duration-200"
                  >
                    Get Quote
                    <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PROOF STRIP */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="rounded-2xl border border-white/[0.1] bg-[#0a1122] p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Proof Over Promises
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
                Every Service Mirrors Something I Built Myself
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-300 hover:text-amber-200 transition-colors"
            >
              Explore all 7 flagship projects
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/projects/doitwithai-tools"
              className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 hover:border-amber-400/35 transition-colors duration-200"
            >
              <div className="text-2xl font-black text-amber-300">100+ Tools</div>
              <div className="text-sm font-bold text-white mt-1">DoItWithAI.tools</div>
              <p className="text-xs text-slate-400 mt-1.5">
                Live AI SEO SaaS, Content Writer Studio, and 3-tier edge caching.
              </p>
            </Link>
            <Link
              href="/projects/enterprise-87-site-audit"
              className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 hover:border-amber-400/35 transition-colors duration-200"
            >
              <div className="text-2xl font-black text-amber-300">87 Sites</div>
              <div className="text-sm font-bold text-white mt-1">190-Page SEO Audit</div>
              <p className="text-xs text-slate-400 mt-1.5">
                15-chapter forensic audit covering 226,200+ URLs and compliance risks.
              </p>
            </Link>
            <Link
              href="/projects/pc-voice-agent"
              className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 hover:border-amber-400/35 transition-colors duration-200"
            >
              <div className="text-2xl font-black text-amber-300">v5.13.0</div>
              <div className="text-sm font-bold text-white mt-1">PC Voice Agent</div>
              <p className="text-xs text-slate-400 mt-1.5">
                Local-first Windows Electron + Python Agent OS built from scratch.
              </p>
            </Link>
            <Link
              href="/projects/lionxe-framework"
              className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 hover:border-amber-400/35 transition-colors duration-200"
            >
              <div className="text-2xl font-black text-amber-300">4 Gates</div>
              <div className="text-sm font-bold text-white mt-1">LIONXE™ Standard</div>
              <p className="text-xs text-slate-400 mt-1.5">
                16-criterion quality evaluation blueprint for durable digital systems.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* OPEN TO SELECT REMOTE ROLES */}
      <section className="py-6 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="rounded-2xl border border-amber-400/20 bg-amber-400/[0.05] p-7 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-amber-400/15 text-amber-300 shrink-0">
              <Briefcase size={22} />
            </div>
            <div>
              <h2 className="text-xl font-black text-white">
                Open to Select Remote Builder Roles
              </h2>
              <p className="text-sm text-slate-300 mt-1.5 max-w-2xl leading-relaxed">
                Alongside async client audits and focused engineering sprints, I am open to remote
                roles in <strong className="text-white">AI SEO, Technical SEO, or AI Product Engineering</strong>{" "}
                with product-led teams where deep research and shipping real software matter.
              </p>
            </div>
          </div>
          <Link
            href="/contact?service=remote-role"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.12] text-white font-bold text-sm shrink-0 transition-colors duration-200"
          >
            Discuss a Role
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-400">
            <HelpCircle size={13} />
            FAQ
          </span>
          <h2 className="text-3xl font-black text-white mt-2">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq) => (
            <div
              key={faq.q}
              className="rounded-2xl border border-white/[0.08] bg-[#0a1122] p-6"
            >
              <h3 className="text-base font-bold text-white mb-2">{faq.q}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <div className="rounded-2xl border border-white/[0.1] bg-[#0a1122] p-10">
          <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
            Have a Site, Codebase, or AI Idea Worth Fixing?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3 max-w-xl mx-auto leading-relaxed">
            Send over your URL, goals, and constraints. I&apos;ll reply with an honest assessment
            and a clear custom quote—no pressure, no sales script.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-colors duration-200"
            >
              Start a Conversation
              <ArrowUpRight size={16} />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.08] text-white font-semibold text-sm transition-colors duration-200"
            >
              Read My Story
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
