import type { MedicineCategory } from '../config/branding';

export default function ClayCategoryIcon({
  category,
}: {
  category: MedicineCategory;
}) {
  switch (category) {
    case 'General Medicines':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
          <defs>
            <linearGradient id="clay-gen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#065F46" />
            </linearGradient>
          </defs>
          <rect x="8" y="8" width="48" height="48" rx="16" fill="#ECFDF5" />
          <g transform="rotate(-35 32 32)">
            <rect x="16" y="23" width="32" height="18" rx="9" fill="url(#clay-gen)" />
            <rect x="32" y="23" width="16" height="18" rx="9" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="1.5" />
            <ellipse cx="24" cy="28" rx="5" ry="2.2" fill="#FFFFFF" opacity="0.45" />
          </g>
        </svg>
      );
    case 'Diabetes Care':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
          <defs>
            <linearGradient id="clay-dia" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>
          </defs>
          <rect x="8" y="8" width="48" height="48" rx="16" fill="#F0F9FF" />
          <path d="M32 14C32 14 19 29.5 19 38a13 13 0 0 0 26 0c0-8.5-13-24-13-24Z" fill="url(#clay-dia)" />
          <ellipse cx="27" cy="36" rx="3" ry="6" fill="#FFFFFF" opacity="0.45" transform="rotate(-15 27 36)" />
        </svg>
      );
    case 'Heart Care':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
          <defs>
            <linearGradient id="clay-hrt" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#BE123C" />
            </linearGradient>
          </defs>
          <rect x="8" y="8" width="48" height="48" rx="16" fill="#FFF1F2" />
          <path d="M32 49s-16-9.8-16-21.2A9.2 9.2 0 0 1 32 22a9.2 9.2 0 0 1 16 5.8C48 39.2 32 49 32 49Z" fill="url(#clay-hrt)" />
          <path d="M22 33h5l2.5-6 4 11 2.5-5h6" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Vitamins & Supplements':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
          <defs>
            <linearGradient id="clay-vit" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <rect x="8" y="8" width="48" height="48" rx="16" fill="#FFFBEB" />
          <rect x="21" y="22" width="22" height="27" rx="7" fill="url(#clay-vit)" />
          <rect x="24" y="15" width="16" height="6" rx="2.5" fill="#92400E" />
          <rect x="25" y="30" width="14" height="10" rx="2" fill="#FFFBEB" />
        </svg>
      );
    case 'Personal Care':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
          <defs>
            <linearGradient id="clay-per" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2DD4BF" />
              <stop offset="100%" stopColor="#0F766E" />
            </linearGradient>
          </defs>
          <rect x="8" y="8" width="48" height="48" rx="16" fill="#F0FDFA" />
          <rect x="23" y="24" width="18" height="25" rx="6" fill="url(#clay-per)" />
          <path d="M32 24v-6h8" fill="none" stroke="#0F766E" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="32" cy="36" r="4" fill="#CCFBF1" />
        </svg>
      );
    case 'First Aid':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
          <defs>
            <linearGradient id="clay-aid" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F87171" />
              <stop offset="100%" stopColor="#B91C1C" />
            </linearGradient>
          </defs>
          <rect x="8" y="8" width="48" height="48" rx="16" fill="#FEF2F2" />
          <rect x="16" y="21" width="32" height="25" rx="7" fill="url(#clay-aid)" />
          <path d="M26 21v-3a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3" fill="none" stroke="#B91C1C" strokeWidth="3" />
          <path d="M32 28v11M26.5 33.5h11" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );
    case 'Healthcare Devices':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
          <defs>
            <linearGradient id="clay-dev" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#3730A3" />
            </linearGradient>
          </defs>
          <rect x="8" y="8" width="48" height="48" rx="16" fill="#EEF2FF" />
          <rect x="17" y="18" width="30" height="28" rx="8" fill="url(#clay-dev)" />
          <rect x="22" y="23" width="20" height="11" rx="3" fill="#E0E7FF" />
          <circle cx="26" cy="40" r="2.2" fill="#FFFFFF" />
          <circle cx="38" cy="40" r="2.2" fill="#34D399" />
        </svg>
      );
    case 'Mother & Baby Care':
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
          <defs>
            <linearGradient id="clay-mom" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#C084FC" />
              <stop offset="100%" stopColor="#6D28D9" />
            </linearGradient>
          </defs>
          <rect x="8" y="8" width="48" height="48" rx="16" fill="#FAF5FF" />
          <circle cx="28" cy="24" r="6" fill="url(#clay-mom)" />
          <circle cx="39" cy="28" r="4.5" fill="#A855F7" />
          <path d="M18 45c0-6.5 4.5-11 10-11s10 4.5 10 11" fill="url(#clay-mom)" />
          <path d="M33 45c0-4.5 2.8-8 6.5-8S46 40.5 46 45" fill="#A855F7" />
        </svg>
      );
  }
}
