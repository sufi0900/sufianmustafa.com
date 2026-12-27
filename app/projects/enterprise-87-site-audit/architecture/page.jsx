import { PROJECTS, getProjectBySlug } from "../../projectsData";
import EnterpriseAuditArchitecture from "./EnterpriseAuditArchitecture";

const SITE_URL = "https://sufianmustafa.com";
const PAGE_URL = `${SITE_URL}/projects/enterprise-87-site-audit/architecture`;

export async function generateMetadata() {
  return {
    title:
      "Enterprise 87-Site SEO & Org Audit — Forensic Systems Architecture | Sufian Mustafa",
    description:
      "Technical architecture specification for an independent 190-page, 16-chapter forensic SEO & organizational audit of an anonymized 87-domain network (226,200+ URLs, 261 social accounts, LIONXE™ 72/400 verdict, and Clean-Slate Single Authority Brand blueprint).",
    alternates: {
      canonical: PAGE_URL,
    },
    openGraph: {
      title: "Enterprise 87-Site Forensic Audit — Systems & Remediation Architecture",
      description:
        "Interactive vector architecture map, 8-layer root-cause diagnosis, LIONXE™ 4-gate verdict (72/400), and 6-phase Clean-Slate Single Authority Brand blueprint.",
      url: PAGE_URL,
      type: "article",
      images: [
        {
          url: "https://assets.sufianmustafa.com/projects/enterprise-87-site-audit/enterprise-audit-hero-architecture.webp?v=3",
          width: 1344,
          height: 756,
          alt: "Enterprise 87-Site Forensic Audit — Systems Architecture Overview",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Enterprise 87-Site Forensic Audit — Systems Architecture | Sufian Mustafa",
      description:
        "190-page forensic blueprint tracing 226,200+ duplicate URLs, AI-detection theater, and Load Inversion into a 6-phase Clean-Slate Single Authority Brand.",
      images: [
        "https://assets.sufianmustafa.com/projects/enterprise-87-site-audit/enterprise-audit-hero-architecture.webp?v=3",
      ],
    },
  };
}

export default function EnterpriseAuditArchitecturePage() {
  const project = getProjectBySlug("enterprise-87-site-audit");
  const currentIndex = PROJECTS.findIndex((p) => p.slug === "enterprise-87-site-audit");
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
        name: "Enterprise 87-Site Forensic Audit",
        item: `${SITE_URL}/projects/enterprise-87-site-audit`,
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
      "Enterprise 87-Site SEO & Organizational Forensic Audit — Systems Architecture Specification",
    description:
      "Forensic architecture blueprint diagnosing 87 cloned location domains, 226,200+ duplicate URLs, AI-detection theater, 261 social accounts, and organizational Load Inversion, alongside the LIONXE™ 4-gate verdict and Clean-Slate Single Authority Brand remediation architecture.",
    url: PAGE_URL,
    image:
      "https://assets.sufianmustafa.com/projects/enterprise-87-site-audit/enterprise-audit-hero-architecture.webp?v=3",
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
      "Enterprise Technical SEO Forensics",
      "URL Multiplication & Crawl Budget Architecture",
      "LIONXE™ 4-Gate Quality Framework",
      "Organizational Load Inversion & 5-Lens Systems Model",
      "Clean-Slate Single Authority Brand Migration",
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
      <EnterpriseAuditArchitecture
        project={project}
        prevProject={prev}
        nextProject={next}
      />
    </>
  );
}
