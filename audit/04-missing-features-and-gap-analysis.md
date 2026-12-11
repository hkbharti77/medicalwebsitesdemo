# 04 — Missing Features & Gap Analysis (P0 / P1 / P2 / P3)

> **Audit Mode:** Verification Only — No source files have been altered.  
> **Prioritisation Criteria:**
> - **P0 (Critical Regulatory / Security):** Security hardening gaps on live server routes or critical anti-misrepresentation defects.
> - **P1 (Important Missing / Partial Requirement):** Missing regulatory/disclosure metadata, stock quantity/staleness controls, retail-vs-hospital separation, PvPI helpline disclosure, and configurable QR domain.
> - **P2 (Functional / Usability Improvement):** Contact page QR access block, PTR/PTC explicit labels, PNG standee URL wrapping, medicine brand-name header clarity, and feature-flagging optional AI demo widgets.
> - **P3 (Optional Design / SEO Enhancement):** Dedicated 404 page, absolute sitemap URLs, skip-to-content link, Schedule H/H1 metadata, and minor code polish.

---

## Priority P0 — Critical Security & Operational Hardening

### GAP-P0-01: Server-Side API Hardening (`mimeType` Allowlist, Scoped JSON Body Limit & Rate Limiting)
- **Exact Affected File:** `/server.ts` (lines `67`, `75–285`, `236`)
- **Existing Implementation:**
  - Line `67`: `app.use(express.json({ limit: '25mb' }))` applies a 25 MB JSON payload cap globally across all Express routes.
  - Line `236`: `/api/gemini/video` accepts `req.body.mimeType` (string) directly without allowlist validation before forwarding inline image data.
  - Lines `75–285`: `/api/gemini/regulatory-search`, `/api/gemini/image`, and `/api/gemini/video` have no per-IP request rate limiting.
- **Required Implementation:**
  - Restrict global `express.json()` limit to `1mb` and mount a route-scoped `15mb` JSON parser exclusively on `/api/gemini/video`.
  - Allowlist `mimeType` strictly to `['image/png', 'image/jpeg', 'image/webp']` and validate base64 payload size.
  - Add lightweight in-memory per-IP rate limiting (e.g., 20 requests / 15 min for search, 5 requests / 15 min for image/video) on `/api/gemini/*`.
- **Reason for Change:** Prevents oversized JSON denial-of-service payloads on standard routes, eliminates unvalidated MIME forwarding, and protects server-side Gemini API quota from automated abuse when deployed publicly.
- **Recommended Solution:** Update middleware registration and add a small zero-dependency rate limiter helper + MIME allowlist check in `/server.ts`.
- **Dependencies:** None (pure Express/TypeScript).
- **Estimated Implementation Effort:** Small (`1–2 hours`).
- **Acceptance Criteria:**
  1. Sending `mimeType: "text/html"` or `"application/javascript"` to `/api/gemini/video` returns HTTP `400`.
  2. Sending a `>1 MB` JSON body to `/api/gemini/regulatory-search` returns HTTP `413`.
  3. Exceeding the rate threshold on `/api/gemini/*` returns HTTP `429` with `Retry-After` header.

---

## Priority P1 — Important Missing / Partial Regulatory & Compliance Requirements

