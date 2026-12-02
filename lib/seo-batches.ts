import type { SeoPropertyPage } from './seo-pages';

export interface SeoBatchPreset {
  id: string;
  label: string;
  description: string;
  pages: Omit<SeoPropertyPage, 'published' | 'publishedAt' | 'source'>[];
}

function makePage(params: {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  locality: string;
  microMarket: string;
  bhkType: string;
  priceRange: string;
  carpetAreaRange: string;
  ratePerSqFt: string;
  possessionStatus: string;
  heroImage: string;
  relatedSlugs: string[];
}): Omit<SeoPropertyPage, 'published' | 'publishedAt' | 'source'> {
  return {
    ...params,
    summary: `MahaRERA-verified ${params.bhkType} residences in ${params.locality} (${params.microMarket}) with carpet areas from ${params.carpetAreaRange}, direct developer pricing, and private guided tours.`,
    highlights: [
      `Verified MahaRERA projects across ${params.microMarket}, ${params.locality}`,
      `Typical RERA carpet areas of ${params.carpetAreaRange} priced at ${params.priceRange}`,
      `Direct developer price sheets with transparent floor-rise, stamp duty, and registration math`,
      `Dedicated site-visit planning and zero brokerage on primary developer allotments`,
    ],
    sections: [
      {
        heading: `${params.locality} Market Overview & Buyer Demand`,
        body: `${params.locality} remains one of Mumbai’s most sought-after residential micro-markets due to established social infrastructure, strong metro and arterial road links, and disciplined redevelopment supply. End-user families and long-term investors prioritize ${params.microMarket} for superior resale liquidity and stable capital growth.`,
      },
      {
        heading: `Pricing, Carpet Areas & Possession Breakdown`,
        body: `In 2026, ${params.bhkType} apartments in ${params.locality} average ${params.ratePerSqFt} with total ticket sizes spanning ${params.priceRange}. Options include ${params.possessionStatus} inventory, enabling buyers to choose between immediate zero-GST OC possession or flexible construction-linked payment milestones.`,
      },
    ],
    faqs: [
      {
        question: `What is the current price of ${params.bhkType} flats in ${params.locality}?`,
        answer: `Verified ${params.bhkType} residences in ${params.locality} currently trade between ${params.priceRange}, averaging roughly ${params.ratePerSqFt} depending on view, floor height, and developer grade.`,
      },
      {
        question: `How can I compare MahaRERA projects in ${params.microMarket}?`,
        answer: `Submit your requirement using the consultation form on this page. Our Mumbai advisory desk shares an unbiased 3-project comparison sheet with floor plans and all-inclusive cost breakdowns.`,
      },
    ],
  };
}

