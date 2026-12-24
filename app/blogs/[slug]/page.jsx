import React from "react";
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight, Clock } from "lucide-react";
import { BLOG_POSTS, getPostBySlug } from "../postsData";

function getBaseUrl() {
  if (process.env.NODE_ENV === "production") return "https://sufianmustafa.com";
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  return "http://localhost:3000";
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const post = getPostBySlug(params.slug);
  if (!post) {
    return {
      title: "Article Not Found — Sufian Mustafa",
    };
  }

  return {
    title: `${post.title} — Sufian Mustafa`,
    description: post.excerpt,
    alternates: {
      canonical: `${getBaseUrl()}/blogs/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} — Sufian Mustafa`,
      description: post.excerpt,
      url: `${getBaseUrl()}/blogs/${post.slug}`,
      siteName: "Sufian Mustafa",
      locale: "en_US",
      type: "article",
      publishedTime: post.publishedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} — Sufian Mustafa`,
      description: post.excerpt,
      creator: "@SufianWebDev",
    },
  };
}

export default function BlogPostPage({ params }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: {
      "@type": "Person",
      name: "Sufian Mustafa",
      jobTitle: "Founder & AI SEO Builder",
      url: "https://sufianmustafa.com",
    },
    mainEntityOfPage: `${getBaseUrl()}/blogs/${post.slug}`,
  };

  return (
    <div className="min-h-screen bg-[#050a18] text-slate-200 selection:bg-amber-500/30">
      <Script
        id={`schema-article-${post.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        strategy="afterInteractive"
      />

      <article className="pt-14 pb-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-6"
        >
          <Link href="/" className="hover:text-amber-400 transition-colors">
            Home
          </Link>
          <ChevronRight size={13} />
          <Link href="/blogs" className="hover:text-amber-400 transition-colors">
            Blog
          </Link>
          <ChevronRight size={13} />
          <span className="text-amber-400 truncate">{post.title}</span>
        </nav>

        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-400 mb-4">
          <span className="px-2.5 py-1 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20">
            {post.category}
          </span>
          <span>{post.publishedAt}</span>
          <span className="inline-flex items-center gap-1">
            <Clock size={13} />
            {post.readTime}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-[1.15] mb-5">
          {post.title}
        </h1>

        <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-10 pb-8 border-b border-white/[0.08]">
          {post.excerpt}
        </p>

        <div className="space-y-8">
          {(post.sections || []).map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
                {section.heading}
              </h2>
              <div className="space-y-4 text-slate-300 leading-relaxed">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/[0.08]">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-sm font-bold text-amber-300 hover:text-amber-200 transition-colors"
          >
            <ArrowLeft size={15} />
            Back to all posts
          </Link>
        </div>
      </article>
    </div>
  );
}
