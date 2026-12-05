import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getAllPublishedSeoPages, MUMBAI_LOCALITIES } from '@/lib/seo-pages';
import { absoluteUrl, SITE_CONFIG } from '@/lib/site-config';
import SafeImage from '@/components/SafeImage';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: {
    absolute: 'Mumbai Residential Localities & 2026 Property Rate Guide | Define Property',
  },
  description:
    'Compare 2026 Mumbai residential property rates across Dadar West, Dadar East, Prabhadevi, Worli, Bandra West, Matunga, Lower Parel, and Wadala | Define Property',
  alternates: {
    canonical: absoluteUrl('/localities'),
  },
  openGraph: {
    title: 'Mumbai Residential Localities & 2026 Property Rate Guide | Define Property',
    description:
      'Compare 2026 residential property rates across Dadar, Prabhadevi, Worli, Bandra, Matunga, Lower Parel, and Wadala | Define Property',
    url: absoluteUrl('/localities'),
    siteName: SITE_CONFIG.brandName,
    type: 'website',
    images: [{ url: absoluteUrl('/images/locality-worli.jpg'), width: 1200, height: 800 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mumbai Residential Localities & 2026 Property Rate Guide | Define Property',
    description:
      'Compare 2026 residential property rates across South-Central Mumbai and Bandra | Define Property',
    images: [absoluteUrl('/images/locality-worli.jpg')],
  },
};

export default async function LocalitiesPage() {
  const allPages = await getAllPublishedSeoPages();

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      <header className="space-y-3 border-b border-zinc-200 pb-8">
        <nav aria-label="Breadcrumb" className="text-xs text-zinc-500 flex items-center gap-2">
          <Link href="/" className="hover:text-zinc-900">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-zinc-800">Localities</span>
        </nav>

        <h1
          className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950"
          style={{ textWrap: 'balance' }}
        >
          Mumbai Residential Micro-Markets
        </h1>
        <p className="text-base text-zinc-600 max-w-2xl leading-relaxed">
          Explore per-sq.ft capital value benchmarks and direct property guides
          grouped by Mumbai neighborhood. Every locality links to active
          MahaRERA guides and consultation forms.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {MUMBAI_LOCALITIES.map((loc) => {
          const matchingGuides = allPages.filter(
            (p) => p.locality.toLowerCase() === loc.name.toLowerCase()
          );

          return (
            <section
              key={loc.slug}
              id={loc.slug}
              className="bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 w-full bg-zinc-900">
                  <SafeImage
                    src={loc.image}
                    alt={`${loc.name}, Mumbai residential neighborhood`}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                    <p className="text-xs font-mono tabular-nums text-zinc-200">
                      {loc.avgRate}
                    </p>
                    <h2 className="font-display text-2xl font-bold text-white mt-0.5">
                      {loc.name}
                    </h2>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {loc.summary}
                  </p>

                  {matchingGuides.length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-zinc-100">
                      <p className="text-xs font-medium text-zinc-500">
                        Active {loc.name} Guides ({matchingGuides.length})
                      </p>
                      <ul className="space-y-2">
                        {matchingGuides.map((guide) => (
                          <li key={guide.slug}>
                            <Link
                              href={`/properties/${guide.slug}`}
                              className="text-sm font-medium text-blue-900 hover:text-blue-950 inline-flex items-center gap-1"
                            >
                              <span>{guide.title}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-6 py-4 bg-zinc-50 border-t border-zinc-200 flex items-center justify-between">
                <span className="text-xs text-zinc-500">
                  MahaRERA verified inventory
                </span>
                <Link
                  href="/contact"
                  className="text-xs font-medium text-zinc-900 hover:text-blue-900 transition-colors whitespace-nowrap shrink-0"
                >
                  Request {loc.name} Shortlist
                </Link>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