export const CURATED_SEO_BATCHES: SeoBatchPreset[] = [
  {
    id: 'south-central-expansion',
    label: 'Batch A: Mahim, Sion, Parel & Sewri (10 Slugs)',
    description:
      'High-intent South-Central Mumbai keywords around Dadar, Mahim, Sion, Parel, Sewri, and Byculla.',
    pages: [
      makePage({
        slug: '2-bhk-flats-for-sale-in-mahim-west-mumbai',
        title: '2 BHK Flats for Sale in Mahim West, Mumbai',
        metaTitle: '2 BHK Flats in Mahim West Mumbai | Near Shivaji Park & Sea View',
        metaDescription:
          'Browse verified 2 BHK flats for sale in Mahim West close to Shivaji Park and Bandra Link. Compare RERA carpet areas, prices, and book a visit.',
        locality: 'Mahim West',
        microMarket: 'Cadell Road & Lady Jamshedji Road',
        bhkType: '2 BHK',
        priceRange: '₹3.10 Cr – ₹4.60 Cr',
        carpetAreaRange: '660 – 830 sq.ft',
        ratePerSqFt: '₹49,000 / sq.ft',
        possessionStatus: 'Ready to Move & 2027',
        heroImage: '/images/locality-dadar.jpg',
        relatedSlugs: ['2-bhk-flats-for-sale-in-dadar-west', 'redevelopment-flats-in-shivaji-park-dadar'],
      }),
      makePage({
        slug: '3-bhk-sea-view-flats-in-mahim-mumbai',
        title: '3 BHK Sea-View Flats in Mahim, Mumbai',
        metaTitle: '3 BHK Sea-View Flats in Mahim Mumbai | Mahim Bay Residences',
        metaDescription:
          'Explore Arabian Sea & Mahim Bay view 3 BHK residences in Mahim West. Verified RERA towers minutes from Bandra-Worli Sea Link and Dadar.',
        locality: 'Mahim West',
        microMarket: 'Mahim Bay & Reti Bunder',
        bhkType: '3 BHK',
        priceRange: '₹5.20 Cr – ₹7.80 Cr',
        carpetAreaRange: '1,020 – 1,380 sq.ft',
        ratePerSqFt: '₹54,000 / sq.ft',
        possessionStatus: 'Under Construction & OC Ready',
        heroImage: '/images/locality-worli.jpg',
        relatedSlugs: ['3-bhk-sea-facing-apartments-in-dadar-west', 'luxury-apartments-for-sale-in-bandra-west'],
      }),
      makePage({
        slug: '2-bhk-flats-in-sion-east-mumbai',
        title: '2 BHK Flats in Sion East, Central Mumbai',
        metaTitle: '2 BHK Flats in Sion East Mumbai | BKC Connector & RERA Projects',
        metaDescription:
          'Compare verified 2 BHK apartments in Sion East with rapid BKC and Eastern Express access. Get direct developer pricing and floor plans.',
        locality: 'Sion East',
        microMarket: 'Sion Circle & Chunabhatti Connector',
        bhkType: '2 BHK',
        priceRange: '₹2.05 Cr – ₹2.95 Cr',
        carpetAreaRange: '620 – 760 sq.ft',
        ratePerSqFt: '₹34,000 / sq.ft',
        possessionStatus: 'Ready & 2028 Launches',
        heroImage: '/images/locality-dadar.jpg',
        relatedSlugs: ['ready-to-move-2-bhk-flats-in-matunga-east', '2-bhk-and-3-bhk-flats-in-wadala-east-mumbai'],
      }),
      makePage({
        slug: 'luxury-3-bhk-flats-in-parel-mumbai',
        title: 'Luxury 3 BHK Flats in Parel, South-Central Mumbai',
        metaTitle: 'Luxury 3 BHK Flats in Parel Mumbai | Gated High-Rises & Prices',
        metaDescription:
          'Discover gated luxury 3 BHK high-rise apartments in Parel near KEM and ITC Grand Central. Compare carpet areas, views, and developer offers.',
        locality: 'Parel',
        microMarket: 'Bhoiwada & Dr. B. Ambedkar Road',
        bhkType: '3 BHK',
        priceRange: '₹4.40 Cr – ₹7.10 Cr',
        carpetAreaRange: '1,040 – 1,420 sq.ft',
        ratePerSqFt: '₹47,000 / sq.ft',
        possessionStatus: 'Ready OC & 2027',
        heroImage: '/images/hero-mumbai-skyline.jpg',
        relatedSlugs: ['3-bhk-flats-near-lower-parel-mumbai', 'new-launch-projects-in-dadar-east-2026'],
      }),
      makePage({
        slug: '2-bhk-harbour-view-flats-in-sewri-mumbai',
        title: '2 BHK Harbour-View Flats in Sewri Near Atal Setu',
        metaTitle: '2 BHK Flats in Sewri Mumbai | Near Atal Setu MTHL Connector',
        metaDescription:
          'Explore high-growth 2 BHK harbour-view flats in Sewri minutes from Atal Setu (MTHL) and Eastern Freeway. Get RERA price sheets today.',
        locality: 'Sewri',
        microMarket: 'Sewri West & Atal Setu Interchange',
        bhkType: '2 BHK',
        priceRange: '₹2.65 Cr – ₹3.75 Cr',
        carpetAreaRange: '690 – 840 sq.ft',
        ratePerSqFt: '₹41,000 / sq.ft',
        possessionStatus: 'New Launch & Nearing Possession',
        heroImage: '/images/hero-mumbai-skyline.jpg',
        relatedSlugs: ['2-bhk-and-3-bhk-flats-in-wadala-east-mumbai', '3-bhk-flats-near-lower-parel-mumbai'],
      }),
      makePage({
        slug: '3-bhk-luxury-apartments-in-byculla-mumbai',
        title: '3 BHK Luxury Apartments in Byculla, South Mumbai',
        metaTitle: '3 BHK Flats in Byculla Mumbai | South Mumbai Gated Residences',
        metaDescription:
          'View verified 3 BHK apartments in Byculla overlooking Rani Baug greenery and Mumbai Harbour. Compare RERA projects with Define Property.',
        locality: 'Byculla',
        microMarket: 'Byculla East & Clare Road',
        bhkType: '3 BHK',
        priceRange: '₹4.65 Cr – ₹7.90 Cr',
        carpetAreaRange: '1,080 – 1,480 sq.ft',
        ratePerSqFt: '₹48,500 / sq.ft',
        possessionStatus: 'Ready to Move & 2028',
        heroImage: '/images/locality-worli.jpg',
        relatedSlugs: ['3-bhk-flats-near-lower-parel-mumbai', 'sea-view-4-bhk-residences-in-worli-mumbai'],
      }),
      makePage({
        slug: '1-bhk-and-2-bhk-flats-in-dadar-west-for-investment',
        title: '1 BHK & 2 BHK Flats in Dadar West for High Rental Yield',
        metaTitle: '1 & 2 BHK Flats in Dadar West | Rental Yield & Investment Guide',
        metaDescription:
          'Investor shortlist of 1 BHK and 2 BHK flats in Dadar West near Metro Line 3. Compare monthly rents, resale liquidity, and verified prices.',
        locality: 'Dadar West',
        microMarket: 'Ranade Road & Gokhale Road',
        bhkType: '1 BHK & 2 BHK',
        priceRange: '₹2.35 Cr – ₹4.10 Cr',
        carpetAreaRange: '460 – 730 sq.ft',
        ratePerSqFt: '₹52,500 / sq.ft',
        possessionStatus: 'OC Received & 2027',
        heroImage: '/images/locality-dadar.jpg',
        relatedSlugs: ['2-bhk-flats-for-sale-in-dadar-west', 'new-launch-projects-in-dadar-east-2026'],
      }),
      makePage({
        slug: '4-bhk-duplex-and-penthouse-in-dadar-prabhadevi',
        title: '4 BHK Duplex & Sea-View Penthouses in Dadar–Prabhadevi',
        metaTitle: '4 BHK Duplex & Penthouses in Dadar Prabhadevi | Sea View Luxury',
        metaDescription:
          'Private catalogue of 4 BHK duplexes and full-floor sea-facing penthouses in Dadar West and Prabhadevi. Request confidential floor plans.',
        locality: 'Prabhadevi',
        microMarket: 'Cadell Road & Prabhadevi Coastline',
        bhkType: '4 BHK',
        priceRange: '₹12.50 Cr – ₹24.00 Cr',
        carpetAreaRange: '1,850 – 3,100 sq.ft',
        ratePerSqFt: '₹72,000 / sq.ft',
        possessionStatus: 'Ready & Custom Bare-Shell',
        heroImage: '/images/locality-worli.jpg',
        relatedSlugs: ['luxury-3-bhk-flats-in-prabhadevi-mumbai', 'sea-view-4-bhk-residences-in-worli-mumbai'],
      }),
      makePage({
        slug: '3-bhk-flats-in-matunga-west-near-shivaji-park',
        title: '3 BHK Flats in Matunga West Near Shivaji Park',
        metaTitle: '3 BHK Flats in Matunga West Mumbai | Near Shivaji Park & Ruparel',
        metaDescription:
          'Explore spacious 3 BHK redevelopment residences in Matunga West near Ruparel College and Shivaji Park. Verified MahaRERA projects.',
        locality: 'Matunga West',
        microMarket: 'Dadar–Matunga West Corridor',
        bhkType: '3 BHK',
        priceRange: '₹4.95 Cr – ₹7.20 Cr',
        carpetAreaRange: '1,020 – 1,350 sq.ft',
        ratePerSqFt: '₹51,500 / sq.ft',
        possessionStatus: 'Ready & 2027 Possession',
        heroImage: '/images/locality-bandra.jpg',
        relatedSlugs: ['ready-to-move-2-bhk-flats-in-matunga-east', 'redevelopment-flats-in-shivaji-park-dadar'],
      }),
      makePage({
        slug: '2-bhk-flats-near-dadar-metro-line-3-station',
        title: '2 BHK Flats Within 500m of Dadar Metro Line 3 Station',
        metaTitle: '2 BHK Flats Near Dadar Metro Station | Aqua Line 3 Properties',
        metaDescription:
          'Find 2 BHK flats walking distance from Dadar Aqua Line Metro Line 3 station with 12-minute BKC connectivity. View verified RERA options.',
        locality: 'Dadar West',
        microMarket: 'Dadar Metro Line 3 Precinct',
        bhkType: '2 BHK',
        priceRange: '₹3.50 Cr – ₹4.95 Cr',
        carpetAreaRange: '675 – 840 sq.ft',
        ratePerSqFt: '₹54,500 / sq.ft',
        possessionStatus: 'Ready & Under Construction',
        heroImage: '/images/locality-dadar.jpg',
        relatedSlugs: ['2-bhk-flats-for-sale-in-dadar-west', '3-bhk-sea-facing-apartments-in-dadar-west'],
      }),
    ],
  },
  {
    id: 'bandra-bkc-western',
    label: 'Batch B: Bandra, Khar, Santacruz & BKC (10 Slugs)',
    description:
      'High-value Western Corridor & BKC residential search intent for luxury homebuyers and NRIs.',
    pages: [
      makePage({
        slug: '3-bhk-flats-for-sale-in-khar-west-mumbai',
        title: '3 BHK Flats for Sale in Khar West, Mumbai',
        metaTitle: '3 BHK Flats in Khar West Mumbai | Boutique RERA Residences',
        metaDescription:
          'Explore boutique 3 BHK residences across Khar West’s quiet numbered roads. Compare RERA carpet areas, builder offers, and private viewings.',
        locality: 'Khar West',
        microMarket: '14th to 19th Road, Khar West',
        bhkType: '3 BHK',
        priceRange: '₹7.40 Cr – ₹12.80 Cr',
        carpetAreaRange: '1,180 – 1,680 sq.ft',
        ratePerSqFt: '₹69,000 / sq.ft',
        possessionStatus: 'Ready OC & 2027',
        heroImage: '/images/locality-bandra.jpg',
        relatedSlugs: ['luxury-apartments-for-sale-in-bandra-west', 'sea-view-4-bhk-residences-in-worli-mumbai'],
      }),
      makePage({
        slug: 'luxury-3-bhk-apartments-in-bandra-east-bkc',
        title: 'Luxury 3 BHK Apartments in Bandra East Near BKC',
        metaTitle: '3 BHK Flats in Bandra East Near BKC | Gated Residences & Prices',
        metaDescription:
          'Walk-to-BKC luxury 3 BHK apartments in Bandra East gated developments. View MahaRERA carpet areas, developer prices, and schedule a tour.',
        locality: 'Bandra East',
        microMarket: 'MIG Colony & BKC Annexe',
        bhkType: '3 BHK',
        priceRange: '₹5.80 Cr – ₹9.90 Cr',
        carpetAreaRange: '1,120 – 1,560 sq.ft',
        ratePerSqFt: '₹56,000 / sq.ft',
        possessionStatus: 'Ready to Move & 2028',
        heroImage: '/images/hero-mumbai-skyline.jpg',
        relatedSlugs: ['luxury-apartments-for-sale-in-bandra-west', '3-bhk-flats-near-lower-parel-mumbai'],
      }),
      makePage({
        slug: '2-bhk-flats-for-sale-in-santacruz-west-mumbai',
        title: '2 BHK Flats for Sale in Santacruz West, Mumbai',
        metaTitle: '2 BHK Flats in Santacruz West Mumbai | RERA Verified Projects',
        metaDescription:
          'Discover verified 2 BHK apartments in Santacruz West near Linking Road and Juhu Tara Road. Direct builder pricing and clean titles.',
        locality: 'Santacruz West',
        microMarket: 'Avenue Road & Tagore Road',
        bhkType: '2 BHK',
        priceRange: '₹3.80 Cr – ₹5.60 Cr',
        carpetAreaRange: '720 – 920 sq.ft',
        ratePerSqFt: '₹55,000 / sq.ft',
        possessionStatus: 'Ready & 2027 Possession',
        heroImage: '/images/locality-bandra.jpg',
        relatedSlugs: ['luxury-apartments-for-sale-in-bandra-west', '2-bhk-flats-for-sale-in-dadar-west'],
      }),
      makePage({
        slug: '4-bhk-luxury-residences-in-pali-hill-bandra',
        title: '4 BHK Luxury Residences in Pali Hill, Bandra West',
        metaTitle: '4 BHK Luxury Flats in Pali Hill Bandra | Boutique Sea-Breeze Homes',
        metaDescription:
          'Private inventory of 4 BHK boutique residences in Pali Hill Bandra West. Low-density towers with private decks and discreet previews.',
        locality: 'Bandra West',
        microMarket: 'Pali Hill & Nargis Dutt Road',
        bhkType: '4 BHK',
        priceRange: '₹16.50 Cr – ₹34.00 Cr',
        carpetAreaRange: '2,100 – 3,500 sq.ft',
        ratePerSqFt: '₹92,000 / sq.ft',
        possessionStatus: 'Ready OC & Bespoke Launches',
        heroImage: '/images/locality-bandra.jpg',
        relatedSlugs: ['luxury-apartments-for-sale-in-bandra-west', 'sea-view-4-bhk-residences-in-worli-mumbai'],
      }),
      makePage({
        slug: '2-bhk-flats-in-bandra-east-near-bkc-for-professionals',
        title: '2 BHK Flats in Bandra East Near BKC Corporate Hub',
        metaTitle: '2 BHK Flats in Bandra East Near BKC | 2026 Price & RERA List',
        metaDescription:
          'Verified 2 BHK flats in Bandra East 5 minutes from BKC offices and Metro Line 3. Compare floor plans, rents, and builder payment plans.',
        locality: 'Bandra East',
        microMarket: 'Kalanagar & BKC Fringe',
        bhkType: '2 BHK',
        priceRange: '₹3.35 Cr – ₹4.75 Cr',
        carpetAreaRange: '690 – 840 sq.ft',
        ratePerSqFt: '₹51,000 / sq.ft',
        possessionStatus: 'Ready & 2027',
        heroImage: '/images/locality-dadar.jpg',
        relatedSlugs: ['2-bhk-flats-for-sale-in-dadar-west', 'luxury-apartments-for-sale-in-bandra-west'],
      }),
      makePage({
        slug: '3-bhk-luxury-flats-in-juhu-mumbai',
        title: '3 BHK Luxury Flats in Juhu, Mumbai',
        metaTitle: '3 BHK Luxury Flats in Juhu Mumbai | JVPD & Juhu Tara Road',
        metaDescription:
          'Explore curated 3 BHK luxury residences in Juhu and JVPD Scheme with spacious balconies and quiet tree-lined lanes. Book a private viewing.',
        locality: 'Juhu',
        microMarket: 'JVPD Scheme & Gulmohar Road',
        bhkType: '3 BHK',
        priceRange: '₹8.20 Cr – ₹15.50 Cr',
        carpetAreaRange: '1,350 – 1,950 sq.ft',
        ratePerSqFt: '₹70,000 / sq.ft',
        possessionStatus: 'Ready OC & Boutique Towers',
        heroImage: '/images/locality-bandra.jpg',
        relatedSlugs: ['luxury-apartments-for-sale-in-bandra-west', 'sea-view-4-bhk-residences-in-worli-mumbai'],
      }),
      makePage({
        slug: '3-bhk-flats-in-chembur-east-mumbai',
        title: '3 BHK Flats in Chembur East Near Diamond Garden',
        metaTitle: '3 BHK Flats in Chembur East Mumbai | Diamond Garden & Freeway',
        metaDescription:
          'Compare verified 3 BHK apartments in Chembur East around Diamond Garden and Union Park with 15-minute BKC and South Mumbai access.',
        locality: 'Chembur East',
        microMarket: 'Diamond Garden & 11th Road',
        bhkType: '3 BHK',
        priceRange: '₹3.20 Cr – ₹4.95 Cr',
        carpetAreaRange: '980 – 1,320 sq.ft',
        ratePerSqFt: '₹35,000 / sq.ft',
        possessionStatus: 'Ready & 2027 Launches',
        heroImage: '/images/locality-dadar.jpg',
        relatedSlugs: ['2-bhk-and-3-bhk-flats-in-wadala-east-mumbai', 'ready-to-move-2-bhk-flats-in-matunga-east'],
      }),
      makePage({
        slug: '2-bhk-and-3-bhk-flats-in-powai-mumbai',
        title: '2 BHK & 3 BHK Lake-View Flats in Powai, Mumbai',
        metaTitle: '2 & 3 BHK Flats in Powai Mumbai | Hiranandani & Lake View',
        metaDescription:
          'Discover gated 2 BHK and 3 BHK apartments in Powai with lake views, walkable townships, and strong IT/corporate rental yields.',
        locality: 'Powai',
        microMarket: 'Hiranandani Gardens & JVLR',
        bhkType: '2 BHK & 3 BHK',
        priceRange: '₹2.65 Cr – ₹5.80 Cr',
        carpetAreaRange: '720 – 1,450 sq.ft',
        ratePerSqFt: '₹38,500 / sq.ft',
        possessionStatus: 'Ready to Move & 2028',
        heroImage: '/images/hero-mumbai-skyline.jpg',
        relatedSlugs: ['2-bhk-and-3-bhk-flats-in-wadala-east-mumbai', '3-bhk-flats-near-lower-parel-mumbai'],
      }),
      makePage({
        slug: 'sea-facing-3-bhk-flats-in-carter-road-bandra',
        title: 'Sea-Facing 3 BHK Flats on Carter Road, Bandra West',
        metaTitle: 'Sea-Facing 3 BHK Flats on Carter Road Bandra | Arabian Sea Views',
        metaDescription:
          'Rare unobstructed sea-facing 3 BHK residences on Carter Road Bandra West. Verified titles, modern towers, and appointment-only tours.',
        locality: 'Bandra West',
        microMarket: 'Carter Road Promenade',
        bhkType: '3 BHK',
        priceRange: '₹11.50 Cr – ₹19.00 Cr',
        carpetAreaRange: '1,420 – 2,050 sq.ft',
        ratePerSqFt: '₹86,000 / sq.ft',
        possessionStatus: 'Ready OC & Redevelopment',
        heroImage: '/images/locality-worli.jpg',
        relatedSlugs: ['luxury-apartments-for-sale-in-bandra-west', '3-bhk-sea-facing-apartments-in-dadar-west'],
      }),
      makePage({
        slug: 'luxury-4-bhk-flats-in-tardeo-and-mahalaxmi-mumbai',
        title: 'Luxury 4 BHK Flats in Tardeo & Mahalaxmi, South Mumbai',
        metaTitle: 'Luxury 4 BHK Flats in Mahalaxmi & Tardeo Mumbai | Racecourse View',
        metaDescription:
          'Compare iconic 4 BHK luxury residences in Mahalaxmi and Tardeo overlooking the Racecourse and Arabian Sea. Direct private advisory.',
        locality: 'Mahalaxmi',
        microMarket: 'Mahalaxmi Racecourse & Tardeo',
        bhkType: '4 BHK',
        priceRange: '₹15.00 Cr – ₹36.00 Cr',
        carpetAreaRange: '2,050 – 3,600 sq.ft',
        ratePerSqFt: '₹89,000 / sq.ft',
        possessionStatus: 'Ready OC & Flagship Towers',
        heroImage: '/images/hero-mumbai-skyline.jpg',
        relatedSlugs: ['sea-view-4-bhk-residences-in-worli-mumbai', '3-bhk-flats-near-lower-parel-mumbai'],
      }),
    ],
  },
];

