import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, Check, MapPin } from 'lucide-react';
import {
  getAllPublishedSeoPages,
  getRelatedPages,
  getSeoPageBySlug,
} from '@/lib/seo-pages';
import { absoluteUrl, SITE_CONFIG } from '@/lib/site-config';
import SafeImage from '@/components/SafeImage';
import LeadInquiryForm from '@/components/LeadInquiryForm';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await getSeoPageBySlug(slug);

  if (!page) {
    return {
      title: 'Property Guide Not Found',
      robots: { index: false, follow: true },
    };
  }

  const canonicalPath = `/properties/${page.slug}`;
  const canonicalUrl = absoluteUrl(canonicalPath);
  const absoluteHeroImage = absoluteUrl(page.heroImage);

  return {
    title: {
      absolute: page.metaTitle,
    },
    description: page.metaDescription,
    keywords: [
      `${page.bhkType} flats in ${page.locality}`,
      `${page.locality} Mumbai real estate`,
      `${page.microMarket} apartments`,
      `MahaRERA projects ${page.locality}`,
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
      title: page.metaTitle,
      description: page.metaDescription,
      url: canonicalUrl,
      type: 'article',
      locale: 'en_IN',
      publishedTime: page.publishedAt,
      siteName: SITE_CONFIG.brandName,
      images: [
        {
          url: absoluteHeroImage,
          width: 1200,
          height: 800,
          alt: page.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.metaTitle,
      description: page.metaDescription,
      images: [absoluteHeroImage],
    },
  };
}

export default async function PropertySeoSlugPage({ params }: PageProps) {
  const { slug } = await params;
  const [page, allPages] = await Promise.all([
    getSeoPageBySlug(slug),
    getAllPublishedSeoPages(),
  ]);

  if (!page) {
    notFound();
  }

  const relatedPages = getRelatedPages(page, allPages, 4);
  const pageUrl = absoluteUrl(`/properties/${page.slug}`);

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
        name: 'Properties',
        item: absoluteUrl('/properties'),
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: page.title,
        item: pageUrl,
      },
    ],
  };

  const faqSchema =
    page.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: page.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  const listingSchema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: page.title,
    description: page.metaDescription,
    url: pageUrl,
    datePosted: page.publishedAt,
    image: absoluteUrl(page.heroImage),
    areaServed: `${page.locality}, Mumbai`,
    broker: {
      '@type': 'RealEstateAgent',
      name: SITE_CONFIG.brandName,
      telephone: SITE_CONFIG.phoneDisplay,
    },
  };

  return (
    <article className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listingSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Breadcrumbs & Page Title */}
      <header className="space-y-5 border-b border-zinc-200 pb-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-zinc-500"
        >
          <Link href="/" className="hover:text-zinc-900">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/properties" className="hover:text-zinc-900">
            Properties
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/localities" className="hover:text-zinc-900">
            {page.locality}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-zinc-800 truncate max-w-[260px] sm:max-w-none">
            {page.title}
          </span>
        </nav>

        <div className="space-y-3">
          <p className="text-xs text-zinc-500 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="inline-flex items-center gap-1 font-medium text-zinc-800">
              <MapPin className="w-3.5 h-3.5 text-blue-900" />
              {page.locality}, Mumbai
            </span>
            <span aria-hidden="true">·</span>
            <span>{page.microMarket}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">Updated {page.publishedAt}</span>
          </p>

          <h1
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 leading-[1.15]"
            style={{ textWrap: 'balance' }}
          >
            {page.title}
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-3xl">
            {page.summary}
          </p>
        </div>

        {/* Key Specs Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200 border border-zinc-200 rounded-xl overflow-hidden">
          <div className="bg-white p-4">
            <p className="text-xs text-zinc-500">Indicative Price Band</p>
            <p className="font-mono tabular-nums text-sm sm:text-base font-semibold text-zinc-950 mt-1">
              {page.priceRange}
            </p>
          </div>
          <div className="bg-white p-4">
            <p className="text-xs text-zinc-500">RERA Carpet Area</p>
            <p className="font-mono tabular-nums text-sm sm:text-base font-semibold text-zinc-950 mt-1">
              {page.carpetAreaRange}
            </p>
          </div>
          <div className="bg-white p-4">
            <p className="text-xs text-zinc-500">Avg. Capital Rate</p>
            <p className="font-mono tabular-nums text-sm sm:text-base font-semibold text-zinc-950 mt-1">
              {page.ratePerSqFt}
            </p>
          </div>
          <div className="bg-white p-4">
            <p className="text-xs text-zinc-500">Possession Status</p>
            <p className="text-sm sm:text-base font-semibold text-zinc-950 mt-1">
              {page.possessionStatus}
            </p>
          </div>
        </div>
      </header>

      {/* Main Content + Sticky Lead Capture Column */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-10">
          {/* Editorial Hero Visual */}
          <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-zinc-200 bg-zinc-900">
            <SafeImage
              src={page.heroImage}
              alt={page.title}
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>

          {/* Key Highlights */}
          {page.highlights.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                Key Highlights for {page.locality} Buyers
              </h2>
              <ul className="space-y-3 bg-white border border-zinc-200 rounded-xl p-6">
                {page.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-zinc-700 leading-relaxed">
                    <Check className="w-4 h-4 text-blue-900 shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Structured Long-Form SEO Content Sections */}
          <div className="space-y-8">
            {page.sections.map((section, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-950">
                  {section.heading}
                </h2>
                <p className="text-base text-zinc-700 leading-[1.75]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          {/* Frequently Asked Questions */}
          {page.faqs.length > 0 && (
            <section className="space-y-4 pt-4 border-t border-zinc-200">
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-zinc-200 bg-white border border-zinc-200 rounded-xl px-6">
                {page.faqs.map((faq, idx) => (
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

        {/* Right Rail: Contextual Lead Form */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <LeadInquiryForm
            compact
            defaultLocality={page.locality}
            defaultPropertyInterest={`${page.bhkType} in ${page.locality}`}
            sourceSlug={`/properties/${page.slug}`}
            heading={`Get ${page.locality} Floor Plans & Price Sheet`}
            subheading={`Receive verified MahaRERA unit availability, RERA carpet plans, and private tour timings for ${page.bhkType} flats in ${page.locality}.`}
          />

          <div className="bg-white border border-zinc-200 rounded-xl p-5 space-y-2 text-xs text-zinc-600">
            <p className="font-semibold text-zinc-900">
              Direct Dadar Advisory Desk
            </p>
            <p>{SITE_CONFIG.officeAddress}</p>
            <p className="font-mono tabular-nums text-zinc-900">
              {SITE_CONFIG.phoneDisplay} · MahaRERA {SITE_CONFIG.reraNumber}
            </p>
          </div>
        </aside>
      </div>

      {/* Contextual Internal Linking Architecture for Optimal Crawlability */}
      {relatedPages.length > 0 && (
        <section className="pt-10 border-t border-zinc-200 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                Related Mumbai Property Guides
              </h2>
              <p className="text-sm text-zinc-600">
                Compare neighboring micro-markets and configurations across Mumbai.
              </p>
            </div>
            <Link
              href="/properties"
              className="text-sm font-medium text-blue-900 hover:text-blue-950 whitespace-nowrap shrink-0"
            >
              View Full Mumbai Index
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedPages.map((rel) => (
              <Link
                key={rel.slug}
                href={`/properties/${rel.slug}`}
                className="group bg-white border border-zinc-200 rounded-xl p-5 hover:border-zinc-400 transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <p className="text-xs text-zinc-500">
                    {rel.locality} · {rel.bhkType}
                  </p>
                  <h3 className="font-display text-base font-semibold text-zinc-950 group-hover:text-blue-900 transition-colors leading-snug">
                    {rel.title}
                  </h3>
                </div>
                <div className="flex items-center justify-between text-xs font-mono tabular-nums text-zinc-700 pt-2 border-t border-zinc-100">
                  <span>{rel.priceRange}</span>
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
