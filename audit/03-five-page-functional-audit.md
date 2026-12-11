# 03 — Five-Page Functional & Regulatory Audit

> **Audit Scope:** Page-by-page verification of all five required public routes (plus the user-approved dedicated medicine detail route `/medicines/:id`).  
> **Live Verification Viewport Matrix:** Desktop `1440×900` and Mobile `390×844` in headless Chromium (`http://localhost:3000`). Zero console errors and zero uncaught page errors across all routes.

---

## Page 1: Home / Landing Page (`/`)
- **Primary Files:** `/src/pages/HomePage.tsx` (579 lines), `/src/components/three/PharmacyScene.tsx` (647 lines), `/src/components/Navbar.tsx` (148 lines), `/src/components/Footer.tsx` (178 lines)
- **Live Runtime Metrics:** HTTP `200`, Document Title `"Aarogya Medical & Pharmacy — Modern Transparent Healthcare"`, H1 `"Better Healthcare Begins With Trusted Medicines."`, Desktop & Mobile horizontal overflow: **None**, Console/Page Errors: **0**, Login Wall: **None**.

### Existing Features
- Interactive Three.js 3D medical showcase with reduced-motion fallback (`PharmacyScene.tsx:88`) and WebGL cleanup.
- Floating Liquid Glass sticky navbar with active route indicator, 5 primary links, Call Now CTA, and responsive mobile menu.
- Live quick-search bar with instant dropdown suggestions linking directly to `/medicines/:id` and `/medicines`.
- 8-category Medicine Bento Grid linking cleanly into filtered `/medicines?category=...` views.
- Pharmacy Highlights, Registered Pharmacist preview card, 6-photo Pharmacy Gallery (all locally bundled images), Trust/Transparency preview banner, and global Footer with mini QR code and GyanVaniAI Technologies attribution.

### Missing Features
- `PHARMACIST_CONFIG.councilName` (`Uttar Pradesh Pharmacy Council`) is omitted from the Home pharmacist preview card (`HomePage.tsx:479-492`).
- No top-of-page "Skip to main content" keyboard accessibility link.

### Partial Features
- Footer mini QR code encodes `window.location.origin` (`http://localhost:3000` in dev) rather than reading a configurable `VITE_PUBLIC_SITE_URL` environment variable.
- Below-the-fold gallery images use `loading="lazy"` (`ImageWithFallback.tsx:15`) — good for performance, verified assets exist locally in `/src/assets/images/` and are copied into `dist/` by `vite.config.ts:15-29`.

### Broken Functionality
- **None observed.**

### Government Disclosure Coverage
- Displays pharmacy name, demo disclaimer, pharmacist preview (name, photo, reg no., qualification), licence preview summary, and direct CTAs to `/medicines` and `/compliance`. Appropriate summary layer for a landing page.

### UI & Responsive Issues
- Zero horizontal overflow at `1440×900` and `390×844`. Typography scale, contrast on solid cards, and glass navbar legibility are clean.

### Recommended Improvements
1. Render `PHARMACIST_CONFIG.councilName` on the pharmacist preview card.
2. Allow configuring canonical deployment URL for Footer QR code.
3. Add a visually hidden `Skip to main content` link in `App.tsx`.

- **Page 1 Implementation Score:** **`93 / 100`**

---

## Page 2: Medicines & Availability (`/medicines` + Dedicated Detail Route `/medicines/:id`)
- **Primary Files:** `/src/pages/MedicinesPage.tsx` (836 lines), `/src/pages/MedicineDetailPage.tsx` (475 lines), `/src/config/medicines.ts` (791 lines, 44 items), `/src/utils/catalogue.ts` (253 lines)
- **Live Runtime Metrics:**
  - `/medicines`: HTTP `200`, H1 `"Find Your Medicines"`, Desktop & Mobile overflow: **None**, live search `"Dolo"` matched `Dolo-650`, 0 console errors.
  - `/medicines/med-001`: HTTP `200`, H1 `"Dolo-650"`, verification bar + related medicines rendered, Desktop & Mobile overflow: **None**, 0 console errors.

