import firebaseConfig from '../firebase-applet-config.json';
import { BATCH_2_SEO_PAGES } from './seo-pages-batch-2';
import { BATCH_3_SEO_PAGES } from './seo-pages-batch-3';
import { BATCH_4_SEO_PAGES } from './seo-pages-batch-4';
import { BATCH_5_SEO_PAGES } from './seo-pages-batch-5';
import { BATCH_6_SEO_PAGES } from './seo-pages-batch-6';
import { BATCH_7_SEO_PAGES } from './seo-pages-batch-7';
import { BATCH_8_SEO_PAGES } from './seo-pages-batch-8';
import { BATCH_9_SEO_PAGES } from './seo-pages-batch-9';

export interface SeoPageSection {
  heading: string;
  body: string;
}

export interface SeoPageFaq {
  question: string;
  answer: string;
}

export interface SeoPropertyPage {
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
  summary: string;
  highlights: string[];
  sections: SeoPageSection[];
  faqs: SeoPageFaq[];
  relatedSlugs: string[];
  published: boolean;
  publishedAt: string;
  source?: 'seed' | 'firestore';
}

export const MUMBAI_LOCALITIES = [
  {
    name: 'Dadar West',
    slug: 'dadar-west',
    avgRate: '₹52,000 – ₹68,000 / sq.ft',
    summary:
      'Shivaji Park avenues, coastal sea-view redevelopment towers, and direct Western & Central rail connectivity.',
    image: '/images/locality-dadar.jpg',
  },
  {
    name: 'Worli',
    slug: 'worli',
    avgRate: '₹72,000 – ₹1,15,000 / sq.ft',
    summary:
      'Arabian Sea promenade towers adjacent to the Bandra-Worli Sea Link and Coastal Road interchange.',
    image: '/images/locality-worli.jpg',
  },
  {
    name: 'Bandra West',
    slug: 'bandra-west',
    avgRate: '₹68,000 – ₹1,05,000 / sq.ft',
    summary:
      'Low-density boutique residences across Pali Hill, Perry Cross Road, and Bandstand with enduring rental demand.',
    image: '/images/locality-bandra.jpg',
  },
  {
    name: 'Prabhadevi',
    slug: 'prabhadevi',
    avgRate: '₹60,000 – ₹88,000 / sq.ft',
    summary:
      'Quiet residential enclave between Dadar and Worli with walkability to Siddhivinayak and sea-facing high-rises.',
    image: '/images/locality-worli.jpg',
  },
  {
    name: 'Dadar East',
    slug: 'dadar-east',
    avgRate: '₹40,000 – ₹54,000 / sq.ft',
    summary:
      'Hindu Colony and Five Gardens surroundings offering newly launched gated towers with central rail and Eastern Express access.',
    image: '/images/locality-dadar.jpg',
  },
  {
    name: 'Matunga East',
    slug: 'matunga-east',
    avgRate: '₹44,000 – ₹58,000 / sq.ft',
    summary:
      'Tree-lined heritage lanes around Five Gardens and King’s Circle prized by families for schools and low traffic.',
    image: '/images/locality-bandra.jpg',
  },
  {
    name: 'Lower Parel',
    slug: 'lower-parel',
    avgRate: '₹54,000 – ₹78,000 / sq.ft',
    summary:
      'Integrated township towers minutes from Peninsula Corporate Park, High Street Phoenix, and Metro Line 3.',
    image: '/images/hero-mumbai-skyline.jpg',
  },
  {
    name: 'Wadala East',
    slug: 'wadala-east',
    avgRate: '₹28,000 – ₹38,000 / sq.ft',
    summary:
      'Large-format master-planned townships connected via the Eastern Freeway, Monorail, and upcoming Metro Line 4.',
    image: '/images/hero-mumbai-skyline.jpg',
  },
  {
    name: 'Mahim West',
    slug: 'mahim-west',
    avgRate: '₹46,000 – ₹58,000 / sq.ft',
    summary:
      'Coastal residences between Shivaji Park and Bandra Causeway with Mahim Bay views and Metro Line 3 connectivity.',
    image: '/images/locality-dadar.jpg',
  },
  {
    name: 'Parel',
    slug: 'parel',
    avgRate: '₹44,000 – ₹58,000 / sq.ft',
    summary:
      'Gated luxury high-rise clusters minutes from Lower Parel offices, Eastern Freeway, and premier hospitals.',
    image: '/images/hero-mumbai-skyline.jpg',
  },
  {
    name: 'Sion East',
    slug: 'sion-east',
    avgRate: '₹31,000 – ₹40,000 / sq.ft',
    summary:
      'Strategic Island City gateway offering 10-minute elevated connectivity to BKC and Eastern Express Highway.',
    image: '/images/locality-dadar.jpg',
  },
  {
    name: 'Sewri',
    slug: 'sewri',
    avgRate: '₹38,000 – ₹48,000 / sq.ft',
    summary:
      'High-growth eastern harbourfront anchored by the Atal Setu (MTHL) interchange and upcoming Sewri–Worli Connector.',
    image: '/images/hero-mumbai-skyline.jpg',
  },
  {
    name: 'Byculla',
    slug: 'byculla',
    avgRate: '₹45,000 – ₹62,000 / sq.ft',
    summary:
      'South Mumbai gated towers overlooking the 53-acre Rani Baug botanical reserve with rapid Fort & Lower Parel access.',
    image: '/images/locality-worli.jpg',
  },
  {
    name: 'Khar West',
    slug: 'khar-west',
    avgRate: '₹62,000 – ₹84,000 / sq.ft',
    summary:
      'Leafy low-density boutique apartments across 14th–19th Road walking distance from Khar Gymkhana and Carter Road.',
    image: '/images/locality-bandra.jpg',
  },
  {
    name: 'Bandra East',
    slug: 'bandra-east',
    avgRate: '₹52,000 – ₹68,000 / sq.ft',
    summary:
      'Walk-to-BKC master-planned luxury gated residences minutes from Jio World Centre, Sea Link, and international schools.',
    image: '/images/hero-mumbai-skyline.jpg',
  },
  {
    name: 'Matunga West',
    slug: 'matunga-west',
    avgRate: '₹48,000 – ₹58,000 / sq.ft',
    summary:
      'Serene Shivaji Park-bordering avenues around Ruparel College prized by upgrading families for schools and rail access.',
    image: '/images/locality-dadar.jpg',
  },
  {
    name: 'Santacruz West',
    slug: 'santacruz-west',
    avgRate: '₹50,000 – ₹64,000 / sq.ft',
    summary:
      'Low-density boutique apartments across North & South Avenue lanes 10 minutes from Mumbai Airport, Juhu, and BKC.',
    image: '/images/locality-bandra.jpg',
  },
  {
    name: 'Juhu',
    slug: 'juhu',
    avgRate: '₹62,000 – ₹88,000 / sq.ft',
    summary:
      'Prestige beachfront and JVPD Scheme residences featuring low-density privacy, green avenues, and premier schools.',
    image: '/images/locality-bandra.jpg',
  },
  {
    name: 'Chembur',
    slug: 'chembur',
    avgRate: '₹30,000 – ₹42,000 / sq.ft',
    summary:
      'Leafy gated communities around Diamond Garden and Union Park linked directly to Eastern Freeway, SCLR, and BKC.',
    image: '/images/hero-mumbai-skyline.jpg',
  },
  {
    name: 'Powai',
    slug: 'powai',
    avgRate: '₹38,000 – ₹54,000 / sq.ft',
    summary:
      'Master-planned lakeside townships across Hiranandani Gardens with top international schools, hospitals, and corporate hubs.',
    image: '/images/hero-mumbai-skyline.jpg',
  },
  {
    name: 'Andheri West',
    slug: 'andheri-west',
    avgRate: '₹36,000 – ₹48,000 / sq.ft',
    summary:
      'High-liquidity metro-connected residences across Lokhandwala, Versova, and DN Nagar with strong rental yields.',
    image: '/images/locality-bandra.jpg',
  },
  {
    name: 'Malabar Hill',
    slug: 'malabar-hill',
    avgRate: '₹1,10,000 – ₹1,65,000 / sq.ft',
    summary:
      'South Mumbai’s heritage trophy enclave along Walkeshwar and Napean Sea Road with panoramic Back Bay views and Coastal Road access.',
    image: '/images/locality-worli.jpg',
  },
  {
    name: 'Tardeo',
    slug: 'tardeo',
    avgRate: '₹70,000 – ₹96,000 / sq.ft',
    summary:
      'Iconic South Mumbai luxury sky towers bordering Pedder Road and Breach Candy overlooking Haji Ali Bay and the Racecourse.',
    image: '/images/locality-worli.jpg',
  },
  {
    name: 'Mahalaxmi',
    slug: 'mahalaxmi',
    avgRate: '₹58,000 – ₹82,000 / sq.ft',
    summary:
      'Supertall gated residences overlooking the 225-acre Mahalaxmi Racecourse and Arabian Sea with Metro Line 3 connectivity.',
    image: '/images/hero-mumbai-skyline.jpg',
  },
] as const;

