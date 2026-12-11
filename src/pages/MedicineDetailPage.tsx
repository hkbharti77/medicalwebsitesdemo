import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileCheck2,
  Info,
  PackageCheck,
  Phone,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { BRANDING_CONFIG } from '../config/branding';
import { COMPLIANCE_CONFIG } from '../config/compliance';
import { CONTACT_CONFIG } from '../config/contact';
import { MEDICINES_DATA, type AvailabilityStatus } from '../config/medicines';
import { PHARMACIST_CONFIG } from '../config/pharmacist';
import {
  formatInr,
  getMedicineById,
  getRelatedMedicines,
} from '../utils/catalogue';
import ImageWithFallback from '../components/ImageWithFallback';

function renderInlineStatus(status: AvailabilityStatus) {
  if (status === 'In Stock') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 whitespace-nowrap">
        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
        In Stock
      </span>
    );
  }
  if (status === 'Limited Stock') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 whitespace-nowrap">
        <AlertCircle className="h-3.5 w-3.5 text-amber-600 shrink-0" aria-hidden="true" />
        Limited Stock
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 whitespace-nowrap">
      <ShieldAlert className="h-3.5 w-3.5 text-rose-600 shrink-0" aria-hidden="true" />
      Out of Stock
    </span>
  );
}

