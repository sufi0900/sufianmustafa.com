import { PROJECTS, getProjectBySlug } from "../../projectsData";
import LionxeArchitecture from "./LionxeArchitecture";

const SITE_URL = "https://sufianmustafa.com";
const PAGE_URL = `${SITE_URL}/projects/lionxe-framework/architecture`;

export async function generateMetadata() {
  return {
    title:
      "LIONXE™ Quality Framework — 4-Gate Rubric & Prototype Architecture | Sufian Mustafa",
    description:
      "Technical architecture specification for the LIONXE™ Quality Framework: 4 sequential gates, 16 criteria, 400-point discrete anchor math (0/6/12/18/25), epistemic filing laws, and the Next.js 14 + Sanity 3 + Upstash Redis + Puppeteer PDF web prototype.",
    alternates: {
      canonical: PAGE_URL,
    },
    openGraph: {
      title: "LIONXE™ Quality Framework — Systems & Scoring Architecture",
      description:
        "Interactive vector architecture map, 4-gate cascade disqualification doctrine, epistemic filing laws, and Next.js 14 + Sanity 3 prototype specification.",
      url: PAGE_URL,
      type: "article",
      images: [
        {
          url: "https://assets.sufianmustafa.com/projects/lionxe-framework/lionxe-platform-hero-overview.webp",
          width: 1610,
          height: 937,
          alt: "LIONXE™ Quality Framework — Four-Gate Standard Architecture Overview",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "LIONXE™ Quality Framework — Technical Architecture | Sufian Mustafa",
      description:
        "4 sequential gates, 16 criteria, 400-point discrete anchor rubric, epistemic filing laws, and Next.js 14 + Sanity 3 + Puppeteer PDF prototype architecture.",
      images: [
        "https://assets.sufianmustafa.com/projects/lionxe-framework/lionxe-platform-hero-overview.webp",
      ],
    },
  };
}

export default function LionxeArchitecturePage() {
  const project = getProjectBySlug("lionxe-framework");
  const currentIndex = PROJECTS.findIndex((p) => p.slug === "lionxe-framework");
  const prev = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const next = currentIndex >= 0 && currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
      {
        "@type": "ListItem",
        position: 3,
        name: "LIONXE™ Quality Framework",
        item: `${SITE_URL}/projects/lionxe-framework`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Architecture Specification",
        item: PAGE_URL,
      },
    ],
  };

  const techArticleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline:
      "LIONXE™ Quality Framework — 4-Gate Rubric, Epistemic Architecture & Next.js Prototype Specification",
    description:
      "Technical specification detailing the LIONXE™ 4-gate sequential quality doctrine (Long-Term Logic, Internal Optimization, Non-Negotiable Integrity, eXceptional Distinction), discrete 400-point anchor scoring, epistemic filing laws, and Next.js 14 + Sanity 3 + Upstash Redis + Puppeteer PDF web prototype.",
    url: PAGE_URL,
    image:
      "https://assets.sufianmustafa.com/projects/lionxe-framework/lionxe-platform-hero-overview.webp",
    author: {
      "@type": "Person",
      name: "Sufian Mustafa",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Person",
      name: "Sufian Mustafa",
      url: SITE_URL,
    },
    proficiencyLevel: "Expert",
    about: [
      "LIONXE™ 4-Gate Quality Framework",
      "400-Point Discrete Anchor Scoring Rubric",
      "Epistemic Evidence Filing & Cascade Disqualification",
      "Next.js 14 App Router & Sanity CMS 3",
      "Upstash Redis, TanStack Query IndexedDB & Puppeteer PDF Export",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(techArticleSchema) }}
      />
      <LionxeArchitecture project={project} prevProject={prev} nextProject={next} />
    </>
  );
}