const RAW_SEED_SEO_PAGES: SeoPropertyPage[] = [
  {
    slug: '2-bhk-flats-for-sale-in-dadar-west',
    title: '2 BHK Flats for Sale in Dadar West, Mumbai',
    metaTitle: '2 BHK Flats in Dadar West Mumbai | MahaRERA Price & Floor Plans',
    metaDescription:
      'Explore verified 2 BHK flats for sale in Dadar West near Shivaji Park and Gokhale Road. Compare RERA carpet areas, 2026 prices, and book a private site visit.',
    locality: 'Dadar West',
    microMarket: 'Shivaji Park & Gokhale Road',
    bhkType: '2 BHK',
    priceRange: '₹3.65 Cr – ₹5.40 Cr',
    carpetAreaRange: '680 – 890 sq.ft',
    ratePerSqFt: '₹54,000 / sq.ft',
    possessionStatus: 'Ready to Move & Dec 2027',
    heroImage: '/images/locality-dadar.jpg',
    summary:
      'Direct-developer and curated resale 2 BHK residences across Shivaji Park, Cadell Road, and Gokhale Road North with clear OC titles and covered podium parking.',
    highlights: [
      'Walkable access to Dadar Western & Central railway interchange and Metro Line 3 (Dadar station)',
      'MahaRERA-registered redevelopment towers with zero-wastage Vastu-compliant 2 BHK layouts',
      '10 minutes to Bandra-Worli Sea Link and 15 minutes to Lower Parel business hubs',
      'Direct developer price sheets with stamp-duty and floor-rise breakdown before site visits',
    ],
    sections: [
      {
        heading: 'Why Dadar West Remains Mumbai’s Most Resilient 2 BHK Micro-Market',
        body: 'Dadar West anchors the geographic center of Mumbai, offering equal commute times to Bandra-Kurla Complex (BKC), Lower Parel, and Nariman Point. With strict coastal and heritage plot supply around Shivaji Park, boutique redevelopment projects deliver sustained capital appreciation and high end-user liquidity compared to oversupplied peripheral suburbs.',
      },
      {
        heading: 'Carpet Area Benchmarks & All-Inclusive Pricing in 2026',
        body: 'Modern 2 BHK apartments in Dadar West typically range between 680 sq.ft and 890 sq.ft RERA carpet area. Mid-floor units off Gokhale Road and Ranade Road trade between ₹3.65 Cr and ₹4.55 Cr all-inclusive, while sea-facing higher floors along Veer Savarkar Marg command ₹4.80 Cr to ₹5.40 Cr depending on tower elevation and parking allocation.',
      },
      {
        heading: 'Connectivity, Schools & Social Infrastructure',
        body: 'Residents benefit from immediate proximity to Balmohan Vidyamandir, IES Modern English School, Hinduja Hospital, Shivaji Park Gymkhana, and the newly operational Aqua Line Metro corridor. Daily conveniences, organic markets, and promenade walks remain within a 500-meter radius.',
      },
    ],
    faqs: [
      {
        question: 'What is the starting price of a 2 BHK flat in Dadar West in 2026?',
        answer:
          'MahaRERA-registered 2 BHK flats in Dadar West start around ₹3.65 Cr for 680–720 sq.ft RERA carpet residences in new redevelopment towers, going up to ₹5.40 Cr for larger sea-view configurations.',
      },
      {
        question: 'Are ready-to-move 2 BHK flats with OC available near Shivaji Park?',
        answer:
          'Yes. Define Property maintains a verified list of OC-received 2 BHK apartments in both newly completed redevelopment towers and well-managed cooperative societies around Shivaji Park and Cadell Road.',
      },
      {
        question: 'How does Metro Line 3 impact Dadar West property demand?',
        answer:
          'Direct underground access from Dadar Metro station to BKC (12 mins) and South Mumbai (18 mins) has strengthened both rental yields (3.2%–3.8% gross) and resale demand from corporate buyers.',
      },
    ],
    relatedSlugs: [
      '3-bhk-sea-facing-apartments-in-dadar-west',
      'redevelopment-flats-in-shivaji-park-dadar',
      'new-launch-projects-in-dadar-east-2026',
      'luxury-3-bhk-flats-in-prabhadevi-mumbai',
    ],
    published: true,
    publishedAt: '2026-11-28',
    source: 'seed',
  },
  {
    slug: '3-bhk-sea-facing-apartments-in-dadar-west',
    title: '3 BHK Sea-Facing Apartments in Dadar West, Mumbai',
    metaTitle: '3 BHK Sea-Facing Flats in Dadar West | Cadell Road & Shivaji Park',
    metaDescription:
      'Discover unobstructed Arabian Sea view 3 BHK luxury apartments along Cadell Road and Shivaji Park in Dadar West. Request floor plans and private viewings.',
    locality: 'Dadar West',
    microMarket: 'Veer Savarkar Marg (Cadell Road)',
    bhkType: '3 BHK',
    priceRange: '₹6.40 Cr – ₹10.50 Cr',
    carpetAreaRange: '1,120 – 1,580 sq.ft',
    ratePerSqFt: '₹62,000 / sq.ft',
    possessionStatus: 'Ready to Move & Under Construction',
    heroImage: '/images/locality-worli.jpg',
    summary:
      'Full-floor and two-per-floor sea-facing 3 BHK sky residences overlooking the Arabian Sea and Bandra-Worli Sea Link from Veer Savarkar Marg.',
    highlights: [
      'Unobstructed west-facing Arabian Sea & Sea Link views from 15th floor upwards',
      'Private elevator foyers, 11-foot clear ceiling heights, and dedicated deck balconies',
      '2 covered mechanical or surface car parks included with 3 BHK configurations',
      'Verified RERA title reports and transparent builder-direct negotiation support',
    ],
    sections: [
      {
        heading: 'Coastal Living Along Veer Savarkar Marg & Shivaji Park',
        body: 'Sea-facing inventory in Dadar West is inherently scarce because the western coastline from Dadar Chowpatty to Prabhadevi is fully developed. Most new supply originates from premium society redevelopments offering modern earthquake-resistant RCC structures, triple-glazed acoustic windows, and rooftop infinity decks.',
      },
      {
        heading: 'Layout Specifications & Price Appreciation Outlook',
        body: '3 BHK sea-view homes range from 1,120 sq.ft to 1,580 sq.ft RERA carpet with cross-ventilated living rooms and staff quarters. Over the past five years, coastal Dadar residences have outperformed city-wide averages due to limited competing luxury supply and direct Mumbai Coastal Road connectivity.',
      },
    ],
    faqs: [
      {
        question: 'Which floors get clear Arabian Sea views in Dadar West towers?',
        answer:
          'Along Veer Savarkar Marg and inner Shivaji Park lanes, permanent unobstructed sea views typically begin from the 14th–18th habitable floor above podium parking.',
      },
      {
        question: 'Can NRI buyers purchase 3 BHK sea-facing flats in Dadar West?',
        answer:
          'Yes. Our advisory team coordinates virtual video walkthroughs, FEMA-compliant documentation, RERA due diligence, and POA registration for NRI families.',
      },
    ],
    relatedSlugs: [
      '2-bhk-flats-for-sale-in-dadar-west',
      'redevelopment-flats-in-shivaji-park-dadar',
      'luxury-3-bhk-flats-in-prabhadevi-mumbai',
      'sea-view-4-bhk-residences-in-worli-mumbai',
    ],
    published: true,
    publishedAt: '2026-11-28',
    source: 'seed',
  },
  {
    slug: 'luxury-3-bhk-flats-in-prabhadevi-mumbai',
    title: 'Luxury 3 BHK Flats in Prabhadevi, South Mumbai',
    metaTitle: 'Luxury 3 BHK Flats in Prabhadevi Mumbai | Sea View & RERA Projects',
    metaDescription:
      'Compare luxury 3 BHK flats in Prabhadevi near Siddhivinayak and Century Bazaar. View verified carpet areas, builder price sheets, and book a site tour.',
    locality: 'Prabhadevi',
    microMarket: 'Siddhivinayak & Appasaheb Marathe Marg',
    bhkType: '3 BHK',
    priceRange: '₹6.90 Cr – ₹11.80 Cr',
    carpetAreaRange: '1,180 – 1,650 sq.ft',
    ratePerSqFt: '₹66,500 / sq.ft',
    possessionStatus: 'OC Received & 2027 Possession',
    heroImage: '/images/locality-worli.jpg',
    summary:
      'Refined 3 BHK residences in Prabhadevi bridging Dadar’s neighborhood warmth with Worli’s high-rise luxury skyline and quick Sea Link access.',
    highlights: [
      '5 minutes to Bandra-Worli Sea Link entry and Lower Parel corporate district',
      'Gated high-rises with temperature-controlled pools, fitness clubs, and 24/7 concierge',
      'High-demand residential pocket favored by senior executives, doctors, and business owners',
      'Zero brokerage on direct-developer primary inventory through Define Property',
    ],
    sections: [
      {
        heading: 'Prabhadevi: The Quiet Luxury Link Between Dadar and Worli',
        body: 'Prabhadevi combines peaceful residential by-lanes with marquee luxury towers along Appasaheb Marathe Marg and Veer Savarkar Marg. Unlike high-density commercial pockets, Prabhadevi preserves neighborhood calm while placing residents five minutes from Worli Sea Face and Lower Parel.',
      },
      {
        heading: 'Investment & End-User Metrics for 3 BHK Homes',
        body: '3 BHK apartments in Prabhadevi command strong executive rental demand ranging between ₹1.85 Lakh and ₹2.90 Lakh per month. Buyers prioritizing ready OC towers benefit from immediate possession and zero GST overhead.',
      },
    ],
    faqs: [
      {
        question: 'Is Prabhadevi more affordable than Worli Sea Face for 3 BHK apartments?',
        answer:
          'Yes, Prabhadevi offers comparable Arabian Sea views and identical Sea Link access at roughly 15%–20% lower per-square-foot capital values than marquee Worli Sea Face towers.',
      },
      {
        question: 'Do primary developer bookings through Define Property include brokerage?',
        answer:
          'No. For primary developer inventory in Prabhadevi, our advisory services carry zero buyer brokerage while giving you independent comparison across multiple builders.',
      },
    ],
    relatedSlugs: [
      '3-bhk-sea-facing-apartments-in-dadar-west',
      'sea-view-4-bhk-residences-in-worli-mumbai',
      '3-bhk-flats-near-lower-parel-mumbai',
      '2-bhk-flats-for-sale-in-dadar-west',
    ],
    published: true,
    publishedAt: '2026-11-29',
    source: 'seed',
  },
  {
    slug: 'new-launch-projects-in-dadar-east-2026',
    title: 'New Launch Projects in Dadar East (2026 RERA List)',
    metaTitle: 'New Launch Projects in Dadar East 2026 | 2 & 3 BHK Pre-Launch Offers',
    metaDescription:
      'Explore 2026 new launch residential projects in Dadar East near Hindu Colony & Dadar TT. Get MahaRERA numbers, early-bird prices, and construction timelines.',
    locality: 'Dadar East',
    microMarket: 'Hindu Colony & Dadar TT Circle',
    bhkType: '2 BHK & 3 BHK',
    priceRange: '₹2.85 Cr – ₹5.90 Cr',
    carpetAreaRange: '640 – 1,240 sq.ft',
    ratePerSqFt: '₹45,500 / sq.ft',
    possessionStatus: 'New Launch (2028–2029)',
    heroImage: '/images/locality-dadar.jpg',
    summary:
      'Curated shortlist of MahaRERA-registered new launch towers in Dadar East offering early-stage payment plans, modern clubhouses, and rapid Eastern Express Highway access.',
    highlights: [
      'Direct access to Eastern Express Highway, Dadar TT Flyover, and Atal Setu connector',
      'Flexible construction-linked payment plans (CLP) from Tier-1 Mumbai developers',
      'Spacious 2 BHK and 3 BHK decks overlooking Five Gardens and central green pockets',
      'Complete MahaRERA verification, sanctioned plan review, and builder track-record audit',
    ],
    sections: [
      {
        heading: 'Why Homebuyers Are Targeting Dadar East New Launches in 2026',
        body: 'Dadar East offers significantly sharper entry pricing than Dadar West while preserving instant access to Central Railway, BKC via Sion-Bandra Link, and Navi Mumbai via the Atal Setu trans-harbour connector. New launches around Hindu Colony and Naigaon Cross Road bring gated amenities previously rare in older standalone buildings.',
      },
      {
        heading: 'How to Evaluate Pre-Launch & Early-Stage RERA Projects Safely',
        body: 'Before locking an allotment in any Dadar East new launch, verify the MahaRERA registration certificate, land title conveyance, FSI approvals, and past OC delivery record of the developer. Our advisory desk compiles a side-by-side due diligence sheet comparing 4 to 5 active Dadar East towers before you commit a token.',
      },
    ],
    faqs: [
      {
        question: 'What is the average price of new launch 2 BHK flats in Dadar East?',
        answer:
          'New launch 2 BHK homes in Dadar East start around ₹2.85 Cr for 640–700 sq.ft carpet layouts and scale to ₹3.75 Cr for larger deck apartments near Hindu Colony.',
      },
      {
        question: 'How far is Dadar East from BKC and Atal Setu?',
        answer:
          'BKC is 18–22 minutes via the Sion-Bandra Link Road, and the Sewri interchange for Atal Setu (MTHL) is reachable within 12–15 minutes.',
      },
    ],
    relatedSlugs: [
      '2-bhk-flats-for-sale-in-dadar-west',
      'ready-to-move-2-bhk-flats-in-matunga-east',
      '2-bhk-and-3-bhk-flats-in-wadala-east-mumbai',
      'redevelopment-flats-in-shivaji-park-dadar',
    ],
    published: true,
    publishedAt: '2026-11-29',
    source: 'seed',
  },
  {
    slug: 'sea-view-4-bhk-residences-in-worli-mumbai',
    title: 'Sea-View 4 BHK Luxury Residences in Worli, Mumbai',
    metaTitle: 'Sea-View 4 BHK Flats in Worli Mumbai | Luxury Towers & Floor Plans',
    metaDescription:
      'Private access to sea-view 4 BHK luxury residences in Worli overlooking the Arabian Sea and Bandra-Worli Sea Link. Compare marquee towers with Define Property.',
    locality: 'Worli',
    microMarket: 'Worli Sea Face & Annie Besant Road',
    bhkType: '4 BHK',
    priceRange: '₹14.50 Cr – ₹32.00 Cr',
    carpetAreaRange: '1,950 – 3,400 sq.ft',
    ratePerSqFt: '₹88,000 / sq.ft',
    possessionStatus: 'Ready OC & Bespoke Under-Construction',
    heroImage: '/images/locality-worli.jpg',
    summary:
      'Bespoke 4 BHK bare-shell and finished sky residences along Worli Sea Face and Dr. Annie Besant Road featuring private lift lobbies and Coastal Road access.',
    highlights: [
      'Direct ramp access to Mumbai Coastal Road (Marine Drive in 10 mins) and Bandra-Worli Sea Link',
      'Panoramic 270-degree views of the Arabian Sea and Mahalaxmi Racecourse',
      '3 to 4 dedicated car parking bays, private elevator lobbies, and concierge hospitality',
      'Discreet, appointment-only previews curated for HNIs, promoters, and family offices',
    ],
    sections: [
      {
        heading: 'Worli: South Mumbai’s Flagship Trophy Residential Address',
        body: 'The completion of the Mumbai Coastal Road has transformed Worli into the single best-connected luxury residential corridor in India—linking South Mumbai business centers to Bandra and the international airport without traffic bottlenecks. Landmark towers along Worli Sea Face and Dr. Annie Besant Road deliver institutional-grade amenities and global architectural design.',
      },
      {
        heading: 'Bare-Shell vs Designer-Finished 4 BHK Inventory',
        body: 'Buyers can select between bare-shell residences for custom interior architecture or fully finished Italian-marble residences ready for immediate occupancy. Our private client desk secures direct developer allocations as well as off-market high-floor resale units.',
      },
    ],
    faqs: [
      {
        question: 'What carpet area do 4 BHK luxury apartments in Worli offer?',
        answer:
          'Standard luxury 4 BHK residences in Worli range from 1,950 sq.ft to 2,600 sq.ft RERA carpet, while half-floor and full-floor trophy apartments span 2,800 to 4,200+ sq.ft.',
      },
      {
        question: 'How do I schedule a discreet private viewing in Worli?',
        answer:
          'Submit your preferred date and tower preferences via our consultation form. Our senior luxury advisor coordinates private developer previews with zero spam calls.',
      },
    ],
    relatedSlugs: [
      'luxury-3-bhk-flats-in-prabhadevi-mumbai',
      '3-bhk-flats-near-lower-parel-mumbai',
      '3-bhk-sea-facing-apartments-in-dadar-west',
      'luxury-apartments-for-sale-in-bandra-west',
    ],
    published: true,
    publishedAt: '2026-11-30',
    source: 'seed',
  },
  {
    slug: 'ready-to-move-2-bhk-flats-in-matunga-east',
    title: 'Ready-to-Move 2 BHK Flats in Matunga East (Five Gardens)',
    metaTitle: 'Ready to Move 2 BHK Flats in Matunga East | Five Gardens OC Homes',
    metaDescription:
      'Find OC-received ready-to-move 2 BHK flats in Matunga East around Five Gardens and King’s Circle. Zero GST, clear titles, and verified site visits.',
    locality: 'Matunga East',
    microMarket: 'Five Gardens & King’s Circle',
    bhkType: '2 BHK',
    priceRange: '₹3.10 Cr – ₹4.45 Cr',
    carpetAreaRange: '690 – 840 sq.ft',
    ratePerSqFt: '₹48,500 / sq.ft',
    possessionStatus: 'Ready to Move (OC Received)',
    heroImage: '/images/locality-bandra.jpg',
    summary:
      'Move-in ready 2 BHK apartments with Occupation Certificate in Matunga East’s quietest tree-lined avenues near Five Gardens, Don Bosco, and Ruia College.',
    highlights: [
      'Zero GST payable on OC-received ready-to-move apartments',
      'Lush green avenues around Five Gardens with low vehicular noise',
      'Walking distance to Don Bosco High School, Ruia College, and Matunga CR/WR stations',
      'Immediate inspection of actual apartment sunlight, ventilation, and society maintenance',
    ],
    sections: [
      {
        heading: 'The Five Gardens Advantage for Mumbai Families',
        body: 'Matunga East is uniquely planned with wide tree-lined roads, five manicured neighborhood parks, and premier educational institutions within walking distance. Because plot redevelopment is strictly regulated, quality OC-received 2 BHK flats hold exceptional long-term resale stability.',
      },
      {
        heading: 'Zero-GST Savings & Ready Possession Clarity',
        body: 'Choosing an OC-received flat eliminates construction timeline uncertainty and saves 5% GST compared to under-construction inventory—often saving buyers ₹16 Lakh to ₹22 Lakh upfront on a ₹3.5 Cr home.',
      },
    ],
    faqs: [
      {
        question: 'Why are OC-received flats in Matunga East in such high demand?',
        answer:
          'OC-received flats carry zero GST, allow immediate home loan disbursement and possession, and let families verify the exact building quality before buying.',
      },
      {
        question: 'What is the typical monthly society maintenance in new Matunga East towers?',
        answer:
          'Newer standalone and boutique redevelopment towers in Matunga East generally charge ₹12 to ₹18 per sq.ft per month depending on amenities and automated parking systems.',
      },
    ],
    relatedSlugs: [
      'new-launch-projects-in-dadar-east-2026',
      '2-bhk-flats-for-sale-in-dadar-west',
      '2-bhk-and-3-bhk-flats-in-wadala-east-mumbai',
      'redevelopment-flats-in-shivaji-park-dadar',
    ],
    published: true,
    publishedAt: '2026-11-30',
    source: 'seed',
  },
  {
    slug: 'luxury-apartments-for-sale-in-bandra-west',
    title: 'Luxury Apartments for Sale in Bandra West (Pali Hill & Bandstand)',
    metaTitle: 'Luxury Apartments in Bandra West Mumbai | 3 & 4 BHK Pali Hill',
    metaDescription:
      'Explore boutique 3 & 4 BHK luxury apartments in Bandra West across Pali Hill, Perry Cross Road, and Bandstand. Verified RERA listings and private tours.',
    locality: 'Bandra West',
    microMarket: 'Pali Hill, Carter Road & Bandstand',
    bhkType: '3 BHK & 4 BHK',
    priceRange: '₹8.50 Cr – ₹24.00 Cr',
    carpetAreaRange: '1,280 – 2,650 sq.ft',
    ratePerSqFt: '₹78,000 / sq.ft',
    possessionStatus: 'Ready to Move & Boutique Launches',
    heroImage: '/images/locality-bandra.jpg',
    summary:
      'Low-density luxury residences along Bandra West’s leafiest avenues with private landscaped decks, bespoke architecture, and effortless access to BKC and the Sea Link.',
    highlights: [
      '10 minutes to Bandra-Kurla Complex (BKC) and 15 minutes to Mumbai International Airport',
      'Boutique low-density towers (1 or 2 apartments per floor) ensuring quiet privacy',
      'Walking access to Carter Road promenade, fine dining, and international schools',
      'Curated access to both developer releases and discreet off-market residences',
    ],
    sections: [
      {
        heading: 'Bandra West: Boutique Architecture & Unmatched Lifestyle Liquidity',
        body: 'Unlike dense high-rise clusters, Bandra West’s premier pockets—Pali Hill, Union Park, and Perry Cross Road—prioritize low-density living, mature tree canopies, and walkability. This lifestyle appeal generates Mumbai’s strongest expat and corporate rental market.',
      },
      {
        heading: 'Comparing Pali Hill, Carter Road & Linking Road Pockets',
        body: 'Pali Hill commands top capital values for tranquil hill-slope privacy; Carter Road and Bandstand cater to buyers prioritizing direct Arabian Sea views; while lanes off 16th Road and Turner Road provide spacious 3 BHK family residences close to cafes and schools.',
      },
    ],
    faqs: [
      {
        question: 'What is the price range for a 3 BHK luxury flat in Bandra West?',
        answer:
          'New boutique 3 BHK residences in Bandra West generally start at ₹8.50 Cr (1,250–1,350 sq.ft carpet) and reach ₹14.50 Cr+ in prime Pali Hill and sea-facing towers.',
      },
      {
        question: 'How fast is the commute from Bandra West to BKC and South Mumbai?',
        answer:
          'BKC is 10–15 minutes away via Bandra-Kurla Link Road, and Worli / South Mumbai is 12–20 minutes via the Bandra-Worli Sea Link and Coastal Road.',
      },
    ],
    relatedSlugs: [
      'sea-view-4-bhk-residences-in-worli-mumbai',
      '3-bhk-sea-facing-apartments-in-dadar-west',
      'luxury-3-bhk-flats-in-prabhadevi-mumbai',
      '2-bhk-flats-for-sale-in-dadar-west',
    ],
    published: true,
    publishedAt: '2026-12-01',
    source: 'seed',
  },
  {
    slug: 'redevelopment-flats-in-shivaji-park-dadar',
    title: 'Redevelopment Flats in Shivaji Park, Dadar West',
    metaTitle: 'Redevelopment Flats in Shivaji Park Dadar | New 2, 3 & 4 BHK',
    metaDescription:
      'Buy verified redevelopment flats in Shivaji Park Dadar West. Compare free-sale inventory, RERA approvals, and carpet areas in iconic heritage-facing plots.',
    locality: 'Dadar West',
    microMarket: 'Shivaji Park Precinct',
    bhkType: '2 BHK, 3 BHK & 4 BHK',
    priceRange: '₹4.25 Cr – ₹12.50 Cr',
    carpetAreaRange: '740 – 1,750 sq.ft',
    ratePerSqFt: '₹59,500 / sq.ft',
    possessionStatus: 'Under Construction & Nearing Possession',
    heroImage: '/images/locality-dadar.jpg',
    summary:
      'Free-sale developer inventory in boutique cooperative housing society redevelopments facing or surrounding Shivaji Park Maidan.',
    highlights: [
      'Modern RCC towers with stilt/podium parking replacing 50-year-old walk-up buildings',
      'Free-sale inventory available directly from reputed Dadar redevelopment builders',
      'Clear society development agreements, IOD/CC milestones, and MahaRERA compliance verified',
      'Unrivaled community heritage around Shivaji Park’s 28-acre open ground',
    ],
    sections: [
      {
        heading: 'Inside the Shivaji Park Redevelopment Wave',
        body: 'Because vacant land is non-existent around Shivaji Park, society redevelopment represents the only pathway to own a modern lift-equipped apartment with covered parking in Dadar’s most prestigious precinct. Free-sale floors (typically mid-to-high levels) offer fresh warranties and contemporary layouts.',
      },
      {
        heading: 'Due Diligence Checklist for Buying Redevelopment Inventory',
        body: 'Define Property audits every redevelopment project for registered Development Agreement (DA), full Commencement Certificate (CC) up to the offered floor, escrow bank compliance, and builder balance-sheet strength before recommending any unit.',
      },
    ],
    faqs: [
      {
        question: 'Are redevelopment free-sale flats in Shivaji Park eligible for bank home loans?',
        answer:
          'Yes. All MahaRERA-registered free-sale flats with approved IOD and CC are pre-approved by SBI, HDFC, ICICI, and Kotak Mahindra Bank.',
      },
      {
        question: 'How much premium do Shivaji Park-facing apartments carry?',
        answer:
          'Direct park-facing units typically carry a 12%–18% capital premium over inner-lane Dadar West apartments due to permanent open-view protection.',
      },
    ],
    relatedSlugs: [
      '2-bhk-flats-for-sale-in-dadar-west',
      '3-bhk-sea-facing-apartments-in-dadar-west',
      'new-launch-projects-in-dadar-east-2026',
      'luxury-3-bhk-flats-in-prabhadevi-mumbai',
    ],
    published: true,
    publishedAt: '2026-12-01',
    source: 'seed',
  },
  {
    slug: '3-bhk-flats-near-lower-parel-mumbai',
    title: '3 BHK Luxury Flats Near Lower Parel & Worli Naka, Mumbai',
    metaTitle: '3 BHK Flats in Lower Parel Mumbai | High-Rise Towers & Price List',
    metaDescription:
      'Compare 3 BHK flats in Lower Parel near Peninsula Corporate Park & High Street Phoenix. View RERA carpet areas, amenities, and schedule a guided visit.',
    locality: 'Lower Parel',
    microMarket: 'Senapati Bapat Marg & NM Joshi Marg',
    bhkType: '3 BHK',
    priceRange: '₹5.20 Cr – ₹9.40 Cr',
    carpetAreaRange: '1,050 – 1,520 sq.ft',
    ratePerSqFt: '₹58,000 / sq.ft',
    possessionStatus: 'Ready to Move & 2027 Possession',
    heroImage: '/images/hero-mumbai-skyline.jpg',
    summary:
      'Walk-to-work luxury 3 BHK high-rise residences in Lower Parel featuring multi-acre landscaped podiums, global clubhouses, and direct Metro Line 3 access.',
    highlights: [
      'Walk-to-work convenience for Peninsula Corporate Park, One World Center, and Marathon Futurex',
      'Large gated master-planned podiums with Olympic pools, jogging tracks, and sports courts',
      'Strong corporate lease yields driven by finance, consulting, and media leadership',
      '5 minutes from High Street Phoenix, Palladium Mall, and St. Regis Mumbai',
    ],
    sections: [
      {
        heading: 'Walk-to-Work Luxury in South-Central Mumbai',
        body: 'Lower Parel offers what few other central Mumbai localities can match: large multi-acre gated communities with resort-scale podium amenities right inside Mumbai’s premier commercial district. Families reclaim 90+ minutes daily by eliminating long suburban commutes.',
      },
      {
        heading: 'Price & Yield Comparison Against Worli & Dadar',
        body: 'With 3 BHK residences starting around ₹5.20 Cr, Lower Parel sits at an attractive price corridor between Dadar East and Worli Sea Face while delivering 3.8%–4.5% gross rental yields on furnished corporate leases.',
      },
    ],
    faqs: [
      {
        question: 'Which developers have ready-to-move 3 BHK towers in Lower Parel?',
        answer:
          'Leading Grade-A developers offer OC-received 3 BHK residences along Senapati Bapat Marg and NM Joshi Marg. Request our curated comparison PDF to review exact carpet areas and floor availability.',
      },
      {
        question: 'How close is Lower Parel to the Mumbai Coastal Road?',
        answer:
          'The Worli interchange for the Mumbai Coastal Road is approximately 8–10 minutes from Lower Parel via Dr. Annie Besant Road.',
      },
    ],
    relatedSlugs: [
      'sea-view-4-bhk-residences-in-worli-mumbai',
      'luxury-3-bhk-flats-in-prabhadevi-mumbai',
      '2-bhk-flats-for-sale-in-dadar-west',
      '2-bhk-and-3-bhk-flats-in-wadala-east-mumbai',
    ],
    published: true,
    publishedAt: '2026-12-01',
    source: 'seed',
  },
  {
    slug: '2-bhk-and-3-bhk-flats-in-wadala-east-mumbai',
    title: '2 BHK & 3 BHK Township Flats in Wadala East, Mumbai',
    metaTitle: '2 & 3 BHK Flats in Wadala East Mumbai | Township Prices & RERA',
    metaDescription:
      'Compare 2 BHK and 3 BHK gated township apartments in Wadala East near Eastern Freeway & BKC connector. Verified prices, floor plans, and site visits.',
    locality: 'Wadala East',
    microMarket: 'New Cuffe Parade & Bhakti Park',
    bhkType: '2 BHK & 3 BHK',
    priceRange: '₹2.15 Cr – ₹4.20 Cr',
    carpetAreaRange: '660 – 1,180 sq.ft',
    ratePerSqFt: '₹33,500 / sq.ft',
    possessionStatus: 'Ready to Move & Under Construction',
    heroImage: '/images/hero-mumbai-skyline.jpg',
    summary:
      'Integrated high-rise townships in Wadala East offering expansive landscaped gardens, top international schools inside the campus, and 15-minute access to BKC and Fort.',
    highlights: [
      '15 minutes to BKC via the BKC-Sion elevated connector and 20 minutes to Fort via Eastern Freeway',
      '10 minutes to Sewri interchange for Atal Setu (MTHL) to Navi Mumbai Airport',
      'Multi-acre gated townships with ICSE/IB schools, clubhouses, and elevated parks',
      'Best value-per-square-foot entry into Island City Mumbai living',
    ],
    sections: [
      {
        heading: 'Why Wadala East Is Island City’s Smartest Growth Corridor',
        body: 'Positioned right beside Dadar East and Matunga, Wadala East combines central Mumbai geography with master-planned township scale. Infrastructure upgrades—including the Eastern Freeway, BKC Connector, Atal Setu, and upcoming Metro Line 4—have steadily narrowed the price gap with neighboring Matunga.',
      },
      {
        heading: '2 BHK & 3 BHK Inventory Breakdown',
        body: 'Ready-to-move 2 BHK homes with full clubhouse access begin near ₹2.15 Cr (660–740 sq.ft carpet), while panoramic harbour-view 3 BHK residences span ₹3.25 Cr to ₹4.20 Cr across premier gated towers.',
      },
    ],
    faqs: [
      {
        question: 'Is Wadala East a good investment for 2026–2030?',
        answer:
          'Yes. Proximity to BKC, Lower Parel, and the Atal Setu corridor to Navi Mumbai International Airport positions Wadala East for strong capital and rental growth.',
      },
      {
        question: 'Can I compare ready-to-move and under-construction Wadala towers in one visit?',
        answer:
          'Yes. Our Dadar-based advisors arrange consolidated half-day tours covering top 3–4 gated townships in Wadala East with direct developer pricing.',
      },
    ],
    relatedSlugs: [
      'new-launch-projects-in-dadar-east-2026',
      'ready-to-move-2-bhk-flats-in-matunga-east',
      '3-bhk-flats-near-lower-parel-mumbai',
      '2-bhk-flats-for-sale-in-dadar-west',
    ],
    published: true,
    publishedAt: '2026-12-02',
    source: 'seed',
  },
  ...BATCH_2_SEO_PAGES,
  ...BATCH_3_SEO_PAGES,
  ...BATCH_4_SEO_PAGES,
  ...BATCH_5_SEO_PAGES,
  ...BATCH_6_SEO_PAGES,
  ...BATCH_7_SEO_PAGES,
  ...BATCH_8_SEO_PAGES,
  ...BATCH_9_SEO_PAGES,
];

