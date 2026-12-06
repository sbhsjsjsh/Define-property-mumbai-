import { buildBlogPostsFromSpecs } from '@/lib/blog-generator';
import { BLOG_SPECS_PART_1 } from '@/lib/blog-data-1';
import { BLOG_SPECS_PART_2 } from '@/lib/blog-data-2';
import { BLOG_SPECS_PART_3 } from '@/lib/blog-data-3';
import { BLOG_SPECS_PART_4 } from '@/lib/blog-data-4';
import { BLOG_SPECS_PART_5 } from '@/lib/blog-data-5';
import type { BlogCategory, BlogPost } from '@/lib/blog-types';

export { BLOG_CATEGORIES } from '@/lib/blog-types';
export type { BlogCategory, BlogPost, BlogSection, BlogFaq } from '@/lib/blog-types';

const ALL_BLOG_SPECS = [
  ...BLOG_SPECS_PART_1,
  ...BLOG_SPECS_PART_2,
  ...BLOG_SPECS_PART_3,
  ...BLOG_SPECS_PART_4,
  ...BLOG_SPECS_PART_5,
];

const BUILT_BLOG_POSTS: BlogPost[] = buildBlogPostsFromSpecs(
  ALL_BLOG_SPECS,
  '2026-12-10'
);

const BLOG_BY_SLUG = new Map<string, BlogPost>();
for (const post of BUILT_BLOG_POSTS) {
  if (!BLOG_BY_SLUG.has(post.slug)) {
    BLOG_BY_SLUG.set(post.slug, post);
  }
}

export const ALL_BLOG_POSTS: BlogPost[] = Array.from(BLOG_BY_SLUG.values());

export function getAllBlogPosts(): BlogPost[] {
  return ALL_BLOG_POSTS;
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  const clean = slug.trim().toLowerCase();
  return BLOG_BY_SLUG.get(clean) || null;
}

export function getRelatedBlogPosts(current: BlogPost, limit = 4): BlogPost[] {
  const sameLocalityOrCategory = ALL_BLOG_POSTS.filter(
    (p) =>
      p.slug !== current.slug &&
      (p.locality === current.locality || p.category === current.category)
  );
  const picked: BlogPost[] = [];
  const seen = new Set<string>([current.slug]);

  // Prioritize same locality first, then same category
  for (const post of sameLocalityOrCategory) {
    if (picked.length >= limit) break;
    if (post.locality === current.locality && !seen.has(post.slug)) {
      picked.push(post);
      seen.add(post.slug);
    }
  }
  for (const post of sameLocalityOrCategory) {
    if (picked.length >= limit) break;
    if (!seen.has(post.slug)) {
      picked.push(post);
      seen.add(post.slug);
    }
  }
  for (const post of ALL_BLOG_POSTS) {
    if (picked.length >= limit) break;
    if (!seen.has(post.slug)) {
      picked.push(post);
      seen.add(post.slug);
    }
  }

  return picked;
}
