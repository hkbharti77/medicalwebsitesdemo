import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BRANDING_CONFIG } from '../config/branding';
import { CONTACT_CONFIG } from '../config/contact';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/medicines', label: 'Medicines' },
  { to: '/about', label: 'About Us' },
  { to: '/compliance', label: 'Licence & Compliance' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4 no-print">
      <div className="mx-auto max-w-7xl">
        <div className="liquid-glass-nav flex items-center justify-between gap-4 lg:gap-8 rounded-2xl px-4 py-2.5 sm:px-6 sm:py-3">
          {/* Zone 1: Brand Wordmark (single line, clean, no badge clutter) */}
          <Link
            to="/"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 rounded-lg"
            onClick={() => setMobileOpen(false)}
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-900 to-teal-600 text-white shadow-sm shrink-0"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-current">
                <path d="M9.5 3h5a1 1 0 0 1 1 1v4.5H20a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-4.5V20a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-4.5H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1h4.5V4a1 1 0 0 1 1-1Z" />
              </svg>
            </span>
            <span className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900">
              {BRANDING_CONFIG.pharmacyName}
            </span>
          </Link>

          {/* Zone 2: 5 Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const active =
                item.to === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 ${
                    active
                      ? 'text-emerald-950 font-semibold'
                      : 'text-slate-600 hover:text-emerald-900'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="active-nav-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-teal-600"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={CONTACT_CONFIG.phoneHref}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Now
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-800 lg:hidden hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-teal-700"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="mt-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const active =
                    item.to === '/'
                      ? pathname === '/'
                      : pathname.startsWith(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex min-h-[44px] items-center rounded-xl px-4 text-sm font-medium transition ${
                        active
                          ? 'bg-emerald-50 text-emerald-950 font-semibold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <a
                  href={CONTACT_CONFIG.phoneHref}
                  className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-900 px-4 text-sm font-semibold text-white"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Now ({CONTACT_CONFIG.phoneDisplay})
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