export function formatBrandMetaTitle(metaTitle: string): string {
  const cleaned = metaTitle
    .replace(/\s*\|\s*Define Property(\s+Mumbai|\s+Dadar)?\s*$/i, '')
    .trim();
  return `${cleaned} | Define Property`;
}

export function formatBrandMetaDescription(metaDescription: string): string {
  const cleaned = metaDescription
    .replace(/\s*\|\s*Define Property(\s+Mumbai|\s+Dadar)?\s*$/i, '')
    .trim();
  return `${cleaned} | Define Property`;
}

export function normalizeSeoPageBrandMeta(page: SeoPropertyPage): SeoPropertyPage {
  return {
    ...page,
    metaTitle: formatBrandMetaTitle(page.metaTitle),
    metaDescription: formatBrandMetaDescription(page.metaDescription),
  };
}

const SEED_SEO_PAGE_BY_SLUG = new Map<string, SeoPropertyPage>();
for (const rawPage of RAW_SEED_SEO_PAGES) {
  const normalized = normalizeSeoPageBrandMeta(rawPage);
  if (!SEED_SEO_PAGE_BY_SLUG.has(normalized.slug)) {
    SEED_SEO_PAGE_BY_SLUG.set(normalized.slug, normalized);
  }
}

export const SEED_SEO_PAGES: SeoPropertyPage[] = Array.from(
  SEED_SEO_PAGE_BY_SLUG.values()
);