### GAP-P1-01: Missing Numeric Stock Quantity (`stockQuantity` & `stockUnit`) in Medicine Catalogue
- **Exact Affected File:** `/src/config/medicines.ts` (lines `6–22`, all 44 records), `/src/pages/MedicinesPage.tsx` (lines `565–780`), `/src/pages/MedicineDetailPage.tsx` (lines `180–260`)
- **Existing Implementation:** `MedicineRecord` tracks only an enum `availability: 'In Stock' | 'Limited Stock' | 'Out of Stock'`. No numeric quantity or stock unit exists anywhere in the schema or UI.
- **Required Implementation:** Add `stockQuantity: number` (e.g., `42`, `6`, `0` consistent with status) and `stockUnit: string` (e.g., `'Strips'`, `'Vials'`, `'Boxes'`) clearly labelled as illustrative sample counts in demo mode, and render them in the desktop table, mobile cards, and `/medicines/:id`.
- **Reason for Change:** Reported UP FSDA 2026 weekly stock transparency rules (`REGULATORY VERIFICATION PENDING`) frequently require visibility into available medicine stock; adding numeric stock quantity ensures immediate readiness whether the signed circular specifies counts or status bands.
- **Recommended Solution:** Extend `MedicineRecord` in `medicines.ts`, add invariant check in `tests/catalogue.test.mjs` (`Out of Stock` => `stockQuantity === 0`, `In Stock` => `stockQuantity > 0`), and render compact tabular numerals (`42 Strips`) alongside availability pills.
- **Dependencies:** None.
- **Estimated Implementation Effort:** Small–Medium (`2–3 hours`).
- **Acceptance Criteria:**
  1. All 44 records have consistent `stockQuantity` and `stockUnit` values matching their `availability` badge.
  2. Stock count renders with tabular numerals on `/medicines` (desktop & mobile) and `/medicines/:id` with demo clarity label.
  3. Unit tests validate quantity-to-status consistency.

---

### GAP-P1-02: Missing Pharmacist Registration Authority (`councilName`) in UI
- **Exact Affected File:** `/src/config/pharmacist.ts` (line `25`), `/src/pages/CompliancePage.tsx` (lines `221–246`), `/src/pages/AboutPage.tsx` (lines `285–340`), `/src/pages/HomePage.tsx` (lines `479–492`)
- **Existing Implementation:** `PHARMACIST_CONFIG.councilName` (`'Uttar Pradesh Pharmacy Council (Illustrative)'`) is defined in config (`pharmacist.ts:25`) but never rendered on any page.
- **Required Implementation:** Display `PHARMACIST_CONFIG.councilName` cleanly alongside the pharmacist's registration number on `/compliance`, `/about`, and `/` (Home preview card).
- **Reason for Change:** Under the Pharmacy Act, 1948 (Section 32) and state pharmacy council disclosure best practices, identifying the registering statutory body (`Uttar Pradesh Pharmacy Council`) contextualizes the pharmacist registration number.
- **Recommended Solution:** Add a `Registration Authority` row/field bound to `PHARMACIST_CONFIG.councilName` in the three pharmacist card views.
- **Dependencies:** None.
- **Estimated Implementation Effort:** Small (`30–45 minutes`).
- **Acceptance Criteria:**
  1. `"Uttar Pradesh Pharmacy Council (Illustrative)"` is visibly rendered on `/compliance`, `/about`, and `/`.
  2. Zero layout overflow on desktop `1440×900` and mobile `390×844`.

---

### GAP-P1-03: Missing Public Website URL Row in Pharmacy Registration Table & Configurable QR URL
- **Exact Affected File:** `/src/config/branding.ts` (lines `1–44`), `/src/config/compliance.ts` (lines `26–39`), `/src/pages/CompliancePage.tsx` (lines `27–40`), `/src/components/QrStandeeCard.tsx` (lines `19–24`), `/src/components/Footer.tsx` (line `10`)
- **Existing Implementation:**
  - `CompliancePage.tsx:27-40` omits Public Website URL from the Pharmacy Registration Details table.
  - `QrStandeeCard.tsx:19-24` and `Footer.tsx:10` hardcode `window.location.origin` with fallback `'https://www.gyanvaniai.com'`, ignoring env configuration and generating `http://localhost:3000` in local dev.