### Existing Features
- 44 realistic sample medicines across all 8 categories (33 In Stock, 7 Limited Stock, 4 Out of Stock).
- Solid, high-contrast desktop table (`MedicinesPage.tsx:565-670`) + responsive mobile card grid (`MedicinesPage.tsx:672-780`).
- Live search across brand name, generic composition, manufacturer, and category; multi-facet filtering (Category, Availability, Prescription Rx/OTC); sorting (Name A–Z, Price Low–High, Price High–Low, Availability); active filter chips & reset button.
- Dedicated full-page detail view (`/medicines/:id`) replacing the old popup modal per user approval, featuring complete specifications, storage note, Rx dispensing advisory, pharmacy licence & pharmacist verification bar, and related medicines.
- Pure filtering/sorting/summary logic decoupled into `src/utils/catalogue.ts` with 10 passing unit tests (`tests/catalogue.test.mjs`).

### Missing Features
- **Numeric `stockQuantity` (and `stockUnit`) field is completely missing** from `MedicineRecord` (`medicines.ts:6-22`), the catalogue table, mobile cards, and `/medicines/:id`.
- **Automatic stale-inventory warning (>7 days)** is missing; `lastUpdated` is a static non-ISO display string (`'10 Dec 2026'`).
- No separate `brandName` vs `medicineName` distinction in schema (uses single `name` field).

### Partial Features
- Stock counts and timestamps are hardcoded static demo records (`DEMO ONLY`), lacking a configurable JSON/CSV weekly import layer for real pharmacies.
- Prescription badge distinguishes `Rx Required` vs `OTC`, without optional Schedule H / H1 / C / C(1) sub-classification.

### Broken Functionality
- **None observed.** *(Note: Audit Section 11 lists "Medicine details modal" — this was intentionally replaced by `/medicines/:id` following explicit user direction prior to this audit, which is functionally intact and improves deep-linking.)*

### Government Disclosure Coverage
- Strong coverage of generic composition, manufacturer, strength, pack size, MRP vs selling price (all selling prices <= MRP), Rx/OTC status, and last-updated timestamp.
- Gap on reported UP FSDA 2026 weekly stock readiness (`REGULATORY VERIFICATION PENDING`): lacks numeric `stockQuantity` and automated >7-day stale-stock flag.

### UI & Responsive Issues
- Zero overflow on desktop and mobile; solid white/slate table styling ensures crisp readability without low-contrast transparency.

### Recommended Improvements
1. Add `stockQuantity` & `stockUnit` (clearly labelled sample in demo) to `MedicineRecord` and display in table, cards, and detail page.
2. Convert `lastUpdated` to ISO 8601 (`lastUpdatedIso`) and compute automatic >7-day stale-inventory warning banners.
3. Clarify `Medicine / Brand Name` header and optionally add Schedule H/H1 metadata.

- **Page 2 Implementation Score:** **`84 / 100`**

---

## Page 3: About Us & Pharmacist (`/about`)
- **Primary Files:** `/src/pages/AboutPage.tsx` (503 lines), `/src/config/pharmacist.ts` (41 lines), `/src/components/PharmacyMediaStudio.tsx` (536 lines)
- **Live Runtime Metrics:** HTTP `200`, H1 `"Committed to Your Health and Wellbeing."`, 10 images all loaded cleanly (`brokenImgsCount: 0`), Desktop & Mobile overflow: **None**, Console/Page Errors: **0**.

### Existing Features
- Pharmacy overview, core healthcare transparency values, cold-chain & ethical dispensing standards, and interactive photo gallery (`PHARMACY_GALLERY`).
- Dedicated Registered Pharmacist spotlight showcasing Dr. Rajesh Kumar Verma (fictional demo profile) with portrait photograph, qualification, registration number, duty hours, spoken languages, clinical focus areas, and explicit demo credentials badge.
- Optional AI showcase component (`PharmacyMediaStudio`) allowing GyanVaniAI demo presenters to generate illustrative pharmacy visuals/videos via server-side `/api/gemini/*` proxy.

### Missing Features
- **`PHARMACIST_CONFIG.councilName` (`Uttar Pradesh Pharmacy Council (Illustrative)`) is NOT rendered** in the Pharmacist profile section (`AboutPage.tsx:285-340`), despite existing in `pharmacist.ts:25`.

### Partial Features
- `PharmacyMediaStudio` is a sales-demo enhancement rather than a regulatory pharmacy feature; it requires the Express server (`server.ts`) and `GEMINI_API_KEY` to execute live generation.

### Broken Functionality
- **None observed.**

