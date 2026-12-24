// app/blogs/postsData.js
// Single source of truth for Git-native blog posts & build logs on sufianmustafa.com.
// No external CMS or Sanity Studio dependency — add new articles directly here and push to main.

export const BLOG_CATEGORIES = [
  "All",
  "AI SEO",
  "AI Agents",
  "Engineering",
  "Frameworks",
];

/**
 * Each post object follows this clean schema:
 * {
 *   slug: "my-article-slug",
 *   title: "Article Title",
 *   excerpt: "Concise 1-2 sentence summary.",
 *   category: "AI SEO" | "AI Agents" | "Engineering" | "Frameworks",
 *   publishedAt: "2026-12-25",
 *   readTime: "7 min read",
 *   tags: ["Next.js", "AI SEO"],
 *   sections: [
 *     { heading: "Section Heading", paragraphs: ["Paragraph 1", "Paragraph 2"] }
 *   ]
 * }
 */
export const BLOG_POSTS = [];

export function getPostBySlug(slug) {
  return BLOG_POSTS.find((post) => post.slug === slug) || null;
}
