import { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollProgressBar from './components/ScrollProgressBar';
import HomePage from './pages/HomePage';
import MedicinesPage from './pages/MedicinesPage';
import MedicineDetailPage from './pages/MedicineDetailPage';
import AboutPage from './pages/AboutPage';
import CompliancePage from './pages/CompliancePage';
import ContactPage from './pages/ContactPage';
import { MEDICINES_DATA } from './config/medicines';
import { getMedicineById } from './utils/catalogue';

const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Aarogya Medical & Pharmacy — Modern Transparent Healthcare',
    description:
      'Discover medicine availability, pharmacist credentials, and public pharmacy disclosures at Aarogya Medical & Pharmacy (Demo).',
  },
  '/medicines': {
    title: 'Medicines & Availability — Aarogya Medical & Pharmacy',
    description:
      'Search 44 demonstration medicines by brand, generic salt, manufacturer, dosage form, strength, and availability.',
  },
  '/about': {
    title: 'About Us & Pharmacist — Aarogya Medical & Pharmacy',
    description:
      'Meet our registered pharmacist, explore our modern pharmacy facilities, story, gallery, and core healthcare values.',
  },
  '/compliance': {
    title: 'Drug Licence & FSDA Disclosure — Aarogya Medical & Pharmacy',
    description:
      'Access structured sample drug licence details, pharmacist disclosure, weekly stock audits, QR standee, and UP FSDA reference links.',
  },
  '/contact': {
    title: 'Contact & Enquiry — Aarogya Medical & Pharmacy',
    description:
      'Contact our demonstration pharmacy desk for medicine availability, store timings, directions, and general enquiries.',
  },
};

function RouteShell() {
  const location = useLocation();

  useEffect(() => {
    let meta = ROUTE_META[location.pathname] || ROUTE_META['/'];
    if (location.pathname.startsWith('/medicines/')) {
      const medId = location.pathname.slice('/medicines/'.length);
      const med = getMedicineById(MEDICINES_DATA, medId);
      meta = med
        ? {
            title: `${med.name} (${med.strength}) — Aarogya Medical & Pharmacy`,
            description: `${med.name} (${med.genericName}) — illustrative availability, pack details, and public storage information at Aarogya Medical & Pharmacy (Demo).`,
          }
        : {
            title: 'Medicine Not Found — Aarogya Medical & Pharmacy',
            description:
              'Browse 44 demonstration medicines at Aarogya Medical & Pharmacy.',
          };
    }

    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }

    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      const target = document.querySelector(location.hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <ScrollProgressBar />
      <Navbar />
      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/medicines" element={<MedicinesPage />} />
              <Route path="/medicines/:id" element={<MedicineDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/compliance" element={<CompliancePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteShell />
    </BrowserRouter>
  );
}