function mapFirestoreDocToSeoPage(data: Record<string, unknown>): SeoPropertyPage | null {
  if (typeof data.slug !== 'string' || typeof data.title !== 'string') {
    return null;
  }
  const sectionsRaw = Array.isArray(data.sections) ? data.sections : [];
  const faqsRaw = Array.isArray(data.faqs) ? data.faqs : [];
  const highlightsRaw = Array.isArray(data.highlights) ? data.highlights : [];
  const relatedRaw = Array.isArray(data.relatedSlugs) ? data.relatedSlugs : [];

  return normalizeSeoPageBrandMeta({
    slug: data.slug,
    title: data.title,
    metaTitle: typeof data.metaTitle === 'string' ? data.metaTitle : data.title,
    metaDescription:
      typeof data.metaDescription === 'string'
        ? data.metaDescription
        : 'Verified Mumbai residential listings and market guide.',
    locality: typeof data.locality === 'string' ? data.locality : 'Mumbai',
    microMarket:
      typeof data.microMarket === 'string'
        ? data.microMarket
        : typeof data.locality === 'string'
        ? data.locality
        : 'South-Central Mumbai',
    bhkType: typeof data.bhkType === 'string' ? data.bhkType : '2 & 3 BHK',
    priceRange: typeof data.priceRange === 'string' ? data.priceRange : 'On Request',
    carpetAreaRange:
      typeof data.carpetAreaRange === 'string' ? data.carpetAreaRange : '700 – 1,400 sq.ft',
    ratePerSqFt: typeof data.ratePerSqFt === 'string' ? data.ratePerSqFt : 'Market Rate',
    possessionStatus:
      typeof data.possessionStatus === 'string' ? data.possessionStatus : 'Ready & New Launch',
    heroImage:
      typeof data.heroImage === 'string' && data.heroImage.startsWith('/')
        ? data.heroImage
        : '/images/locality-dadar.jpg',
    summary: typeof data.summary === 'string' ? data.summary : '',
    highlights: highlightsRaw.filter((h): h is string => typeof h === 'string'),
    sections: sectionsRaw
      .filter(
        (s): s is SeoPageSection =>
          Boolean(s && typeof s === 'object' && 'heading' in s && 'body' in s)
      )
      .map((s) => ({ heading: String(s.heading), body: String(s.body) })),
    faqs: faqsRaw
      .filter(
        (f): f is SeoPageFaq =>
          Boolean(f && typeof f === 'object' && 'question' in f && 'answer' in f)
      )
      .map((f) => ({ question: String(f.question), answer: String(f.answer) })),
    relatedSlugs: relatedRaw.filter((r): r is string => typeof r === 'string'),
    published: data.published !== false,
    publishedAt: typeof data.publishedAt === 'string' ? data.publishedAt : '2026-12-02',
    source: 'firestore',
  });
}

