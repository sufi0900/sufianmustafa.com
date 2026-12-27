import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  XCircle,
} from "lucide-react";
import { BLOG_POSTS, getPostBySlug } from "../postsData";
import { DEFAULT_ROBOTS, getBaseUrl, serializeJsonLd } from "../../projects/_seo/projectSeo";

function renderRichText(text) {
  if (typeof text !== "string" || !text.includes("[")) return text;
  const parts = [];
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  let match;
  let keyIdx = 0;

  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const label = match[1];
    const href = match[2];
    const linkClass =
      "text-amber-300 hover:text-amber-200 underline decoration-amber-400/40 underline-offset-4 transition-colors font-medium";

    if (href.startsWith("/")) {
      parts.push(
        <Link key={`link-${keyIdx++}`} href={href} className={linkClass}>
          {label}
        </Link>
      );
    } else {
      parts.push(
        <a
          key={`link-${keyIdx++}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {label}
        </a>
      );
    }
    lastIndex = linkRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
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

  const baseUrl = getBaseUrl();
  const canonicalUrl = `${baseUrl}/blogs/${post.slug}`;
  const metaTitle = post.seoTitle || `${post.title} — Sufian Mustafa`;

  return {
    title: metaTitle,
    description: post.excerpt,
    ...(post.keywords ? { keywords: post.keywords.join(", ") } : {}),
    authors: [{ name: "Sufian Mustafa", url: baseUrl }],
    creator: "Sufian Mustafa",
    publisher: "Sufian Mustafa",
    robots: DEFAULT_ROBOTS,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: metaTitle,
      description: post.excerpt,
      url: canonicalUrl,
      siteName: "Sufian Mustafa",
      locale: "en_US",
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post.publishedAt,
      authors: ["Sufian Mustafa"],
      ...(post.heroImage
        ? {
            images: [
              {
                url: post.heroImage.src,
                width: post.heroImage.width,
                height: post.heroImage.height,
                alt: post.heroImage.alt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: post.excerpt,
      creator: "@SufianWebDev",
      ...(post.heroImage ? { images: [post.heroImage.src] } : {}),
    },
  };
}

export default function BlogPostPage({ params }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const baseUrl = getBaseUrl();
  const canonicalUrl = `${baseUrl}/blogs/${post.slug}`;

  const graphNodes = [
    {
      "@type": "BlogPosting",
      "@id": `${canonicalUrl}#article`,
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt || post.publishedAt,
      inLanguage: "en-US",
      url: canonicalUrl,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": canonicalUrl,
      },
      ...(post.heroImage ? { image: post.heroImage.src } : {}),
      ...(post.keywords ? { keywords: post.keywords.join(", ") } : {}),
      author: {
        "@type": "Person",
        "@id": `${baseUrl}/#person`,
        name: "Sufian Mustafa",
        jobTitle: "Founder & AI SEO Builder",
        url: baseUrl,
      },
      publisher: {
        "@type": "Person",
        "@id": `${baseUrl}/#person`,
        name: "Sufian Mustafa",
        url: baseUrl,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${baseUrl}/blogs` },
        { "@type": "ListItem", position: 3, name: post.title, item: canonicalUrl },
      ],
    },
  ];

  if (post.faqs && post.faqs.length > 0) {
    graphNodes.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: post.faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    });
  }

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": graphNodes,
  };

  return (
    <div className="min-h-screen bg-[#050a18] text-slate-200 selection:bg-amber-500/30">
      <script
        id={`schema-blog-${post.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(schemaGraph) }}
      />

      <article className="pt-14 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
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

        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-400 mb-4">
            <span className="px-2.5 py-1 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20">
              {post.category}
            </span>
            <span>Published {post.publishedAt}</span>
            <span className="inline-flex items-center gap-1">
              <Clock size={13} />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.12] mb-5">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
            {post.excerpt}
          </p>

          {post.heroImage && (
            <figure className="rounded-2xl overflow-hidden border border-white/[0.1] bg-[#0a1122]">
              <img
                src={post.heroImage.src}
                alt={post.heroImage.alt}
                width={post.heroImage.width}
                height={post.heroImage.height}
                className="w-full h-auto block"
              />
              {post.heroImage.caption && (
                <figcaption className="px-5 py-3.5 text-xs sm:text-sm text-slate-400 border-t border-white/[0.08] leading-relaxed">
                  {post.heroImage.caption}
                </figcaption>
              )}
            </figure>
          )}
        </header>

        {post.introParagraphs && post.introParagraphs.length > 0 && (
          <div className="space-y-4 text-base sm:text-[17px] text-slate-300 leading-relaxed mb-12">
            {post.introParagraphs.map((p, idx) => (
              <p key={idx}>{renderRichText(p)}</p>
            ))}
          </div>
        )}

        <div className="space-y-12">
          {(post.sections || []).map((section) => (
            <section key={section.id || section.heading} id={section.id} className="scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-4">
                {section.heading}
              </h2>

              {section.paragraphs && section.paragraphs.length > 0 && (
                <div className="space-y-4 text-base sm:text-[17px] text-slate-300 leading-relaxed">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{renderRichText(p)}</p>
                  ))}
                </div>
              )}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-5 space-y-3 rounded-2xl border border-white/[0.1] bg-[#0a1122] p-6">
                  {section.bullets.map((item, idx) => (
                    <li key={idx} className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      <strong className="text-white font-bold">{item.label}</strong> {renderRichText(item.text)}
                    </li>
                  ))}
                </ul>
              )}

              {section.figure && (
                <figure className="my-8 rounded-2xl overflow-hidden border border-white/[0.1] bg-[#0a1122]">
                  <img
                    src={section.figure.src}
                    alt={section.figure.alt}
                    width={section.figure.width}
                    height={section.figure.height}
                    className="w-full h-auto block"
                    loading="lazy"
                  />
                  {section.figure.caption && (
                    <figcaption className="px-5 py-3.5 text-xs sm:text-sm text-slate-400 border-t border-white/[0.08] leading-relaxed">
                      {section.figure.caption}
                    </figcaption>
                  )}
                </figure>
              )}

              {section.table && (
                <div className="my-7 overflow-x-auto rounded-2xl border border-white/[0.1] bg-[#0a1122]">
                  <table className="w-full text-left border-collapse">
                    {section.table.caption && (
                      <caption className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-white/[0.08]">
                        {section.table.caption}
                      </caption>
                    )}
                    <thead>
                      <tr className="border-b border-white/[0.08] bg-white/[0.02]">
                        {section.table.headers.map((h) => (
                          <th
                            key={h}
                            className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-amber-300"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-white/[0.02] transition-colors">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-5 py-3.5 text-sm leading-relaxed ${
                                cIdx === 0 ? "font-bold text-white" : "text-slate-300"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {section.afterTableParagraphs && section.afterTableParagraphs.length > 0 && (
                <div className="space-y-4 text-base sm:text-[17px] text-slate-300 leading-relaxed">
                  {section.afterTableParagraphs.map((p, idx) => (
                    <p key={idx}>{renderRichText(p)}</p>
                  ))}
                </div>
              )}

              {section.comparisonList && section.comparisonList.length > 0 && (
                <div className="mt-6 space-y-5">
                  {section.comparisonList.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-white/[0.1] bg-[#0a1122] p-6"
                    >
                      <h3 className="text-lg font-bold text-white mb-4">{item.title}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="rounded-xl border border-rose-400/20 bg-rose-500/[0.05] p-4">
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-300 text-xs font-bold uppercase tracking-wider mb-2.5">
                            <XCircle size={13} />
                            Bad Practice
                          </div>
                          <p className="text-sm text-slate-300 leading-relaxed">
                            {item.badPractice}
                          </p>
                        </div>
                        <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/[0.05] p-4">
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-2.5">
                            <CheckCircle2 size={13} />
                            Good Practice
                          </div>
                          <p className="text-sm text-slate-200 leading-relaxed">
                            {item.goodPractice}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {section.closingParagraphs && section.closingParagraphs.length > 0 && (
                <div className="mt-5 space-y-4 text-base sm:text-[17px] text-slate-300 leading-relaxed">
                  {section.closingParagraphs.map((p, idx) => (
                    <p key={idx}>{renderRichText(p)}</p>
                  ))}
                </div>
              )}

              {section.references && section.references.length > 0 && (
                <div className="mt-7 rounded-2xl border border-white/[0.1] bg-[#0a1122] p-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-3">
                    Primary Research &amp; Engineering References
                  </h3>
                  <ul className="space-y-2.5">
                    {section.references.map((ref) => (
                      <li key={ref.url}>
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-amber-300 transition-colors"
                        >
                          <span>{ref.label}</span>
                          <ExternalLink size={13} className="shrink-0 opacity-75" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          ))}
        </div>

        {post.faqs && post.faqs.length > 0 && (
          <section className="mt-14 pt-10 border-t border-white/[0.08]">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {post.faqs.map((item, idx) => (
                <details
                  key={idx}
                  className="group rounded-2xl border border-white/[0.1] bg-[#0a1122] open:border-amber-400/30 transition-colors"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-base font-bold text-white">
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      className="shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180 group-open:text-amber-300"
                    />
                  </summary>
                  <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-slate-300 leading-relaxed border-t border-white/[0.06]">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </section>
        )}

        {post.relatedProjects && post.relatedProjects.length > 0 && (
          <section className="mt-14 pt-10 border-t border-white/[0.08]">
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mb-5">
              Inspect the Production System Behind This Guide
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {post.relatedProjects.map((proj) => (
                <Link
                  key={proj.href}
                  href={proj.href}
                  className="flex flex-col justify-between rounded-2xl border border-white/[0.1] bg-[#0a1122] p-6 transition-colors duration-200 hover:border-amber-400/40"
                >
                  <div>
                    <h3 className="text-base font-bold text-white mb-2">{proj.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed mb-4">
                      {proj.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
                    {proj.cta}
                    <ArrowUpRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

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
