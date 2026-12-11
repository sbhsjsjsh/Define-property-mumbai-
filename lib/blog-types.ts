import {
  formatBrandMetaDescription,
  formatBrandMetaTitle,
} from '@/lib/seo-pages';

export type BlogCategory =
  | 'Legal & RERA Checklists'
  | 'Redevelopment Guides'
  | 'Micro-Market Living'
  | 'Hidden Costs & Home Loans'
  | 'Rental Yield & Investing'
  | 'Metro & Infra Impact'
  | 'Locality Comparisons'
  | 'Family, Schools & Seniors'
  | 'NRI Buyer Guides'
  | 'Budget & Negotiation';

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Legal & RERA Checklists',
  'Redevelopment Guides',
  'Micro-Market Living',
  'Hidden Costs & Home Loans',
  'Rental Yield & Investing',
  'Metro & Infra Impact',
  'Locality Comparisons',
  'Family, Schools & Seniors',
  'NRI Buyer Guides',
  'Budget & Negotiation',
];

export interface BlogSubSection {
  heading: string;
  body: string;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  subsections?: BlogSubSection[];
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogIndexItem {
  slug: string;
  title: string;
  targetKeyword: string;
  metaTitle: string;
  metaDescription: string;
  category: BlogCategory;
  locality: string;
  readTime: string;
  publishedAt: string;
  excerpt: string;
  relatedPropertySlug: string;
}

export interface BlogPost extends BlogIndexItem {
  heroImage: string;
  intro: string;
  keyTakeaways: string[];
  sections: BlogSection[];
  insiderTip: string;
  faqs: BlogFaq[];
  relatedPropertyLabel: string;
}

export interface BlogSeedSpec {
  slug: string;
  title: string;
  targetKeyword: string;
  category: BlogCategory;
  locality: string;
  angle: string;
  localDetail: string;
  priceOrMetric: string;
  buyerTip: string;
  relatedPropertySlug: string;
  publishedAt?: string;
}

export function formatBlogMetaTitle(title: string): string {
  return formatBrandMetaTitle(title);
}

export function formatBlogMetaDescription(
  keyword: string,
  summary: string
): string {
  const cleanKeyword = keyword.trim();
  const base = summary.toLowerCase().includes(cleanKeyword.toLowerCase())
    ? summary
    : `${cleanKeyword}: ${summary}`;
  return formatBrandMetaDescription(base);
}
