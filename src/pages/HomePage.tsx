import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck2,
  PackageCheck,
  QrCode,
  Search,
  ShieldCheck,
  Stethoscope,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  BRANDING_CONFIG,
  MEDICINE_CATEGORIES,
  PHARMACY_GALLERY,
} from '../config/branding';
import { COMPLIANCE_CONFIG } from '../config/compliance';
import { CONTACT_CONFIG } from '../config/contact';
import { MEDICINES_DATA } from '../config/medicines';
import { PHARMACIST_CONFIG } from '../config/pharmacist';
import {
  computeStockSummary,
  getAutocompleteSuggestions,
} from '../utils/catalogue';
import ClayCategoryIcon from '../components/ClayCategoryIcon';
import GalleryLightbox from '../components/GalleryLightbox';
import ImageWithFallback from '../components/ImageWithFallback';
import QrStandeeCard from '../components/QrStandeeCard';

gsap.registerPlugin(ScrollTrigger);

const PharmacyScene = lazy(() => import('../components/three/PharmacyScene'));

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Genuine Medicine Sourcing',
    body: 'Direct manufacturer and authorized stockist procurement with strict batch-number and expiry verification before shelving.',
    icon: ShieldCheck,
    glass: true,
  },
  {
    title: 'Professional Pharmacist Support',
    body: 'On-duty registered pharmacist desk for prescription clarity, storage temperature instructions, and refill coordination.',
    icon: Stethoscope,
    glass: false,
  },
  {
    title: 'Transparent Pharmacy Information',
    body: 'Publicly accessible drug licence details, pharmacist registration credentials, and clear Uttar Pradesh FSDA references.',
    icon: FileCheck2,
    glass: true,
  },
  {
    title: 'Updated Medicine Availability',
    body: 'Regularly audited demonstration stock status across 44+ everyday, chronic care, first aid, and diagnostic essentials.',
    icon: PackageCheck,
    glass: false,
  },
  {
    title: 'Convenient QR Access',
    body: 'Countertop QR standee lets walk-in families check generic compositions and pharmacy timings straight from their phone.',
    icon: QrCode,
    glass: true,
  },
  {
    title: 'Customer Assistance',
    body: 'Dedicated enquiry channel for out-of-stock requests and generic information without intrusive data collection.',
    icon: Users,
    glass: false,
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const stockSummary = useMemo(() => computeStockSummary(MEDICINES_DATA), []);
  const suggestions = useMemo(
    () => getAutocompleteSuggestions(MEDICINES_DATA, searchQuery, 6),
    [searchQuery],
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((section) => {
        gsap.fromTo(
          section,
          { y: 24, opacity: 0.92 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 90%',
              once: true,
            },
          },
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/medicines?q=${encodeURIComponent(q)}` : '/medicines');
  };

  return (
    <div ref={pageRef} className="overflow-x-clip">
      {/* SECTION 1: CINEMATIC HERO */}
      <section className="aurora-home relative pt-6 pb-16 lg:pt-10 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-semibold tracking-tight text-teal-800">
                {BRANDING_CONFIG.tagline}
              </p>

              <h1 className="font-display text-[36px] leading-[1.08] font-extrabold tracking-tight text-slate-950 sm:text-[52px] lg:text-[66px]">
                Better Healthcare Begins With Trusted Medicines.
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-600">
                Discover medicine availability, pharmacy information and
                professional pharmacist support — all in one place.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/medicines"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-emerald-900 px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-lg shadow-emerald-950/15 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-800 whitespace-nowrap"
                >
                  Explore Medicines
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/compliance"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl border border-slate-300 bg-white/90 px-6 py-3 text-sm sm:text-base font-semibold text-slate-800 transition duration-200 hover:border-teal-400 hover:bg-white whitespace-nowrap"
                >
                  Pharmacy Information
                </Link>
              </div>

              <p className="text-xs text-slate-500">
                {BRANDING_CONFIG.cityRegion} · Fictional Demonstration Showcase
              </p>
            </div>

            {/* Right Interactive 3D Composition */}
            <div className="lg:col-span-6">
              <div className="relative h-[380px] sm:h-[480px] lg:h-[540px] w-full rounded-[2rem] border border-white/80 bg-gradient-to-br from-emerald-100/50 via-white/40 to-sky-100/45 shadow-xl shadow-teal-950/10">
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center text-sm text-teal-800">
                      Loading 3D Pharmacy Showcase...
                    </div>
                  }
                >
                  <PharmacyScene
                    variant="home"
                    className="h-full w-full rounded-[2rem]"
                    showControls
                  />
                </Suspense>
              </div>
            </div>
          </div>

          {/* SECTION 2: PHARMACY INFORMATION BAR (5 Floating Glass Cards) */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="liquid-glass rounded-2xl p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-800">
                <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Drug Licence Details</span>
              </div>
              <p className="mt-2 font-mono text-xs font-semibold text-slate-900">
                UP-LKO-DEMO-20/21
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Form 20 &amp; 21 · Sample Demo
              </p>
            </div>

            <div className="liquid-glass rounded-2xl p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-800">
                <UserCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Registered Pharmacist</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                {PHARMACIST_CONFIG.fullName}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                M.Pharm · Sample Profile
              </p>
            </div>

            <div className="liquid-glass rounded-2xl p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-800">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Medicine Availability</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-900 tabular-nums">
                {stockSummary.inStock} / {stockSummary.total} In Stock
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Illustrative Demo Stock
              </p>
            </div>

            <div className="liquid-glass rounded-2xl p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-800">
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Opening Hours</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-900 tabular-nums">
                8:00 AM – 10:00 PM
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Mon – Sat · Sun 9 AM – 8 PM
              </p>
            </div>

            <div className="liquid-glass rounded-2xl p-4 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-800">
                <PackageCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Last Stock Update</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-900 tabular-nums">
                10 Dec 2026
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                09:15 AM IST · Demo Audit
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SMART MEDICINE SEARCH */}
      <section className="gsap-reveal py-14 sm:py-18 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="dew-surface rounded-[2rem] p-6 sm:p-10">
            <div className="text-center">
              <p className="text-sm font-semibold text-teal-700">
                Smart Medicine Search
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Search by Brand or Generic Name
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Instantly check demonstration availability across tablets,
                capsules, insulin pens, first aid, and healthcare devices.
              </p>
            </div>

            <form onSubmit={handleSearchSubmit} className="relative mt-7">
              <label htmlFor="home-smart-search" className="sr-only">
                Search medicines by brand or generic name
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="home-smart-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setShowSuggestions(true);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
                    placeholder="Try 'Dolo-650', 'Metformin', 'Telmisartan', or 'Vitamin D3'..."
                    className="min-h-[54px] w-full rounded-2xl border border-slate-300 bg-white pl-12 pr-4 text-base text-slate-900 shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-200"
                  />

                  {showSuggestions && suggestions.length > 0 && (
                    <ul
                      role="listbox"
                      aria-label="Medicine search suggestions"
                      className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
                    >
                      {suggestions.map((med) => (
                        <li key={med.id}>
                          <button
                            type="button"
                            onMouseDown={() => navigate(`/medicines/${med.id}`)}
                            className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition hover:bg-emerald-50"
                          >
                            <div>
                              <p className="text-sm font-semibold text-slate-900">
                                {med.name}{' '}
                                <span className="font-normal text-slate-500">
                                  ({med.strength})
                                </span>
                              </p>
                              <p className="text-xs text-slate-500">
                                {med.genericName} · {med.manufacturer}
                              </p>
                            </div>
                            <span className="text-xs font-medium text-teal-800 whitespace-nowrap">
                              {med.availability}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl bg-emerald-900 px-7 text-base font-semibold text-white shadow-sm transition hover:bg-emerald-800 whitespace-nowrap"
                >
                  Search Catalogue
                </button>
              </div>
            </form>

            {/* Popular Category Shortcuts */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-medium text-slate-500 mr-1">
                Popular categories:
              </span>
              {MEDICINE_CATEGORIES.slice(0, 5).map((cat) => (
                <Link
                  key={cat.id}
                  to={`/medicines?category=${encodeURIComponent(cat.id)}`}
                  className="rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-teal-400 hover:bg-teal-50 hover:text-emerald-950 whitespace-nowrap"
                >
                  {cat.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: MEDICINE CATEGORIES (8-Card Animated Bento Grid) */}
      <section className="gsap-reveal py-16 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-teal-700">
                Curated Catalogue
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Explore Medicine Categories
              </h2>
            </div>
            <Link
              to="/medicines"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-900 hover:text-teal-700 whitespace-nowrap"
            >
              View all {stockSummary.total} sample items
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MEDICINE_CATEGORIES.map((cat, idx) => (
              <Link
                key={cat.id}
                to={`/medicines?category=${encodeURIComponent(cat.id)}`}
                className={`clay-card group flex flex-col justify-between rounded-3xl border border-white bg-gradient-to-br ${cat.tint} p-6 transition duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-teal-700 ${
                  idx === 0 || idx === 6 ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <ClayCategoryIcon category={cat.id} />
                  <ArrowRight
                    className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-emerald-900"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-5">
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {cat.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{cat.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY CHOOSE OUR PHARMACY (6 Alternating Glass & Solid Cards) */}
      <section className="gsap-reveal py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-teal-700">
              Clinical Trust Standards
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Why Families Trust Aarogya Medical &amp; Pharmacy
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`rounded-3xl p-6 sm:p-7 transition duration-200 hover:-translate-y-0.5 ${
                    item.glass
                      ? 'dew-surface'
                      : 'border border-slate-200 bg-white shadow-sm'
                  }`}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-900 text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: FEATURED PHARMACIST */}
      <section className="gsap-reveal py-16 bg-gradient-to-b from-emerald-50/60 to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="liquid-glass overflow-hidden rounded-[2rem] p-6 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="overflow-hidden rounded-3xl border border-white shadow-md">
                  <ImageWithFallback
                    src={PHARMACIST_CONFIG.photo}
                    alt={`${PHARMACIST_CONFIG.fullName} — Chief Registered Pharmacist (Demo)`}
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="lg:col-span-8 space-y-5">
                <div>
                  <p className="text-sm font-semibold text-teal-800">
                    Registered Pharmacist Supervision · {PHARMACIST_CONFIG.demoLabel}
                  </p>
                  <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900">
                    {PHARMACIST_CONFIG.fullName}
                  </h2>
                  <p className="mt-1 text-base font-medium text-slate-700">
                    {PHARMACIST_CONFIG.qualification}
                  </p>
                </div>

                <p className="max-w-2xl text-base leading-relaxed text-slate-600">
                  {PHARMACIST_CONFIG.bio}
                </p>

                <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-y border-slate-200/80 py-4 text-sm">
                  <div>
                    <dt className="text-xs text-slate-500">Sample Registration Number</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-slate-900">
                      {PHARMACIST_CONFIG.registrationNumber}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Pharmacist Desk Hours</dt>
                    <dd className="mt-0.5 font-medium text-slate-900">
                      {PHARMACIST_CONFIG.availabilityHours}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/about#pharmacist-profile"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 whitespace-nowrap"
                  >
                    View Full Profile
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/compliance"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 whitespace-nowrap"
                  >
                    Inspect Public Disclosures
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: QR CODE EXPERIENCE */}
      <section className="gsap-reveal py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <QrStandeeCard />
        </div>
      </section>

      {/* SECTION 8: PHARMACY GALLERY */}
      <section className="gsap-reveal py-16 bg-slate-50/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-teal-700">
                Inside the Store
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Modern Pharmacy Spaces
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              Select any frame to expand full-screen preview
            </p>
          </div>
          <GalleryLightbox items={PHARMACY_GALLERY} layout="horizontal" />
        </div>
      </section>

      {/* SECTION 9: FINAL CTA */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-teal-200">
            Updated {COMPLIANCE_CONFIG.lastStockUpdate}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            Find the Medicines You Need.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-emerald-100/90">
            Browse our 44-item demonstration catalogue by generic salt,
            manufacturer, or dosage form — or send a quick enquiry to our
            pharmacy desk.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/medicines"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-white px-7 py-3 text-base font-semibold text-emerald-950 shadow-lg transition hover:bg-emerald-50 whitespace-nowrap"
            >
              Check Availability
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl border border-white/35 bg-white/10 px-7 py-3 text-base font-semibold text-white transition hover:bg-white/20 whitespace-nowrap"
            >
              Contact Pharmacy
            </Link>
          </div>
          <p className="mt-6 text-xs text-emerald-200/80">
            {CONTACT_CONFIG.openingHoursSummary}
          </p>
        </div>
      </section>
    </div>
  );
}