- **Required Implementation:**
  - Introduce a single URL resolver helper (`getPublicSiteUrl()`) reading `import.meta.env.VITE_PUBLIC_SITE_URL || BRANDING_CONFIG.publicUrl || window.location.origin`.
  - Add a `Public Website URL` row in `CompliancePage.tsx` registration table.
  - Display a subtle non-intrusive notice in `QrStandeeCard` when the active URL is `localhost` reminding store operators to set `VITE_PUBLIC_SITE_URL` before printing standees.
- **Reason for Change:** Ensures the public portal URL is formally listed in the pharmacy disclosure record and guarantees printed counter QR standees always encode the pharmacy's real live HTTPS domain rather than a local or temporary preview hostname.
- **Recommended Solution:** Add `VITE_PUBLIC_SITE_URL` to `.env.example`, create `src/utils/siteUrl.ts`, and wire it into `CompliancePage`, `QrStandeeCard`, and `Footer`.
- **Dependencies:** `.env.example` documentation update.
- **Estimated Implementation Effort:** Small (`1 hour`).
- **Acceptance Criteria:**
  1. `Public Website URL` appears as a row in the Pharmacy Registration table on `/compliance`.
  2. Setting `VITE_PUBLIC_SITE_URL=https://demo.aarogyapharmacy.in` causes both standee QR and footer QR to encode that exact URL.
  3. On `localhost`, an operator hint warns before printing.

---

### GAP-P1-04: Missing `manufacturerName` Column & Retail vs Hospital Pharmacy Mode Separation
- **Exact Affected File:** `/src/config/compliance.ts` (lines `12–21`, `23–39`, `83–144`), `/src/pages/CompliancePage.tsx` (lines `377–446`)
- **Existing Implementation:**
  - `HospitalPriceDisclosureRow` lacks a `manufacturerName` field.
  - The Hospital Pharmacy Price Disclosure table is unconditionally displayed on `/compliance`, even though `registration.licenceCategory` states `"Retail Drug Licence — Form 20 & Form 21"`.
- **Required Implementation:**
  - Add `manufacturerName: string` to `HospitalPriceDisclosureRow` and render it as a column in the table.
  - Add `pharmacyType: 'retail' | 'hospital'` in `COMPLIANCE_CONFIG` (with an optional demo preview switch on `/compliance` so GyanVaniAI sales demos can toggle between **Standalone Retail Medical Store** view and **Hospital-Attached Pharmacy** view).
- **Reason for Change:** Reported UP FSDA 2026 rules (`REGULATORY VERIFICATION PENDING`) specifically differentiate standalone retail chemists from hospital-attached pharmacies (requiring Manufacturer + Brand + Generic + PTR + PTC + MRP disclosure for hospital pharmacies). Clearly separating both modes prevents legal confusion for retail pharmacy buyers while demonstrating complete hospital readiness.
- **Recommended Solution:** Add `manufacturerName` to all 6 hospital disclosure rows, add `pharmacyType` config + clean mode selector banner on `/compliance`.
- **Dependencies:** None.
- **Estimated Implementation Effort:** Small–Medium (`1.5–2 hours`).
- **Acceptance Criteria:**
  1. Hospital Price Disclosure table displays Manufacturer Name, Medicine/Brand Name, Generic Name, Pack Size, PTR, PTC, MRP, and Last Updated.
  2. Switching to Retail Mode cleanly collapses/hides the hospital-only PTR/PTC table with an explanatory note that PTR/PTC disclosure applies to hospital-attached pharmacies.

---

### GAP-P1-05: Missing Automatic Stale Inventory Indicator (>7 Days) & Non-ISO Stock Dates
- **Exact Affected File:** `/src/config/compliance.ts` (line `40`), `/src/config/medicines.ts` (line `19` & all 44 records), `/src/utils/catalogue.ts`, `/src/pages/MedicinesPage.tsx`, `/src/pages/CompliancePage.tsx`
- **Existing Implementation:** `lastStockUpdate` (`'10 Dec 2026, 09:15 AM IST (Demo)'`) and per-item `lastUpdated` (`'10 Dec 2026'`) are static human-formatted strings with zero staleness computation.
- **Required Implementation:**
  - Store machine-readable ISO 8601 timestamps (`lastStockUpdateIso: '2026-12-10T09:15:00+05:30'`) alongside display formatting.
  - Add pure helper `getStockFreshness(isoDate, referenceDate, maxAgeDays = 7)` in `src/utils/catalogue.ts` (unit-tested in `tests/catalogue.test.mjs`).
  - Render a clear status indicator (`Updated within 7-day cycle` vs amber `Stock update overdue (>7 days) — verify at counter` warning banner) on `/medicines` and `/compliance`.
