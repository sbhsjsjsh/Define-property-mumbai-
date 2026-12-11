import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, Check, Clock, Lightbulb, MapPin, Building2 } from 'lucide-react';
import {
  getBlogPostBySlug,
  getRelatedBlogPosts,
} from '@/lib/blog-posts';
import { absoluteUrl, SITE_CONFIG } from '@/lib/site-config';
import SafeImage from '@/components/SafeImage';
import LeadInquiryForm from '@/components/LeadInquiryForm';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: 'Blog Article Not Found | Define Property',
      robots: { index: false, follow: true },
    };
  }

  const canonicalUrl = absoluteUrl(`/blog/${post.slug}`);
  const absoluteHeroImage = absoluteUrl(post.heroImage);

  return {
    title: {
      absolute: post.metaTitle,
    },
    description: post.metaDescription,
    keywords: [
      post.targetKeyword,
      `${post.locality} real estate blog`,
      post.category,
      'Mumbai homebuyer guide',
      'Define Property Mumbai',
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: canonicalUrl,
      type: 'article',
      locale: 'en_IN',
      publishedTime: post.publishedAt,
      siteName: SITE_CONFIG.brandName,
      images: [
        {
          url: absoluteHeroImage,
          width: 1200,
          height: 800,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle,
      description: post.metaDescription,
      images: [absoluteHeroImage],
    },
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedBlogPosts(post, 4);
  const pageUrl = absoluteUrl(`/blog/${post.slug}`);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: absoluteUrl('/'),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: absoluteUrl('/blog'),
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: pageUrl,
      },
    ],
  };

  const blogPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription,
    url: pageUrl,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    image: absoluteUrl(post.heroImage),
    articleSection: post.category,
    keywords: post.targetKeyword,
    author: {
      '@type': 'Organization',
      name: 'Define Property Advisory Research Desk',
      url: SITE_CONFIG.siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
  };

  const faqSchema =
    post.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: post.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <article className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Editorial Article Header */}
      <header className="space-y-5 border-b border-zinc-200 pb-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-zinc-500"
        >
          <Link href="/" className="hover:text-zinc-900">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/blog" className="hover:text-zinc-900">
            Blog
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-zinc-700">{post.category}</span>
          <span aria-hidden="true">/</span>
          <span className="text-zinc-900 truncate max-w-[240px] sm:max-w-none">
            {post.title}
          </span>
        </nav>

        <div className="space-y-3">
          <p className="text-xs text-zinc-500 flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-semibold text-blue-900">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 font-medium text-zinc-800">
              <MapPin className="w-3.5 h-3.5 text-blue-900" />
              {post.locality}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 font-mono tabular-nums">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">Updated {post.publishedAt}</span>
          </p>

          <h1
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 leading-[1.15]"
            style={{ textWrap: 'balance' }}
          >
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-3xl">
            {post.intro}
          </p>

          <p className="text-xs text-zinc-500">
            Written by <span className="font-medium text-zinc-800">Define Property Advisory Research Desk</span> · MahaRERA {SITE_CONFIG.reraNumber}
          </p>
        </div>
      </header>

      {/* Main Long-Form Editorial Column + Sticky Lead Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-10">
          {/* Editorial Visual */}
          <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-zinc-200 bg-zinc-900">
            <SafeImage
              src={post.heroImage}
              alt={post.title}
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>

          {/* Quick Takeaways Box */}
          <section className="bg-white border border-zinc-200 rounded-xl p-6 space-y-4">
            <h2 className="font-display text-xl font-bold tracking-tight text-zinc-950">
              Quick Buyer Takeaways
            </h2>
            <ul className="space-y-3">
              {post.keyTakeaways.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-zinc-700 leading-relaxed"
                >
                  <Check className="w-4 h-4 text-blue-900 shrink-0 mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Natural Long-Form Blog Sections with H2 & H3 Hierarchy */}
          <div className="space-y-9">
            {post.sections.map((section, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 leading-snug">
                  {section.heading}
                </h2>
                <div className="space-y-4">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-base text-zinc-700 leading-[1.8]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
                {section.subsections && section.subsections.length > 0 && (
                  <div className="space-y-4 pt-2 pl-4 border-l-2 border-zinc-200">
                    {section.subsections.map((sub, sIdx) => (
                      <div key={sIdx} className="space-y-1.5">
                        <h3 className="font-display text-base sm:text-lg font-semibold text-zinc-900 leading-snug">
                          {sub.heading}
                        </h3>
                        <p className="text-sm sm:text-base text-zinc-700 leading-[1.75]">
                          {sub.body}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Practical Local Insider Tip */}
          <aside className="bg-zinc-950 text-zinc-100 rounded-xl p-6 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-300">
              <Lightbulb className="w-4 h-4" />
              <span>Define Property Ground-Level Tip</span>
            </div>
            <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
              {post.insiderTip}
            </p>
          </aside>

          {/* Contextual Bridge Card to Matching Property Listing Guide */}
          <div className="bg-white border border-zinc-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-blue-900 inline-flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5" />
                <span>Verified Live Listings &amp; Price Sheets</span>
              </p>
              <h3 className="font-display text-lg font-semibold text-zinc-950">
                {post.relatedPropertyLabel}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600">
                Compare verified RERA carpet areas, OC status, and book a zero-brokerage primary site visit.
              </p>
            </div>
            <Link
              href={`/properties/${post.relatedPropertySlug}`}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-medium text-white bg-blue-900 hover:bg-blue-950 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Property Guide</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Frequently Asked Questions */}
          {post.faqs.length > 0 && (
            <section className="space-y-4 pt-4 border-t border-zinc-200">
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-zinc-200 bg-white border border-zinc-200 rounded-xl px-6">
                {post.faqs.map((faq, idx) => (
                  <div key={idx} className="py-5 space-y-2">
                    <h3 className="font-display text-base font-semibold text-zinc-950">
                      {faq.question}
                    </h3>
                    <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sticky Right Rail: Lead Conversion Form */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <LeadInquiryForm
            compact
            defaultLocality={post.locality === 'Mumbai' ? 'Dadar West' : post.locality}
            defaultPropertyInterest={`Consultation: ${post.locality} Flats`}
            sourceSlug={`/blog/${post.slug}`}
            heading={`Need Verified ${post.locality} Numbers?`}
            subheading={`Ask our Dadar West advisory desk for MahaRERA checks, all-inclusive cost sheets, or a private shortlisted tour in ${post.locality}.`}
          />

          <div className="bg-white border border-zinc-200 rounded-xl p-5 space-y-2 text-xs text-zinc-600">
            <p className="font-semibold text-zinc-900">
              Independent Dadar West Advisory Desk
            </p>
            <p>{SITE_CONFIG.officeAddress}</p>
            <p className="font-mono tabular-nums text-zinc-900">
              {SITE_CONFIG.phoneDisplay} · MahaRERA {SITE_CONFIG.reraNumber}
            </p>
          </div>
        </aside>
      </div>

      {/* Internal Linking to Related Blog Articles */}
      {relatedPosts.length > 0 && (
        <section className="pt-10 border-t border-zinc-200 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                More Mumbai Homebuyer Articles
              </h2>
              <p className="text-sm text-zinc-600">
                Continue researching checklists, redevelopment rules, and micro-market comparisons.
              </p>
            </div>
            <Link
              href="/blog"
              className="text-sm font-medium text-blue-900 hover:text-blue-950 whitespace-nowrap shrink-0"
            >
              Browse All 3,500+ Blog Articles
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="group bg-white border border-zinc-200 rounded-xl p-5 hover:border-zinc-400 transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <p className="text-xs text-zinc-500">
                    {rel.category} · {rel.locality}
                  </p>
                  <h3 className="font-display text-base font-semibold text-zinc-950 group-hover:text-blue-900 transition-colors leading-snug">
                    {rel.title}
                  </h3>
                </div>
                <div className="flex items-center justify-between text-xs font-mono tabular-nums text-zinc-600 pt-2 border-t border-zinc-100">
                  <span>{rel.readTime}</span>
                  <ArrowUpRight className="w-4 h-4 text-blue-900 shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
