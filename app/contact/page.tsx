import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { absoluteUrl, SITE_CONFIG } from '@/lib/site-config';
import LeadInquiryForm from '@/components/LeadInquiryForm';

export const metadata: Metadata = {
  title: {
    absolute: 'Contact & Book Mumbai Flat Site Visit in Dadar | Define Property',
  },
  description:
    'Contact our Dadar West desk to request MahaRERA floor plans, direct builder price sheets, and private residential site tours across Mumbai | Define Property',
  alternates: {
    canonical: absoluteUrl('/contact'),
  },
  openGraph: {
    title: 'Contact & Book Mumbai Flat Site Visit in Dadar | Define Property',
    description:
      'Request verified MahaRERA floor plans, direct developer price sheets, and private site visits across Mumbai | Define Property',
    url: absoluteUrl('/contact'),
    siteName: SITE_CONFIG.brandName,
    type: 'website',
    images: [{ url: absoluteUrl('/images/hero-mumbai-skyline.jpg'), width: 1280, height: 720 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact & Book Mumbai Flat Site Visit in Dadar | Define Property',
    description:
      'Request verified MahaRERA floor plans, direct developer price sheets, and private site visits across Mumbai | Define Property',
    images: [absoluteUrl('/images/hero-mumbai-skyline.jpg')],
  },
};

export default function ContactPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      <header className="space-y-3 border-b border-zinc-200 pb-8">
        <nav aria-label="Breadcrumb" className="text-xs text-zinc-500 flex items-center gap-2">
          <Link href="/" className="hover:text-zinc-900">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-zinc-800">Contact</span>
        </nav>

        <h1
          className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950"
          style={{ textWrap: 'balance' }}
        >
          Book a Private Mumbai Property Consultation
        </h1>
        <p className="text-base text-zinc-600 max-w-2xl leading-relaxed">
          Fill in your requirement below to receive verified carpet plans, RERA
          compliance checks, and consolidated site visit slots across Dadar,
          Prabhadevi, Worli, Bandra, and Central Mumbai.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7">
          <LeadInquiryForm
            sourceSlug="/contact"
            heading="Buyer & Investor Requirement Form"
            subheading="Our senior advisor responds with a curated shortlist within 2 working hours."
          />
        </div>

        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-zinc-200 rounded-xl p-6 space-y-5">
            <h2 className="font-display text-lg font-semibold text-zinc-950">
              Dadar West Advisory Office
            </h2>

            <div className="space-y-4 text-sm text-zinc-700">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-900 shrink-0 mt-1" />
                <span>{SITE_CONFIG.officeAddress}</span>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-blue-900 shrink-0 mt-1" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="font-mono tabular-nums font-medium text-zinc-950 hover:text-blue-900"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-blue-900 shrink-0 mt-1" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-blue-900 break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-blue-900 shrink-0 mt-1" />
                <span>Monday – Sunday, 10:00 AM to 7:30 PM IST (Site Visits by Appointment)</span>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-200 text-xs font-mono tabular-nums text-zinc-500">
              MahaRERA Reg No: {SITE_CONFIG.reraNumber}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