interface FirestoreRestValue {
  stringValue?: string;
  booleanValue?: boolean;
  integerValue?: string;
  doubleValue?: number;
  nullValue?: null;
  timestampValue?: string;
  arrayValue?: { values?: FirestoreRestValue[] };
  mapValue?: { fields?: Record<string, FirestoreRestValue> };
}

function decodeFirestoreValue(val: FirestoreRestValue | undefined): unknown {
  if (!val) return undefined;
  if ('stringValue' in val) return val.stringValue;
  if ('booleanValue' in val) return val.booleanValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return val.doubleValue;
  if ('timestampValue' in val) return val.timestampValue;
  if ('nullValue' in val) return null;
  if (val.arrayValue) {
    return (val.arrayValue.values || []).map((item) => decodeFirestoreValue(item));
  }
  if (val.mapValue) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val.mapValue.fields || {})) {
      out[k] = decodeFirestoreValue(v);
    }
    return out;
  }
  return undefined;
}

function decodeFirestoreFields(
  fields?: Record<string, FirestoreRestValue>
): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (!fields) return out;
  for (const [k, v] of Object.entries(fields)) {
    out[k] = decodeFirestoreValue(v);
  }
  return out;
}

function getFirestoreRestBase(): string | null {
  const projectId = firebaseConfig.projectId;
  const dbId = firebaseConfig.firestoreDatabaseId || '(default)';
  if (!projectId) return null;
  return `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    projectId
  )}/databases/${encodeURIComponent(dbId)}/documents`;
}

