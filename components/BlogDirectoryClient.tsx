'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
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
  totalCount: number;
  filteredCount: number;
  currentPage: number;
  totalPages: number;
  activeCategory: 'All' | BlogCategory;
  initialQuery: string;
}

function buildBlogHref(params: {
  page?: number;
  category?: 'All' | BlogCategory;
  q?: string;
}): string {
  const qs = new URLSearchParams();
  if (params.category && params.category !== 'All') {
    qs.set('category', params.category);
  }
  if (params.q && params.q.trim()) {
    qs.set('q', params.q.trim());
  }
  if (params.page && params.page > 1) {
    qs.set('page', String(params.page));
  }
  const str = qs.toString();
  return str ? `/blog?${str}` : '/blog';
}

export default function BlogDirectoryClient({
  posts,
  categories,
  totalCount,
  filteredCount,
  currentPage,
  totalPages,
  activeCategory,
  initialQuery,
}: Props) {
  const router = useRouter();
  const [searchInput, setSearchInput] = useState(initialQuery);

  function handleSearchSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    router.push(
      buildBlogHref({
        category: activeCategory,
        q: searchInput,
        page: 1,
      })
    );
  }

  return (
    <div className="space-y-8">
      {/* Search + Category Filter Bar */}
      <div className="bg-white border border-zinc-200 rounded-xl p-4 sm:p-5 space-y-4">
        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search 3,500+ Mumbai real estate blogs (e.g. OC check, Dadar redevelopment, Metro Line 3, NRI TDS)..."
              aria-label="Search Mumbai real estate blog articles"
              className="w-full min-h-[44px] pl-10 pr-4 py-2.5 text-sm text-zinc-950 bg-zinc-50 border border-zinc-300 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-900"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 min-h-[44px] text-sm font-medium text-white bg-blue-900 hover:bg-blue-950 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            Search Blogs
          </button>
        </form>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {(['All', ...categories] as const).map((cat) => {
            const active = activeCategory === cat;
            return (
              <Link
                key={cat}
                href={buildBlogHref({ category: cat, q: initialQuery, page: 1 })}
                className={`px-3.5 py-2 min-h-[38px] inline-flex items-center text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-blue-900 text-white'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                {cat}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Results & Pagination Status */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
        <span className="font-mono tabular-nums">
          Showing {posts.length} of {filteredCount.toLocaleString('en-IN')} matching articles (Total{' '}
          {totalCount.toLocaleString('en-IN')} Mumbai &amp; MMR SEO Blogs)
        </span>
        {totalPages > 1 && (
          <span className="font-mono tabular-nums">
            Page {currentPage} of {totalPages}
          </span>
        )}
      </div>

      {/* Articles Grid */}
      {posts.length === 0 ? (
        <div className="bg-white border border-zinc-200 rounded-xl p-10 text-center space-y-3">
          <p className="text-base font-medium text-zinc-900">
            No matching Mumbai buyer articles found
          </p>
          <p className="text-sm text-zinc-600">
            Try another locality, legal term, or reset filters to browse all{' '}
            {totalCount.toLocaleString('en-IN')} articles.
          </p>
          <Link
            href="/blog"
            onClick={() => setSearchInput('')}
            className="inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] text-sm font-medium text-white bg-blue-900 rounded-md hover:bg-blue-950 transition-colors"
          >
            Reset Filters
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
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

      {/* Crawlable Mobile-Friendly Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Blog pagination"
          className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-zinc-200"
        >
          {currentPage > 1 ? (
            <Link
              href={buildBlogHref({
                category: activeCategory,
                q: initialQuery,
                page: currentPage - 1,
              })}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-medium text-zinc-800 bg-white border border-zinc-300 rounded-md hover:bg-zinc-50 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </Link>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-medium text-zinc-400 bg-zinc-50 border border-zinc-200 rounded-md cursor-not-allowed">
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </span>
          )}

          <span className="text-xs font-mono tabular-nums text-zinc-600">
            Page {currentPage} / {totalPages}
          </span>

          {currentPage < totalPages ? (
            <Link
              href={buildBlogHref({
                category: activeCategory,
                q: initialQuery,
                page: currentPage + 1,
              })}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-medium text-zinc-800 bg-white border border-zinc-300 rounded-md hover:bg-zinc-50 transition-colors"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-medium text-zinc-400 bg-zinc-50 border border-zinc-200 rounded-md cursor-not-allowed">
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </span>
          )}
        </nav>
      )}
    </div>
  );
}
