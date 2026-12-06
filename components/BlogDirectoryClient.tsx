'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ArrowUpRight, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import type { BlogCategory } from '@/lib/blog-types';

export interface BlogSummaryItem {
  slug: string;
  title: string;
  targetKeyword: string;
  category: BlogCategory;
  locality: string;
  readTime: string;
  publishedAt: string;
  excerpt: string;
}

interface Props {
  posts: BlogSummaryItem[];
  categories: BlogCategory[];
}

const PAGE_SIZE = 24;

export default function BlogDirectoryClient({ posts, categories }: Props) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>('All');
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      if (selectedCategory !== 'All' && post.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.targetKeyword.toLowerCase().includes(q) ||
        post.locality.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.slug.toLowerCase().includes(q)
      );
    });
  }, [posts, searchQuery, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginated = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  function handleCategoryChange(cat: 'All' | BlogCategory) {
    setSelectedCategory(cat);
    setCurrentPage(1);
  }

  function handleSearchChange(val: string) {
    setSearchQuery(val);
    setCurrentPage(1);
  }

  return (
    <div className="space-y-8">
      {/* Search + Category Filter Bar */}
      <div className="bg-white border border-zinc-200 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search 500+ Mumbai real estate blogs (e.g. OC check, Dadar redevelopment, Metro Line 3, NRI TDS)..."
            aria-label="Search Mumbai real estate blog articles"
            className="w-full min-h-[44px] pl-10 pr-4 py-2.5 text-sm text-zinc-950 bg-zinc-50 border border-zinc-300 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-900"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {(['All', ...categories] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-blue-900 text-white'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results & Pagination Status */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
        <span className="font-mono tabular-nums">
          Showing {paginated.length} of {filtered.length} articles (Total {posts.length} Mumbai SEO Blogs)
        </span>
        {totalPages > 1 && (
          <span className="font-mono tabular-nums">
            Page {safePage} of {totalPages}
          </span>
        )}
      </div>

      {/* Articles Grid */}
      {paginated.length === 0 ? (
        <div className="bg-white border border-zinc-200 rounded-xl p-10 text-center space-y-3">
          <p className="text-base font-medium text-zinc-900">
            No matching Mumbai buyer articles found
          </p>
          <p className="text-sm text-zinc-600">
            Try another locality, legal term, or reset filters to browse all {posts.length} articles.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setCurrentPage(1);
            }}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-900 rounded-md hover:bg-blue-950 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginated.map((post) => (
            <article
              key={post.slug}
              className="bg-white border border-zinc-200 rounded-xl p-6 hover:border-zinc-400 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500">
                  <span className="font-medium text-blue-900">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.locality}</span>
                </div>

                <h2 className="font-display text-lg font-semibold text-zinc-950 leading-snug">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-blue-900 transition-colors"
                  >
                    {post.title}
                  </Link>
                </h2>

                <p className="text-sm text-zinc-600 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-3 border-t border-zinc-100 flex items-center justify-between gap-3 text-xs">
                <span className="inline-flex items-center gap-1 text-zinc-500 font-mono tabular-nums">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readTime}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-medium text-blue-900 hover:text-blue-950 whitespace-nowrap shrink-0"
                >
                  <span>Read Article</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Clean Mobile-Friendly Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Blog pagination"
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
