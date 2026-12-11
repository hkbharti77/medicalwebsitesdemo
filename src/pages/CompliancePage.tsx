import { Suspense, lazy, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Expand,
  ExternalLink,
  FileText,
  Printer,
  ShieldCheck,
  X,
} from 'lucide-react';
import { COMPLIANCE_CONFIG } from '../config/compliance';
import { MEDICINES_DATA } from '../config/medicines';
import { PHARMACIST_CONFIG } from '../config/pharmacist';
import { computeStockSummary, formatInr } from '../utils/catalogue';
import GeminiRegulatorySearch from '../components/GeminiRegulatorySearch';
import ImageWithFallback from '../components/ImageWithFallback';
import QrStandeeCard from '../components/QrStandeeCard';

const PharmacyScene = lazy(() => import('../components/three/PharmacyScene'));

export default function CompliancePage() {
  const [docExpanded, setDocExpanded] = useState(false);
  const stockSummary = useMemo(() => computeStockSummary(MEDICINES_DATA), []);

  const registrationRows = [
    ['Medical Store Name', COMPLIANCE_CONFIG.registration.storeName],
    ['Complete Sample Address', COMPLIANCE_CONFIG.registration.address],
    ['Licence Holder Name', COMPLIANCE_CONFIG.registration.licenceHolderName],
    ['Sample Drug Licence Number', COMPLIANCE_CONFIG.registration.drugLicenceNumbers],
    ['Sample Licence Category', COMPLIANCE_CONFIG.registration.licenceCategory],
    ['Sample Issuing Authority', COMPLIANCE_CONFIG.registration.issuingAuthority],
    ['Sample Issue Date', COMPLIANCE_CONFIG.registration.issueDate],
    ['Sample Validity Information', COMPLIANCE_CONFIG.registration.validityInfo],
    [
      'Pharmacy Contact Details',
      `${COMPLIANCE_CONFIG.registration.contactPhone} · ${COMPLIANCE_CONFIG.registration.contactEmail}`,
    ],
  ];

  const sampleLicenceCard = (expanded: boolean) => (
    <div
      className={`relative overflow-hidden rounded-2xl border-2 border-slate-300 bg-white text-slate-900 ${
        expanded ? 'p-8 sm:p-10' : 'p-6 sm:p-8'
      }`}
    >
      {/* Prominent Watermark — prevents any confusion with real official documents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div className="-rotate-25 select-none border-4 border-rose-600/35 px-6 py-3 text-center font-mono text-xl sm:text-3xl font-extrabold tracking-widest text-rose-700/30">
          SAMPLE — NOT A VALID LICENCE
        </div>
      </div>

      <div className="relative z-10 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-900 pb-4">
          <div>
            <p className="font-mono text-xs font-bold text-rose-700">
              ILLUSTRATIVE DOCUMENT PREVIEW ONLY · NON-OFFICIAL TEMPLATE
            </p>
            <h4 className="mt-1 font-display text-xl font-bold text-slate-950">
              Sample Retail Pharmacy Information Sheet
            </h4>
          </div>
          <span className="font-mono text-xs font-semibold text-slate-600">
            REF: DEMO-TEMPLATE-2026
          </span>
        </div>

        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
          <div>
            <dt className="text-xs text-slate-500">Store Name (Fictional)</dt>
            <dd className="font-semibold text-slate-900">
              {COMPLIANCE_CONFIG.registration.storeName}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Sample Licence Reference</dt>
            <dd className="font-mono font-semibold text-slate-900">
              {COMPLIANCE_CONFIG.registration.drugLicenceNumbers}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Category (Illustrative)</dt>
            <dd className="font-medium text-slate-900">
              {COMPLIANCE_CONFIG.registration.licenceCategory}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Registered Pharmacist (Sample)</dt>
            <dd className="font-medium text-slate-900">
              {PHARMACIST_CONFIG.fullName} ({PHARMACIST_CONFIG.registrationNumber})
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs text-slate-500">Premises Address (Sample)</dt>
            <dd className="font-medium text-slate-900">
              {COMPLIANCE_CONFIG.registration.address}
            </dd>
          </div>
        </dl>

        <div className="border-t border-slate-200 pt-4 text-xs text-slate-600">
          This illustrative layout demonstrates how a licensed pharmacy displays
          its genuine Form 20/21 record scan or certificate details on its
          public transparency portal. It is NOT a government-issued certificate.
        </div>
      </div>
    </div>
  );

  return (
    <div className="overflow-x-clip bg-slate-50">
      {/* SECTION 1: TRANSPARENCY HERO */}
      <section className="aurora-compliance pt-8 pb-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Public Regulatory Portal · Demonstration Template
              </p>
              <h1 className="font-display text-[34px] sm:text-[48px] font-extrabold tracking-tight text-white leading-[1.08]">
                Pharmacy Transparency &amp; Public Information
              </h1>
              <p className="max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
                Access pharmacy licence details, pharmacist information and
                medicine availability disclosures.
              </p>

              {/* Prominent Demonstration Notice */}
              <div
                role="note"
                className="rounded-2xl border border-amber-400/40 bg-amber-950/50 p-4 text-xs sm:text-sm text-amber-100 flex items-start gap-3"
              >
                <AlertTriangle
                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-300"
                  aria-hidden="true"
                />
                <span>{COMPLIANCE_CONFIG.demoBanner}</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-[250px] sm:h-[300px] w-full rounded-3xl border border-slate-700/80 bg-slate-900/70">
                <Suspense
                  fallback={
                    <div className="flex h-full items-center justify-center text-sm text-emerald-300">
                      Loading 3D Compliance Visual...
                    </div>
                  }
                >
                  <PharmacyScene
                    variant="compliance"
                    className="h-full w-full rounded-3xl"
                  />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PHARMACY REGISTRATION INFORMATION (Solid High-Readability Card) */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <div className="border-b border-slate-200 bg-slate-900 px-6 py-5 text-white flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-emerald-300">
                  Section 01 · Public Registration Summary (Sample)
                </p>
                <h2 className="mt-0.5 font-display text-2xl font-bold">
                  Pharmacy Registration Information
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-300">
                Illustrative Record
              </span>
            </div>

            <dl className="divide-y divide-slate-200">
              {registrationRows.map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-1 gap-1 px-6 py-4 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="sm:col-span-4 text-sm font-semibold text-slate-600">
                    {label}
                  </dt>
                  <dd className="sm:col-span-8 text-sm font-medium text-slate-950">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* SECTION 3: PHARMACIST DISCLOSURE */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <p className="text-xs font-semibold text-emerald-800">
              Section 02 · Supervising Pharmacist Disclosure (Fictional Demo)
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-950">
              Registered Pharmacist Details
            </h2>

            <div className="mt-6 grid gap-6 md:grid-cols-12 items-center">
              <div className="md:col-span-3">
                <div className="overflow-hidden rounded-2xl border border-slate-200 max-w-[200px]">
                  <ImageWithFallback
                    src={PHARMACIST_CONFIG.photo}
                    alt={`${PHARMACIST_CONFIG.fullName} — Registered Pharmacist`}
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
              </div>
              <dl className="md:col-span-9 grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <dt className="text-xs text-slate-500">Pharmacist Name</dt>
                  <dd className="mt-1 font-semibold text-slate-950">
                    {PHARMACIST_CONFIG.fullName}
                  </dd>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <dt className="text-xs text-slate-500">Qualification</dt>
                  <dd className="mt-1 font-semibold text-slate-950">
                    {PHARMACIST_CONFIG.qualification}
                  </dd>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <dt className="text-xs text-slate-500">Sample Registration Number</dt>
                  <dd className="mt-1 font-mono font-semibold text-slate-950">
                    {PHARMACIST_CONFIG.registrationNumber}
                  </dd>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <dt className="text-xs text-slate-500">Availability Hours</dt>
                  <dd className="mt-1 font-medium text-slate-950">
                    {PHARMACIST_CONFIG.availabilityHours}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* SECTION 4: DRUG LICENCE DOCUMENT PREVIEW */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-emerald-800">
                  Section 03 · Watermarked Document Preview
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-950">
                  Drug Licence Document Preview (Sample)
                </h2>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setDocExpanded(true)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
                >
                  <Expand className="h-4 w-4" aria-hidden="true" />
                  Expand Sample Document
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  Print Sample Information
                </button>
              </div>
            </div>

            <div className="mt-6">{sampleLicenceCard(false)}</div>
          </div>

          {/* SECTION 5: MEDICINE STOCK DISCLOSURE */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-emerald-800">
                  Section 04 · Inventory Availability Disclosure
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-950">
                  Medicine Stock Disclosure &amp; Audit History
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Last inventory update:{' '}
                  <strong className="text-slate-900">
                    {COMPLIANCE_CONFIG.lastStockUpdate}
                  </strong>
                </p>
              </div>
              <Link
                to="/medicines"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
              >
                View Medicine Catalogue
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 tabular-nums">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Total Listed (Demo)</p>
                <p className="mt-1 font-display text-2xl font-bold text-slate-950">
                  {stockSummary.total}
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                <p className="text-xs text-emerald-800">In Stock</p>
                <p className="mt-1 font-display text-2xl font-bold text-emerald-950">
                  {stockSummary.inStock}
                </p>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                <p className="text-xs text-amber-900">Limited Stock</p>
                <p className="mt-1 font-display text-2xl font-bold text-amber-950">
                  {stockSummary.limitedStock}
                </p>
              </div>
              <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4">
                <p className="text-xs text-rose-800">Out of Stock</p>
                <p className="mt-1 font-display text-2xl font-bold text-rose-950">
                  {stockSummary.outOfStock}
                </p>
              </div>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead className="border-y border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <tr>
                    <th className="px-4 py-3">Audit Date</th>
                    <th className="px-4 py-3 text-right">Items Audited</th>
                    <th className="px-4 py-3 text-right">In Stock</th>
                    <th className="px-4 py-3 text-right">Limited</th>
                    <th className="px-4 py-3 text-right">Out of Stock</th>
                    <th className="px-4 py-3">Audit Notes (Sample)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  {COMPLIANCE_CONFIG.weeklyStockHistory.map((row) => (
                    <tr key={row.id}>
                      <td className="px-4 py-3.5 font-semibold text-slate-900 whitespace-nowrap">
                        {row.date} · {row.window}
                      </td>
                      <td className="px-4 py-3.5 text-right text-slate-700">
                        {row.itemsAudited}
                      </td>
                      <td className="px-4 py-3.5 text-right font-semibold text-emerald-800">
                        {row.inStockCount}
                      </td>
                      <td className="px-4 py-3.5 text-right font-semibold text-amber-800">
                        {row.limitedCount}
                      </td>
                      <td className="px-4 py-3.5 text-right font-semibold text-rose-700">
                        {row.outOfStockCount}
                      </td>
                      <td className="px-4 py-3.5 text-slate-600">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* SECTION 6: QR CODE & PUBLIC ACCESS */}
          <div id="qr-standee">
            <QrStandeeCard />
          </div>

          {/* SECTION 7: HOSPITAL PHARMACY PRICE DISCLOSURE (OPTIONAL ILLUSTRATIVE FEATURE) */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-emerald-800">
                Section 06 · Optional Hospital Pharmacy Feature (Illustrative)
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-950">
                Hospital Pharmacy Price Disclosure
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                This optional section illustrates how an attached hospital
                pharmacy can publish procurement, consumer, and MRP transparency
                figures. Its applicability depends on facility type and requires
                confirmation against current Uttar Pradesh licensing authority
                instructions. All figures below are fictional sample data.
              </p>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead className="border-y border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <tr>
                    <th className="px-4 py-3">Medicine Name (Sample)</th>
                    <th className="px-4 py-3">Generic &amp; Pack</th>
                    <th className="px-4 py-3 text-right">Sample Purchase Price</th>
                    <th className="px-4 py-3 text-right">Sample Consumer Price</th>
                    <th className="px-4 py-3 text-right">Sample MRP</th>
                    <th className="px-4 py-3 text-right">Last Updated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  {COMPLIANCE_CONFIG.hospitalPriceDisclosure.map((item) => (
                    <tr key={item.id}>
                      <td className="px-4 py-3.5 font-semibold text-slate-900">
                        {item.medicineName}
                      </td>
                      <td className="px-4 py-3.5 text-slate-600">
                        {item.genericName} · {item.packSize}
                      </td>
                      <td className="px-4 py-3.5 text-right text-slate-700">
                        {formatInr(item.samplePurchasePrice)}
                      </td>
                      <td className="px-4 py-3.5 text-right font-semibold text-emerald-900">
                        {formatInr(item.sampleConsumerPrice)}
                      </td>
                      <td className="px-4 py-3.5 text-right text-slate-700">
                        {formatInr(item.sampleMrp)}
                      </td>
                      <td className="px-4 py-3.5 text-right text-slate-500 whitespace-nowrap">
                        {item.lastUpdated}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* SECTION 8: REGULATORY INFORMATION + OFFICIAL FSDA LINK + LIVE GOOGLE SEARCH GROUNDING */}
          <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6 sm:p-10 text-slate-100 space-y-8">
            <div className="grid gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-semibold text-emerald-300">
                  Section 07 · Configurable Regulatory Reference
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Uttar Pradesh FSDA Regulatory Information
                </h2>
                <p className="text-sm leading-relaxed text-slate-300">
                  Store operators can configure this section to align with
                  current instructions issued by the{' '}
                  <strong className="text-white">
                    {COMPLIANCE_CONFIG.fsdaInfo.authorityName}
                  </strong>
                  . No government order numbers, approval claims, or official
                  compliance certifications are asserted by this template.
                </p>

                <ul className="space-y-2.5 text-sm text-slate-300 pt-1">
                  {COMPLIANCE_CONFIG.fsdaInfo.configurableItems.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <FileText
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-2xl border border-slate-700 bg-slate-900 p-5">
                  <p className="text-xs font-semibold text-emerald-300">
                    Official Government Portal
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-white">
                    Food Safety &amp; Drug Administration, Uttar Pradesh
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Verify official circulars, drug licence norms, and licensing
                    authority directives directly on the official UP FSDA portal.
                  </p>
                  <a
                    href={COMPLIANCE_CONFIG.fsdaInfo.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500 whitespace-nowrap"
                  >
                    Visit Official UP FSDA Website
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="rounded-2xl border border-amber-400/30 bg-amber-950/35 p-4 text-xs leading-relaxed text-amber-100">
                  <strong className="block font-semibold text-amber-200 mb-1">
                    Mandatory Regulatory Disclaimer
                  </strong>
                  {COMPLIANCE_CONFIG.fsdaInfo.mandatoryDisclaimer}
                </div>
              </div>
            </div>

            {/* Live Google Search Grounding Widget */}
            <GeminiRegulatorySearch dark />
          </div>
        </div>
      </section>

      {/* Expanded Sample Document Modal */}
      {docExpanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded Sample Drug Licence Preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4"
          onClick={() => setDocExpanded(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-slate-100 p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-base font-bold text-slate-900">
                Sample Document Preview (Not a Valid Licence)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  Print
                </button>
                <button
                  type="button"
                  onClick={() => setDocExpanded(false)}
                  aria-label="Close expanded sample document"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            {sampleLicenceCard(true)}
          </div>
        </div>
      )}
    </div>
  );
}
