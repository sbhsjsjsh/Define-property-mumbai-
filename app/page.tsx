import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin, ShieldCheck, Building2 } from 'lucide-react';
import { getAllPublishedSeoPages, MUMBAI_LOCALITIES } from '@/lib/seo-pages';
import { getAllBlogPosts } from '@/lib/blog-posts';
import { SITE_CONFIG } from '@/lib/site-config';
import SafeImage from '@/components/SafeImage';
import LeadInquiryForm from '@/components/LeadInquiryForm';

export const dynamic = 'force-dynamic';

const MARKET_METRICS = [
  { value: '140+', label: 'MahaRERA Towers Audited Across Mumbai' },
  { value: '₹2.15–32 Cr', label: 'Verified Residential Inventory Range' },
  { value: '0%', label: 'Buyer Brokerage on Primary Developer Units' },
  { value: '2 Hours', label: 'All-Inclusive Cost Sheet Turnaround' },
];

const ADVISORY_STEPS = [
  {
    number: '01.',
    title: 'Shortlist & RERA Verification',
    description:
      'We narrow 40+ active towers in your preferred Mumbai pocket down to 3–4 MahaRERA-verified residences matching your exact carpet area, sunlight, and possession timeline.',
  },
  {
    number: '02.',
    title: 'All-Inclusive Price & Floor-Plan Audit',
    description:
      'Before any site visit, you receive builder-direct price sheets with exact floor-rise, parking, stamp duty, GST (or zero-GST OC savings), and society maintenance figures.',
  },
  {
    number: '03.',
    title: 'Private Consolidated Tours & Closure',
    description:
      'One senior advisor coordinates back-to-back developer viewings, direct negotiation, bank loan coordination, and agreement registration without broker spam.',
  },
];

const BUYER_OUTCOMES = [
  {
    quote:
      'We wanted an OC-received 2 BHK near Shivaji Park without dealing with five different brokers. Define Property mapped four redevelopment towers side by side and helped us close ₹19 Lakh below initial asking.',
    name: 'Siddharth & Meera Kulkarni',
    detail: 'Purchased 2 BHK · Dadar West · Closed in 3 weeks',
  },
  {
    quote:
      'Buying a sea-facing 3 BHK in Prabhadevi from Dubai felt daunting. Their video walkthroughs, RERA CC verification, and direct developer coordination made registration seamless.',
    name: 'Dr. Ashwin Nair',
    detail: 'Purchased 3 BHK Sea-View · Prabhadevi · NRI Buyer',
  },
];

