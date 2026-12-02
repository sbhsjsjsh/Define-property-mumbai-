'use client';

import { useState, useEffect, FormEvent } from 'react';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import {
  db,
  OperationType,
  handleFirestoreError,
  testFirestoreConnection,
} from '@/lib/firebase';

interface LeadInquiryFormProps {
  defaultLocality?: string;
  defaultPropertyInterest?: string;
  sourceSlug?: string;
  heading?: string;
  subheading?: string;
  compact?: boolean;
}

const LOCALITY_OPTIONS = [
  'Dadar West',
  'Dadar East',
  'Prabhadevi',
  'Worli',
  'Bandra West',
  'Matunga East',
  'Lower Parel',
  'Wadala East',
  'Mahim / Sion',
  'Other Mumbai Locality',
];

const BUDGET_OPTIONS = [
  '₹1.5 Cr – ₹2.5 Cr',
  '₹2.5 Cr – ₹4 Cr',
  '₹4 Cr – ₹6 Cr',
  '₹6 Cr – ₹10 Cr',
  '₹10 Cr+',
];

function generateInquiryId(): string {
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 10);
  return `inq_${ts}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

export default function LeadInquiryForm({
  defaultLocality = 'Dadar West',
  defaultPropertyInterest = '2 BHK Residence',
  sourceSlug = '/',
  heading = 'Request Direct Developer Price Sheet & Site Visit',
  subheading = 'Share your requirement to receive verified MahaRERA carpet areas, floor plans, and all-inclusive cost breakdowns within 2 hours.',
  compact = false,
}: LeadInquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredLocality, setPreferredLocality] = useState(
    LOCALITY_OPTIONS.includes(defaultLocality) ? defaultLocality : 'Dadar West'
  );
  const [propertyInterest, setPropertyInterest] = useState(defaultPropertyInterest);
  const [budgetRange, setBudgetRange] = useState('₹2.5 Cr – ₹4 Cr');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    void testFirestoreConnection();
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedInterest = propertyInterest.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      setErrorMsg('Please enter your full name (at least 2 characters).');
      return;
    }

    if (!/^[0-9+\-\s()]{8,20}$/.test(trimmedPhone)) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile or phone number.');
      return;
    }

    if (
      trimmedEmail.length > 0 &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
    ) {
      setErrorMsg('Please enter a valid email address or leave it blank.');
      return;
    }

    setSubmitting(true);
    const inquiryId = generateInquiryId();
    const docPath = `inquiries/${inquiryId}`;

    try {
      await setDoc(doc(db, 'inquiries', inquiryId), {
        fullName: trimmedName.slice(0, 100),
        phone: trimmedPhone.slice(0, 20),
        email: trimmedEmail.slice(0, 120),
        preferredLocality: preferredLocality.slice(0, 80),
        propertyInterest: (trimmedInterest || 'Residential Inquiry').slice(0, 120),
        budgetRange: budgetRange.slice(0, 60),
        sourceSlug: sourceSlug.slice(0, 160),
        message: trimmedMessage.slice(0, 1000),
        status: 'New',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setSubmittedId(inquiryId);
      setFullName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, docPath);
      } catch {
        setErrorMsg(
          'We could not submit your inquiry right now. Please try again in a moment or call our Dadar desk directly.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedId) {
    return (
      <div
        id="lead-inquiry"
        className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-8 space-y-4"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <h3 className="font-display text-xl font-semibold text-zinc-950">
              Consultation Request Received
            </h3>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Thank you. Our Mumbai residential advisor will reach out with verified
              MahaRERA listings and all-inclusive price sheets for{' '}
              <span className="font-medium text-zinc-900">{preferredLocality}</span>.
            </p>
            <p className="text-xs font-mono tabular-nums text-zinc-500 pt-1">
              Reference ID: {submittedId}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSubmittedId(null)}
          className="px-4 py-2.5 text-sm font-medium text-blue-900 bg-zinc-100 hover:bg-zinc-200 rounded-md transition-colors"
        >
          Submit Another Requirement
        </button>
      </div>
    );
  }

  return (
    <div
      id="lead-inquiry"
      className={`bg-white border border-zinc-200 rounded-xl ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      <div className="space-y-2 mb-6">
        <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950">
          {heading}
        </h3>
        <p className="text-sm text-zinc-600 leading-relaxed">{subheading}</p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mb-5 p-3.5 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2.5 text-sm text-red-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor={`name-${sourceSlug}`}
              className="block text-sm font-medium text-zinc-800"
            >
              Full Name *
            </label>
            <input
              id={`name-${sourceSlug}`}
              type="text"
              required
              maxLength={100}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Rohan Deshmukh"
              className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-zinc-950 bg-zinc-50 border border-zinc-300 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor={`phone-${sourceSlug}`}
              className="block text-sm font-medium text-zinc-800"
            >
              Mobile / WhatsApp Number *
            </label>
            <input
              id={`phone-${sourceSlug}`}
              type="tel"
              required
              maxLength={20}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98200 00000"
              className="w-full min-h-[44px] px-3.5 py-2.5 text-sm font-mono tabular-nums text-zinc-950 bg-zinc-50 border border-zinc-300 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor={`email-${sourceSlug}`}
              className="block text-sm font-medium text-zinc-800"
            >
              Email Address (Optional)
            </label>
            <input
              id={`email-${sourceSlug}`}
              type="email"
              maxLength={120}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-zinc-950 bg-zinc-50 border border-zinc-300 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor={`locality-${sourceSlug}`}
              className="block text-sm font-medium text-zinc-800"
            >
              Preferred Mumbai Locality *
            </label>
            <select
              id={`locality-${sourceSlug}`}
              value={preferredLocality}
              onChange={(e) => setPreferredLocality(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-zinc-950 bg-zinc-50 border border-zinc-300 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900"
            >
              {LOCALITY_OPTIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor={`interest-${sourceSlug}`}
              className="block text-sm font-medium text-zinc-800"
            >
              Configuration / Requirement *
            </label>
            <input
              id={`interest-${sourceSlug}`}
              type="text"
              required
              maxLength={120}
              value={propertyInterest}
              onChange={(e) => setPropertyInterest(e.target.value)}
              placeholder="2 BHK / 3 BHK Sea View / New Launch"
              className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-zinc-950 bg-zinc-50 border border-zinc-300 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor={`budget-${sourceSlug}`}
              className="block text-sm font-medium text-zinc-800"
            >
              Target Budget *
            </label>
            <select
              id={`budget-${sourceSlug}`}
              value={budgetRange}
              onChange={(e) => setBudgetRange(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2.5 text-sm font-mono tabular-nums text-zinc-950 bg-zinc-50 border border-zinc-300 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900"
            >
              {BUDGET_OPTIONS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor={`msg-${sourceSlug}`}
            className="block text-sm font-medium text-zinc-800"
          >
            Specific Preferences (Optional)
          </label>
          <textarea
            id={`msg-${sourceSlug}`}
            rows={compact ? 2 : 3}
            maxLength={1000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Preferred possession timeline, sea view, Vastu, or site visit date..."
            className="w-full px-3.5 py-2.5 text-sm text-zinc-950 bg-zinc-50 border border-zinc-300 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900"
          />
        </div>

        <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-medium text-white bg-blue-900 hover:bg-blue-950 disabled:opacity-60 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-900"
          >
            <span>{submitting ? 'Submitting Request...' : 'Get Verified Price Sheet'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <p className="text-xs text-zinc-500">
            Zero spam calls. Direct MahaRERA advisory from Dadar West.
          </p>
        </div>
      </form>
    </div>
  );
}
