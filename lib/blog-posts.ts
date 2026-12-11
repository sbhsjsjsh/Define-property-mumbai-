import { buildBlogIndexItem, buildSingleBlogPost } from '@/lib/blog-generator';
import { BLOG_SPECS_PART_1 } from '@/lib/blog-data-1';
import { BLOG_SPECS_PART_2 } from '@/lib/blog-data-2';
import { BLOG_SPECS_PART_3 } from '@/lib/blog-data-3';
import { BLOG_SPECS_PART_4 } from '@/lib/blog-data-4';
import { BLOG_SPECS_PART_5 } from '@/lib/blog-data-5';
import { BLOG_SPECS_MEGA_3000 } from '@/lib/blog-data-mega-3000';
import type { BlogCategory, BlogIndexItem, BlogPost, BlogSeedSpec } from '@/lib/blog-types';

export { BLOG_CATEGORIES } from '@/lib/blog-types';
export type {
  BlogCategory,
  BlogIndexItem,
  BlogPost,
  BlogSection,
  BlogSubSection,
  BlogFaq,
} from '@/lib/blog-types';

const DEFAULT_BLOG_DATE = '2026-12-10';

const RAW_BLOG_SPECS: BlogSeedSpec[] = [
  ...BLOG_SPECS_PART_1,
  ...BLOG_SPECS_PART_2,
  ...BLOG_SPECS_PART_3,
  ...BLOG_SPECS_PART_4,
  ...BLOG_SPECS_PART_5,
  ...BLOG_SPECS_MEGA_3000,
];

const SPEC_BY_SLUG = new Map<string, { spec: BlogSeedSpec; idx: number }>();
const BLOG_INDEX_LIST: BlogIndexItem[] = [];
const INDEX_BY_LOCALITY = new Map<string, BlogIndexItem[]>();
const INDEX_BY_CATEGORY = new Map<BlogCategory, BlogIndexItem[]>();

for (const spec of RAW_BLOG_SPECS) {
  const cleanSlug = spec.slug.trim().toLowerCase();
  if (!SPEC_BY_SLUG.has(cleanSlug)) {
    const idx = BLOG_INDEX_LIST.length;
    const normalizedSpec = cleanSlug === spec.slug ? spec : { ...spec, slug: cleanSlug };
    SPEC_BY_SLUG.set(cleanSlug, { spec: normalizedSpec, idx });

    const indexItem = buildBlogIndexItem(normalizedSpec, idx, DEFAULT_BLOG_DATE);
    BLOG_INDEX_LIST.push(indexItem);

    const locBucket = INDEX_BY_LOCALITY.get(indexItem.locality);
    if (locBucket) {
      locBucket.push(indexItem);
    } else {
      INDEX_BY_LOCALITY.set(indexItem.locality, [indexItem]);
    }

    const catBucket = INDEX_BY_CATEGORY.get(indexItem.category);
    if (catBucket) {
      catBucket.push(indexItem);
    } else {
      INDEX_BY_CATEGORY.set(indexItem.category, [indexItem]);
    }
  }
}

export const ALL_BLOG_POSTS: BlogIndexItem[] = BLOG_INDEX_LIST;

export function getAllBlogPosts(): BlogIndexItem[] {
  return ALL_BLOG_POSTS;
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  const clean = slug.trim().toLowerCase();
  const entry = SPEC_BY_SLUG.get(clean);
  if (!entry) return null;
  return buildSingleBlogPost(entry.spec, entry.idx, DEFAULT_BLOG_DATE);
}

export function getRelatedBlogPosts(
  current: Pick<BlogIndexItem, 'slug' | 'locality' | 'category'>,
  limit = 4
): BlogIndexItem[] {
  const picked: BlogIndexItem[] = [];
  const seen = new Set<string>([current.slug]);

  const sameLoc = INDEX_BY_LOCALITY.get(current.locality) || [];
  for (const post of sameLoc) {
    if (picked.length >= limit) break;
    if (!seen.has(post.slug)) {
      picked.push(post);
      seen.add(post.slug);
    }
  }

  const sameCat = INDEX_BY_CATEGORY.get(current.category) || [];
  for (const post of sameCat) {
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