- **Reason for Change:** Weekly stock transparency loses consumer trust and regulatory alignment if data goes stale silently without alerting visitors or pharmacy staff.
- **Recommended Solution:** Add ISO date fields + pure freshness utility + subtle status badge/banner.
- **Dependencies:** None.
- **Estimated Implementation Effort:** Small–Medium (`1.5–2 hours`).
- **Acceptance Criteria:**
  1. Unit tests verify fresh (<=7 days) and stale (>7 days) outputs deterministically.
  2. Dates >7 days old trigger an accessible amber stale-stock notice on `/medicines` and `/compliance`.

---

### GAP-P1-06: Missing CDSCO PvPI Adverse Drug Reaction (ADR) Reporting Disclosure & Toll-Free `1800-180-3024`
- **Exact Affected File:** `/src/config/compliance.ts`, `/src/pages/CompliancePage.tsx`, `/src/pages/ContactPage.tsx`
- **Existing Implementation:** No reference to the Pharmacovigilance Programme of India (PvPI), CDSCO's 20 November 2025 circular (`File No. PSUR-13011(14)/3/2025-eoffice`), or toll-free helpline `1800-180-3024` exists in the codebase.
- **Required Implementation:** Add a clean, factual **"Patient Safety & Adverse Drug Reaction (ADR) Reporting (PvPI)"** card on `/compliance` and a quick helpline reference on `/contact` displaying toll-free **`1800-180-3024`** and linking to the official Indian Pharmacopoeia Commission (`https://www.ipc.gov.in/`) / CDSCO portal (`https://cdsco.gov.in/`), noting that physical pharmacies must display the official PvPI QR standee at the counter.
- **Reason for Change:** Aligns the website with a **verified, nationwide mandatory CDSCO circular** (20 Nov 2025) affecting every retail and wholesale pharmacy in India — strengthening real-world credibility during Uttar Pradesh pharmacy sales demonstrations.
- **Recommended Solution:** Add a structured `pvpiInfo` config object in `compliance.ts` and render a dedicated card on `/compliance` and helpline row on `/contact`.
- **Dependencies:** None.
- **Estimated Implementation Effort:** Small (`1 hour`).
- **Acceptance Criteria:**
  1. Toll-free `1800-180-3024` (with clickable `tel:18001803024`) and official IPC/CDSCO external links (`rel="noopener noreferrer"`) appear on `/compliance` and `/contact`.
  2. Clearly states physical counter display obligation without using unauthorized government logos.

---

## Priority P2 — Functional & Usability Improvements

### GAP-P2-01: Contact & QR Access Page (`/contact`) Lacks Dedicated QR Access Block in Main Content
- **Exact Affected File:** `/src/pages/ContactPage.tsx` (lines `1–714`)
- **Existing Implementation:** `contactQrCount` runtime test confirmed `mainQr: 0, footerQr: 1` — visitors on `/contact` only see the small `140×140` QR in the global `Footer`.
- **Required Implementation:** Embed a dedicated compact `QrStandeeCard` (or "Scan & Share Store QR" card) inside `<main>` on `/contact` so the Contact & QR Access page provides instant scan/copy/download actions directly.
- **Reason for Change:** Aligns `/contact` directly with the "Contact & QR Access" user journey without forcing visitors to hunt for the footer or switch to `/compliance`.
- **Recommended Solution:** Import and render `QrStandeeCard` (with an optional `compact` prop) in a dedicated section on `/contact`.
- **Dependencies:** GAP-P1-03 (`getPublicSiteUrl()`).
- **Estimated Implementation Effort:** Small (`45 minutes`).
- **Acceptance Criteria:** `contactQrCount.mainQr >= 1` on `/contact`; Download PNG & Copy Link work identically to `/compliance`.

