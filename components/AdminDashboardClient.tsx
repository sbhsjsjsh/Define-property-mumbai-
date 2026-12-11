'use client';

import { useState, useEffect, useMemo, FormEvent } from 'react';
import Link from 'next/link';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  writeBatch,
  Timestamp,
} from 'firebase/firestore';
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  Lock,
  LogOut,
  Download,
  Trash2,
  ExternalLink,
  Search,
  CheckCircle2,
  AlertCircle,
  FilePlus2,
  ShieldCheck,
  Table2,
  Globe,
  Copy,
  Check,
  Eye,
  EyeOff,
} from 'lucide-react';
import {
  auth,
  db,
  OperationType,
  handleFirestoreError,
  testFirestoreConnection,
} from '@/lib/firebase';
import {
  SEED_SEO_PAGES,
  SeoPropertyPage,
  formatBrandMetaTitle,
  formatBrandMetaDescription,
} from '@/lib/seo-pages';
import { ALL_BLOG_POSTS } from '@/lib/blog-posts';
import { CURATED_SEO_BATCHES, generateCustom10PageBatch } from '@/lib/seo-batches';
import { absoluteUrl, SITE_CONFIG } from '@/lib/site-config';
import BrandLogo from '@/components/BrandLogo';

interface InquiryRecord {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  preferredLocality: string;
  propertyInterest: string;
  budgetRange: string;
  sourceSlug: string;
  message: string;
  status: 'New' | 'Contacted' | 'Site Visit' | 'Closed';
  createdAt?: Timestamp | null;
}

type AdminTab = 'inquiries' | 'seo';

interface WebsiteSeoRow {
  path: string;
  fullUrl: string;
  category: 'Core Page' | 'Property Guide' | 'Blog Article';
  locality: string;
  metaTitle: string;
  metaDescription: string;
  publishedAt: string;
}

const CORE_SITE_SEO_PAGES: WebsiteSeoRow[] = [
  {
    path: '/',
    fullUrl: absoluteUrl('/'),
    category: 'Core Page',
    locality: 'Mumbai (Home)',
    metaTitle: 'Mumbai Real Estate & Flats in Dadar, Worli & Bandra | Define Property',
    metaDescription:
      'MahaRERA-verified 2 BHK, 3 BHK, and 4 BHK residential properties across Dadar West, Prabhadevi, Worli, Bandra, and Lower Parel. Direct developer pricing and private tours | Define Property',
    publishedAt: 'Core Route',
  },
  {
    path: '/properties',
    fullUrl: absoluteUrl('/properties'),
    category: 'Core Page',
    locality: 'All Mumbai',
    metaTitle: 'Mumbai Residential Properties & Locality Guides | Define Property',
    metaDescription:
      'Browse all MahaRERA-verified 2 BHK, 3 BHK, and 4 BHK property guides across Dadar West, Prabhadevi, Worli, Bandra West, Lower Parel, Matunga, and Wadala | Define Property',
    publishedAt: 'Core Route',
  },
  {
    path: '/localities',
    fullUrl: absoluteUrl('/localities'),
    category: 'Core Page',
    locality: 'Mumbai Micro-Markets',
    metaTitle: 'Mumbai Residential Localities & 2026 Property Rate Guide | Define Property',
    metaDescription:
      'Compare 2026 Mumbai residential property rates across Dadar West, Dadar East, Prabhadevi, Worli, Bandra West, Matunga, Lower Parel, and Wadala | Define Property',
    publishedAt: 'Core Route',
  },
  {
    path: '/blog',
    fullUrl: absoluteUrl('/blog'),
    category: 'Core Page',
    locality: 'Research Blog Hub',
    metaTitle: 'Mumbai Real Estate Blog, RERA Checklists & Buyer Guides | Define Property',
    metaDescription:
      'Read 3,500+ natural Mumbai real estate blog guides covering MahaRERA checklists, society redevelopment, hidden costs, Metro Line 3 impact, NRI rules, and locality comparisons | Define Property',
    publishedAt: 'Core Route',
  },
  {
    path: '/about',
    fullUrl: absoluteUrl('/about'),
    category: 'Core Page',
    locality: 'Dadar West Office',
    metaTitle: 'About Mumbai Real Estate MahaRERA Advisory in Dadar West | Define Property',
    metaDescription:
      'Learn about our Dadar West Mumbai real estate advisory desk, MahaRERA verification workflow, and transparent zero-brokerage developer consultation | Define Property',
    publishedAt: 'Core Route',
  },
  {
    path: '/contact',
    fullUrl: absoluteUrl('/contact'),
    category: 'Core Page',
    locality: 'Lead Consultation',
    metaTitle: 'Contact & Book Mumbai Flat Site Visit in Dadar | Define Property',
    metaDescription:
      'Contact our Dadar West desk to request MahaRERA floor plans, direct builder price sheets, and private residential site tours across Mumbai | Define Property',
    publishedAt: 'Core Route',
  },
];

const STATUS_OPTIONS: InquiryRecord['status'][] = [
  'New',
  'Contacted',
  'Site Visit',
  'Closed',
];