### Government Disclosure Coverage
- Covers pharmacist name, photo, registration number, qualification, duty hours, and explicit demo labelling; missing rendered State Pharmacy Council authority name.

### UI & Responsive Issues
- Zero overflow across desktop and mobile; strong visual hierarchy and crisp card legibility.

### Recommended Improvements
1. Render `PHARMACIST_CONFIG.councilName` prominently alongside the pharmacist registration number.
2. Put `PharmacyMediaStudio` behind an optional feature flag (`VITE_ENABLE_DEMO_AI_TOOLS`) so production pharmacy sites remain lean and static-deployable.

- **Page 3 Implementation Score:** **`88 / 100`**

---

## Page 4: Drug Licence & FSDA Disclosure (`/compliance`)
- **Primary Files:** `/src/pages/CompliancePage.tsx` (552 lines), `/src/config/compliance.ts` (158 lines), `/src/components/QrStandeeCard.tsx` (252 lines), `/src/components/GeminiRegulatorySearch.tsx` (210 lines)
- **Live Runtime Metrics:** HTTP `200`, H1 `"Pharmacy Transparency & Public Information"`, 2 live QR PNG images rendered (`480×480` standee + `140×140` footer), clicking `Download QR PNG` downloaded `aarogya-pharmacy-qr-standee.png` cleanly, Desktop & Mobile overflow: **None**, Console/Page Errors: **0**.

### Existing Features
- Prominent top `DEMONSTRATION RECORD ONLY` banner and mandatory legal disclaimer pointing directly to `https://fsdaup.gov.in/`.
- Structured Pharmacy Registration Details table displaying Store Name, Address, Licence Holder, Drug Licence Numbers (Form 20 & Form 21), Category, Issuing Authority, Issue Date, Validity Info, Contact Phone/Email, and sample GSTIN.
- Interactive Drug Licence Document Preview with bold diagonal watermark **`SAMPLE — NOT A VALID LICENCE`** (zero fabricated government seals or logos).
- Pharmacist Disclosure Card with portrait, name, qualification, registration number, and duty hours.
- Weekly Stock Update Transparency section with timestamp and 4-week illustrative audit history log.
- Hospital Pharmacy Price Disclosure demonstration table (Purchase Price, Consumer Price, MRP, Last Updated).
- Functional Counter QR Standee Card (`QrStandeeCard`) with real `qrcode`-generated PNG, Copy Link, Print Standee, and Download QR PNG.
- Optional live regulatory reference search widget (`GeminiRegulatorySearch`) proxied via `/api/gemini/regulatory-search`.

### Missing Features
- **Public Website URL row** is missing from the Pharmacy Registration Details table (`CompliancePage.tsx:27-40`).
- **Pharmacist Registration Authority (`councilName`)** is missing from the Pharmacist Disclosure Card (`CompliancePage.tsx:221-246`).
- **Manufacturer Name column** is missing from the Hospital Pharmacy Price Disclosure table (`compliance.ts:12-21`, `CompliancePage.tsx:397-436`).
- **CDSCO PvPI ADR Reporting QR Code & Toll-Free Helpline (`1800-180-3024`)** disclosure block (CDSCO Circular dated 20 Nov 2025) is missing.
- **Automatic Stale Inventory Indicator (>7 days)** is missing from the Weekly Stock Update section.

### Partial Features
- **Retail vs Hospital Pharmacy separation:** Hospital PTR/PTC table is always shown alongside a Retail Form 20/21 demo licence without a `pharmacyType` toggle (`Retail Medical Store` vs `Hospital Pharmacy`).
- **PTR / PTC terminology:** Table headers say `Sample Purchase Price` and `Sample Consumer Price` without explicit `(PTR)` / `(PTC)` abbreviations.
- **QR Standee URL config & PNG truncation:** QR encodes `window.location.origin` instead of configurable `VITE_PUBLIC_SITE_URL`, and `QrStandeeCard.tsx:71` slices PNG caption text at 56 characters (`siteUrl.slice(0, 56)`).

### Broken Functionality
- **None observed.** (All buttons, tabs/cards, external links, and PNG downloads work smoothly.)

### Government Disclosure Coverage
- Strongest compliance page in the app: zero deceptive seals, clear disclaimers, structured licence/pharmacist/stock/QR sections. Closing the 5 missing/partial items above will elevate it to full readiness pending official UP FSDA PDF verification.