export async function getAllPublishedSeoPages(): Promise<SeoPropertyPage[]> {
  const bySlug = new Map<string, SeoPropertyPage>();
  for (const page of SEED_SEO_PAGES) {
    bySlug.set(page.slug, page);
  }

  const base = getFirestoreRestBase();
  const apiKey = firebaseConfig.apiKey;
  if (base && apiKey) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    try {
      const res = await fetch(
        `${base}:runQuery?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            structuredQuery: {
              from: [{ collectionId: 'seo_pages' }],
              where: {
                fieldFilter: {
                  field: { fieldPath: 'published' },
                  op: 'EQUAL',
                  value: { booleanValue: true },
                },
              },
            },
          }),
          cache: 'no-store',
          signal: controller.signal,
        }
      );

      if (res.ok) {
        const rows = (await res.json()) as Array<{
          document?: { fields?: Record<string, FirestoreRestValue> };
        }>;
        if (Array.isArray(rows)) {
          for (const row of rows) {
            if (row.document?.fields) {
              const mapped = mapFirestoreDocToSeoPage(
                decodeFirestoreFields(row.document.fields)
              );
              if (mapped && mapped.published) {
                bySlug.set(mapped.slug, mapped);
              }
            }
          }
        }
      }
    } catch {
      // Gracefully serve built-in seed pages if Firestore REST request times out or is unreachable.
    } finally {
      clearTimeout(timer);
    }
  }

  return Array.from(bySlug.values()).sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );
}

export async function getSeoPageBySlug(slug: string): Promise<SeoPropertyPage | null> {
  const cleanSlug = slug.trim().toLowerCase();
  if (!/^[a-z0-9-]+$/.test(cleanSlug)) {
    return null;
  }

  const base = getFirestoreRestBase();
  const apiKey = firebaseConfig.apiKey;
  if (base && apiKey) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    try {
      const res = await fetch(
        `${base}/seo_pages/${encodeURIComponent(cleanSlug)}?key=${encodeURIComponent(
          apiKey
        )}`,
        {
          cache: 'no-store',
          signal: controller.signal,
        }
      );

      if (res.ok) {
        const docJson = (await res.json()) as {
          fields?: Record<string, FirestoreRestValue>;
        };
        if (docJson.fields) {
          const mapped = mapFirestoreDocToSeoPage(
            decodeFirestoreFields(docJson.fields)
          );
          if (mapped && mapped.published) {
            return mapped;
          }
        }
      }
    } catch {
      // Fall back cleanly to built-in seed pages.
    } finally {
      clearTimeout(timer);
    }
  }

  return SEED_SEO_PAGE_BY_SLUG.get(cleanSlug) || null;
}

export function getRelatedPages(
  currentPage: SeoPropertyPage,
  allPages: SeoPropertyPage[],
  limit = 4
): SeoPropertyPage[] {
  const map = new Map(allPages.map((p) => [p.slug, p]));
  const result: SeoPropertyPage[] = [];

  for (const slug of currentPage.relatedSlugs) {
    const found = map.get(slug);
    if (found && found.slug !== currentPage.slug) {
      result.push(found);
    }
  }

  if (result.length < limit) {
    for (const candidate of allPages) {
      if (
        candidate.slug !== currentPage.slug &&
        !result.some((r) => r.slug === candidate.slug)
      ) {
        result.push(candidate);
        if (result.length >= limit) break;
      }
    }
  }

  return result.slice(0, limit);
}