function formatDate(ts?: Timestamp | null): string {
  if (!ts || typeof ts.toDate !== 'function') return 'Just now';
  return ts.toDate().toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function escapeCsv(val: string): string {
  const safe = val.replace(/"/g, '""');
  return `"${safe}"`;
}

export default function AdminDashboardClient() {
  // Layer 1: Server-verified Admin Passcode Session (kept strictly in React state)
  const [authMode, setAuthMode] = useState<'loading' | 'env' | 'claimed' | 'unclaimed'>('loading');
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  // Layer 2: Firebase Google Sign-In for Firestore Admin Rules
  const [fbUser, setFbUser] = useState<User | null>(null);
  const [fbReady, setFbReady] = useState(false);
  const [fbAuthError, setFbAuthError] = useState<string | null>(null);

  // Dashboard State
  const [activeTab, setActiveTab] = useState<AdminTab>('inquiries');
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);
  const [inquiriesError, setInquiriesError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | InquiryRecord['status']>('All');

  // SEO Pages Publisher & Directory State
  const [firestorePages, setFirestorePages] = useState<SeoPropertyPage[]>([]);
  const [selectedBatchId, setSelectedBatchId] = useState<string>(CURATED_SEO_BATCHES[0].id);
  const [customLocality, setCustomLocality] = useState('');
  const [customTag, setCustomTag] = useState('');
  const [publishing, setPublishing] = useState(false);
  const [publishMessage, setPublishMessage] = useState<string | null>(null);
  const [publishError, setPublishError] = useState<string | null>(null);
  const [seoSearch, setSeoSearch] = useState('');
  const [seoCategoryFilter, setSeoCategoryFilter] = useState<'All' | 'Core Page' | 'Property Guide' | 'Blog Article'>('All');
  const [seoPage, setSeoPage] = useState(1);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const isFirebaseAdmin =
    Boolean(fbUser?.emailVerified) &&
    fbUser?.email?.toLowerCase() === SITE_CONFIG.adminEmail.toLowerCase();

  // Check server passcode mode on mount
  useEffect(() => {
    void testFirestoreConnection();
    fetch('/api/admin/auth')
      .then((res) => res.json())
      .then((data: { mode?: 'env' | 'claimed' | 'unclaimed' }) => {
        setAuthMode(data.mode || 'unclaimed');
      })
      .catch(() => {
        setAuthMode('unclaimed');
      });
  }, []);

  // Track Firebase Auth state
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setFbUser(user);
      setFbReady(true);
    });
    return () => unsub();
  }, []);

  // Real-time Firestore listener for Inquiries (strictly when unlocked + Firebase admin authenticated)
  useEffect(() => {
    if (!adminToken || !fbReady || !isFirebaseAdmin) {
      return;
    }

    const q = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'));

    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const rows: InquiryRecord[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            fullName: String(data.fullName || ''),
            phone: String(data.phone || ''),
            email: String(data.email || ''),
            preferredLocality: String(data.preferredLocality || ''),
            propertyInterest: String(data.propertyInterest || ''),
            budgetRange: String(data.budgetRange || ''),
            sourceSlug: String(data.sourceSlug || '/'),
            message: String(data.message || ''),
            status: (STATUS_OPTIONS.includes(data.status)
              ? data.status
              : 'New') as InquiryRecord['status'],
            createdAt: data.createdAt || null,
          };
        });
        setInquiries(rows);
        setInquiriesLoading(false);
        setInquiriesError(null);
      },
      (error) => {
        setInquiriesLoading(false);
        setInquiriesError('Unable to load inquiries. Verify you are signed in with your admin Google account.');
        try {
          handleFirestoreError(error, OperationType.LIST, 'inquiries');
        } catch {
          // Logged via handleFirestoreError
        }
      }
    );

    return () => unsub();
  }, [adminToken, fbReady, isFirebaseAdmin]);

  // Real-time listener for Firestore published SEO pages
  useEffect(() => {
    if (!adminToken || !fbReady || !isFirebaseAdmin) {
      return;
    }

    const unsub = onSnapshot(
      collection(db, 'seo_pages'),
      (snapshot) => {
        const docs: SeoPropertyPage[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            slug: String(data.slug || d.id),
            title: String(data.title || ''),
            metaTitle: formatBrandMetaTitle(String(data.metaTitle || data.title || '')),
            metaDescription: formatBrandMetaDescription(String(data.metaDescription || '')),
            locality: String(data.locality || 'Mumbai'),
            microMarket: String(data.microMarket || data.locality || 'Mumbai'),
            bhkType: String(data.bhkType || '2 & 3 BHK'),
            priceRange: String(data.priceRange || ''),
            carpetAreaRange: String(data.carpetAreaRange || ''),
            ratePerSqFt: String(data.ratePerSqFt || ''),
            possessionStatus: String(data.possessionStatus || ''),
            heroImage: String(data.heroImage || '/images/locality-dadar.jpg'),
            summary: String(data.summary || ''),
            highlights: Array.isArray(data.highlights) ? data.highlights : [],
            sections: Array.isArray(data.sections) ? data.sections : [],
            faqs: Array.isArray(data.faqs) ? data.faqs : [],
            relatedSlugs: Array.isArray(data.relatedSlugs) ? data.relatedSlugs : [],
            published: data.published !== false,
            publishedAt: String(data.publishedAt || ''),
            source: 'firestore',
          };
        });
        setFirestorePages(docs);
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.LIST, 'seo_pages');
        } catch {
          // Logged via handleFirestoreError
        }
      }
    );

    return () => unsub();
  }, [adminToken, fbReady, isFirebaseAdmin]);

  const activeInquiries = useMemo(
    () => (adminToken && isFirebaseAdmin ? inquiries : []),
    [adminToken, isFirebaseAdmin, inquiries]
  );

  const activeFirestorePages = useMemo(
    () => (adminToken && isFirebaseAdmin ? firestorePages : []),
    [adminToken, isFirebaseAdmin, firestorePages]
  );

  const allCombinedSeoPages = useMemo(() => {
    const map = new Map<string, SeoPropertyPage>();
    SEED_SEO_PAGES.forEach((p) => map.set(p.slug, p));
    activeFirestorePages.forEach((p) => map.set(p.slug, p));
    return Array.from(map.values()).sort((a, b) =>
      b.publishedAt.localeCompare(a.publishedAt)
    );
  }, [activeFirestorePages]);

  const allWebsitePages = useMemo<WebsiteSeoRow[]>(() => {
    const dynamicPropertyRows: WebsiteSeoRow[] = allCombinedSeoPages.map((page) => {
      const path = `/properties/${page.slug}`;
      return {
        path,
        fullUrl: absoluteUrl(path),
        category: 'Property Guide',
        locality: page.locality,
        metaTitle: page.metaTitle,
        metaDescription: page.metaDescription,
        publishedAt: page.publishedAt,
      };
    });
    const dynamicBlogRows: WebsiteSeoRow[] = ALL_BLOG_POSTS.map((post) => {
      const path = `/blog/${post.slug}`;
      return {
        path,
        fullUrl: absoluteUrl(path),
        category: 'Blog Article',
        locality: `${post.locality} · ${post.category}`,
        metaTitle: post.metaTitle,
        metaDescription: post.metaDescription,
        publishedAt: post.publishedAt,
      };
    });
    return [...CORE_SITE_SEO_PAGES, ...dynamicPropertyRows, ...dynamicBlogRows];
  }, [allCombinedSeoPages]);

  const filteredWebsitePages = useMemo(() => {
    const q = seoSearch.trim().toLowerCase();
    return allWebsitePages.filter((row) => {
      if (seoCategoryFilter !== 'All' && row.category !== seoCategoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        row.path.toLowerCase().includes(q) ||
        row.fullUrl.toLowerCase().includes(q) ||
        row.locality.toLowerCase().includes(q) ||
        row.metaTitle.toLowerCase().includes(q) ||
        row.metaDescription.toLowerCase().includes(q)
      );
    });
  }, [allWebsitePages, seoSearch, seoCategoryFilter]);

  const SEO_PAGE_SIZE = 50;
  const totalSeoPages = Math.max(1, Math.ceil(filteredWebsitePages.length / SEO_PAGE_SIZE));
  const safeSeoPage = Math.min(seoPage, totalSeoPages);
  const paginatedWebsitePages = useMemo(() => {
    const start = (safeSeoPage - 1) * SEO_PAGE_SIZE;
    return filteredWebsitePages.slice(start, start + SEO_PAGE_SIZE);
  }, [filteredWebsitePages, safeSeoPage]);

  const filteredInquiries = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return activeInquiries.filter((row) => {
      if (statusFilter !== 'All' && row.status !== statusFilter) return false;
      if (!q) return true;
      return (
        row.fullName.toLowerCase().includes(q) ||
        row.phone.toLowerCase().includes(q) ||
        row.email.toLowerCase().includes(q) ||
        row.preferredLocality.toLowerCase().includes(q) ||
        row.propertyInterest.toLowerCase().includes(q) ||
        row.sourceSlug.toLowerCase().includes(q)
      );
    });
  }, [activeInquiries, searchTerm, statusFilter]);

  async function handlePasscodeSubmit(e: FormEvent) {
    e.preventDefault();
    setAuthError(null);
    setAuthBusy(true);

    try {
      const action = authMode === 'unclaimed' ? 'claim' : 'login';
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, password: passwordInput }),
      });
      const data = (await res.json()) as {
        token?: string;
        mode?: 'env' | 'claimed' | 'unclaimed';
        error?: string;
      };

      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
      } else {
        setAdminToken(data.token);
        if (data.mode) setAuthMode(data.mode);
        setPasswordInput('');
      }
    } catch {
      setAuthError('Network error while verifying passcode. Please try again.');
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleFirebaseGoogleLogin() {
    setFbAuthError(null);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err) {
      setFbAuthError(
        err instanceof Error
          ? err.message
          : 'Google sign-in popup was closed or blocked.'
      );
    }
  }

  async function handleUpdateStatus(id: string, nextStatus: InquiryRecord['status']) {
    const docPath = `inquiries/${id}`;
    try {
      await updateDoc(doc(db, 'inquiries', id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, docPath);
      } catch {
        setInquiriesError('Failed to update lead status.');
      }
    }
  }

  async function handleDeleteInquiry(id: string) {
    const docPath = `inquiries/${id}`;
    try {
      await deleteDoc(doc(db, 'inquiries', id));
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, docPath);
      } catch {
        setInquiriesError('Failed to remove inquiry.');
      }
    }
  }

  function handleExportCsv() {
    const headers = [
      'Date',
      'Full Name',
      'Phone',
      'Email',
      'Locality',
      'Requirement',
      'Budget',
      'Source Page',
      'Status',
      'Notes',
    ];
    const lines = [
      headers.join(','),
      ...filteredInquiries.map((r) =>
        [
          formatDate(r.createdAt),
          r.fullName,
          r.phone,
          r.email,
          r.preferredLocality,
          r.propertyInterest,
          r.budgetRange,
          r.sourceSlug,
          r.status,
          r.message,
        ]
          .map((v) => escapeCsv(v || ''))
          .join(',')
      ),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `define-property-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  async function publishTenPages(
    pagesToPublish: Omit<SeoPropertyPage, 'published' | 'publishedAt' | 'source'>[]
  ) {
    if (!isFirebaseAdmin) {
      setPublishError('Sign in with your admin Google account first to publish to Firestore.');
      return;
    }

    setPublishing(true);
    setPublishError(null);
    setPublishMessage(null);

    try {
      const existingSlugs = new Set(firestorePages.map((p) => p.slug));
      const candidates = pagesToPublish.slice(0, 10).map((page) => ({
        page,
        cleanSlug: page.slug
          .toLowerCase()
          .replace(/[^a-z0-9-]+/g, '-')
          .replace(/^-+|-+$/g, '')
          .slice(0, 120),
      }));

      const newItems = candidates.filter((c) => !existingSlugs.has(c.cleanSlug));

      if (newItems.length === 0) {
        setPublishMessage(
          'All 10 slugs in this batch are already live in Firestore and indexed in /sitemap.xml. Choose another batch or enter a new locality.'
        );
        setPublishing(false);
        return;
      }

      const batch = writeBatch(db);
      const today = new Date().toISOString().slice(0, 10);

      for (const { page, cleanSlug } of newItems) {
        const ref = doc(db, 'seo_pages', cleanSlug);
        batch.set(ref, {
          slug: cleanSlug,
          title: page.title.slice(0, 120),
          metaTitle: formatBrandMetaTitle(page.metaTitle).slice(0, 90),
          metaDescription: formatBrandMetaDescription(page.metaDescription).slice(0, 180),
          locality: page.locality.slice(0, 80),
          microMarket: page.microMarket.slice(0, 100),
          bhkType: page.bhkType.slice(0, 40),
          priceRange: page.priceRange.slice(0, 60),
          carpetAreaRange: page.carpetAreaRange.slice(0, 60),
          ratePerSqFt: page.ratePerSqFt.slice(0, 60),
          possessionStatus: page.possessionStatus.slice(0, 60),
          heroImage: page.heroImage.slice(0, 200),
          summary: page.summary.slice(0, 600),
          highlights: page.highlights.slice(0, 10),
          sections: page.sections.slice(0, 6),
          faqs: page.faqs.slice(0, 6),
          relatedSlugs: page.relatedSlugs.slice(0, 8),
          published: true,
          publishedAt: today,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      await batch.commit();
      setPublishMessage(
        `Published ${newItems.length} new SEO pages live! All URLs are now crawlable at /properties/[slug] and automatically added to /sitemap.xml.`
      );
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, 'seo_pages');
      } catch {
        setPublishError(
          'Publishing failed. Check your Firebase connection and admin permissions.'
        );
      }
    } finally {
      setPublishing(false);
    }
  }

  function handlePublishPresetBatch() {
    const preset = CURATED_SEO_BATCHES.find((b) => b.id === selectedBatchId);
    if (!preset) return;
    void publishTenPages(preset.pages);
  }

  function handlePublishCustomBatch(e: FormEvent) {
    e.preventDefault();
    if (!customLocality.trim()) {
      setPublishError('Enter a Mumbai locality name (e.g. Andheri West, Chembur, Malabar Hill).');
      return;
    }
    const generated = generateCustom10PageBatch(customLocality, customTag);
    void publishTenPages(generated);
  }

  function handleCopyUrl(url: string) {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      setTimeout(() => {
        setCopiedUrl((current) => (current === url ? null : current));
      }, 2000);
    }
  }

  function handleExportSeoCsv() {
    const headers = [
      'Category',
      'Locality',
      'Slug Path',
      'Full Live URL',
      'Meta Title',
      'Meta Description',
      'Published',
    ];
    const lines = [
      headers.join(','),
      ...filteredWebsitePages.map((row) =>
        [
          row.category,
          row.locality,
          row.path,
          row.fullUrl,
          row.metaTitle,
          row.metaDescription,
          row.publishedAt,
        ]
          .map((v) => escapeCsv(v || ''))
          .join(',')
      ),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `define-property-seo-urls-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  // Gate 1: Admin Passcode Screen
  if (!adminToken) {
    return (
      <div className="max-w-md mx-auto my-12 sm:my-20 px-4">
        <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <BrandLogo variant="light" size="sm" />
              <span className="w-9 h-9 rounded-lg bg-zinc-100 flex items-center justify-center text-blue-900">
                <Lock className="w-4 h-4" />
              </span>
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
              {authMode === 'unclaimed'
                ? 'Set Admin Portal Passcode'
                : 'Admin Portal Sign In'}
            </h1>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {authMode === 'loading'
                ? 'Checking server security configuration...'
                : authMode === 'unclaimed'
                ? 'First-run preview setup: enter your chosen admin passcode below to lock and unlock /admin. For production, also set ADMIN_PASSWORD in Settings → Secrets.'
                : 'Enter your Define Property admin passcode to view buyer lead inquiries and publish SEO batches.'}
            </p>
          </div>

          {authError && (
            <div
              role="alert"
              className="p-3.5 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2 text-sm text-red-800"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handlePasscodeSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="admin-passcode"
                className="block text-sm font-medium text-zinc-800"
              >
                Admin Passcode
              </label>
              <div className="relative">
                <input
                  id="admin-passcode"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder={
                    authMode === 'unclaimed'
                      ? 'Enter your passcode (min. 6 characters)'
                      : 'Enter admin passcode'
                  }
                  className="w-full min-h-[44px] pl-3.5 pr-11 py-2.5 text-sm text-zinc-950 bg-zinc-50 border border-zinc-300 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-900"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide passcode' : 'Show passcode'}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 text-zinc-500 hover:text-zinc-900 rounded-md transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={authBusy || authMode === 'loading'}
              className="w-full min-h-[44px] px-4 py-2.5 text-sm font-medium text-white bg-blue-900 hover:bg-blue-950 disabled:opacity-60 rounded-md transition-colors"
            >
              {authBusy
                ? 'Verifying...'
                : authMode === 'unclaimed'
                ? 'Save Passcode & Open Dashboard'
                : 'Unlock Admin Dashboard'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Unlocked Admin Dashboard
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 pb-6">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
            Define Property Admin
          </h1>
          <p className="text-sm text-zinc-600">
            Manage Mumbai buyer leads and publish 10-page SEO batches synced to{' '}
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noreferrer"
              className="text-blue-900 underline"
            >
              /sitemap.xml
            </a>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {fbUser && (
            <button
              type="button"
              onClick={() => void signOut(auth)}
              className="px-3.5 py-2 text-xs font-medium text-zinc-700 bg-zinc-100 hover:bg-zinc-200 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              Sign Out Google ({fbUser.email})
            </button>
          )}
          <button
            type="button"
            onClick={() => setAdminToken(null)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-700 border border-zinc-300 hover:bg-zinc-100 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock Portal</span>
          </button>
        </div>
      </div>

      {/* Firebase Admin Auth Card if not signed in as verified Admin */}
      {fbReady && !isFirebaseAdmin && (
        <div className="bg-white border border-zinc-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-zinc-950 font-semibold text-sm">
              <ShieldCheck className="w-4 h-4 text-blue-900" />
              <span>Connect Admin Database Session</span>
            </div>
            <p className="text-sm text-zinc-600">
              Sign in with your authorized admin Google account (
              <span className="font-mono text-xs text-zinc-900">
                {SITE_CONFIG.adminEmail}
              </span>
              ) to read encrypted buyer inquiries and publish SEO pages to Firestore.
            </p>
            {fbUser && !isFirebaseAdmin && (
              <p className="text-xs text-red-700">
                Signed in as {fbUser.email}, which is not listed as an admin account.
              </p>
            )}
            {fbAuthError && (
              <p className="text-xs text-red-700">{fbAuthError}</p>
            )}
          </div>
          <button
            type="button"
            onClick={handleFirebaseGoogleLogin}
            className="px-5 py-2.5 min-h-[44px] text-sm font-medium text-white bg-blue-900 hover:bg-blue-950 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            Sign In with Google
          </button>
        </div>
      )}

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200 border border-zinc-200 rounded-xl overflow-hidden">
        <div className="bg-white p-5">
          <p className="text-xs text-zinc-500">Total Buyer Leads</p>
          <p className="font-mono tabular-nums text-2xl font-semibold text-zinc-950 mt-1">
            {activeInquiries.length}
          </p>
        </div>
        <div className="bg-white p-5">
          <p className="text-xs text-zinc-500">New Uncontacted Leads</p>
          <p className="font-mono tabular-nums text-2xl font-semibold text-blue-900 mt-1">
            {activeInquiries.filter((i) => i.status === 'New').length}
          </p>
        </div>
        <div className="bg-white p-5">
          <p className="text-xs text-zinc-500">Total Live Website Pages</p>
          <p className="font-mono tabular-nums text-2xl font-semibold text-zinc-950 mt-1">
            {allWebsitePages.length}
          </p>
        </div>
        <div className="bg-white p-5">
          <p className="text-xs text-zinc-500">Canonical Sitemap Domain</p>
          <p className="font-mono text-xs font-medium text-zinc-900 mt-2 break-all">
            {SITE_CONFIG.siteUrl}
          </p>
        </div>
      </div>

      {/* Segmented Workspace Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-zinc-100 border border-zinc-200 rounded-lg w-full sm:w-fit">
        <button
          type="button"
          onClick={() => setActiveTab('inquiries')}
          className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'inquiries'
              ? 'bg-white text-zinc-950 shadow-sm'
              : 'text-zinc-600 hover:text-zinc-950'
          }`}
        >
          <Table2 className="w-4 h-4" />
          <span>Buyer Inquiries ({activeInquiries.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('seo')}
          className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'seo'
              ? 'bg-white text-zinc-950 shadow-sm'
              : 'text-zinc-600 hover:text-zinc-950'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>All Pages &amp; SEO Table ({allWebsitePages.length})</span>
        </button>
      </div>

      {/* TAB 1: INQUIRIES TABLE */}
      {activeTab === 'inquiries' && (
        <section className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white border border-zinc-200 rounded-xl p-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search buyer name, phone, locality, or source slug..."
                className="w-full min-h-[40px] pl-9 pr-3 py-2 text-sm bg-zinc-50 border border-zinc-300 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-900"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(['All', ...STATUS_OPTIONS] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    statusFilter === st
                      ? 'bg-blue-900 text-white'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  }`}
                >
                  {st}
                </button>
              ))}

              <button
                type="button"
                onClick={handleExportCsv}
                disabled={filteredInquiries.length === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-zinc-900 border border-zinc-300 hover:bg-zinc-100 disabled:opacity-50 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          {inquiriesError && (
            <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800">
              {inquiriesError}
            </div>
          )}

          <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
            {/* Mobile-Friendly Inquiry Rows */}
            <div className="md:hidden divide-y divide-zinc-200">
              {inquiriesLoading ? (
                <div className="p-8 text-center text-sm text-zinc-500">
                  Loading real-time buyer inquiries...
                </div>
              ) : !isFirebaseAdmin ? (
                <div className="p-8 text-center text-sm text-zinc-500">
                  Sign in with your Google Admin account above to view live buyer inquiries.
                </div>
              ) : filteredInquiries.length === 0 ? (
                <div className="p-8 text-center text-sm text-zinc-500">
                  No buyer inquiries match your current filter.
                </div>
              ) : (
                filteredInquiries.map((row) => (
                  <div key={row.id} className="p-4 space-y-3 text-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-zinc-950">{row.fullName}</p>
                        <p className="font-mono tabular-nums text-xs text-zinc-700 mt-0.5">
                          {row.phone}
                        </p>
                        {row.email && (
                          <p className="text-xs text-zinc-500 break-all">{row.email}</p>
                        )}
                      </div>
                      <span className="font-mono tabular-nums text-xs text-zinc-500 shrink-0">
                        {formatDate(row.createdAt)}
                      </span>
                    </div>

                    <div className="space-y-1 text-xs text-zinc-700 bg-zinc-50 rounded-lg p-3">
                      <p>
                        <span className="font-semibold text-zinc-900">Requirement: </span>
                        {row.preferredLocality} · {row.propertyInterest} ({row.budgetRange})
                      </p>
                      <p className="break-all">
                        <span className="font-semibold text-zinc-900">Source Page: </span>
                        <Link
                          href={row.sourceSlug.startsWith('/') ? row.sourceSlug : '/'}
                          target="_blank"
                          className="font-mono text-blue-900 underline"
                        >
                          {row.sourceSlug}
                        </Link>
                      </p>
                      {row.message && (
                        <p>
                          <span className="font-semibold text-zinc-900">Notes: </span>
                          {row.message}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-1">
                      <select
                        aria-label={`Status for ${row.fullName}`}
                        value={row.status}
                        onChange={(e) =>
                          void handleUpdateStatus(
                            row.id,
                            e.target.value as InquiryRecord['status']
                          )
                        }
                        className="flex-1 min-h-[44px] px-3 py-2 text-xs font-medium bg-zinc-50 border border-zinc-300 rounded-md"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => void handleDeleteInquiry(row.id)}
                        aria-label={`Delete inquiry from ${row.fullName}`}
                        className="inline-flex items-center justify-center w-11 h-11 text-zinc-600 hover:text-red-700 border border-zinc-200 hover:bg-red-50 rounded-md transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[920px]">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-semibold text-zinc-600">
                    <th className="py-3.5 px-4">Submitted</th>
                    <th className="py-3.5 px-4">Buyer Details</th>
                    <th className="py-3.5 px-4">Locality &amp; Requirement</th>
                    <th className="py-3.5 px-4">Budget</th>
                    <th className="py-3.5 px-4">Source SEO Page</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-sm">
                  {inquiriesLoading ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-zinc-500">
                        Loading real-time buyer inquiries...
                      </td>
                    </tr>
                  ) : !isFirebaseAdmin ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-zinc-500">
                        Sign in with your Google Admin account above to view live buyer inquiries.
                      </td>
                    </tr>
                  ) : filteredInquiries.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-zinc-500">
                        No buyer inquiries match your current filter. Submit a test inquiry from the homepage or any /properties/[slug] page to see it appear live here.
                      </td>
                    </tr>
                  ) : (
                    filteredInquiries.map((row) => (
                      <tr key={row.id} className="hover:bg-zinc-50/80 align-top">
                        <td className="py-3.5 px-4 font-mono tabular-nums text-xs text-zinc-500 whitespace-nowrap">
                          {formatDate(row.createdAt)}
                        </td>
                        <td className="py-3.5 px-4 space-y-0.5">
                          <p className="font-semibold text-zinc-950">{row.fullName}</p>
                          <p className="font-mono tabular-nums text-xs text-zinc-700">
                            {row.phone}
                          </p>
                          {row.email && (
                            <p className="text-xs text-zinc-500 break-all">{row.email}</p>
                          )}
                        </td>
                        <td className="py-3.5 px-4 space-y-1 max-w-[280px]">
                          <p className="font-medium text-zinc-900">
                            {row.preferredLocality} · {row.propertyInterest}
                          </p>
                          {row.message && (
                            <p className="text-xs text-zinc-600 whitespace-normal break-words">
                              {row.message}
                            </p>
                          )}
                        </td>
                        <td className="py-3.5 px-4 font-mono tabular-nums text-xs font-medium text-zinc-900 whitespace-nowrap">
                          {row.budgetRange}
                        </td>
                        <td className="py-3.5 px-4 text-xs font-mono text-blue-900 max-w-[220px] break-all">
                          <Link
                            href={row.sourceSlug.startsWith('/') ? row.sourceSlug : '/'}
                            target="_blank"
                            className="hover:underline"
                          >
                            {row.sourceSlug}
                          </Link>
                        </td>
                        <td className="py-3.5 px-4">
                          <select
                            aria-label={`Status for ${row.fullName}`}
                            value={row.status}
                            onChange={(e) =>
                              void handleUpdateStatus(
                                row.id,
                                e.target.value as InquiryRecord['status']
                              )
                            }
                            className="px-2.5 py-1.5 text-xs font-medium bg-zinc-50 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                          >
                            {STATUS_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => void handleDeleteInquiry(row.id)}
                            aria-label={`Delete inquiry from ${row.fullName}`}
                            className="inline-flex items-center justify-center w-8 h-8 text-zinc-500 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* TAB 2: 10-PAGE SEO PUBLISHER & SITEMAP INDEX */}
      {activeTab === 'seo' && (
        <section className="space-y-8">
          {publishMessage && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-sm text-emerald-900">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-700" />
              <span>{publishMessage}</span>
            </div>
          )}

          {publishError && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3 text-sm text-red-800">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{publishError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Curated 10-Page Batch Publisher */}
            <div className="bg-white border border-zinc-200 rounded-xl p-6 space-y-4">
              <div className="space-y-1">
                <h2 className="font-display text-lg font-semibold text-zinc-950">
                  Publish Curated 10-Page Mumbai SEO Batch
                </h2>
                <p className="text-sm text-zinc-600">
                  Publishes 10 keyword-optimized Mumbai landing pages with unique
                  meta titles, descriptions, FAQs, and internal links directly to
                  Firestore and <span className="font-mono text-xs">/sitemap.xml</span>.
                </p>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="batch-preset"
                  className="block text-xs font-medium text-zinc-700"
                >
                  Select Ready-to-Publish Batch (10 Pages)
                </label>
                <select
                  id="batch-preset"
                  value={selectedBatchId}
                  onChange={(e) => setSelectedBatchId(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 text-sm bg-zinc-50 border border-zinc-300 rounded-md"
                >
                  {CURATED_SEO_BATCHES.map((batch) => (
                    <option key={batch.id} value={batch.id}>
                      {batch.label}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                disabled={publishing || !isFirebaseAdmin}
                onClick={handlePublishPresetBatch}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-medium text-white bg-blue-900 hover:bg-blue-950 disabled:opacity-50 rounded-md transition-colors"
              >
                <FilePlus2 className="w-4 h-4" />
                <span>
                  {publishing ? 'Publishing 10 Pages...' : 'Publish 10 Curated SEO Pages'}
                </span>
              </button>
            </div>

            {/* Custom Locality 10-Slug Generator */}
            <form
              onSubmit={handlePublishCustomBatch}
              className="bg-white border border-zinc-200 rounded-xl p-6 space-y-4"
            >
              <div className="space-y-1">
                <h2 className="font-display text-lg font-semibold text-zinc-950">
                  Generate 10 New Slugs for Any Mumbai Locality
                </h2>
                <p className="text-sm text-zinc-600">
                  Enter any Mumbai neighborhood to automatically publish 10
                  internally linked SEO pages (2 BHK, 3 BHK, 4 BHK, New Launch,
                  Redevelopment, Metro, NRI, etc.).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label
                    htmlFor="custom-locality"
                    className="block text-xs font-medium text-zinc-700"
                  >
                    Mumbai Locality *
                  </label>
                  <input
                    id="custom-locality"
                    type="text"
                    required
                    value={customLocality}
                    onChange={(e) => setCustomLocality(e.target.value)}
                    placeholder="e.g. Andheri West, Malabar Hill"
                    className="w-full min-h-[44px] px-3 py-2 text-sm bg-zinc-50 border border-zinc-300 rounded-md"
                  />
                </div>
                <div className="space-y-1">
                  <label
                    htmlFor="custom-tag"
                    className="block text-xs font-medium text-zinc-700"
                  >
                    Optional Slug Tag
                  </label>
                  <input
                    id="custom-tag"
                    type="text"
                    value={customTag}
                    onChange={(e) => setCustomTag(e.target.value)}
                    placeholder="e.g. 2026 or rera"
                    className="w-full min-h-[44px] px-3 py-2 text-sm bg-zinc-50 border border-zinc-300 rounded-md"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={publishing || !isFirebaseAdmin}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-medium text-white bg-zinc-900 hover:bg-zinc-800 disabled:opacity-50 rounded-md transition-colors"
              >
                <FilePlus2 className="w-4 h-4" />
                <span>
                  {publishing
                    ? 'Generating 10 Pages...'
                    : 'Auto-Generate & Publish 10 Slugs'}
                </span>
              </button>
            </form>
          </div>

          {/* All Website Pages: Full-Text SEO Table (Mobile-Friendly + Desktop) */}
          <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
            <div className="p-4 sm:px-6 sm:py-5 border-b border-zinc-200 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-semibold text-zinc-950">
                    All Website Pages &amp; SEO Metadata ({filteredWebsitePages.length} of{' '}
                    {allWebsitePages.length})
                  </h3>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Full untruncated slug URLs, live links, meta titles, and meta descriptions for every crawlable page.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                  <a
                    href="/robots.txt"
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-900 hover:underline"
                  >
                    /robots.txt
                  </a>
                  <span aria-hidden="true" className="text-zinc-300">
                    ·
                  </span>
                  <a
                    href="/sitemap.xml"
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-900 hover:underline"
                  >
                    /sitemap.xml
                  </a>
                  <button
                    type="button"
                    onClick={handleExportSeoCsv}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 font-sans font-medium text-zinc-900 border border-zinc-300 hover:bg-zinc-100 rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export SEO CSV</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={seoSearch}
                    onChange={(e) => {
                      setSeoSearch(e.target.value);
                      setSeoPage(1);
                    }}
                    placeholder="Filter by slug, locality, meta title, or description..."
                    className="w-full min-h-[44px] pl-9 pr-3 py-2 text-sm bg-zinc-50 border border-zinc-300 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-900"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {(['All', 'Core Page', 'Property Guide', 'Blog Article'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setSeoCategoryFilter(cat);
                        setSeoPage(1);
                      }}
                      className={`px-3.5 py-2 min-h-[40px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        seoCategoryFilter === cat
                          ? 'bg-blue-900 text-white'
                          : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile-Friendly Full-Text Stacked Table View (< md) */}
            <div className="md:hidden divide-y divide-zinc-200">
              {paginatedWebsitePages.length === 0 ? (
                <div className="p-8 text-center text-sm text-zinc-500">
                  No website pages match your search filter.
                </div>
              ) : (
                paginatedWebsitePages.map((page, index) => (
                  <div key={page.path} className="p-4 space-y-3.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                      <span className="font-mono tabular-nums font-medium text-zinc-800">
                        #{(safeSeoPage - 1) * SEO_PAGE_SIZE + index + 1} · {page.category} · {page.locality}
                      </span>
                      <span className="font-mono tabular-nums">{page.publishedAt}</span>
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-zinc-500">
                        Slug &amp; Live Link
                      </p>
                      <p className="font-mono text-xs font-medium text-zinc-950 break-all">
                        {page.path}
                      </p>
                      <a
                        href={page.fullUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="block font-mono text-xs text-blue-900 underline break-all"
                      >
                        {page.fullUrl}
                      </a>
                    </div>

                    <div className="space-y-1 pt-2 border-t border-zinc-100">
                      <div className="flex items-center justify-between text-xs text-zinc-500">
                        <span className="font-semibold">Meta Title</span>
                        <span className="font-mono tabular-nums">
                          {page.metaTitle.length} chars
                        </span>
                      </div>
                      <p className="text-sm font-medium text-zinc-950 leading-snug whitespace-normal break-words">
                        {page.metaTitle}
                      </p>
                    </div>

                    <div className="space-y-1 pt-2 border-t border-zinc-100">
                      <div className="flex items-center justify-between text-xs text-zinc-500">
                        <span className="font-semibold">Meta Description</span>
                        <span className="font-mono tabular-nums">
                          {page.metaDescription.length} chars
                        </span>
                      </div>
                      <p className="text-sm text-zinc-700 leading-relaxed whitespace-normal break-words">
                        {page.metaDescription}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={() => handleCopyUrl(page.fullUrl)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] text-xs font-medium text-zinc-900 bg-zinc-100 hover:bg-zinc-200 rounded-md transition-colors"
                      >
                        {copiedUrl === page.fullUrl ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-700" />
                            <span>Copied URL</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Full URL</span>
                          </>
                        )}
                      </button>
                      <Link
                        href={page.path}
                        target="_blank"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] text-xs font-medium text-white bg-blue-900 hover:bg-blue-950 rounded-md transition-colors"
                      >
                        <span>Open Page</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Desktop Full-Text Table View (>= md) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-semibold text-zinc-600">
                    <th className="py-3.5 px-4 w-10">#</th>
                    <th className="py-3.5 px-4 w-[28%]">Slug &amp; Live URL</th>
                    <th className="py-3.5 px-4 w-[26%]">Meta Title (Full Text)</th>
                    <th className="py-3.5 px-4 w-[34%]">Meta Description (Full Text)</th>
                    <th className="py-3.5 px-4 text-right w-[12%]">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-xs align-top">
                  {paginatedWebsitePages.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-10 text-center text-sm text-zinc-500">
                        No website pages match your search filter.
                      </td>
                    </tr>
                  ) : (
                    paginatedWebsitePages.map((page, index) => (
                      <tr key={page.path} className="hover:bg-zinc-50/70">
                        <td className="py-4 px-4 font-mono tabular-nums text-zinc-500">
                          {(safeSeoPage - 1) * SEO_PAGE_SIZE + index + 1}
                        </td>
                        <td className="py-4 px-4 space-y-1.5">
                          <p className="text-[11px] text-zinc-500">
                            {page.category} · {page.locality} ·{' '}
                            <span className="font-mono tabular-nums">{page.publishedAt}</span>
                          </p>
                          <p className="font-mono font-semibold text-zinc-950 break-all">
                            {page.path}
                          </p>
                          <a
                            href={page.fullUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="block font-mono text-[11px] text-blue-900 hover:underline break-all"
                          >
                            {page.fullUrl}
                          </a>
                        </td>
                        <td className="py-4 px-4 space-y-1.5">
                          <p className="text-sm font-medium text-zinc-950 leading-snug whitespace-normal break-words">
                            {page.metaTitle}
                          </p>
                          <p className="font-mono tabular-nums text-[11px] text-zinc-500">
                            {page.metaTitle.length} chars
                          </p>
                        </td>
                        <td className="py-4 px-4 space-y-1.5">
                          <p className="text-sm text-zinc-700 leading-relaxed whitespace-normal break-words">
                            {page.metaDescription}
                          </p>
                          <p className="font-mono tabular-nums text-[11px] text-zinc-500">
                            {page.metaDescription.length} chars
                          </p>
                        </td>
                        <td className="py-4 px-4 text-right space-y-2">
                          <Link
                            href={page.path}
                            target="_blank"
                            className="inline-flex items-center justify-end gap-1 font-medium text-blue-900 hover:underline whitespace-nowrap"
                          >
                            <span>Open</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                          <div>
                            <button
                              type="button"
                              onClick={() => handleCopyUrl(page.fullUrl)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium text-zinc-800 bg-zinc-100 hover:bg-zinc-200 rounded-md transition-colors whitespace-nowrap"
                            >
                              {copiedUrl === page.fullUrl ? (
                                <>
                                  <Check className="w-3 h-3 text-emerald-700" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" />
                                  <span>Copy URL</span>
                                </>
                              )}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Clean Pagination Bar for 760+ SEO Pages */}
            {totalSeoPages > 1 && (
              <div className="px-4 sm:px-6 py-4 border-t border-zinc-200 bg-zinc-50/60 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="font-mono tabular-nums text-zinc-600">
                  Showing {(safeSeoPage - 1) * SEO_PAGE_SIZE + 1}–
                  {Math.min(safeSeoPage * SEO_PAGE_SIZE, filteredWebsitePages.length)} of{' '}
                  {filteredWebsitePages.length} pages (Page {safeSeoPage} of {totalSeoPages})
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={safeSeoPage <= 1}
                    onClick={() => setSeoPage((p) => Math.max(1, p - 1))}
                    className="px-3.5 py-2 min-h-[40px] font-medium text-zinc-800 bg-white border border-zinc-300 rounded-md hover:bg-zinc-100 disabled:opacity-40"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={safeSeoPage >= totalSeoPages}
                    onClick={() => setSeoPage((p) => Math.min(totalSeoPages, p + 1))}
                    className="px-3.5 py-2 min-h-[40px] font-medium text-zinc-800 bg-white border border-zinc-300 rounded-md hover:bg-zinc-100 disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
