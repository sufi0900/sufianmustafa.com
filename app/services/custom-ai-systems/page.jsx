/* eslint-disable react/no-unescaped-entities */
import React from "react";
import Link from "next/link";
import Script from "next/script";
import {
  Cpu,
  CheckCircle2,
  ArrowUpRight,
  ChevronRight,
  Clock,
  Terminal,
  Blocks,
} from "lucide-react";

function getBaseUrl() {
  if (process.env.NODE_ENV === "production") return "https://sufianmustafa.com";
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  return "http://localhost:3000";
}

export const metadata = {
  title: "Custom AI Systems, Chatbots & Automation — Sufian Mustafa",
  description:
    "Focused builds for custom AI chatbots, Model Context Protocol (MCP) servers, structured prompt pipelines, and practical workflow automation by Sufian Mustafa.",
  alternates: {
    canonical: `${getBaseUrl()}/services/custom-ai-systems`,
  },
  openGraph: {
    title: "Custom AI Systems, Chatbots & Automation — Sufian Mustafa",
    description:
      "Ship domain-aware AI chatbots, MCP servers, multi-step LLM pipelines, and practical automation systems cleanly.",
    url: `${getBaseUrl()}/services/custom-ai-systems`,
    siteName: "Sufian Mustafa",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom AI Systems, Chatbots & Automation — Sufian Mustafa",
    description:
      "Custom AI chatbots, MCP servers, prompt pipelines, and practical workflow tools.",
    creator: "@SufianWebDev",
  },
};

const BUILD_TRACKS = [
  {
    title: "Custom AI Chatbots & Assistants",
    detail:
      "Domain-grounded chatbots built with Next.js, Vercel AI SDK, and Supabase—complete with brand guardrails, tool calling, and clean UI.",
  },
  {
    title: "Model Context Protocol (MCP) Servers",
    detail:
      "Custom MCP tool servers that connect LLMs cleanly and safely to your internal APIs, databases, or business workflows.",
  },
  {
    title: "Structured Prompt & Scoring Pipelines",
    detail:
      "Multi-step LLM orchestration with deterministic JSON contracts, quality checks, and multi-model routing for content or data workflows.",
  },
  {
    title: "Practical Control & Automation Utilities",
    detail:
      "Browser extensions, lightweight web dashboards, and cross-device or desktop automation tools when deterministic control beats heavy agents.",
  },
];

const DELIVERABLES = [
  "Scoped architecture spec with clear inputs, outputs, and guardrails before coding",
  "Production-ready Next.js, TypeScript, or Python implementation in your repo",
  "Prompt templates, JSON output schemas, and fallback/error handling",
  "Clean environment setup and security/rate-limit hygiene",
  "Concise documentation and Loom walkthrough for your team",
];

export default function CustomAiSystemsPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Custom AI Systems, Chatbots & Automation",
    description:
      "Custom AI chatbots, Model Context Protocol (MCP) servers, multi-step prompt pipelines, and practical workflow automation tools.",
    url: `${getBaseUrl()}/services/custom-ai-systems`,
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
        id="schema-custom-ai-systems"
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
          <span className="text-amber-400">Custom AI Systems &amp; Chatbots</span>
        </nav>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/25 text-amber-300 text-xs font-bold uppercase tracking-wider mb-5">
          <Cpu size={13} />
          Applied AI Engineering
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.1] mb-5">
          Custom AI Systems, Chatbots &amp; Automation
        </h1>

        <p className="text-lg text-slate-300 max-w-3xl leading-relaxed mb-8">
          Practical, scoped AI engineering grounded in real shipped builds—from custom chatbots
          and MCP servers to multi-step LLM pipelines and clean browser/desktop automation tools.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          <div className="rounded-xl border border-white/[0.1] bg-[#0a1122] p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Clock size={14} />
              Delivery Model
            </div>
            <div className="text-lg font-black text-white mt-1.5">Scoped by Build</div>
            <p className="text-xs text-slate-400 mt-1">Async-first milestone delivery</p>
          </div>
          <div className="rounded-xl border border-white/[0.1] bg-[#0a1122] p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Terminal size={14} />
              Pricing
            </div>
            <div className="text-lg font-black text-white mt-1.5">Custom Quote</div>
            <p className="text-xs text-slate-400 mt-1">Based on integrations &amp; scope</p>
          </div>
          <div className="rounded-xl border border-white/[0.1] bg-[#0a1122] p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Blocks size={14} />
              Core Stack
            </div>
            <div className="text-lg font-black text-white mt-1.5">Next.js · Python · MCP</div>
            <p className="text-xs text-slate-400 mt-1">Vercel AI SDK, Supabase &amp; Electron</p>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-black text-white mb-5">What I Build</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BUILD_TRACKS.map((t) => (
              <div
                key={t.title}
                className="rounded-xl border border-white/[0.09] bg-[#0a1122] p-6"
              >
                <h3 className="text-base font-bold text-amber-300 mb-2">{t.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{t.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.1] bg-[#0a1122] p-7 mb-12">
          <h2 className="text-2xl font-black text-white mb-5">Build Deliverables</h2>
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
              Inspect Real Applied AI Builds First
            </h2>
            <p className="text-sm text-slate-300 mt-2 max-w-xl">
              Explore{" "}
              <Link
                href="/projects/pc-voice-agent"
                className="text-amber-300 hover:underline font-semibold"
              >
                PC Voice Agent (v5.13.0)
              </Link>
              ,{" "}
              <Link
                href="/projects/bizoveya"
                className="text-amber-300 hover:underline font-semibold"
              >
                Bizoveya &amp; MCP
              </Link>
              , and{" "}
              <Link
                href="/projects/personal-pc-control-system"
                className="text-amber-300 hover:underline font-semibold"
              >
                Personal PC Control System
              </Link>{" "}
              — then send your workflow requirements for a custom quote.
            </p>
          </div>
          <Link
            href="/contact?service=custom-ai-systems"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm shrink-0 transition-colors duration-200"
          >
            Request Build Quote
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
