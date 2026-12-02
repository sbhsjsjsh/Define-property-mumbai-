'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ArrowUpRight } from 'lucide-react';
import type { SeoPropertyPage } from '@/lib/seo-pages';

interface Props {
  pages: SeoPropertyPage[];
}

export default function PropertiesDirectoryClient({ pages }: Props) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocality, setSelectedLocality] = useState('All');

  const localities = useMemo(() => {
    const set = new Set<string>();
    pages.forEach((p) => set.add(p.locality));
    return ['All', ...Array.from(set).sort()];
  }, [pages]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return pages.filter((p) => {
      const matchesLoc =
        selectedLocality === 'All' || p.locality === selectedLocality;
      if (!matchesLoc) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.locality.toLowerCase().includes(q) ||
        p.bhkType.toLowerCase().includes(q) ||
        p.microMarket.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q)
      );
    });
  }, [pages, searchQuery, selectedLocality]);

  return (
    <div className="space-y-8">
      {/* Search + Interactive Locality Filter Controls */}
      <div className="bg-white border border-zinc-200 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by locality, BHK, or project type (e.g. Dadar West, 3 BHK, Sea View)..."
            aria-label="Filter Mumbai property guides"
            className="w-full min-h-[44px] pl-10 pr-4 py-2.5 text-sm text-zinc-950 bg-zinc-50 border border-zinc-300 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-900"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {localities.map((loc) => {
            const active = selectedLocality === loc;
            return (
              <button
                key={loc}
                type="button"
                onClick={() => setSelectedLocality(loc)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-blue-900 text-white'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                {loc}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-zinc-500">
        <span className="font-mono tabular-nums">
          Showing {filtered.length} of {pages.length} Mumbai SEO Property Guides
        </span>
      </div>

      {/* Directory Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-zinc-200 rounded-xl p-10 text-center space-y-3">
          <p className="text-base font-medium text-zinc-900">
            No matching Mumbai property guides found
          </p>
          <p className="text-sm text-zinc-600">
            Clear your search filter or submit a custom requirement on our consultation page.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedLocality('All');
            }}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-900 rounded-md hover:bg-blue-950 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((page) => (
            <article
              key={page.slug}
              className="bg-white border border-zinc-200 rounded-xl p-6 hover:border-zinc-400 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500">
                  <span className="font-medium text-zinc-800">{page.locality}</span>
                  <span aria-hidden="true">·</span>
                  <span>{page.bhkType}</span>
                  <span aria-hidden="true">·</span>
                  <span>{page.possessionStatus}</span>
                </div>

                <h2 className="font-display text-lg font-semibold text-zinc-950 leading-snug">
                  <Link
                    href={`/properties/${page.slug}`}
                    className="hover:text-blue-900 transition-colors"
                  >
                    {page.title}
                  </Link>
                </h2>

                <p className="text-sm text-zinc-600 leading-relaxed line-clamp-2">
                  {page.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-zinc-100 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 text-xs font-mono tabular-nums text-zinc-700">
                  <span className="font-semibold text-zinc-950">{page.priceRange}</span>
                  <span className="text-zinc-400">/</span>
                  <span>{page.carpetAreaRange}</span>
                </div>
                <Link
                  href={`/properties/${page.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-medium text-blue-900 hover:text-blue-950 whitespace-nowrap shrink-0"
                >
                  <span>Read Guide</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