export default function MedicineDetailPage() {
  const { id } = useParams<{ id: string }>();

  const medicine = useMemo(() => getMedicineById(MEDICINES_DATA, id), [id]);

  const relatedMedicines = useMemo(
    () => (medicine ? getRelatedMedicines(MEDICINES_DATA, medicine, 4) : []),
    [medicine],
  );

  if (!medicine) {
    return (
      <section className="aurora-medicines py-20 sm:py-28">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-sm">
            <p className="text-sm font-semibold text-sky-800">
              Catalogue Record Not Found
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              Medicine Details Unavailable
            </h1>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              We could not find a demonstration medicine matching this link.
              Explore all {MEDICINES_DATA.length} sample listings in our
              searchable catalogue.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/medicines"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-teal-700 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-600 whitespace-nowrap"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Medicines Catalogue
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 whitespace-nowrap"
              >
                Enquire With Pharmacy
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const statusMeta =
    medicine.availability === 'In Stock'
      ? {
          icon: CheckCircle2,
          surface: 'border-emerald-200 bg-emerald-50 text-emerald-900',
          iconClass: 'text-emerald-700',
          label: 'In Stock (Demo)',
        }
      : medicine.availability === 'Limited Stock'
        ? {
            icon: AlertCircle,
            surface: 'border-amber-200 bg-amber-50 text-amber-950',
            iconClass: 'text-amber-700',
            label: 'Limited Stock (Demo)',
          }
        : {
            icon: ShieldAlert,
            surface: 'border-rose-200 bg-rose-50 text-rose-900',
            iconClass: 'text-rose-700',
            label: 'Out of Stock (Demo)',
          };

  const StatusIcon = statusMeta.icon;
  const savingsAmount = Math.max(0, medicine.sampleMrp - medicine.sampleSellingPrice);
  const savingsPercent =
    medicine.sampleMrp > 0
      ? Math.round((savingsAmount / medicine.sampleMrp) * 100)
      : 0;

  return (
    <div className="overflow-x-clip">
      {/* TOP BREADCRUMB + MAIN DETAIL SPLIT */}
      <section className="aurora-medicines pt-6 pb-14 lg:pt-8 lg:pb-16 border-b border-sky-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-500"
          >
            <Link
              to="/"
              className="font-medium text-slate-600 transition hover:text-sky-800"
            >
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            <Link
              to="/medicines"
              className="font-medium text-slate-600 transition hover:text-sky-800"
            >
              Medicines
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            <Link
              to={`/medicines?category=${encodeURIComponent(medicine.category)}`}
              className="font-medium text-slate-600 transition hover:text-sky-800"
            >
              {medicine.category}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            <span className="font-semibold text-slate-900 truncate max-w-[220px] sm:max-w-none">
              {medicine.name}
            </span>
          </nav>

          {/* Main 12-Column Detail Grid */}
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            {/* Left Column: Packaging Preview + Availability + Illustrative Pricing */}
            <div className="lg:col-span-5 space-y-5">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <ImageWithFallback
                  src={BRANDING_CONFIG.images.medicinePackaging}
                  alt={`${medicine.name} illustrative pharmaceutical packaging`}
                  loading="eager"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500 flex items-center justify-between gap-2">
                  <span>Illustrative packaging showcase</span>
                  <span className="font-mono text-[11px] text-slate-400 uppercase">
                    {medicine.id}
                  </span>
                </div>
              </div>

              <div
                className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 ${statusMeta.surface}`}
                data-testid="detail-availability-status"
              >
                <div className="flex items-center gap-2.5 text-sm font-semibold">
                  <StatusIcon
                    className={`h-4.5 w-4.5 shrink-0 ${statusMeta.iconClass}`}
                    aria-hidden="true"
                  />
                  <span>{statusMeta.label}</span>
                </div>
                <span className="text-xs opacity-80 tabular-nums whitespace-nowrap">
                  Updated {medicine.lastUpdated}
                </span>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-slate-500">
                    Illustrative Sample Price
                  </p>
                  {savingsPercent > 0 && (
                    <span className="text-xs font-semibold text-emerald-800 tabular-nums">
                      ~{savingsPercent}% below sample MRP
                    </span>
                  )}
                </div>
                <div className="mt-2 flex items-baseline gap-3 tabular-nums">
                  <span className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950">
                    {formatInr(medicine.sampleSellingPrice)}
                  </span>
                  <span className="text-sm text-slate-500 line-through">
                    MRP {formatInr(medicine.sampleMrp)}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  {medicine.illustrativeNote} No online checkout or payment is
                  processed on this demonstration portal.
                </p>
              </div>
            </div>

            {/* Right Column: Title, Specifications, Storage Notice & Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-sm font-semibold text-sky-800">
                  {medicine.category} · {medicine.dosageForm} · {medicine.prescriptionRequired}
                </p>
                <h1 className="mt-2 font-display text-[32px] sm:text-[42px] lg:text-[46px] font-extrabold tracking-tight text-slate-950 leading-[1.1] [text-wrap:balance]">
                  {medicine.name}
                </h1>
                <p className="mt-2 text-base sm:text-lg text-slate-600">
                  {medicine.genericName}
                </p>
              </div>

              {/* Solid High-Readability Specification Table */}
              <div className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                <div className="border-b border-slate-200 bg-slate-50/80 px-6 py-3.5">
                  <h2 className="font-display text-sm font-bold text-slate-900">
                    Medicine Specifications
                  </h2>
                </div>
                <dl className="divide-y divide-slate-100 text-sm">
                  <div className="grid grid-cols-1 gap-1 px-6 py-3.5 sm:grid-cols-12 sm:items-center">
                    <dt className="text-slate-500 sm:col-span-5">
                      Generic Composition
                    </dt>
                    <dd className="font-medium text-slate-900 sm:col-span-7 sm:text-right">
                      {medicine.genericName}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 px-6 py-3.5 sm:grid-cols-12 sm:items-center">
                    <dt className="text-slate-500 sm:col-span-5">
                      Manufacturer
                    </dt>
                    <dd className="font-medium text-slate-900 sm:col-span-7 sm:text-right">
                      {medicine.manufacturer}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 px-6 py-3.5 sm:grid-cols-12 sm:items-center">
                    <dt className="text-slate-500 sm:col-span-5">
                      Category &amp; Dosage Form
                    </dt>
                    <dd className="font-medium text-slate-900 sm:col-span-7 sm:text-right">
                      {medicine.category} · {medicine.dosageForm}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 px-6 py-3.5 sm:grid-cols-12 sm:items-center">
                    <dt className="text-slate-500 sm:col-span-5">Strength</dt>
                    <dd className="font-medium text-slate-900 tabular-nums sm:col-span-7 sm:text-right">
                      {medicine.strength}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 px-6 py-3.5 sm:grid-cols-12 sm:items-center">
                    <dt className="text-slate-500 sm:col-span-5">Pack Size</dt>
                    <dd className="font-medium text-slate-900 sm:col-span-7 sm:text-right">
                      {medicine.packSize}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 px-6 py-3.5 sm:grid-cols-12 sm:items-center">
                    <dt className="text-slate-500 sm:col-span-5">
                      Prescription Requirement
                    </dt>
                    <dd className="font-semibold text-slate-900 sm:col-span-7 sm:text-right">
                      {medicine.prescriptionRequired === 'Rx Required'
                        ? 'Valid Doctor Prescription Required'
                        : 'Over-The-Counter (OTC)'}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 px-6 py-3.5 sm:grid-cols-12 sm:items-center">
                    <dt className="text-slate-500 sm:col-span-5">
                      Last Catalogue Update
                    </dt>
                    <dd className="inline-flex items-center gap-1.5 font-medium text-slate-700 tabular-nums sm:col-span-7 sm:justify-end">
                      <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      {medicine.lastUpdated}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Storage & Public Information Notice */}
              <div className="rounded-3xl border border-sky-200 bg-sky-50/75 p-5 sm:p-6 text-sm leading-relaxed text-slate-700">
                <p className="flex items-center gap-2 font-display font-bold text-slate-900">
                  <Info className="h-4.5 w-4.5 text-sky-700 shrink-0" aria-hidden="true" />
                  Storage &amp; Public Information Notice
                </p>
                <p className="mt-2 font-medium text-slate-800">
                  {medicine.storageNote}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-slate-600">
                  This demonstration listing provides catalogue availability
                  only and does not offer medical diagnosis, treatment advice,
                  or dosage instructions. Always consult a qualified physician
                  or registered pharmacist before use.
                </p>
              </div>

              {/* Primary & Secondary Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to={`/contact?medicine=${encodeURIComponent(medicine.name)}`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-600 whitespace-nowrap"
                >
                  Contact Pharmacy About This Item
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={CONTACT_CONFIG.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  Call Counter
                </a>
                <Link
                  to="/medicines"
                  className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl px-4 py-3 text-sm font-semibold text-sky-800 transition hover:bg-sky-50 whitespace-nowrap"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  All Medicines
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PHARMACY VERIFICATION BAR */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-teal-700">
                Public Pharmacy Transparency
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Pharmacy Verification &amp; Dispensing Oversight
              </h2>
            </div>
            <Link
              to="/compliance"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-800 hover:text-sky-600 whitespace-nowrap"
            >
              View Full Drug Licence &amp; FSDA Disclosure
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-800">
                <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Sample Drug Licence</span>
              </div>
              <p className="mt-2 font-mono text-xs font-semibold text-slate-900">
                {COMPLIANCE_CONFIG.registration.drugLicenceNumbers}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Form 20 &amp; 21 · Demonstration Disclosure
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-800">
                <UserCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Registered Pharmacist</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                {PHARMACIST_CONFIG.fullName}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {PHARMACIST_CONFIG.qualification} · Sample Reg.{' '}
                {PHARMACIST_CONFIG.registrationNumber}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-800">
                <PackageCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Last Stock Audit</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-900 tabular-nums">
                {COMPLIANCE_CONFIG.lastStockUpdate}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Batch &amp; cold-chain storage checked
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-800">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Verified Sourcing</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                Authorized Indian Distributors
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {BRANDING_CONFIG.cityRegion}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED MEDICINES IN SAME CATEGORY */}
      {relatedMedicines.length > 0 && (
        <section className="py-14 bg-slate-50/70">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold text-sky-800">
                  Same Category · {medicine.category}
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  Related Medicines in {medicine.category}
                </h2>
              </div>
              <Link
                to={`/medicines?category=${encodeURIComponent(medicine.category)}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:text-teal-600 whitespace-nowrap"
              >
                Browse All {medicine.category}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedMedicines.map((item) => (
                <Link
                  key={item.id}
                  to={`/medicines/${item.id}`}
                  className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-sky-300"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-sky-800">
                        {item.dosageForm}
                      </span>
                      {renderInlineStatus(item.availability)}
                    </div>
                    <h3 className="mt-2.5 font-display text-lg font-bold text-slate-900 group-hover:text-sky-800 transition-colors">
                      {item.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600 line-clamp-2">
                      {item.genericName}
                    </p>
                    <p className="mt-3 text-xs text-slate-500 tabular-nums">
                      {item.strength} · {item.packSize}
                    </p>
                  </div>

                  <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-4">
                    <div className="tabular-nums">
                      <p className="text-[11px] text-slate-500">Sample Price</p>
                      <p className="font-display text-base font-bold text-slate-900">
                        {formatInr(item.sampleSellingPrice)}{' '}
                        <span className="text-xs font-normal text-slate-400 line-through">
                          {formatInr(item.sampleMrp)}
                        </span>
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800 group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
                      View Details
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
