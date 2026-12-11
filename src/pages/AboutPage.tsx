import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Boxes,
  CheckCircle2,
  Clock,
  Eye,
  HeartHandshake,
  Languages,
  Mail,
  Phone,
  ShieldCheck,
  Smartphone,
  ThermometerSnowflake,
  UserCheck,
} from 'lucide-react';
import { BRANDING_CONFIG, PHARMACY_GALLERY } from '../config/branding';
import { PHARMACIST_CONFIG } from '../config/pharmacist';
import GalleryLightbox from '../components/GalleryLightbox';
import ImageWithFallback from '../components/ImageWithFallback';
import PharmacyMediaStudio from '../components/PharmacyMediaStudio';

const PharmacyScene = lazy(() => import('../components/three/PharmacyScene'));

const FACILITIES = [
  {
    title: 'Organized Medicine Storage',
    description:
      'Alphabetical and therapeutic-class shelving with clear batch visibility and FIFO expiry rotation.',
    icon: Boxes,
    tint: 'from-indigo-50 to-white',
  },
  {
    title: 'Temperature-Controlled Storage',
    description:
      'Dedicated 2°C–8°C digital cold-chain cabinets with continuous log checks for insulin and biologics.',
    icon: ThermometerSnowflake,
    tint: 'from-sky-50 to-white',
  },
  {
    title: 'Medicine Inventory Management',
    description:
      'Weekly catalogue reconciliation tracking In Stock, Limited Stock, and Out of Stock items accurately.',
    icon: CheckCircle2,
    tint: 'from-emerald-50 to-white',
  },
  {
    title: 'Pharmacist Assistance',
    description:
      'Private front-desk pharmacist consultation for label clarity, storage instructions, and prescription checks.',
    icon: UserCheck,
    tint: 'from-violet-50 to-white',
  },
  {
    title: 'Digital Medicine Catalogue',
    description:
      'Instant brand and generic composition lookup accessible before visiting the medical store.',
    icon: BookOpen,
    tint: 'from-teal-50 to-white',
  },
  {
    title: 'Customer Information Access',
    description:
      'Open counter QR standee linking visitors to public pharmacy disclosures, timings, and contact support.',
    icon: Smartphone,
    tint: 'from-indigo-50 to-sky-50/50',
  },
];

const CORE_VALUES = [
  {
    title: 'Trust',
    summary:
      'Every medicine pack is sourced exclusively through verified manufacturer and authorized distributor channels with zero compromise on batch authenticity.',
    span: 'md:col-span-2',
    surface: 'bg-indigo-950 text-white',
  },
  {
    title: 'Transparency',
    summary:
      'Public drug licence details, pharmacist credentials, and stock update timestamps remain openly visible to every family.',
    span: '',
    surface: 'bg-white border border-indigo-100 text-slate-900',
  },
  {
    title: 'Professionalism',
    summary:
      'Courteous, well-trained pharmacy staff guided by a qualified registered pharmacist at every dispensing step.',
    span: '',
    surface: 'bg-white border border-indigo-100 text-slate-900',
  },
  {
    title: 'Accessibility',
    summary:
      'Clear bilingual support in Hindi and English, step-free storefront design, and effortless smartphone QR lookup.',
    span: '',
    surface: 'bg-indigo-50/70 border border-indigo-100 text-slate-900',
  },
  {
    title: 'Responsibility',
    summary:
      'Respecting clinical boundaries — we verify valid prescriptions for Schedule H medicines and never offer informal medical diagnosis.',
    span: 'md:col-span-2',
    surface: 'bg-gradient-to-br from-indigo-50 via-white to-teal-50 border border-indigo-100 text-slate-900',
  },
];

