import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import QRCode from 'qrcode';
import { ExternalLink, MapPin, Phone, Clock, Mail } from 'lucide-react';
import { BRANDING_CONFIG, MEDICINE_CATEGORIES } from '../config/branding';
import { CONTACT_CONFIG } from '../config/contact';

export default function Footer() {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const liveUrl = typeof window !== 'undefined' ? window.location.origin : 'https://www.gyanvaniai.com';

  useEffect(() => {
    QRCode.toDataURL(liveUrl, {
      width: 140,
      margin: 1,
      color: { dark: '#064E3B', light: '#FFFFFF' },
    })
      .then(setQrDataUrl)
      .catch(() => {});
  }, [liveUrl]);

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300 no-print">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-500 text-white"
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                  <path d="M9.5 3h5a1 1 0 0 1 1 1v4.5H20a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-4.5V20a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-4.5H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1h4.5V4a1 1 0 0 1 1-1Z" />
                </svg>
              </span>
              <span className="font-display text-lg font-bold text-white">
                {BRANDING_CONFIG.pharmacyName}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Transparent medicine availability, registered pharmacist support,
              and public compliance disclosures crafted as a modern retail and
              hospital pharmacy showcase for Uttar Pradesh.
            </p>
            <div className="space-y-2 pt-1 text-sm text-slate-300">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <span>{CONTACT_CONFIG.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <a href={CONTACT_CONFIG.phoneHref} className="hover:text-white tabular-nums">
                  {CONTACT_CONFIG.phoneDisplay} (Demo)
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <span>{CONTACT_CONFIG.email}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <span>{CONTACT_CONFIG.openingHoursSummary}</span>
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-white">
              Pages
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/medicines" className="hover:text-white transition-colors">
                  Medicines &amp; Availability
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us &amp; Pharmacist
                </Link>
              </li>
              <li>
                <Link to="/compliance" className="hover:text-white transition-colors">
                  Drug Licence &amp; FSDA
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white">
              Medicine Categories
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2 lg:grid-cols-1">
              {MEDICINE_CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/medicines?category=${encodeURIComponent(cat.id)}`}
                    className="hover:text-white transition-colors"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Counter QR Preview */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white">
              Instant QR Access
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Scan to open this live pharmacy portal on any phone for medicine
              search and public disclosures.
            </p>
            <div className="mt-4 inline-flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/90 p-3">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="QR code linking to Aarogya Medical & Pharmacy portal"
                  className="h-20 w-20 rounded-lg bg-white p-1"
                />
              ) : (
                <div className="h-20 w-20 rounded-lg bg-slate-800" />
              )}
              <div className="text-xs space-y-1">
                <p className="font-semibold text-white">Scan &amp; Search</p>
                <p className="text-slate-400">Live URL QR Code</p>
                <Link
                  to="/compliance#qr-standee"
                  className="inline-block font-medium text-teal-400 hover:text-teal-300"
                >
                  Download Standee
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Disclaimer & Developer Branding */}
        <div className="mt-12 border-t border-slate-800 pt-8 space-y-4">
          <p className="text-xs leading-relaxed text-slate-400">
            <strong className="text-slate-200">Demonstration Notice:</strong>{' '}
            {BRANDING_CONFIG.demoNotice} This site does not provide medical
            diagnosis, treatment recommendations, or online medicine checkout.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
            <p>© {new Date().getFullYear()} {BRANDING_CONFIG.pharmacyName} (Demo). All fictional demonstration records.</p>
            <a
              href={BRANDING_CONFIG.developer.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-teal-300 hover:text-teal-200 transition-colors"
            >
              <span>{BRANDING_CONFIG.developer.attribution}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