---

### GAP-P2-02: Hospital Table Column Headers Omit Explicit `(PTR)` and `(PTC)` Abbreviations
- **Exact Affected File:** `/src/pages/CompliancePage.tsx` (lines `397–408`)
- **Existing Implementation:** Headers read `"Sample Purchase Price"` and `"Sample Consumer Price"`.
- **Required Implementation:** Update headers to `"Sample Purchase Price (PTR)"` and `"Sample Consumer Price (PTC)"` with a concise legend explaining `PTR = Price to Retailer` and `PTC = Price to Consumer`.
- **Reason for Change:** Matches exact Indian pharmaceutical pricing and UP FSDA hospital inspection terminology.
- **Recommended Solution:** Update header labels and add table caption/footnote.
- **Dependencies:** Paired with GAP-P1-04.
- **Estimated Implementation Effort:** Small (`15 minutes`).
- **Acceptance Criteria:** Both `(PTR)` and `(PTC)` labels and plain-English glossary footnote are visible in the Hospital Disclosure table.

---

### GAP-P2-03: QR Standee PNG Caption Truncates Long Deployment URLs at 56 Characters
- **Exact Affected File:** `/src/components/QrStandeeCard.tsx` (line `71`)
- **Existing Implementation:** `ctx.fillText(siteUrl.length > 56 ? `${siteUrl.slice(0, 56)}…` : siteUrl, ...)` cuts off long Cloud Run or custom subdomain URLs on the downloaded printable standee PNG.
- **Required Implementation:** Auto-shrink canvas font size or wrap the URL cleanly across two centered lines so full URLs remain readable on printed standees.
- **Reason for Change:** Printed standees must display the complete human-readable fallback URL below the QR code for patients whose phones cannot scan QR codes.
- **Recommended Solution:** Add a 10-line canvas text-fit / wrap helper in `QrStandeeCard.tsx`.
- **Dependencies:** None.
- **Estimated Implementation Effort:** Small (`30 minutes`).
- **Acceptance Criteria:** A 75-character HTTPS URL renders completely without ellipsis on the downloaded PNG standee.

---

### GAP-P2-04: Feature-Flag Optional AI Demo Widgets for Pure Static Pharmacy Deployment
- **Exact Affected File:** `/src/pages/CompliancePage.tsx`, `/src/pages/AboutPage.tsx`, `/.env.example`
- **Existing Implementation:** `GeminiRegulatorySearch` (on `/compliance`) and `PharmacyMediaStudio` (on `/about`) always render and rely on `/api/gemini/*` on the Express server.
- **Required Implementation:** Gate both optional demo widgets behind `VITE_ENABLE_DEMO_AI_TOOLS !== 'false'` (enabled by default in the GyanVaniAI demo, trivially disabled when exporting a lean static build for an individual Uttar Pradesh pharmacy).
- **Reason for Change:** Lets GyanVaniAI Technologies deploy client pharmacy portals on zero-server static hosting (Cloudflare Pages, Netlify, Firebase Hosting, S3) without needing a Node.js server or Gemini API key.
- **Recommended Solution:** Add boolean env flag check before rendering those two optional sections.
- **Dependencies:** None.
- **Estimated Implementation Effort:** Small (`30 minutes`).
- **Acceptance Criteria:** Setting `VITE_ENABLE_DEMO_AI_TOOLS=false` cleanly hides both AI showcase panels while keeping all 5 pharmacy pages 100% functional statically.