export default async function HomePage() {
  const allSeoPages = await getAllPublishedSeoPages();
  const featuredGuides = allSeoPages.slice(0, 10);
  const allBlogPosts = getAllBlogPosts();
  const featuredBlogs = [
    allBlogPosts[0],
    allBlogPosts[50],
    allBlogPosts[100],
    allBlogPosts[200],
    allBlogPosts[250],
    allBlogPosts[450],
  ].filter(Boolean);

  return (
    <div className="bg-[#FAFAFA]">
      {/* Section 1: Editorial 2-Column Hero */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8 py-2">
            <div className="space-y-5">
              <p className="text-xs font-medium text-zinc-500 tracking-normal">
                Dadar West · Prabhadevi · Worli · Bandra · MahaRERA {SITE_CONFIG.reraNumber}
              </p>

              <h1
                className="font-display font-bold tracking-tight text-zinc-950 leading-[1.1]"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.4rem)',
                  textWrap: 'balance',
                }}
              >
                Verified Residential Properties Across Dadar &amp; South-Central Mumbai
              </h1>

              <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-[58ch]">
                Compare direct-developer 2 BHK, 3 BHK, and sea-facing 4 BHK
                residences with transparent RERA carpet areas, OC verification,
                and all-inclusive cost sheets before you step out for a site visit.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#lead-inquiry"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] text-sm font-medium text-white bg-blue-900 hover:bg-blue-950 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Request Verified Price Sheet</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/properties"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 min-h-[44px] text-sm font-medium text-zinc-800 hover:text-blue-900 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore {allSeoPages.length} Mumbai Guides</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="pt-4 border-t border-zinc-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-600">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-900 shrink-0" />
                  100% MahaRERA Verified Titles
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-blue-900 shrink-0" />
                  Dadar West Advisory Office
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[400px] lg:min-h-[460px] rounded-xl overflow-hidden border border-zinc-200 bg-zinc-900">
            <SafeImage
              src="/images/hero-mumbai-skyline.jpg"
              alt="Luxury residential towers overlooking the Arabian Sea and Bandra-Worli Sea Link in Mumbai"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
              <p className="text-xs font-mono tabular-nums text-zinc-200">
                South-Central &amp; Coastal Mumbai
              </p>
              <p className="text-sm sm:text-base font-medium text-white mt-0.5">
                Sea-view redevelopment towers from Shivaji Park to Worli Sea Face
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Benchmark Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200 border border-zinc-200 rounded-xl overflow-hidden">
          {MARKET_METRICS.map((item) => (
            <div key={item.label} className="bg-white p-5 sm:p-6 space-y-1">
              <p className="font-mono tabular-nums text-xl sm:text-2xl font-semibold text-zinc-950">
                {item.value}
              </p>
              <p className="text-xs sm:text-sm text-zinc-600 leading-snug">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Asymmetric Bento Grid of Prime Mumbai Micro-Markets */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-zinc-200">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950"
              style={{ textWrap: 'balance' }}
            >
              Prime Mumbai Residential Micro-Markets
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 max-w-2xl">
              Explore live 2026 per-sq.ft capital benchmarks and verified active
              projects across our core Island City and Bandra pockets.
            </p>
          </div>
          <Link
            href="/localities"
            className="text-sm font-medium text-blue-900 hover:text-blue-950 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>View All Localities</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Marquee Card 1: Dadar West */}
          <Link
            href="/properties/2-bhk-flats-for-sale-in-dadar-west"
            className="group lg:col-span-7 relative min-h-[320px] rounded-xl overflow-hidden border border-zinc-200 bg-zinc-900 flex flex-col justify-end"
          >
            <SafeImage
              src="/images/locality-dadar.jpg"
              alt="Modern luxury residential apartment building in Dadar West Mumbai"
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
            <div className="relative p-6 text-white space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-zinc-200">
                <span>Dadar West</span>
                <span aria-hidden="true">·</span>
                <span>₹52,000 – ₹68,000 / sq.ft</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                Shivaji Park &amp; Gokhale Road Residences
              </h3>
              <p className="text-sm text-zinc-200 max-w-xl">
                Boutique 2 BHK &amp; sea-facing 3 BHK redevelopment towers with
                Metro Line 3 and Western/Central rail access.
              </p>
            </div>
          </Link>

          {/* Marquee Card 2: Worli */}
          <Link
            href="/properties/sea-view-4-bhk-residences-in-worli-mumbai"
            className="group lg:col-span-5 relative min-h-[320px] rounded-xl overflow-hidden border border-zinc-200 bg-zinc-900 flex flex-col justify-end"
          >
            <SafeImage
              src="/images/locality-worli.jpg"
              alt="Sea-facing luxury apartment living room in Worli Mumbai overlooking the Arabian Sea"
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
            <div className="relative p-6 text-white space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-zinc-200">
                <span>Worli Sea Face</span>
                <span aria-hidden="true">·</span>
                <span>₹72,000 – ₹1,15,000 / sq.ft</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                Arabian Sea Luxury Sky Towers
              </h3>
              <p className="text-sm text-zinc-200">
                Trophy 3 &amp; 4 BHK residences directly connected to the Mumbai
                Coastal Road and Bandra-Worli Sea Link.
              </p>
            </div>
          </Link>

          {/* Card 3: Bandra West */}
          <Link
            href="/properties/luxury-apartments-for-sale-in-bandra-west"
            className="group lg:col-span-5 relative min-h-[280px] rounded-xl overflow-hidden border border-zinc-200 bg-zinc-900 flex flex-col justify-end"
          >
            <SafeImage
              src="/images/locality-bandra.jpg"
              alt="Boutique modern residential apartment facade in Bandra West Mumbai"
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
            <div className="relative p-6 text-white space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-zinc-200">
                <span>Bandra West</span>
                <span aria-hidden="true">·</span>
                <span>₹68,000 – ₹1,05,000 / sq.ft</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-white">
                Pali Hill &amp; Carter Road Boutique Living
              </h3>
              <p className="text-sm text-zinc-200">
                Low-density 3 &amp; 4 BHK apartments minutes from BKC and Carter Road.
              </p>
            </div>
          </Link>

          {/* Card 4: Structured Micro-Market Rate Table */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-6 flex flex-col justify-between">
            <div className="space-y-1 mb-4">
              <h3 className="font-display text-lg font-semibold text-zinc-950">
                2026 South-Central Mumbai Capital Rate Index
              </h3>
              <p className="text-sm text-zinc-600">
                Indicative RERA carpet per-sq.ft bands across active redevelopment and new launch towers.
              </p>
            </div>
            <div className="divide-y divide-zinc-200">
              {MUMBAI_LOCALITIES.slice(3, 8).map((loc) => (
                <div
                  key={loc.slug}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                >
                  <div>
                    <Link
                      href={`/localities#${loc.slug}`}
                      className="text-sm font-medium text-zinc-950 hover:text-blue-900 transition-colors"
                    >
                      {loc.name}
                    </Link>
                    <p className="text-xs text-zinc-500 line-clamp-1">{loc.summary}</p>
                  </div>
                  <span className="text-xs font-mono tabular-nums text-zinc-800 whitespace-nowrap shrink-0">
                    {loc.avgRate}
                  </span>
                </div>
              ))}
            </div>
            <div className="pt-3 mt-2 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-500">
              <span>Showing 5 of {MUMBAI_LOCALITIES.length} tracked Mumbai micro-markets</span>
              <Link
                href="/localities"
                className="font-medium text-blue-900 hover:text-blue-950 inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>All {MUMBAI_LOCALITIES.length} Rates</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: High-Intent SEO Property Guides (Optimized Internal Linking Hub) */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-zinc-200">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950"
              style={{ textWrap: 'balance' }}
            >
              Mumbai Property Shortlists &amp; Locality Guides
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 max-w-2xl">
              Detailed RERA carpet comparisons, possession timelines, and locality
              connectivity briefs updated continuously for Mumbai homebuyers.
            </p>
          </div>
          <Link
            href="/properties"
            className="text-sm font-medium text-blue-900 hover:text-blue-950 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>Browse All {allSeoPages.length} Guides</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredGuides.map((page) => (
            <article
              key={page.slug}
              className="bg-white border border-zinc-200 rounded-xl p-6 hover:border-zinc-400 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500">
                  <span className="font-medium text-zinc-800">{page.locality}</span>
                  <span aria-hidden="true">·</span>
                  <span>{page.bhkType}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{page.carpetAreaRange}</span>
                </div>

                <h3 className="font-display text-lg font-semibold text-zinc-950 leading-snug">
                  <Link
                    href={`/properties/${page.slug}`}
                    className="hover:text-blue-900 transition-colors"
                  >
                    {page.title}
                  </Link>
                </h3>

                <p className="text-sm text-zinc-600 leading-relaxed line-clamp-2">
                  {page.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-zinc-100 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-zinc-500">Indicative Price</p>
                  <p className="text-sm font-mono tabular-nums font-medium text-zinc-950">
                    {page.priceRange}
                  </p>
                </div>
                <Link
                  href={`/properties/${page.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-medium text-blue-900 hover:text-blue-950 whitespace-nowrap shrink-0"
                >
                  <span>View Guide</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 3B: Mumbai Buyer Research Blog Hub */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-zinc-200">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950"
              style={{ textWrap: 'balance' }}
            >
              Mumbai Homebuyer Research &amp; Legal Blog
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 max-w-2xl">
              Practical MahaRERA checklists, redevelopment guides, hidden cost breakdowns,
              and hyper-local commute realities across {allBlogPosts.length} editorial articles.
            </p>
          </div>
          <Link
            href="/blog"
            className="text-sm font-medium text-blue-900 hover:text-blue-950 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>Explore All {allBlogPosts.length} Blogs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredBlogs.map((post) => (
            <article
              key={post.slug}
              className="bg-white border border-zinc-200 rounded-xl p-6 hover:border-zinc-400 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <p className="text-xs text-zinc-500">
                  <span className="font-medium text-blue-900">{post.category}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{post.locality}</span>
                </p>
                <h3 className="font-display text-base sm:text-lg font-semibold text-zinc-950 leading-snug">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-blue-900 transition-colors"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed line-clamp-2">
                  {post.excerpt}
                </p>
              </div>
              <div className="pt-3 border-t border-zinc-100 flex items-center justify-between text-xs">
                <span className="font-mono tabular-nums text-zinc-500">{post.readTime}</span>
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
      </section>

      {/* Section 4: Advisory Process + Adjacent Proof */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-zinc-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950"
              style={{ textWrap: 'balance' }}
            >
              How Our Dadar Advisory Desk Works
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              We replace fragmented broker portals and duplicate cold calls with
              one accountable MahaRERA advisor covering every builder in South and
              Central Mumbai.
            </p>
            <div className="pt-2 space-y-5">
              {BUYER_OUTCOMES.map((item) => (
                <blockquote
                  key={item.name}
                  className="bg-white border border-zinc-200 rounded-xl p-5 space-y-3"
                >
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="text-xs text-zinc-500">
                    <span className="font-semibold text-zinc-900">{item.name}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span>{item.detail}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-zinc-200 bg-white border border-zinc-200 rounded-xl px-6 sm:px-8">
            {ADVISORY_STEPS.map((step) => (
              <div key={step.number} className="py-6 sm:py-7 space-y-2">
                <h3 className="font-display text-lg font-semibold text-zinc-950">
                  <span className="font-mono tabular-nums text-blue-900 mr-2">
                    {step.number}
                  </span>
                  {step.title}
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed max-w-[60ch]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Primary Lead Capture Conversion Block */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-12 pb-6 border-t border-zinc-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950"
              style={{ textWrap: 'balance' }}
            >
              Get Direct Builder Availability &amp; Floor Plans
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Tell us your target locality, BHK configuration, and budget. Our
              advisory team sends an unbiased shortlist with RERA registration
              IDs, actual carpet plans, and private tour slots.
            </p>
            <div className="pt-3 space-y-2 text-sm text-zinc-700">
              <p className="flex items-start gap-2.5">
                <Building2 className="w-4 h-4 text-blue-900 shrink-0 mt-1" />
                <span>{SITE_CONFIG.officeAddress}</span>
              </p>
              <p className="text-xs font-mono tabular-nums text-zinc-500 pl-6">
                Direct Advisory Line: {SITE_CONFIG.phoneDisplay}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <LeadInquiryForm sourceSlug="/" />
          </div>
        </div>
      </section>
    </div>
  );
}