### UI & Responsive Issues
- Zero overflow at desktop and mobile; solid cards make all regulatory tables cleanly scannable.

### Recommended Improvements
1. Add `Public Website URL` row to registration table and `PHARMACIST_CONFIG.councilName` to pharmacist card.
2. Add `manufacturerName` + `(PTR)` / `(PTC)` labels to Hospital Price Disclosure table, gated by a `pharmacyType: 'retail' | 'hospital'` config/demo switch.
3. Add a CDSCO PvPI ADR Reporting section (`1800-180-3024` + IPC reference).
4. Add automatic >7-day stale stock warning logic.
5. Make QR URL configurable via `VITE_PUBLIC_SITE_URL` and fix 56-char PNG caption truncation.

- **Page 4 Implementation Score:** **`79 / 100`**

---

## Page 5: Contact & Enquiry (`/contact`)
- **Primary Files:** `/src/pages/ContactPage.tsx` (714 lines), `/src/config/contact.ts` (88 lines)
- **Live Runtime Metrics:** HTTP `200`, H1 `"We Are Here to Help."`, empty form submission triggered inline validation (`10` error indicators), `contactQrCount = { mainQr: 0, footerQr: 1 }`, Desktop & Mobile overflow: **None**, Console/Page Errors: **0**.

### Existing Features
- Direct Call, WhatsApp, Email, and Google Maps direction cards with `rel="noopener noreferrer"` on all external links.
- Clear pharmacy opening hours, emergency night-duty disclaimer, and sample Gomti Nagar location map card.
- Client-side validated Enquiry Form with explicit **Patient Privacy & Prescription Safety Warning** instructing visitors not to submit prescriptions, Aadhaar numbers, or private medical records, and clearly confirming local demo-only validation.
- Store FAQ accordion answering common medicine availability, prescription, and QR access questions.

### Missing Features
- **No dedicated QR Access / Counter QR Standee section in `<main>`** (`contactQrCount.mainQr === 0`), even though Route 5 is positioned as **Contact & QR Access**. Visitors must scroll to the global `Footer` to see the small `140×140` QR preview.
- Missing CDSCO PvPI ADR Toll-Free Helpline (`1800-180-3024`) quick-reference card alongside pharmacy emergency/support contacts.

### Partial Features
- Contact phone numbers vary slightly across config files (`contact.ts` vs `compliance.ts` `+91 522 400 0198` vs `pharmacist.ts` `+91 522 400 0199`) without labelling them as Desk / Compliance / Pharmacist extensions.

### Broken Functionality
- **None observed.**

### Government Disclosure Coverage
- Covers pharmacy contact info, licensed premises address, operating hours, and demo privacy disclaimers; would benefit from a dedicated Counter QR Access block and PvPI helpline mention.

### UI & Responsive Issues
- Zero overflow across desktop and mobile; clear accessible form controls and contrast.

### Recommended Improvements
1. Embed a compact `QrStandeeCard` / "Scan or Download Counter QR" section directly on `/contact`.
2. Add the CDSCO PvPI ADR helpline (`1800-180-3024`) notice card.
3. Clearly label desk vs pharmacist extension numbers across config files.

- **Page 5 Implementation Score:** **`86 / 100`**

---

## Five-Page Score Summary

| Page / Route | Functional & Compliance Readiness Score | Primary Gaps |
| :--- | :---: | :--- |
| **1. Home (`/`)** | **93 / 100** | Council name omitted on preview card; skip-to-content link |
| **2. Medicines (`/medicines` & `/medicines/:id`)** | **84 / 100** | Missing numeric `stockQuantity`, missing >7-day stale warning, non-ISO date |
| **3. About & Pharmacist (`/about`)** | **88 / 100** | `councilName` unused in UI; feature-flag optional AI Studio |
| **4. Licence & Compliance (`/compliance`)** | **79 / 100** | Missing Website URL row, `councilName`, Hospital `manufacturerName`, Retail/Hospital toggle, PvPI ADR card, stale stock alert, configurable QR URL |
| **5. Contact & QR Access (`/contact`)** | **86 / 100** | Missing dedicated QR Access block in main page content; missing PvPI helpline |
| **Average Five-Page Score** | **86.0 / 100** | Strong UI/UX & architecture; targeted regulatory metadata & security hardening needed |
