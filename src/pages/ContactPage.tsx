import { Suspense, lazy, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { CONTACT_CONFIG } from '../config/contact';
import {
  type EnquiryFormErrors,
  type EnquiryFormValues,
  validateEnquiryForm,
} from '../utils/catalogue';

const PharmacyScene = lazy(() => import('../components/three/PharmacyScene'));

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialMedicine = searchParams.get('medicine') || '';

  const [values, setValues] = useState<EnquiryFormValues>({
    fullName: '',
    mobile: '',
    email: '',
    medicineName: initialMedicine,
    category: CONTACT_CONFIG.enquiryCategories[0],
    message: initialMedicine
      ? `Please let me know the availability of ${initialMedicine} at the pharmacy counter.`
      : '',
    consent: false,
  });
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    referenceId: string;
    fullName: string;
    category: string;
    medicineName: string;
  } | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(CONTACT_CONFIG.faqs[0].id);

  useEffect(() => {
    const med = searchParams.get('medicine');
    if (med) {
      setValues((prev) => ({
        ...prev,
        medicineName: med,
        message:
          prev.message ||
          `Please let me know the availability of ${med} at the pharmacy counter.`,
      }));
    }
  }, [searchParams]);

  const updateField = <K extends keyof EnquiryFormValues>(
    field: K,
    val: EnquiryFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateEnquiryForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const refCode = `DEMO-ENQ-${String(Math.floor(100000 + Math.random() * 900000))}`;
    setSubmittedRecord({
      referenceId: refCode,
      fullName: values.fullName.trim(),
      category: values.category,
      medicineName: values.medicineName.trim(),
    });
    setErrors({});
  };

  const resetForm = () => {
    setSubmittedRecord(null);
    setValues({
      fullName: '',
      mobile: '',
      email: '',
      medicineName: '',
      category: CONTACT_CONFIG.enquiryCategories[0],
      message: '',
      consent: false,
    });
    setErrors({});
  };

  return (
    <div className="overflow-x-clip">
      {/* SECTION 1: CONTACT HERO */}
      <section className="aurora-contact pt-6 pb-14 lg:pt-10 lg:pb-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-semibold text-teal-800">
                Contact &amp; General Enquiry
              </p>
              <h1 className="font-display text-[36px] sm:text-[50px] lg:text-[58px] font-extrabold tracking-tight text-slate-950 leading-[1.08]">
                We Are Here to Help.
              </h1>
              <p className="max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed">
                Contact our pharmacy for medicine availability, pharmacy
                information and general enquiries.
              </p>
              <p className="text-xs text-slate-500">
                All telephone numbers, WhatsApp links, and addresses shown on
                this page are clearly labeled demonstration contact details.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="h-[280px] sm:h-[340px] w-full rounded-[2rem] border border-white/90 bg-gradient-to-br from-teal-100/50 via-white/50 to-sky-100/55 shadow-lg">
                <Suspense
                  fallback={
                    <div className="flex h-full items-center justify-center text-sm text-teal-800">
                      Loading 3D Contact Scene...
                    </div>
                  }
                >
                  <PharmacyScene variant="contact" className="h-full w-full rounded-[2rem]" />
                </Suspense>
              </div>
            </div>
          </div>

          {/* SECTION 2: 4 CONTACT INFORMATION CARDS */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="liquid-glass rounded-3xl p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-700 text-white">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-slate-900">
                Phone Number
              </h2>
              <p className="mt-1 text-sm font-semibold text-slate-900 tabular-nums">
                {CONTACT_CONFIG.phoneDisplay}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Demonstration Pharmacy Desk
              </p>
              <a
                href={CONTACT_CONFIG.phoneHref}
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-teal-800 hover:text-teal-600"
              >
                Call Desk
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="liquid-glass rounded-3xl p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-700 text-white">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-slate-900">
                WhatsApp Enquiry
              </h2>
              <p className="mt-1 text-sm font-semibold text-slate-900 tabular-nums">
                {CONTACT_CONFIG.whatsappDisplay}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                General availability questions only
              </p>
              <a
                href={CONTACT_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:text-emerald-600"
              >
                Open Demo WhatsApp
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="liquid-glass rounded-3xl p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-600 text-white">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-slate-900">
                Email Address
              </h2>
              <p className="mt-1 break-words text-[13px] font-semibold text-slate-900">
                {CONTACT_CONFIG.email}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Sample Support Inbox
              </p>
              <a
                href={`mailto:${CONTACT_CONFIG.email}`}
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-800 hover:text-sky-600"
              >
                Compose Email
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="liquid-glass rounded-3xl p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-slate-900">
                Pharmacy Location
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">
                Vibhuti Khand Medical Plaza, Gomti Nagar, Lucknow, UP (Demo)
              </p>
              <a
                href={CONTACT_CONFIG.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-slate-900 hover:text-teal-700"
              >
                Get Directions
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: ENQUIRY FORM */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 sm:p-10 shadow-lg shadow-teal-950/5">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-teal-700">
                Demonstration Contact Form
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-slate-950">
                Send a Pharmacy Enquiry
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Ask about medicine availability, store timings, or general
                pharmacy information. Please do <strong>not</strong> include
                prescriptions, diagnoses, or sensitive patient medical history.
              </p>
            </div>

            <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/75 px-4 py-3 text-xs text-sky-950 flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
              <span>
                <strong>Demonstration Notice:</strong> This form validates your
                enquiry locally for demonstration purposes and does not transmit
                information to a real pharmacy or store personal medical data.
              </span>
            </div>

            {submittedRecord ? (
              <div
                role="status"
                aria-live="polite"
                data-testid="enquiry-confirmation"
                className="mt-8 rounded-3xl border border-emerald-200 bg-emerald-50/80 p-6 sm:p-8 space-y-4"
              >
                <div className="flex items-center gap-3 text-emerald-900">
                  <CheckCircle2 className="h-7 w-7 text-emerald-700 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-xl font-bold">
                      Demonstration Enquiry Recorded
                    </h3>
                    <p className="text-xs font-mono text-emerald-800">
                      Reference: {submittedRecord.referenceId}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-emerald-950 leading-relaxed">
                  Thank you, <strong>{submittedRecord.fullName}</strong>. Your
                  sample enquiry under{' '}
                  <strong>{submittedRecord.category}</strong>
                  {submittedRecord.medicineName
                    ? ` regarding "${submittedRecord.medicineName}"`
                    : ''}{' '}
                  passed validation. Because this is a demonstration site, no
                  message was sent to a real pharmacy.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex min-h-[44px] items-center rounded-xl bg-emerald-900 px-5 text-sm font-semibold text-white hover:bg-emerald-800"
                >
                  Submit Another Demo Enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2"
              >
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="enq-fullname"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Full Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="enq-fullname"
                    type="text"
                    value={values.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'enq-fullname-err' : undefined}
                    placeholder="e.g. Ananya Mishra"
                    className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-slate-50 px-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.fullName
                        ? 'border-rose-400 focus:ring-rose-200'
                        : 'border-slate-300 focus:border-teal-600 focus:ring-teal-200'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="enq-fullname-err" role="alert" className="mt-1 text-xs font-medium text-rose-700">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label
                    htmlFor="enq-mobile"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Mobile Number <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="enq-mobile"
                    type="tel"
                    value={values.mobile}
                    onChange={(e) => updateField('mobile', e.target.value)}
                    aria-invalid={Boolean(errors.mobile)}
                    aria-describedby={errors.mobile ? 'enq-mobile-err' : undefined}
                    placeholder="+91 98390 00000"
                    className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-slate-50 px-3.5 text-sm text-slate-900 tabular-nums focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.mobile
                        ? 'border-rose-400 focus:ring-rose-200'
                        : 'border-slate-300 focus:border-teal-600 focus:ring-teal-200'
                    }`}
                  />
                  {errors.mobile && (
                    <p id="enq-mobile-err" role="alert" className="mt-1 text-xs font-medium text-rose-700">
                      {errors.mobile}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="enq-email"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Email Address <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="enq-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'enq-email-err' : undefined}
                    placeholder="name@example.com"
                    className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-slate-50 px-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.email
                        ? 'border-rose-400 focus:ring-rose-200'
                        : 'border-slate-300 focus:border-teal-600 focus:ring-teal-200'
                    }`}
                  />
                  {errors.email && (
                    <p id="enq-email-err" role="alert" className="mt-1 text-xs font-medium text-rose-700">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Medicine Name (Optional) */}
                <div>
                  <label
                    htmlFor="enq-medicine"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Medicine Name (Optional)
                  </label>
                  <input
                    id="enq-medicine"
                    type="text"
                    value={values.medicineName}
                    onChange={(e) => updateField('medicineName', e.target.value)}
                    placeholder="e.g. Dolo-650 or Metformin 500 mg"
                    className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-200"
                  />
                </div>

                {/* Enquiry Category */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enq-category"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Enquiry Category <span className="text-rose-600">*</span>
                  </label>
                  <select
                    id="enq-category"
                    value={values.category}
                    onChange={(e) => updateField('category', e.target.value)}
                    aria-invalid={Boolean(errors.category)}
                    className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-200"
                  >
                    {CONTACT_CONFIG.enquiryCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enq-message"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Message <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    id="enq-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'enq-message-err' : undefined}
                    placeholder="Write your availability or store timing question (do not share medical history or prescriptions)..."
                    className={`mt-1.5 w-full rounded-xl border bg-slate-50 p-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.message
                        ? 'border-rose-400 focus:ring-rose-200'
                        : 'border-slate-300 focus:border-teal-600 focus:ring-teal-200'
                    }`}
                  />
                  {errors.message && (
                    <p id="enq-message-err" role="alert" className="mt-1 text-xs font-medium text-rose-700">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Consent Checkbox */}
                <div className="sm:col-span-2">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={values.consent}
                      onChange={(e) => updateField('consent', e.target.checked)}
                      aria-invalid={Boolean(errors.consent)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                    />
                    <span className="text-xs sm:text-sm text-slate-700">
                      I understand this is a demonstration contact form that
                      does not send data to a real pharmacy, and I have not
                      included sensitive medical records or prescriptions.
                    </span>
                  </label>
                  {errors.consent && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
                      {errors.consent}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-teal-700 px-8 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-teal-600 whitespace-nowrap"
                  >
                    Submit Enquiry
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 4 & 5: PHARMACY LOCATION MAP PREVIEW + OPENING HOURS */}
      <section className="py-16 bg-slate-50/80 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 items-stretch">
            {/* Location Map Preview */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm">
              {/* Crisp Stylized Interactive Street Map Preview (Zero external tiles / zero 404s) */}
              <div className="relative h-64 sm:h-72 bg-gradient-to-br from-sky-50 via-teal-50/70 to-emerald-50 overflow-hidden">
                <svg
                  viewBox="0 0 800 340"
                  className="h-full w-full"
                  role="img"
                  aria-label="Illustrative street map preview of Gomti Nagar, Lucknow demonstration pharmacy location"
                >
                  <rect width="800" height="340" fill="#F0F9FF" />
                  {/* Subtle blocks */}
                  <rect x="40" y="30" width="170" height="90" rx="14" fill="#E0F2FE" />
                  <rect x="260" y="30" width="210" height="90" rx="14" fill="#DCFCE7" />
                  <rect x="520" y="30" width="230" height="90" rx="14" fill="#E0F2FE" />
                  <rect x="40" y="175" width="170" height="125" rx="14" fill="#E2E8F0" opacity="0.55" />
                  <rect x="260" y="175" width="210" height="125" rx="14" fill="#CCFBF1" />
                  <rect x="520" y="175" width="230" height="125" rx="14" fill="#E2E8F0" opacity="0.55" />

                  {/* Roads */}
                  <path d="M0 148 H800" stroke="#FFFFFF" strokeWidth="20" />
                  <path d="M0 148 H800" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="8 8" />
                  <path d="M235 0 V340" stroke="#FFFFFF" strokeWidth="18" />
                  <path d="M495 0 V340" stroke="#FFFFFF" strokeWidth="16" />

                  {/* Road labels */}
                  <text x="64" y="152" fill="#475569" fontSize="12" fontWeight="600" fontFamily="sans-serif">
                    Vibhuti Khand Main Road
                  </text>
                  <text x="530" y="152" fill="#475569" fontSize="12" fontWeight="600" fontFamily="sans-serif">
                    Gomti Nagar Diagnostic Circle
                  </text>

                  {/* Location Marker */}
                  <g transform="translate(365, 138)">
                    <circle cx="0" cy="0" r="30" fill="#0D9488" opacity="0.16" />
                    <path
                      d="M0 -42 C-16 -42 -28 -30 -28 -14 C-28 5 0 26 0 26 C0 26 28 5 28 -14 C28 -30 16 -42 0 -42 Z"
                      fill="#064E3B"
                    />
                    <rect x="-4" y="-24" width="8" height="20" rx="2" fill="#FFFFFF" />
                    <rect x="-10" y="-18" width="20" height="8" rx="2" fill="#FFFFFF" />
                  </g>
                </svg>
                <div className="absolute left-4 top-4 rounded-xl border border-slate-200 bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-sm">
                  Demonstration Location · {CONTACT_CONFIG.coordinatesLabel}
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-4">
                <div>
                  <p className="text-xs font-semibold text-teal-700">
                    Pharmacy Location
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-slate-950">
                    Visit Aarogya Medical &amp; Pharmacy (Demo)
                  </h2>
                  <p className="mt-2 text-sm text-slate-700">
                    {CONTACT_CONFIG.address}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    <strong>Nearby Landmark:</strong> {CONTACT_CONFIG.landmark}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                    <Clock className="h-4 w-4 text-teal-700" aria-hidden="true" />
                    {CONTACT_CONFIG.openingHoursSummary}
                  </span>
                  <a
                    href={CONTACT_CONFIG.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-emerald-900 px-5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    Open Directions
                  </a>
                </div>
              </div>
            </div>

            {/* Opening Hours Schedule */}
            <div className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-teal-700">
                  Weekly Schedule (Sample)
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-slate-950">
                  Opening Hours
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Store counter timings and registered pharmacist desk hours
                </p>

                <ul className="mt-5 divide-y divide-slate-100 text-sm">
                  {CONTACT_CONFIG.openingSchedule.map((row) => (
                    <li
                      key={row.day}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <div>
                        <p className="font-semibold text-slate-900">{row.day}</p>
                        <p className="text-[11px] text-slate-500 tabular-nums">
                          Pharmacist: {row.pharmacistDesk}
                        </p>
                      </div>
                      <span className="font-medium text-teal-900 tabular-nums whitespace-nowrap">
                        {row.hours}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-4 rounded-xl bg-slate-50 p-3 text-xs text-slate-500">
                Sample business hours shown for demonstration purposes. Public
                holiday timings may vary at live medical stores.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: FREQUENTLY ASKED QUESTIONS */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold text-teal-700">
              Common Questions
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-950">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-9 space-y-3">
            {CONTACT_CONFIG.faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`${faq.id}-panel`}
                    className="flex w-full min-h-[56px] items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-slate-900 hover:bg-slate-50"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-teal-700 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`${faq.id}-panel`}
                      className="border-t border-slate-100 bg-slate-50/60 px-5 py-4 text-sm leading-relaxed text-slate-600"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: FINAL CONTACT CTA */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-teal-800 via-teal-700 to-sky-700 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            Your Pharmacy Is Just One Enquiry Away.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-teal-50/90">
            Speak with our demonstration pharmacy desk or browse all 44 sample
            medicine records anytime.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={CONTACT_CONFIG.phoneHref}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-white px-7 py-3 text-base font-semibold text-teal-950 shadow-lg transition hover:bg-teal-50 whitespace-nowrap"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Pharmacy
            </a>
            <Link
              to="/medicines"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl border border-white/35 bg-white/10 px-7 py-3 text-base font-semibold text-white transition hover:bg-white/20 whitespace-nowrap"
            >
              Explore Medicines
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
