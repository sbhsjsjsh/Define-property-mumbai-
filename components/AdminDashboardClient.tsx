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
} from 'lucide-react';
import {
  auth,
  db,
  OperationType,
  handleFirestoreError,
  testFirestoreConnection,
} from '@/lib/firebase';
import { SEED_SEO_PAGES, SeoPropertyPage } from '@/lib/seo-pages';
import { CURATED_SEO_BATCHES, generateCustom10PageBatch } from '@/lib/seo-batches';
import { SITE_CONFIG } from '@/lib/site-config';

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

  // SEO Pages Publisher State
  const [firestorePages, setFirestorePages] = useState<SeoPropertyPage[]>([]);
  const [selectedBatchId, setSelectedBatchId] = useState<string>(CURATED_SEO_BATCHES[0].id);
  const [customLocality, setCustomLocality] = useState('');
  const [customTag, setCustomTag] = useState('');
  const [publishing, setPublishing] = useState(false);
  const [publishMessage, setPublishMessage] = useState<string | null>(null);
  const [publishError, setPublishError] = useState<string | null>(null);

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
            metaTitle: String(data.metaTitle || ''),
            metaDescription: String(data.metaDescription || ''),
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
          metaTitle: page.metaTitle.slice(0, 90),
          metaDescription: page.metaDescription.slice(0, 180),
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

  // Gate 1: Admin Passcode Screen
  if (!adminToken) {
    return (
      <div className="max-w-md mx-auto my-14 sm:my-20 px-4">
        <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-lg bg-zinc-100 flex items-center justify-center text-blue-900">
              <Lock className="w-5 h-5" />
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
              <input
                id="admin-passcode"
                type="password"
                required
                autoComplete="current-password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder={
                  authMode === 'unclaimed'
                    ? 'Enter your passcode (min. 6 characters)'
                    : 'Enter admin passcode'
                }
                className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-zinc-950 bg-zinc-50 border border-zinc-300 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-900"
              />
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
          <p className="text-xs text-zinc-500">Live SEO Property Pages</p>
          <p className="font-mono tabular-nums text-2xl font-semibold text-zinc-950 mt-1">
            {allCombinedSeoPages.length}
          </p>
        </div>
        <div className="bg-white p-5">
          <p className="text-xs text-zinc-500">Canonical Sitemap Domain</p>
          <p className="font-mono text-xs font-medium text-zinc-900 mt-2 truncate">
            {SITE_CONFIG.siteUrl}
          </p>
        </div>
      </div>

      {/* Segmented Workspace Tabs */}
      <div className="inline-flex items-center gap-1 p-1 bg-zinc-100 border border-zinc-200 rounded-lg">
        <button
          type="button"
          onClick={() => setActiveTab('inquiries')}
          className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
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
          className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'seo'
              ? 'bg-white text-zinc-950 shadow-sm'
              : 'text-zinc-600 hover:text-zinc-950'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>SEO 10-Page Publisher ({allCombinedSeoPages.length})</span>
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
            <div className="overflow-x-auto">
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
                            <p className="text-xs text-zinc-500">{row.email}</p>
                          )}
                        </td>
                        <td className="py-3.5 px-4 space-y-1 max-w-[260px]">
                          <p className="font-medium text-zinc-900">
                            {row.preferredLocality} · {row.propertyInterest}
                          </p>
                          {row.message && (
                            <p className="text-xs text-zinc-600 line-clamp-2">
                              {row.message}
                            </p>
                          )}
                        </td>
                        <td className="py-3.5 px-4 font-mono tabular-nums text-xs font-medium text-zinc-900 whitespace-nowrap">
                          {row.budgetRange}
                        </td>
                        <td className="py-3.5 px-4 text-xs font-mono text-blue-900 max-w-[200px] truncate">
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

          {/* All Published SEO URLs Table */}
          <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="font-display text-base font-semibold text-zinc-950">
                Live Crawlable SEO Pages ({allCombinedSeoPages.length})
              </h3>
              <div className="flex items-center gap-4 text-xs font-mono">
                <a
                  href="/robots.txt"
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-900 hover:underline"
                >
                  /robots.txt
                </a>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-900 hover:underline"
                >
                  /sitemap.xml
                </a>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-semibold text-zinc-600">
                    <th className="py-3 px-4">Slug URL</th>
                    <th className="py-3 px-4">Locality</th>
                    <th className="py-3 px-4">Meta Title</th>
                    <th className="py-3 px-4">Published</th>
                    <th className="py-3 px-4 text-right">Preview</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-xs">
                  {allCombinedSeoPages.map((page) => (
                    <tr key={page.slug} className="hover:bg-zinc-50/70">
                      <td className="py-3 px-4 font-mono text-zinc-800">
                        /properties/{page.slug}
                      </td>
                      <td className="py-3 px-4 text-zinc-700 whitespace-nowrap">
                        {page.locality}
                      </td>
                      <td className="py-3 px-4 text-zinc-700 max-w-[300px] truncate">
                        {page.metaTitle}
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums text-zinc-500 whitespace-nowrap">
                        {page.publishedAt}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <Link
                          href={`/properties/${page.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 font-medium text-blue-900 hover:underline"
                        >
                          <span>Open</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
