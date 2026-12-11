import { BRANDING_CONFIG } from './branding';

export interface PharmacistProfileConfig {
  fullName: string;
  role: string;
  qualification: string;
  registrationNumber: string;
  councilName: string;
  experienceYears: string;
  availabilityHours: string;
  languages: string[];
  email: string;
  phone: string;
  photo: string;
  bio: string;
  focusAreas: string[];
  demoLabel: string;
}

export const PHARMACIST_CONFIG: PharmacistProfileConfig = {
  fullName: 'Dr. Rajesh Kumar Verma',
  role: 'Chief Registered Pharmacist (Fictional Demo Profile)',
  qualification: 'M.Pharm (Clinical Pharmacy), B.Pharm',
  registrationNumber: 'UPPC-DEMO-2016-048291 (Sample)',
  councilName: 'Uttar Pradesh Pharmacy Council (Illustrative)',
  experienceYears: '11+ Years (Illustrative Retail & Hospital Pharmacy)',
  availabilityHours: 'Mon – Sat: 9:30 AM – 8:30 PM | Sun: 10:00 AM – 4:00 PM',
  languages: ['Hindi', 'English', 'Awadhi'],
  email: 'pharmacist.demo@aarogyapharmacy.example',
  phone: '+91 522 400 0199 (Demo)',
  photo: BRANDING_CONFIG.images.pharmacistPortrait,
  bio: 'Dedicated to transparent dispensing, accurate prescription verification, cold-chain integrity, and helping families understand generic compositions and medicine storage instructions with patience and clarity.',
  focusAreas: [
    'Prescription Verification & Dispensing Accuracy',
    'Cold-Chain Insulin & Vaccine Storage Monitoring',
    'Generic Composition & Label Clarity Support',
    'Chronic Care Refill Coordination & Stock Transparency',
  ],
  demoLabel: 'Fictional Demonstration Credentials — Not a Real Licensee',
};