export default function AboutPage() {
  return (
    <div className="overflow-x-clip">
      {/* SECTION 1: SPLIT-SCREEN ABOUT HERO */}
      <section className="aurora-about pt-6 pb-16 lg:pt-10 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-sm font-semibold text-indigo-700">
                About {BRANDING_CONFIG.pharmacyName}
              </p>
              <h1 className="font-display text-[36px] sm:text-[50px] lg:text-[58px] font-extrabold tracking-tight text-slate-950 leading-[1.08]">
                Committed to Your Health and Wellbeing.
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-slate-600">
                Built as a benchmark for transparent community and hospital
                pharmacies in Uttar Pradesh, we combine genuine pharmaceutical
                care, qualified pharmacist oversight, and open digital access to
                medicine information.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#pharmacist-profile"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 whitespace-nowrap"
                >
                  Meet Our Pharmacist
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/compliance"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl border border-indigo-200 bg-white px-6 py-2.5 text-sm font-semibold text-indigo-950 transition hover:bg-indigo-50 whitespace-nowrap"
                >
                  Public Disclosures
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative h-full min-h-[340px] sm:min-h-[420px] overflow-hidden rounded-[2rem] border border-white shadow-xl">
                <ImageWithFallback
                  src={BRANDING_CONFIG.images.interiorHero}
                  alt="Modern interior of Aarogya Medical & Pharmacy"
                  loading="eager"
                  className="h-full w-full object-cover"
                />
                {/* Floating 3D medical cross & healthcare emblem inset */}
                <div className="absolute bottom-4 right-4 h-40 w-40 sm:h-48 sm:w-48 rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-white/95 via-indigo-50/95 to-teal-50/90 overflow-hidden shadow-xl">
                  <Suspense fallback={null}>
                    <PharmacyScene variant="about" className="h-full w-full" />
                  </Suspense>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: OUR STORY (Editorial) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-sm font-semibold text-indigo-700">Our Story</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                A Pharmacy Designed Around Clarity, Dignity, and Clinical Care
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Patients and caregivers often visit multiple medical stores
                searching for a single prescribed salt or wondering whether
                their cold-chain medicine was stored safely. Aarogya Medical
                &amp; Pharmacy demonstrates how modern Indian pharmacies can
                eliminate uncertainty through open availability catalogues,
                visible pharmacist supervision, and organized clinical storage.
              </p>
              <div className="overflow-hidden rounded-3xl border border-slate-200">
                <ImageWithFallback
                  src={BRANDING_CONFIG.images.consultationCounter}
                  alt="Pharmacist consultation counter at Aarogya Pharmacy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
              <article className="dew-surface rounded-3xl p-6 sm:p-7">
                <p className="font-mono text-xs font-semibold text-indigo-700">01</p>
                <h3 className="mt-2 font-display text-xl font-bold text-slate-900">
                  Our Mission
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Make reliable medicine availability, transparent pricing
                  clarity, and qualified pharmacist guidance effortlessly
                  accessible to every household in our neighbourhood.
                </p>
              </article>

              <article className="dew-surface rounded-3xl p-6 sm:p-7">
                <p className="font-mono text-xs font-semibold text-indigo-700">02</p>
                <h3 className="mt-2 font-display text-xl font-bold text-slate-900">
                  Our Vision
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Set a new standard for community and hospital pharmacies
                  across Uttar Pradesh where digital transparency complements
                  warm, face-to-face healthcare support.
                </p>
              </article>

              <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm">
                <p className="font-mono text-xs font-semibold text-indigo-700">03</p>
                <h3 className="mt-2 font-display text-xl font-bold text-slate-900">
                  Customer Service Philosophy
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Listen carefully, verify prescriptions patiently, explain
                  storage and generic salt names in clear Hindi or English, and
                  never rush families at the dispensing desk.
                </p>
              </article>

              <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm">
                <p className="font-mono text-xs font-semibold text-indigo-700">04</p>
                <h3 className="mt-2 font-display text-xl font-bold text-slate-900">
                  Commitment to Medicine Quality
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Every shipment undergoes batch inspection, cold-chain
                  temperature logging, and regular shelf-life audits so only
                  verified, properly stored stock reaches patients.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: DEDICATED PHARMACIST PROFILE */}
      <section
        id="pharmacist-profile"
        className="py-16 sm:py-20 bg-gradient-to-b from-indigo-50/70 via-white to-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="liquid-glass rounded-[2rem] border border-indigo-200/70 p-6 sm:p-10 shadow-xl shadow-indigo-950/5">
            <div className="grid gap-10 lg:grid-cols-12 items-start">
              <div className="lg:col-span-4 space-y-4">
                <div className="overflow-hidden rounded-3xl border border-white shadow-lg">
                  <ImageWithFallback
                    src={PHARMACIST_CONFIG.photo}
                    alt={`${PHARMACIST_CONFIG.fullName} — Registered Pharmacist`}
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
                <p className="rounded-2xl border border-indigo-200 bg-indigo-50/80 px-4 py-2.5 text-center text-xs font-semibold text-indigo-900">
                  {PHARMACIST_CONFIG.demoLabel}
                </p>
              </div>

              <div className="lg:col-span-8 space-y-6">
                <div>
                  <p className="text-sm font-semibold text-indigo-700">
                    Chief Pharmacist Supervision
                  </p>
                  <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-950">
                    {PHARMACIST_CONFIG.fullName}
                  </h2>
                  <p className="mt-1 text-base font-medium text-slate-700">
                    {PHARMACIST_CONFIG.qualification}
                  </p>
                </div>

                <p className="text-base leading-relaxed text-slate-600">
                  {PHARMACIST_CONFIG.bio}
                </p>

                <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 rounded-2xl border border-slate-200 bg-white p-5 text-sm">
                  <div>
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Award className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                      Sample Registration Number
                    </dt>
                    <dd className="mt-1 font-mono font-semibold text-slate-900">
                      {PHARMACIST_CONFIG.registrationNumber}
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <ShieldCheck className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                      Illustrative Experience
                    </dt>
                    <dd className="mt-1 font-semibold text-slate-900">
                      {PHARMACIST_CONFIG.experienceYears}
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Clock className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                      Working Hours
                    </dt>
                    <dd className="mt-1 font-medium text-slate-900">
                      {PHARMACIST_CONFIG.availabilityHours}
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Languages className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                      Languages Spoken
                    </dt>
                    <dd className="mt-1 font-medium text-slate-900">
                      {PHARMACIST_CONFIG.languages.join(' · ')}
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Phone className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                      Desk Telephone (Demo)
                    </dt>
                    <dd className="mt-1 font-medium text-slate-900 tabular-nums">
                      {PHARMACIST_CONFIG.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Mail className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                      Pharmacist Email (Demo)
                    </dt>
                    <dd className="mt-1 font-medium text-slate-900">
                      {PHARMACIST_CONFIG.email}
                    </dd>
                  </div>
                </dl>

                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Areas of Pharmacy Responsibility
                  </h3>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 text-sm text-slate-700">
                    {PHARMACIST_CONFIG.focusAreas.map((area) => (
                      <li key={area} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600"
                          aria-hidden="true"
                        />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: PHARMACY FACILITIES (6 Claymorphism Cards) */}
      <section className="py-16 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-indigo-700">
              Clinical Infrastructure
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Pharmacy Facilities Built for Safety
            </h2>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className={`clay-card rounded-3xl border border-white bg-gradient-to-br ${item.tint} p-6 transition duration-200 hover:-translate-y-1`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-sm">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: PHARMACY GALLERY (Masonry + Lightbox) */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-indigo-700">
                Visual Walkthrough
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900">
                Pharmacy Gallery
              </h2>
            </div>
            <p className="inline-flex items-center gap-1.5 text-sm text-slate-500">
              <Eye className="h-4 w-4" aria-hidden="true" />
              Click any photo to open lightbox
            </p>
          </div>

          <GalleryLightbox items={PHARMACY_GALLERY} layout="masonry" />
        </div>
      </section>

      {/* SECTION 6: OUR VALUES (Bento Grid) */}
      <section className="py-16 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-indigo-700">
              Guiding Principles
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900">
              Our Core Values
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {CORE_VALUES.map((val) => (
              <article
                key={val.title}
                className={`rounded-3xl p-7 shadow-sm ${val.span} ${val.surface}`}
              >
                <HeartHandshake
                  className={`h-6 w-6 ${
                    val.surface.includes('text-white')
                      ? 'text-indigo-300'
                      : 'text-indigo-600'
                  }`}
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-2xl font-bold">
                  {val.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    val.surface.includes('text-white')
                      ? 'text-indigo-100/90'
                      : 'text-slate-600'
                  }`}
                >
                  {val.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE MEDIA & AI STUDIO (Demo Capability for Store Owners) */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PharmacyMediaStudio />
        </div>
      </section>

      {/* SECTION 7: CONTACT CTA */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            Professional Pharmacy Support When You Need It.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-indigo-100/90">
            Check our live demonstration medicine catalogue or connect with our
            pharmacy desk for availability and store information.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-white px-7 py-3 text-base font-semibold text-indigo-950 shadow-lg transition hover:bg-indigo-50 whitespace-nowrap"
            >
              Contact Pharmacy
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/medicines"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-7 py-3 text-base font-semibold text-white transition hover:bg-white/20 whitespace-nowrap"
            >
              Explore Medicines
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