export function generateCustom10PageBatch(
  localityInput: string,
  batchTag: string
): Omit<SeoPropertyPage, 'published' | 'publishedAt' | 'source'>[] {
  const cleanLocality = localityInput.trim() || 'Dadar West';
  const locSlug = cleanLocality
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const cleanTag = batchTag
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const suffix = cleanTag ? `-${cleanTag}` : '';

  const templates = [
    {
      slugPart: `2-bhk-ready-to-move-flats-in-${locSlug}${suffix}`,
      title: `Ready-to-Move 2 BHK Flats in ${cleanLocality}, Mumbai`,
      bhkType: '2 BHK',
      priceRange: '₹3.10 Cr – ₹4.80 Cr',
      carpetAreaRange: '680 – 850 sq.ft',
      ratePerSqFt: '₹50,000 / sq.ft',
      possessionStatus: 'Ready to Move (OC)',
      heroImage: '/images/locality-dadar.jpg',
    },
    {
      slugPart: `3-bhk-luxury-apartments-in-${locSlug}${suffix}`,
      title: `3 BHK Luxury Apartments in ${cleanLocality}, Mumbai`,
      bhkType: '3 BHK',
      priceRange: '₹5.20 Cr – ₹8.40 Cr',
      carpetAreaRange: '1,080 – 1,450 sq.ft',
      ratePerSqFt: '₹56,000 / sq.ft',
      possessionStatus: 'Ready & 2027',
      heroImage: '/images/locality-worli.jpg',
    },
    {
      slugPart: `new-launch-rera-projects-in-${locSlug}${suffix}`,
      title: `New Launch MahaRERA Projects in ${cleanLocality} (2026)`,
      bhkType: '2 BHK & 3 BHK',
      priceRange: '₹2.95 Cr – ₹6.50 Cr',
      carpetAreaRange: '660 – 1,300 sq.ft',
      ratePerSqFt: '₹48,500 / sq.ft',
      possessionStatus: 'New Launch (2028)',
      heroImage: '/images/hero-mumbai-skyline.jpg',
    },
    {
      slugPart: `redevelopment-towers-in-${locSlug}${suffix}`,
      title: `New Redevelopment Flats for Sale in ${cleanLocality}`,
      bhkType: '2 BHK & 3 BHK',
      priceRange: '₹3.40 Cr – ₹6.90 Cr',
      carpetAreaRange: '710 – 1,340 sq.ft',
      ratePerSqFt: '₹52,000 / sq.ft',
      possessionStatus: 'Under Construction',
      heroImage: '/images/locality-dadar.jpg',
    },
    {
      slugPart: `sea-view-and-high-floor-flats-in-${locSlug}${suffix}`,
      title: `High-Floor & Sea-View Flats in ${cleanLocality}, Mumbai`,
      bhkType: '3 BHK & 4 BHK',
      priceRange: '₹6.80 Cr – ₹14.50 Cr',
      carpetAreaRange: '1,200 – 2,150 sq.ft',
      ratePerSqFt: '₹64,000 / sq.ft',
      possessionStatus: 'Ready & Nearing OC',
      heroImage: '/images/locality-worli.jpg',
    },
    {
      slugPart: `gated-society-flats-in-${locSlug}${suffix}`,
      title: `Gated Community Apartments with Amenities in ${cleanLocality}`,
      bhkType: '2 BHK & 3 BHK',
      priceRange: '₹3.30 Cr – ₹7.10 Cr',
      carpetAreaRange: '700 – 1,380 sq.ft',
      ratePerSqFt: '₹51,500 / sq.ft',
      possessionStatus: 'OC Received & 2027',
      heroImage: '/images/locality-bandra.jpg',
    },
    {
      slugPart: `4-bhk-spacious-family-homes-in-${locSlug}${suffix}`,
      title: `4 BHK Spacious Family Residences in ${cleanLocality}`,
      bhkType: '4 BHK',
      priceRange: '₹9.50 Cr – ₹18.00 Cr',
      carpetAreaRange: '1,650 – 2,600 sq.ft',
      ratePerSqFt: '₹66,000 / sq.ft',
      possessionStatus: 'Ready & Bespoke',
      heroImage: '/images/locality-worli.jpg',
    },
    {
      slugPart: `1-bhk-and-compact-2-bhk-in-${locSlug}${suffix}`,
      title: `1 BHK & Compact 2 BHK Flats in ${cleanLocality} for Buyers`,
      bhkType: '1 BHK & 2 BHK',
      priceRange: '₹2.15 Cr – ₹3.55 Cr',
      carpetAreaRange: '470 – 690 sq.ft',
      ratePerSqFt: '₹49,000 / sq.ft',
      possessionStatus: 'Ready & 2027',
      heroImage: '/images/locality-dadar.jpg',
    },
    {
      slugPart: `flats-near-metro-and-station-in-${locSlug}${suffix}`,
      title: `Flats Near Metro & Rail Connectivity in ${cleanLocality}`,
      bhkType: '2 BHK & 3 BHK',
      priceRange: '₹3.25 Cr – ₹6.40 Cr',
      carpetAreaRange: '690 – 1,260 sq.ft',
      ratePerSqFt: '₹53,000 / sq.ft',
      possessionStatus: 'Ready to Move',
      heroImage: '/images/hero-mumbai-skyline.jpg',
    },
    {
      slugPart: `nri-investment-properties-in-${locSlug}${suffix}`,
      title: `NRI Investment & High-Yield Properties in ${cleanLocality}`,
      bhkType: '2 BHK & 3 BHK',
      priceRange: '₹3.50 Cr – ₹8.90 Cr',
      carpetAreaRange: '720 – 1,500 sq.ft',
      ratePerSqFt: '₹55,000 / sq.ft',
      possessionStatus: 'Verified MahaRERA',
      heroImage: '/images/locality-bandra.jpg',
    },
  ];

  const allSlugs = templates.map((t) => t.slugPart.slice(0, 110));

  return templates.map((t, index) => {
    const slug = t.slugPart.slice(0, 110);
    const nextSlugs = [
      allSlugs[(index + 1) % allSlugs.length],
      allSlugs[(index + 2) % allSlugs.length],
      '2-bhk-flats-for-sale-in-dadar-west',
      'luxury-3-bhk-flats-in-prabhadevi-mumbai',
    ];
    return makePage({
      slug,
      title: t.title,
      metaTitle: `${t.title.slice(0, 56)} | Define Property`.slice(0, 75),
      metaDescription: `Compare MahaRERA verified ${t.bhkType} residences in ${cleanLocality} (${t.priceRange}). Check carpet areas, connectivity, and book a site visit.`.slice(
        0,
        160
      ),
      locality: cleanLocality,
      microMarket: `${cleanLocality} Prime Precinct`,
      bhkType: t.bhkType,
      priceRange: t.priceRange,
      carpetAreaRange: t.carpetAreaRange,
      ratePerSqFt: t.ratePerSqFt,
      possessionStatus: t.possessionStatus,
      heroImage: t.heroImage,
      relatedSlugs: nextSlugs,
    });
  });
}
