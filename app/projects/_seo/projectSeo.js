// app/projects/_seo/projectSeo.js
// Shared Next.js App Router SEO metadata & SSR Schema.org JSON-LD @graph helpers
import React from "react";

export function getBaseUrl() {
  if (process.env.NODE_ENV === "production") return "https://sufianmustafa.com";
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  return "http://localhost:3000";
}

export const DEFAULT_ROBOTS = {
  index: true,
  follow: true,
  nocache: false,
  googleBot: {
    index: true,
    follow: true,
    noimageindex: false,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};

export function getAuthorEntity(baseUrl = getBaseUrl()) {
  return {
    "@type": "Person",
    "@id": `${baseUrl}/#person`,
    name: "Sufian Mustafa",
    jobTitle: "Founder & AI SEO Builder",
    url: baseUrl,
    sameAs: [
      "https://github.com/sufi0900",
      "https://doitwithai.tools",
      "https://lionxe.com",
    ],
  };
}

export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function JsonLd({ id, data }) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}

export function buildArchitectureMetadata({
  slug,
  title,
  description,
  keywords = [],
  ogTitle,
  ogImage,
}) {
  const baseUrl = getBaseUrl();
  const canonicalUrl = `${baseUrl}/projects/${slug}/architecture`;
  const resolvedOgTitle = ogTitle || title;

  return {
    title,
    description,
    keywords: Array.isArray(keywords) ? keywords.join(", ") : keywords,
    authors: [{ name: "Sufian Mustafa", url: baseUrl }],
    creator: "Sufian Mustafa",
    publisher: "Sufian Mustafa",
    alternates: { canonical: canonicalUrl },
    robots: DEFAULT_ROBOTS,
    openGraph: {
      title: resolvedOgTitle,
      description,
      url: canonicalUrl,
      siteName: "Sufian Mustafa",
      locale: "en_US",
      type: "article",
      ...(ogImage
        ? {
            images: [
              {
                url: ogImage.src,
                width: ogImage.width || 1344,
                height: ogImage.height || 756,
                alt: ogImage.alt || resolvedOgTitle,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description,
      creator: "@SufianWebDev",
      ...(ogImage ? { images: [ogImage.src] } : {}),
    },
  };
}

export function buildArchitectureJsonLd({
  slug,
  projectTitle,
  headline,
  description,
  image,
  datePublished = "2026-12-26",
  dateModified = "2026-12-27",
  keywords = [],
  about = [],
  appCategory,
  operatingSystem,
  isReport = false,
}) {
  const baseUrl = getBaseUrl();
  const deepDiveUrl = `${baseUrl}/projects/${slug}`;
  const archUrl = `${baseUrl}/projects/${slug}/architecture`;
  const author = getAuthorEntity(baseUrl);

  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${archUrl}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${baseUrl}/projects` },
      { "@type": "ListItem", position: 3, name: projectTitle, item: deepDiveUrl },
      { "@type": "ListItem", position: 4, name: "System Architecture", item: archUrl },
    ],
  };

  const techArticle = {
    "@type": "TechArticle",
    "@id": `${archUrl}#article`,
    headline,
    description,
    url: archUrl,
    mainEntityOfPage: { "@type": "WebPage", "@id": archUrl },
    inLanguage: "en-US",
    image,
    datePublished,
    dateModified,
    proficiencyLevel: "Expert",
    keywords: Array.isArray(keywords) ? keywords.join(", ") : keywords,
    about: about.map((name) => ({ "@type": "Thing", name })),
    isPartOf: {
      "@type": "TechArticle",
      url: deepDiveUrl,
      name: `${projectTitle} — Deep Dive`,
    },
    author,
    publisher: author,
  };

  const companion = isReport
    ? {
        "@type": "Report",
        "@id": `${archUrl}#report`,
        name: projectTitle,
        url: archUrl,
        description,
        author,
        datePublished,
        inLanguage: "en-US",
      }
    : {
        "@type": "SoftwareApplication",
        "@id": `${archUrl}#software`,
        name: projectTitle,
        url: deepDiveUrl,
        applicationCategory: appCategory || "DeveloperApplication",
        operatingSystem: operatingSystem || "Web",
        description,
        author,
      };

  return {
    "@context": "https://schema.org",
    "@graph": [breadcrumb, techArticle, companion],
  };
}
