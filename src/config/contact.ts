export interface OpeningHourRow {
  day: string;
  hours: string;
  pharmacistDesk: string;
  status: 'Regular' | 'Extended' | 'Sunday';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CONTACT_CONFIG = {
  phoneDisplay: '+91 522 400 0198',
  phoneHref: 'tel:+915224000198',
  whatsappDisplay: '+91 98390 00198 (Demo)',
  whatsappHref: 'https://wa.me/919839000198?text=Hello%20Aarogya%20Medical%20%26%20Pharmacy%20(Demo%20Enquiry)',
  email: 'care.demo@aarogyapharmacy.example',
  address:
    'Shop No. 14, Ground Floor, Vibhuti Khand Medical Plaza, Gomti Nagar, Lucknow, Uttar Pradesh 226010 (Demonstration Location)',
  landmark: 'Opposite Vibhuti Khand Diagnostic Circle, 200m from Gomti Nagar Metro Feeder Stop',
  directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Vibhuti+Khand+Gomti+Nagar+Lucknow+Uttar+Pradesh',
  coordinatesLabel: '26.8664° N, 81.0029° E (Illustrative)',
  openingHoursSummary: 'Mon – Sat: 8:00 AM – 10:00 PM | Sun: 9:00 AM – 8:00 PM',
  openingSchedule: [
    { day: 'Monday', hours: '8:00 AM – 10:00 PM', pharmacistDesk: '9:30 AM – 8:30 PM', status: 'Regular' },
    { day: 'Tuesday', hours: '8:00 AM – 10:00 PM', pharmacistDesk: '9:30 AM – 8:30 PM', status: 'Regular' },
    { day: 'Wednesday', hours: '8:00 AM – 10:00 PM', pharmacistDesk: '9:30 AM – 8:30 PM', status: 'Regular' },
    { day: 'Thursday', hours: '8:00 AM – 10:00 PM', pharmacistDesk: '9:30 AM – 8:30 PM', status: 'Regular' },
    { day: 'Friday', hours: '8:00 AM – 10:00 PM', pharmacistDesk: '9:30 AM – 8:30 PM', status: 'Regular' },
    { day: 'Saturday', hours: '8:00 AM – 10:30 PM', pharmacistDesk: '9:30 AM – 8:30 PM', status: 'Extended' },
    { day: 'Sunday', hours: '9:00 AM – 8:00 PM', pharmacistDesk: '10:00 AM – 4:00 PM', status: 'Sunday' },
  ] as OpeningHourRow[],
  faqs: [
    {
      id: 'faq-availability',
      question: 'How can I check medicine availability?',
      answer:
        'Visit the Medicines & Availability page or use the Smart Medicine Search bar on the homepage. You can search by brand name or generic composition and filter by category, manufacturer, dosage form, strength, or current demonstration stock status.',
    },
    {
      id: 'faq-pharmacist',
      question: 'How can I contact the pharmacist?',
      answer:
        'Our Chief Registered Pharmacist desk is available Monday to Saturday (9:30 AM – 8:30 PM) and Sunday (10:00 AM – 4:00 PM). You can view full credentials on the About Us page or reach out via the demonstration phone number and enquiry form on the Contact page.',
    },
    {
      id: 'faq-stock-updates',
      question: 'How frequently is medicine stock updated?',
      answer:
        'In this demonstration pharmacy workflow, inventory availability is refreshed on a weekly audit schedule and timestamped on the Home bar, Medicines catalogue, and Drug Licence & FSDA Disclosure page.',
    },
    {
      id: 'faq-licence',
      question: 'Where can I view pharmacy licence information?',
      answer:
        'Navigate to the Licence & Compliance page (/compliance) to inspect structured drug licence information, registered pharmacist disclosure, an illustrative watermarked sample document preview, and Uttar Pradesh FSDA reference links.',
    },
    {
      id: 'faq-qr',
      question: 'How can I scan the pharmacy QR code?',
      answer:
        'Point any smartphone camera at the QR standee displayed on the Home page, Compliance page, or at the physical pharmacy counter to open the live pharmacy portal instantly. Store staff can also download the QR as a PNG or print the counter standee.',
    },
    {
      id: 'faq-prices',
      question: 'How can I confirm medicine prices?',
      answer:
        'Every entry in our catalogue lists an illustrative sample MRP and sample selling price clearly labeled as demonstration data. For actual retail purchases at a live medical store, always confirm the printed MRP and batch invoice directly at the counter.',
    },
    {
      id: 'faq-unavailable',
      question: 'Can I enquire about unavailable medicines?',
      answer:
        'Yes. If a medicine shows Out of Stock or does not appear in the catalogue, use the Medicine Enquiry CTA on the Medicines page or the Contact & Enquiry form to send the medicine name and check restock availability without sharing sensitive medical history.',
    },
  ] as FaqItem[],
  enquiryCategories: [
    'Medicine Availability Enquiry',
    'Generic Alternative Information',
    'Pharmacy Hours & Directions',
    'Drug Licence / Compliance Query',
    'Hospital / Clinic Bulk Information',
    'General Pharmacy Support',
  ],
};
