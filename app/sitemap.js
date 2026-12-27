// app/sitemap.js — 100% Git-native sitemap (Sanity CMS disconnected)
import { BLOG_POSTS } from './blogs/postsData';

const baseURL = 'https://sufianmustafa.com/';

const PROJECT_SLUGS = [
  'doitwithai-tools',
  'pc-voice-agent',
  'personal-pc-control-system',
  'bizoveya',
  'voxfolio-3d',
  'enterprise-87-site-audit',
  'lionxe-framework',
];

export default async function sitemap() {
  const blogEntries = BLOG_POSTS.map((post) => ({
    url: `${baseURL}blogs/${post.slug}`,
    lastModified: new Date(post.publishedAt || Date.now()),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const staticRoutes = [
    {
      url: baseURL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    // Flagship Projects Hub & Deep-Dive Pages
    {
      url: `${baseURL}projects`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    ...PROJECT_SLUGS.map((slug) => ({
      url: `${baseURL}projects/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    })),
    // Flagship Technical Architecture Specifications
    ...PROJECT_SLUGS.map((slug) => ({
      url: `${baseURL}projects/${slug}/architecture`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    })),
    // Services
    {
      url: `${baseURL}services`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseURL}services/lionxe-audit`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseURL}services/ai-search-architecture`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseURL}services/custom-ai-systems`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    // Core Identity, Story & Writing
    {
      url: `${baseURL}about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseURL}skills`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseURL}success-journey`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseURL}blogs`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseURL}contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseURL}faq`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseURL}timeline`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];

  const allEntries = [...staticRoutes, ...blogEntries];
  return allEntries.sort((a, b) => b.priority - a.priority);
}
