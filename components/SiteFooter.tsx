import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/site-config';
import { SEED_SEO_PAGES } from '@/lib/seo-pages';
import BrandLogo from '@/components/BrandLogo';

export default function SiteFooter() {
  const featuredLinks = SEED_SEO_PAGES.slice(0, 6);

  return (
    <footer className="bg-zinc-950 text-zinc-300 border-t border-zinc-800 mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Column 1: Brand & MahaRERA Info */}
        <div className="md:col-span-4 space-y-4">
          <Link href="/" aria-label="Define Property Home" className="inline-block">
            <BrandLogo variant="dark" size="md" />
          </Link>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
            Independent residential real estate advisory covering Dadar West,
            Prabhadevi, Worli, Bandra West, Lower Parel, Matunga, and Wadala.
          </p>
          <div className="text-xs text-zinc-400 space-y-1 pt-1">
            <p className="font-mono tabular-nums text-zinc-300">
              MahaRERA Reg: {SITE_CONFIG.reraNumber}
            </p>
            <p>{SITE_CONFIG.officeAddress}</p>
          </div>
        </div>

        {/* Column 2: High-Intent Mumbai SEO Internal Links */}
        <div className="md:col-span-4 space-y-3">
          <h3 className="text-sm font-semibold text-white">
            Popular Mumbai Searches
          </h3>
          <ul className="space-y-2 text-sm">
            {featuredLinks.map((page) => (
              <li key={page.slug}>
                <Link
                  href={`/properties/${page.slug}`}
                  className="text-zinc-400 hover:text-white transition-colors"
                >
                  {page.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Site Directory */}
        <div className="md:col-span-2 space-y-3">
          <h3 className="text-sm font-semibold text-white">Explore</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="text-zinc-400 hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/properties"
                className="text-zinc-400 hover:text-white transition-colors"
              >
                All Property Guides
              </Link>
            </li>
            <li>
              <Link
                href="/localities"
                className="text-zinc-400 hover:text-white transition-colors"
              >
                Mumbai Localities
              </Link>
            </li>
            <li>
              <Link
                href="/blog"
                className="text-zinc-400 hover:text-white transition-colors"
              >
                Real Estate Blog
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="text-zinc-400 hover:text-white transition-colors"
              >
                About Advisory
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="text-zinc-400 hover:text-white transition-colors"
              >
                Book Site Visit
              </Link>
            </li>
            <li>
              <a
                href="/sitemap.xml"
                className="text-zinc-400 hover:text-white transition-colors"
              >
                XML Sitemap
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Direct Contact */}
        <div className="md:col-span-2 space-y-3">
          <h3 className="text-sm font-semibold text-white">Advisory Desk</h3>
          <ul className="space-y-2 text-sm text-zinc-400">
            <li>
              <a
                href={SITE_CONFIG.phoneHref}
                className="font-mono tabular-nums text-zinc-200 hover:text-white transition-colors"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
            </li>
            <li className="break-all">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="hover:text-white transition-colors"
              >
                {SITE_CONFIG.email}
              </a>
            </li>
            <li className="pt-2">
              <Link
                href="/admin"
                className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                Admin Portal
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-zinc-800/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <p>
            Prices and carpet areas are indicative MahaRERA benchmarks subject to unit availability.
          </p>
        </div>
      </div>
    </footer>
  );
}
