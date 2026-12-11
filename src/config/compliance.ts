export interface StockUpdateEntry {
  id: string;
  date: string;
  window: string;
  itemsAudited: number;
  inStockCount: number;
  limitedCount: number;
  outOfStockCount: number;
  notes: string;
}

export interface HospitalPriceDisclosureRow {
  id: string;
  medicineName: string;
  genericName: string;
  packSize: string;
  samplePurchasePrice: number;
  sampleConsumerPrice: number;
  sampleMrp: number;
  lastUpdated: string;
}

export const COMPLIANCE_CONFIG = {
  demoBanner:
    'DEMONSTRATION RECORD ONLY — All pharmacy licence numbers, registration IDs, addresses, stock audits, and prices on this page are fictional sample data created for presentation by GyanVaniAI Technologies.',
  registration: {
    storeName: 'Aarogya Medical & Pharmacy (Demo Store)',
    address:
      'Ground Floor, Shop No. 14, Vibhuti Khand Medical Plaza, Gomti Nagar, Lucknow, Uttar Pradesh – 226010 (Sample Address)',
    licenceHolderName: 'Aarogya Healthcare Retail Partners (Fictional Entity)',
    drugLicenceNumbers: 'UP-LKO-DEMO-20/2026-00418 & UP-LKO-DEMO-21/2026-00419',
    licenceCategory: 'Retail Drug Licence — Form 20 & Form 21 (Sample Demonstration)',
    issuingAuthority: 'Assistant Commissioner (Drugs), Lucknow Division (Illustrative)',
    issueDate: '15 January 2024 (Sample)',
    validityInfo: 'Valid through 14 January 2029 (Illustrative 5-Year Retention Cycle)',
    contactPhone: '+91 522 400 0198 (Demo)',
    contactEmail: 'compliance.demo@aarogyapharmacy.example',
    gstinSample: '09AAACA0000A1Z5 (Sample Format)',
  },
  lastStockUpdate: '10 Dec 2026, 09:15 AM IST (Demo)',
  weeklyStockHistory: [
    {
      id: 'upd-1',
      date: '10 Dec 2026',
      window: '09:15 AM IST',
      itemsAudited: 44,
      inStockCount: 33,
      limitedCount: 7,
      outOfStockCount: 4,
      notes: 'Routine weekly catalogue refresh completed; cold-chain insulin lots verified.',
    },
    {
      id: 'upd-2',
      date: '03 Dec 2026',
      window: '09:30 AM IST',
      itemsAudited: 44,
      inStockCount: 35,
      limitedCount: 6,
      outOfStockCount: 3,
      notes: 'Winter respiratory & vitamin formulations restocked; expired batch check passed.',
    },
    {
      id: 'upd-3',
      date: '26 Nov 2026',
      window: '09:10 AM IST',
      itemsAudited: 44,
      inStockCount: 34,
      limitedCount: 6,
      outOfStockCount: 4,
      notes: 'Cardiac and diabetes maintenance stock updated with manufacturer MRP sheets.',
    },
    {
      id: 'upd-4',
      date: '19 Nov 2026',
      window: '09:20 AM IST',
      itemsAudited: 44,
      inStockCount: 36,
      limitedCount: 5,
      outOfStockCount: 3,
      notes: 'Full digital catalogue reconciliation and QR counter standee verification.',
    },
  ] as StockUpdateEntry[],
  hospitalPriceDisclosure: [
    {
      id: 'hp-1',
      medicineName: 'AaroPar 650',
      genericName: 'Paracetamol 650 mg',
      packSize: 'Strip of 15 Tablets',
      samplePurchasePrice: 18.5,
      sampleConsumerPrice: 27.0,
      sampleMrp: 33.75,
      lastUpdated: '10 Dec 2026',
    },
    {
      id: 'hp-2',
      medicineName: 'GlucoMet SR 500',
      genericName: 'Metformin Hydrochloride SR 500 mg',
      packSize: 'Strip of 20 Tablets',
      samplePurchasePrice: 28.0,
      sampleConsumerPrice: 41.5,
      sampleMrp: 52.0,
      lastUpdated: '10 Dec 2026',
    },
    {
      id: 'hp-3',
      medicineName: 'CardioTel 40',
      genericName: 'Telmisartan 40 mg',
      packSize: 'Strip of 15 Tablets',
      samplePurchasePrice: 94.0,
      sampleConsumerPrice: 132.0,
      sampleMrp: 165.0,
      lastUpdated: '10 Dec 2026',
    },
    {
      id: 'hp-4',
      medicineName: 'AtorvaLip 10',
      genericName: 'Atorvastatin 10 mg',
      packSize: 'Strip of 15 Tablets',
      samplePurchasePrice: 52.0,
      sampleConsumerPrice: 74.0,
      sampleMrp: 92.5,
      lastUpdated: '10 Dec 2026',
    },
    {
      id: 'hp-5',
      medicineName: 'PantoShield 40',
      genericName: 'Pantoprazole 40 mg',
      packSize: 'Strip of 15 Tablets',
      samplePurchasePrice: 66.0,
      sampleConsumerPrice: 96.0,
      sampleMrp: 124.0,
      lastUpdated: '10 Dec 2026',
    },
    {
      id: 'hp-6',
      medicineName: 'AzithroCare 500',
      genericName: 'Azithromycin 500 mg',
      packSize: 'Strip of 5 Tablets',
      samplePurchasePrice: 72.0,
      sampleConsumerPrice: 102.0,
      sampleMrp: 128.0,
      lastUpdated: '10 Dec 2026',
    },
  ] as HospitalPriceDisclosureRow[],
  fsdaInfo: {
    authorityName: 'Food Safety and Drug Administration (FSDA), Government of Uttar Pradesh',
    officialUrl: 'https://fsdaup.gov.in/',
    configurableItems: [
      'Prominent public display of valid Retail / Hospital Drug Licence (Form 20, 21, 20C or applicable forms) at the pharmacy counter and public website.',
      'Display of Registered Pharmacist full name, qualification, state council registration number, and on-duty hours.',
      'Regular medicine stock availability updates and clear distinction between prescription-only (Schedule H/H1) and over-the-counter items.',
      'Optional hospital pharmacy procurement and consumer price disclosure templates where mandated for attached hospital dispensaries.',
    ],
    mandatoryDisclaimer:
      'This website is a demonstration. Actual regulatory obligations must be verified against applicable official government orders and instructions from the relevant licensing authority.',
  },
};
