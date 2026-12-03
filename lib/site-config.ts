export const SITE_CONFIG = {
  brandName: 'Define Property',
  legalName: 'Define Property Advisory Mumbai',
  tagline: 'MahaRERA Verified Residential Advisory in Dadar & South-Central Mumbai',
  // Primary production domain used in robots.txt, sitemap.xml, canonical tags, and JSON-LD.
  // Can be overridden via NEXT_PUBLIC_SITE_URL env var without code edits.
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://define-property-mumbai.vercel.app'
  ).replace(/\/+$/, ''),
  phoneDisplay: '+91 98204 51190',
  phoneHref: 'tel:+919820451190',
  email: 'advisory@definepropertymumbai.in',
  officeAddress: 'Office 402, Shivaji Park Arcade, Gokhale Road North, Dadar West, Mumbai 400028',
  reraNumber: 'A51900041892',
  adminEmail: 'shakirimam81@gmail.com',
} as const;

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_CONFIG.siteUrl}${normalized}`;
}
