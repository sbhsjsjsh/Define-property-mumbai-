import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SITE_CONFIG } from '@/lib/site-config';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ErrorBoundary from '@/components/ErrorBoundary';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: 'Mumbai Real Estate & Flats in Dadar, Worli & Bandra | Define Property',
    template: '%s | Define Property',
  },
  description:
    'MahaRERA-verified 2 BHK, 3 BHK, and 4 BHK residential properties across Dadar West, Prabhadevi, Worli, Bandra, and Lower Parel. Direct developer pricing and private tours | Define Property',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Mumbai Real Estate & Flats in Dadar, Worli & Bandra | Define Property',
    description:
      'MahaRERA-verified 2 BHK, 3 BHK, and 4 BHK residential properties across Dadar West, Prabhadevi, Worli, Bandra, and Lower Parel | Define Property',
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/hero-mumbai-skyline.jpg',
        width: 1280,
        height: 720,
        alt: 'Mumbai coastal residential towers along the Bandra-Worli Sea Link',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mumbai Real Estate & Flats in Dadar, Worli & Bandra | Define Property',
    description:
      'Explore MahaRERA-verified flats in Dadar West, Prabhadevi, Worli, and Bandra with direct developer price sheets | Define Property',
    images: ['/images/hero-mumbai-skyline.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'ZS7Ji6uzAvCK4ZWV-kfNVwciVcpp0w9o9JPaGPKRc4Q',
  },
};

const structuredDataGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_CONFIG.siteUrl}/#website`,
      url: SITE_CONFIG.siteUrl,
      name: SITE_CONFIG.brandName,
      description: SITE_CONFIG.tagline,
      inLanguage: 'en-IN',
    },
    {
      '@type': 'RealEstateAgent',
      '@id': `${SITE_CONFIG.siteUrl}/#organization`,
      name: SITE_CONFIG.brandName,
      legalName: SITE_CONFIG.legalName,
      url: SITE_CONFIG.siteUrl,
      logo: `${SITE_CONFIG.siteUrl}/images/define-property-logo.png`,
      telephone: SITE_CONFIG.phoneDisplay,
      email: SITE_CONFIG.email,
      image: `${SITE_CONFIG.siteUrl}/images/hero-mumbai-skyline.jpg`,
      address: {
        '@type': 'PostalAddress',
        streetAddress:
          'Office 402, Shivaji Park Arcade, Gokhale Road North, Dadar West',
        addressLocality: 'Mumbai',
        addressRegion: 'MH',
        postalCode: '400028',
        addressCountry: 'IN',
      },
      areaServed: [
        'Dadar West',
        'Dadar East',
        'Prabhadevi',
        'Worli',
        'Bandra West',
        'Matunga East',
        'Lower Parel',
        'Wadala East',
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredDataGraph),
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-[#FAFAFA] text-zinc-900 antialiased"
      >
        <SiteHeader />
        <main className="flex-1">
          <ErrorBoundary>{children}</ErrorBoundary>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
