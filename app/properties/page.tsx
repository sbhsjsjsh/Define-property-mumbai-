import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllPublishedSeoPages } from '@/lib/seo-pages';
import { absoluteUrl, SITE_CONFIG } from '@/lib/site-config';
import PropertiesDirectoryClient from '@/components/PropertiesDirectoryClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: {
    absolute: 'Mumbai Residential Properties & Locality Guides | Define Property',
  },
  description:
    'Browse all MahaRERA-verified 2 BHK, 3 BHK, and 4 BHK property guides across Dadar West, Prabhadevi, Worli, Bandra West, Lower Parel, Matunga, and Wadala | Define Property',
  alternates: {
    canonical: absoluteUrl('/properties'),
  },
  openGraph: {
    title: 'Mumbai Residential Properties & Locality Guides | Define Property',
    description:
      'Browse all MahaRERA-verified 2 BHK, 3 BHK, and 4 BHK property guides across Mumbai | Define Property',
    url: absoluteUrl('/properties'),
    siteName: SITE_CONFIG.brandName,
    type: 'website',
    images: [{ url: absoluteUrl('/images/locality-dadar.jpg'), width: 1200, height: 800 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mumbai Residential Properties & Locality Guides | Define Property',
    description:
      'Browse all MahaRERA-verified 2 BHK, 3 BHK, and 4 BHK property guides across Mumbai | Define Property',
    images: [absoluteUrl('/images/locality-dadar.jpg')],
  },
};

export default async function PropertiesIndexPage() {
  const allPages = await getAllPublishedSeoPages();
  const summaries = allPages.map((p) => ({
    slug: p.slug,
    title: p.title,
    locality: p.locality,
    microMarket: p.microMarket,
    bhkType: p.bhkType,
    priceRange: p.priceRange,
    carpetAreaRange: p.carpetAreaRange,
    possessionStatus: p.possessionStatus,
    summary: p.summary,
  }));

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      <div className="space-y-3 border-b border-zinc-200 pb-8">
        <nav aria-label="Breadcrumb" className="text-xs text-zinc-500 flex items-center gap-2">
          <Link href="/" className="hover:text-zinc-900">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-zinc-800">Properties</span>
        </nav>

        <h1
          className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950"
          style={{ textWrap: 'balance' }}
        >
          Mumbai Property &amp; Locality Guides
        </h1>
        <p className="text-base text-zinc-600 max-w-2xl leading-relaxed">
          Every guide below covers live MahaRERA carpet area benchmarks,
          connectivity, possession timelines, and direct developer pricing. Select
          any locality or BHK category to request a private site tour.
        </p>
      </div>

      <PropertiesDirectoryClient pages={summaries} />
    </div>
  );
}
