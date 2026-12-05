import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Building2, FileCheck2 } from 'lucide-react';
import { absoluteUrl, SITE_CONFIG } from '@/lib/site-config';
import SafeImage from '@/components/SafeImage';

export const metadata: Metadata = {
  title: {
    absolute: 'About Mumbai Real Estate MahaRERA Advisory in Dadar West | Define Property',
  },
  description:
    'Learn about our Dadar West Mumbai real estate advisory desk, MahaRERA verification workflow, and transparent zero-brokerage developer consultation | Define Property',
  alternates: {
    canonical: absoluteUrl('/about'),
  },
  openGraph: {
    title: 'About Mumbai Real Estate MahaRERA Advisory in Dadar West | Define Property',
    description:
      'Independent MahaRERA-verified Mumbai residential advisory based in Dadar West | Define Property',
    url: absoluteUrl('/about'),
    siteName: SITE_CONFIG.brandName,
    type: 'website',
    images: [{ url: absoluteUrl('/images/locality-dadar.jpg'), width: 1200, height: 800 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Mumbai Real Estate MahaRERA Advisory in Dadar West | Define Property',
    description:
      'Independent MahaRERA-verified Mumbai residential advisory based in Dadar West | Define Property',
    images: [absoluteUrl('/images/locality-dadar.jpg')],
  },
};

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'MahaRERA & Title Verification First',
    description:
      'Every project recommended by our Dadar desk is audited for active MahaRERA registration, approved IOD/CC floor milestones, and developer OC track record.',
  },
  {
    icon: FileCheck2,
    title: 'All-Inclusive Cost Sheet Clarity',
    description:
      'Buyers receive exact floor-rise, stamp duty, registration, GST (or OC zero-GST savings), and monthly maintenance estimates before visiting a single sample flat.',
  },
  {
    icon: Building2,
    title: 'Deep Island City & Bandra Coverage',
    description:
      'From Shivaji Park society redevelopments to Worli Sea Face and Pali Hill boutique towers, we track both primary builder launches and discreet OC resale units.',
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-14">
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-b border-zinc-200 pb-12">
        <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
          <nav aria-label="Breadcrumb" className="text-xs text-zinc-500 flex items-center gap-2">
            <Link href="/" className="hover:text-zinc-900">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-zinc-800">About</span>
          </nav>

          <h1
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950"
            style={{ textWrap: 'balance' }}
          >
            Independent Residential Advisory Anchored in Dadar West
          </h1>

          <p className="text-base text-zinc-600 leading-relaxed">
            Define Property was built to eliminate the friction of buying a home
            in Mumbai—where inflated portal listings, inconsistent carpet area
            quotes, and relentless broker cold-calling waste months of a family’s
            search.
          </p>

          <div className="pt-2 space-y-1 text-sm text-zinc-700">
            <p className="font-mono tabular-nums font-medium text-zinc-950">
              MahaRERA Registration: {SITE_CONFIG.reraNumber}
            </p>
            <p>{SITE_CONFIG.officeAddress}</p>
          </div>
        </div>

        <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-[380px] rounded-xl overflow-hidden border border-zinc-200 bg-zinc-900">
          <SafeImage
            src="/images/locality-dadar.jpg"
            alt="Residential architecture in Dadar West Mumbai"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PILLARS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="bg-white border border-zinc-200 rounded-xl p-6 space-y-3"
            >
              <Icon className="w-5 h-5 text-blue-900" />
              <h2 className="font-display text-lg font-semibold text-zinc-950">
                {item.title}
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          );
        })}
      </section>

      <section className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
            Ready to Compare Mumbai Residences Side-by-Side?
          </h2>
          <p className="text-sm sm:text-base text-zinc-600">
            Share your budget and preferred locality for a verified 3-tower
            comparison sheet and private guided visits.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-medium text-white bg-blue-900 hover:bg-blue-950 rounded-md transition-colors whitespace-nowrap shrink-0"
        >
          <span>Schedule Consultation</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