---

### GAP-P2-05: Clarify Medicine Name vs Brand Name Labelling in Catalogue
- **Exact Affected File:** `/src/config/medicines.ts` (lines `6–22`), `/src/pages/MedicinesPage.tsx` (line `575`)
- **Existing Implementation:** Single `name` property and `"Medicine"` column header.
- **Required Implementation:** Rename desktop table column to `"Medicine / Brand Name"` and optionally support `brandName?: string` in `MedicineRecord` for branded-generic pharmacies.
- **Reason for Change:** Improves clarity when mapping retail ERP stock exports (which often separate Brand Name and Generic Salt Name).
- **Recommended Solution:** Update header copy and optional typed property.
- **Dependencies:** None.
- **Estimated Implementation Effort:** Small (`20 minutes`).
- **Acceptance Criteria:** Catalogue header clearly distinguishes Brand/Product Name from Generic Composition.

---

## Priority P3 — Optional Design, SEO & Polish Enhancements

### GAP-P3-01: Dedicated 404 Not Found Page Instead of Silent Catch-All Redirect
- **Exact Affected File:** `/src/App.tsx` (line `95`)
- **Existing Implementation:** `<Route path="*" element={<Navigate to="/" replace />} />` silently redirects unknown paths like `/nonexistent-route` back to `/` with HTTP `200`.
- **Required Implementation:** Render a friendly `<NotFoundPage />` with quick links to Home, Medicines, and Licence & Compliance.
- **Reason for Change:** Prevents visitor confusion on mistyped links or removed medicine IDs.
- **Recommended Solution:** Add lightweight `src/pages/NotFoundPage.tsx`.
- **Dependencies:** None.
- **Estimated Implementation Effort:** Small (`30 minutes`).
- **Acceptance Criteria:** Navigating to `/nonexistent-route` displays a branded 404 message with working navigation buttons.

---

### GAP-P3-02: Relative URLs in `public/sitemap.xml` & `public/robots.txt`
- **Exact Affected File:** `/public/sitemap.xml` (lines `4–27`), `/public/robots.txt` (line `4`)
- **Existing Implementation:** Uses relative paths (`<loc>/</loc>`, `Sitemap: /sitemap.xml`), whereas the Sitemaps.org protocol expects absolute canonical `https://` URLs.
- **Required Implementation:** Document deployment replacement or generate absolute URLs from `VITE_PUBLIC_SITE_URL` at build time.
- **Reason for Change:** Improves search engine indexing accuracy once deployed on a pharmacy's custom domain.
- **Recommended Solution:** Add a small Vite build hook or deployment checklist step replacing the base domain.
- **Dependencies:** GAP-P1-03.
- **Estimated Implementation Effort:** Small (`30 minutes`).
- **Acceptance Criteria:** Production `dist/sitemap.xml` and `dist/robots.txt` contain valid `https://` canonical URLs.

---

### GAP-P3-03: Keyboard Accessibility "Skip to Main Content" Link & Minor DOM Polish
- **Exact Affected File:** `/src/App.tsx` (lines `75–105`), `/src/components/three/PharmacyScene.tsx` (line `118`)
- **Existing Implementation:** No visually hidden skip link before `<Navbar />`; `PharmacyScene.tsx:118` uses `container.innerHTML = ''` to clear the mount node.
- **Required Implementation:** Add `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to main content</a>` and `id="main-content"` on `<main>`; replace `container.innerHTML = ''` with `container.replaceChildren()`.
- **Reason for Change:** Improves keyboard navigation ergonomics and static-analysis hygiene.
- **Recommended Solution:** 5-line edit across both files.
- **Dependencies:** None.
- **Estimated Implementation Effort:** Small (`15 minutes`).
- **Acceptance Criteria:** Pressing `Tab` on page load reveals "Skip to main content" link; zero `innerHTML` occurrences remain in `src/`.
