'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

export interface PropertySummaryItem {
  slug: string;
  title: string;
  locality: string;
  microMarket: string;
  bhkType: string;
  priceRange: string;
  carpetAreaRange: string;
  possessionStatus: string;
  summary: string;
}

interface Props {
  pages: PropertySummaryItem[];
}

const PAGE_SIZE = 24;

export default function PropertiesDirectoryClient({ pages }: Props) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocality, setSelectedLocality] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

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
        p.possessionStatus.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q)
      );
    });
  }, [pages, searchQuery, selectedLocality]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginated = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  function handleSearchChange(val: string) {
    setSearchQuery(val);
    setCurrentPage(1);
  }

  function handleLocalityChange(loc: string) {
    setSelectedLocality(loc);
    setCurrentPage(1);
  }

  return (
    <div className="space-y-8">
      {/* Search + Interactive Locality Filter Controls */}
      <div className="bg-white border border-zinc-200 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search by locality, BHK, or feature (e.g. Dadar West, Vastu, OC Ready, Jodi Flat, Mulund)..."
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
                onClick={() => handleLocalityChange(loc)}
                className={`px-3.5 py-2 min-h-[38px] text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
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

      {/* Results & Pagination Status */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
        <span className="font-mono tabular-nums">
          Showing {paginated.length} of {filtered.length} matching guides ({pages.length} Total Mumbai &amp; MMR SEO Guides)
        </span>
        {totalPages > 1 && (
          <span className="font-mono tabular-nums">
            Page {safePage} of {totalPages}
          </span>
        )}
      </div>

      {/* Directory Grid */}
      {paginated.length === 0 ? (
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
              setCurrentPage(1);
            }}
            className="px-4 py-2.5 min-h-[44px] text-sm font-medium text-white bg-blue-900 rounded-md hover:bg-blue-950 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {paginated.map((page) => (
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
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono tabular-nums text-zinc-700">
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

      {/* Mobile-Friendly Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Property guides pagination"
          className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-zinc-200"
        >
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setCurrentPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-medium text-zinc-800 bg-white border border-zinc-300 rounded-md hover:bg-zinc-50 disabled:opacity-40 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <span className="text-xs font-mono tabular-nums text-zinc-600">
            Page {safePage} / {totalPages}
          </span>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setCurrentPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-medium text-zinc-800 bg-white border border-zinc-300 rounded-md hover:bg-zinc-50 disabled:opacity-40 transition-colors"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </nav>
      )}
    </div>
  );
}
