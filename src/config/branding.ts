export interface TenantBrandingConfig {
  tenantId: string;
  pharmacyName: string;
  shortName: string;
  tagline: string;
  cityRegion: string;
  demoNotice: string;
  developer: {
    name: string;
    website: string;
    attribution: string;
  };
  images: {
    interiorHero: string;
    pharmacistPortrait: string;
    exterior: string;
    shelvesStorage: string;
    consultationCounter: string;
    medicinePackaging: string;
  };
}

export const BRANDING_CONFIG: TenantBrandingConfig = {
  tenantId: 'demo-up-aarogya-001',
  pharmacyName: 'Aarogya Medical & Pharmacy',
  shortName: 'Aarogya Pharmacy',
  tagline: 'Modern Pharmacy. Transparent Healthcare.',
  cityRegion: 'Gomti Nagar, Lucknow, Uttar Pradesh',
  demoNotice:
    'Illustrative demonstration showcase for Uttar Pradesh medical stores and hospital pharmacies — all credentials, stock counts, and prices shown are fictional sample records.',
  developer: {
    name: 'GyanVaniAI Technologies',
    website: 'https://www.gyanvaniai.com',
    attribution: 'Designed & Developed by GyanVaniAI Technologies',
  },
  images: {
    interiorHero: '/src/assets/images/pharmacy_interior_hero_1796960489942.jpg',
    pharmacistPortrait: '/src/assets/images/pharmacist_portrait_1796960491059.jpg',
    exterior: '/src/assets/images/pharmacy_exterior_1796960490082.jpg',
    shelvesStorage: '/src/assets/images/pharmacy_shelves_storage_1796960492338.jpg',
    consultationCounter: '/src/assets/images/pharmacy_consultation_counter_1796960491513.jpg',
    medicinePackaging: '/src/assets/images/medicine_packaging_showcase_1796960493915.jpg',
  },
};

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  aspect: 'wide' | 'standard' | 'tall';
}

export const PHARMACY_GALLERY: GalleryItem[] = [
  {
    id: 'gal-exterior',
    title: 'Pharmacy Exterior & Entrance',
    category: 'Storefront',
    caption: 'Step-free glass facade with clear public information display at Gomti Nagar demo showcase.',
    image: BRANDING_CONFIG.images.exterior,
    aspect: 'standard',
  },
  {
    id: 'gal-interior',
    title: 'Main Dispensing Hall',
    category: 'Interior',
    caption: 'Sunlit retail dispensing hall with backlit shelving and dedicated patient assistance bays.',
    image: BRANDING_CONFIG.images.interiorHero,
    aspect: 'wide',
  },
  {
    id: 'gal-shelves',
    title: 'Cold-Chain & Medicine Storage',
    category: 'Storage',
    caption: 'Temperature-monitored 2°C–8°C refrigeration cabinets and batch-indexed clinical racks.',
    image: BRANDING_CONFIG.images.shelvesStorage,
    aspect: 'standard',
  },
  {
    id: 'gal-counter',
    title: 'Pharmacist Consultation & Billing Counter',
    category: 'Consultation',
    caption: 'Frosted glass consultation desk with tabletop QR information standee for instant catalogue lookup.',
    image: BRANDING_CONFIG.images.consultationCounter,
    aspect: 'standard',
  },
  {
    id: 'gal-packaging',
    title: 'Verified Pharmaceutical Packaging',
    category: 'Quality',
    caption: 'Sealed manufacturer packaging audited for batch numbers, expiry dates, and MRP clarity.',
    image: BRANDING_CONFIG.images.medicinePackaging,
    aspect: 'standard',
  },
  {
    id: 'gal-pharmacist',
    title: 'Registered Pharmacist Desk',
    category: 'Care Team',
    caption: 'On-duty registered pharmacist providing prescription verification and storage guidance.',
    image: BRANDING_CONFIG.images.pharmacistPortrait,
    aspect: 'tall',
  },
];

export const MEDICINE_CATEGORIES = [
  {
    id: 'General Medicines',
    title: 'General Medicines',
    subtitle: 'Fever, pain relief, allergy & everyday essentials',
    tint: 'from-emerald-50 to-teal-50',
    accent: '#064E3B',
  },
  {
    id: 'Diabetes Care',
    title: 'Diabetes Care',
    subtitle: 'Oral hypoglycaemics, insulin pens & test strips',
    tint: 'from-sky-50 to-cyan-50',
    accent: '#0284C7',
  },
  {
    id: 'Heart Care',
    title: 'Heart Care',
    subtitle: 'Blood pressure, lipid & cardiac support medicines',
    tint: 'from-rose-50 to-pink-50',
    accent: '#BE123C',
  },
  {
    id: 'Vitamins & Supplements',
    title: 'Vitamins & Supplements',
    subtitle: 'Vitamin D3, B-Complex, Calcium & daily nutrition',
    tint: 'from-amber-50 to-orange-50',
    accent: '#B45309',
  },
  {
    id: 'Personal Care',
    title: 'Personal Care',
    subtitle: 'Dermatology cleansers, oral hygiene & skin care',
    tint: 'from-teal-50 to-mint-glass/60',
    accent: '#0D9488',
  },
  {
    id: 'First Aid',
    title: 'First Aid',
    subtitle: 'Antiseptics, sterile dressings, bandages & burn gels',
    tint: 'from-red-50 to-rose-50',
    accent: '#DC2626',
  },
  {
    id: 'Healthcare Devices',
    title: 'Healthcare Devices',
    subtitle: 'BP monitors, glucometers, pulse oximeters & nebulizers',
    tint: 'from-indigo-50 to-sky-50',
    accent: '#4F46E5',
  },
  {
    id: 'Mother & Baby Care',
    title: 'Mother & Baby Care',
    subtitle: 'Prenatal supplements, gentle baby care & feeding aids',
    tint: 'from-violet-50 to-fuchsia-50',
    accent: '#7C3AED',
  },
] as const;

export type MedicineCategory = (typeof MEDICINE_CATEGORIES)[number]['id'];
