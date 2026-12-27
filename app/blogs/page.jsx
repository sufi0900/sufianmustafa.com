/* eslint-disable react/no-unescaped-entities */
import React from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, ChevronRight, Clock, Layers } from "lucide-react";
import { BLOG_POSTS } from "./postsData";
import { DEFAULT_ROBOTS, getBaseUrl, serializeJsonLd } from "../projects/_seo/projectSeo";

const baseUrl = getBaseUrl();

export const metadata = {
  title: "Blog & Engineering Build Logs — Sufian Mustafa",
  description:
    "Original engineering build logs, AI agent verification guides, and systems architecture essays written directly by Sufian Mustafa.",
  keywords:
    "AI agent engineering blog, LLM hallucination guardrails, Next.js systems architecture, local AI agents, technical build logs, Sufian Mustafa",
  authors: [{ name: "Sufian Mustafa", url: baseUrl }],
  creator: "Sufian Mustafa",
  publisher: "Sufian Mustafa",
  robots: DEFAULT_ROBOTS,
  alternates: {
    canonical: `${baseUrl}/blogs`,
  },
  openGraph: {
    title: "Blog & Engineering Build Logs — Sufian Mustafa",
    description:
      "First-principles engineering essays and AI systems build logs across local AI agents, Next.js SaaS, and technical architecture.",
    url: `${baseUrl}/blogs`,
    siteName: "Sufian Mustafa",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog & Engineering Build Logs — Sufian Mustafa",
    description:
      "Original engineering build logs and AI agent architecture guides by Sufian Mustafa.",
    creator: "@SufianWebDev",
  },
};

export default function BlogsPage() {
  const siteBase = getBaseUrl();

  const blogGraphSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${siteBase}/blogs#blog`,
        name: "Sufian Mustafa — Blog & Engineering Build Logs",
        url: `${siteBase}/blogs`,
        description:
          "Original engineering build logs, AI agent reliability guides, and systems architecture essays published directly by Sufian Mustafa.",
        inLanguage: "en-US",
        author: {
          "@type": "Person",
          "@id": `${siteBase}/#person`,
          name: "Sufian Mustafa",
          jobTitle: "Founder & AI SEO Builder",
          url: siteBase,
        },
        blogPost: BLOG_POSTS.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt || post.publishedAt,
          url: `${siteBase}/blogs/${post.slug}`,
          ...(post.heroImage ? { image: post.heroImage.src } : {}),
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteBase}/blogs#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteBase },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${siteBase}/blogs` },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#050a18] text-slate-200 selection:bg-amber-500/30">
      <script
        id="schema-blog-graph"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(blogGraphSchema) }}
      />

      <section className="pt-14 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-6"
        >
          <Link href="/" className="hover:text-amber-400 transition-colors">
            Home
          </Link>
          <ChevronRight size={13} />
          <span className="text-amber-400">Blog</span>
        </nav>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/25 text-amber-300 text-xs font-bold uppercase tracking-wider mb-5">
          <BookOpen size={13} />
          Writing &amp; Build Logs
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.1] mb-4">
          Blog &amp; Engineering Build Logs
        </h1>

        <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed mb-12">
          First-principles notes on AI agent reliability, full-stack Next.js SaaS architecture,
          local-first AI systems, and forensic diagnostics—written and published directly from code.
        </p>

        {BLOG_POSTS.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col rounded-2xl border border-white/[0.1] bg-[#0a1122] overflow-hidden transition-colors duration-200 hover:border-amber-400/40"
              >
                {post.heroImage && (
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="block aspect-video w-full overflow-hidden border-b border-white/[0.08] bg-[#070d1c]"
                  >
                    <img
                      src={post.heroImage.src}
                      alt={post.heroImage.alt}
                      width={post.heroImage.width}
                      height={post.heroImage.height}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </Link>
                )}

                <div className="flex flex-col flex-1 p-7">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-400 mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={13} />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="text-xl font-black text-white leading-snug mb-3">
                    <Link
                      href={`/blogs/${post.slug}`}
                      className="hover:text-amber-300 transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-sm text-slate-300 leading-relaxed flex-1 mb-5">
                    {post.excerpt}
                  </p>

                  <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                    <span className="text-xs text-slate-400">{post.publishedAt}</span>
                    <Link
                      href={`/blogs/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-amber-200 transition-colors"
                    >
                      Read Article
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/[0.1] bg-[#0a1122] p-8 sm:p-10">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
              <Layers size={14} />
              Fresh Git-Native Publishing Hub
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">
              New Original Build Logs &amp; Essays Coming Soon
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed mb-7">
              I recently moved this blog off external CMS templates so every post published here
              is original, code-native, and grounded in real builds. While the first batch of
              deep-dive articles is being written, you can inspect the full engineering breakdowns
              behind my 7 flagship projects.
            </p>
            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-colors duration-200"
              >
                Explore 7 Flagship Projects
                <ArrowUpRight size={15} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.08] text-white font-semibold text-sm transition-colors duration-200"
              >
                Read My Story
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
