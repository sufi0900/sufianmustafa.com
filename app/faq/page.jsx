// app/faq/page.jsx
import React from 'react';
import Script from 'next/script';
import { NextSeo } from "next-seo";
import FAQComponent from './FAQClient';
import { faqsData } from './faqs';
import Head from 'next/head';

function getBaseUrl() {
  if (process.env.NODE_ENV === 'production') {
    return 'https://sufianmustafa.com';
  }
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL;
  }
  return 'http://localhost:3000';
}

function generateOGImageURL(params) {
  const baseURL = `${getBaseUrl()}/api/og`;
  const searchParams = new URLSearchParams(params);
  return `${baseURL}?${searchParams.toString()}`;
}

export const metadata = {
  title: "Frequently Asked Questions | Sufian Mustafa — Founder & AI SEO Builder",
  description: "Clear, transparent answers about Sufian Mustafa's work across AI SEO, DoItWithAI.tools, PC Voice Agent, the LIONXE™ framework, and async collaboration.",
  author: "Sufian Mustafa",
  keywords: "Founder & AI SEO Builder, Sufian Mustafa, DoItWithAI.tools, LIONXE framework, Technical SEO, Next.js SaaS, PC Voice Agent, AI Chatbots",
  openGraph: {
    title: "Frequently Asked Questions | Sufian Mustafa — Founder & AI SEO Builder",
    description: "Transparent answers on engineering capabilities, AI SEO workflows, flagship builds, and how we can collaborate.",
    images: [{
      url: generateOGImageURL({
        title: 'Sufian Mustafa — Technical & Collaboration FAQ',
        category: 'FAQ',
        ctaText: 'View Answers',
        features: 'AI SEO,Full-Stack SaaS,AI Agents,LIONXE Framework',
      }),
      width: 1200,
      height: 630,
      alt: 'Sufian Mustafa FAQ — Founder & AI SEO Builder',
    }],
    url: `${getBaseUrl()}/faq`,
    type: 'website',
    siteName: 'Sufian Mustafa',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Frequently Asked Questions | Sufian Mustafa — Founder & AI SEO Builder",
    description: "Direct answers on AI SEO, full-stack Next.js builds, AI agents, LIONXE™ audits, and async collaboration.",
    creator: "@SufianWebDev",
    image: generateOGImageURL({
      title: 'Sufian Mustafa — Technical & Collaboration FAQ',
      category: 'FAQ',
      ctaText: 'View Answers',
      features: 'AI SEO,Full-Stack SaaS,AI Agents,LIONXE Framework',
    }),
  },
  robots: "index, follow",
  alternates: {
    canonical: `${getBaseUrl()}/faq`,
  },
};

function faqSchemaMarkup() {
  const mainEntity = faqsData.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }));

  return {
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": mainEntity
    }, null, 2)
  };
}

function breadcrumbSchema() {
  return {
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": `${getBaseUrl()}/`
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "FAQ",
          "item": `${getBaseUrl()}/faq`
        }
      ]
    }, null, 2)
  };
}

export default function FAQPage() {
  return (
    <>
      <Head>
        <NextSeo
          title={metadata.title}
          description={metadata.description}
          canonical={metadata.alternates.canonical}
          openGraph={{
            title: metadata.openGraph.title,
            description: metadata.openGraph.description,
            url: metadata.openGraph.url,
            type: metadata.openGraph.type,
            siteName: metadata.openGraph.siteName,
            locale: metadata.openGraph.locale,
            images: metadata.openGraph.images,
          }}
          twitter={{
            card: metadata.twitter.card,
            title: metadata.twitter.title,
            description: metadata.twitter.description,
            image: metadata.twitter.image,
          }}
          additionalMetaTags={[
            { name: 'keywords', content: metadata.keywords },
            { name: 'author', content: metadata.author },
            { name: 'robots', content: metadata.robots },
          ]}
        />
      </Head>

      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={faqSchemaMarkup()}
        strategy="afterInteractive"
      />

      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={breadcrumbSchema()}
        strategy="afterInteractive"
      />

      {/* Renders the interactive layout */}
      <FAQComponent />
    </>
  );
}
