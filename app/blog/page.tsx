import type { Metadata } from 'next';
import Link from 'next/link';
import { BLOG_CATEGORIES, getAllBlogPosts } from '@/lib/blog-posts';
import { absoluteUrl, SITE_CONFIG } from '@/lib/site-config';
import BlogDirectoryClient, { BlogSummaryItem } from '@/components/BlogDirectoryClient';

export const metadata: Metadata = {
  title: {
    absolute: 'Mumbai Real Estate Blog, RERA Checklists & Buyer Guides | Define Property',
  },
  description:
    'Read 500+ natural Mumbai real estate blog guides covering MahaRERA checklists, society redevelopment, hidden costs, Metro Line 3 impact, NRI rules, and locality comparisons | Define Property',
  alternates: {
    canonical: absoluteUrl('/blog'),
  },
  openGraph: {
    title: 'Mumbai Real Estate Blog, RERA Checklists & Buyer Guides | Define Property',
    description:
      'Read 500+ natural Mumbai real estate blog guides covering MahaRERA checklists, society redevelopment, hidden costs, Metro Line 3 impact, NRI rules, and locality comparisons | Define Property',
    url: absoluteUrl('/blog'),
    siteName: SITE_CONFIG.brandName,
    type: 'website',
    images: [{ url: absoluteUrl('/images/locality-dadar.jpg'), width: 1200, height: 800 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mumbai Real Estate Blog, RERA Checklists & Buyer Guides | Define Property',
    description:
      'Read 500+ natural Mumbai real estate blog guides covering MahaRERA checklists, society redevelopment, hidden costs, Metro Line 3 impact, and locality comparisons | Define Property',
    images: [absoluteUrl('/images/locality-dadar.jpg')],
  },
};

export default function BlogIndexPage() {
  const allPosts = getAllBlogPosts();

  const summaries: BlogSummaryItem[] = allPosts.map((p) => ({
    slug: p.slug,
    title: p.title,
    targetKeyword: p.targetKeyword,
    category: p.category,
    locality: p.locality,
    readTime: p.readTime,
    publishedAt: p.publishedAt,
    excerpt: p.excerpt,
  }));

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Mumbai Real Estate Blog & Homebuyer Research Desk',
    description:
      'Practical MahaRERA checklists, redevelopment guides, hidden cost breakdowns, and hyper-local Mumbai property research.',
    url: absoluteUrl('/blog'),
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
    },
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <div className="space-y-3 border-b border-zinc-200 pb-8">
        <nav aria-label="Breadcrumb" className="text-xs text-zinc-500 flex items-center gap-2">
          <Link href="/" className="hover:text-zinc-900">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-zinc-800">Blog</span>
        </nav>

        <h1
          className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950"
          style={{ textWrap: 'balance' }}
        >
          Mumbai Real Estate Blog &amp; Homebuyer Research
        </h1>
        <p className="text-base text-zinc-600 max-w-3xl leading-relaxed">
          Plain-English buyer checklists, MahaRERA legal explainers, society redevelopment
          realities, hidden cost sheets, and micro-market comparisons written by our Dadar
          West advisory desk.
        </p>
      </div>

      <BlogDirectoryClient posts={summaries} categories={BLOG_CATEGORIES} />
    </div>
  );
}
