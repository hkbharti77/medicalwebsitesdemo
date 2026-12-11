# 05 — Recommended Implementation Plan

> **STATUS: AWAITING USER APPROVAL BEFORE IMPLEMENTATION**  
> No existing application source code has been modified during this verification audit. Implementation of any phase below will begin **only after explicit user approval**.

---

## Architectural Guardrails (Preserved Across All Phases)
- **Preserve the 5-Page Public Structure:** Keep `/`, `/medicines` (+ `/medicines/:id`), `/about`, `/compliance`, and `/contact` intact without merging pages or altering the Liquid Glass + Solid Disclosure Table visual system.
- **No Unrequested Backend / Admin Dashboard:** Keep the pharmacy website purely public, read-only, and configuration-driven (`src/config/*`) with zero authentication walls or admin panels unless separately commissioned later.
- **Zero False Legal Claims:** Continue excluding unauthorized government seals/logos and retain explicit demonstration labels on all fictional sample records.

---

## Phase 1 — Security Hardening & Critical Disclosure Metadata (`P0` + Core `P1`)
*Estimated Effort: ~4–5 hours | High impact on security and UP FSDA/CDSCO readiness*

1. **Harden Express Gemini Proxy (`/server.ts`) — `GAP-P0-01`:**
   - Lower global `express.json()` cap to `1mb`; apply `15mb` limit exclusively to `/api/gemini/video`.
   - Allowlist `mimeType` strictly to `image/png`, `image/jpeg`, `image/webp`.
   - Add lightweight per-IP rate limiting on `/api/gemini/*`.
2. **Central Public URL Resolver & Registration Table Update — `GAP-P1-03`:**
   - Add `src/utils/siteUrl.ts` reading `VITE_PUBLIC_SITE_URL || BRANDING_CONFIG.publicUrl || window.location.origin`.
   - Add `Public Website URL` row in `CompliancePage.tsx` Pharmacy Registration Details table.
   - Update `QrStandeeCard.tsx` and `Footer.tsx` to use the shared resolver and show an operator hint when running on `localhost`.
3. **Render Pharmacist Registration Authority — `GAP-P1-02`:**
   - Display `PHARMACIST_CONFIG.councilName` (`Uttar Pradesh Pharmacy Council (Illustrative)`) on `/compliance`, `/about`, and `/` pharmacist cards.
4. **Add CDSCO PvPI ADR Reporting Disclosure (`1800-180-3024`) — `GAP-P1-06`:**
   - Add `pvpiInfo` to `src/config/compliance.ts`.
   - Render a dedicated PvPI Patient Safety & ADR Reporting card on `/compliance` and a quick helpline reference on `/contact`.

---

## Phase 2 — Stock Quantity, Staleness Logic & Hospital/Retail Mode Separation (`P1`)
*Estimated Effort: ~4–5 hours | Completes data model & regulatory adaptability*

1. **Numeric Stock Quantity & Units — `GAP-P1-01`:**
   - Extend `MedicineRecord` in `src/config/medicines.ts` with `stockQuantity: number` and `stockUnit: string` across all 44 demo items.
   - Display stock counts cleanly (with demo clarity label) on `/medicines` (desktop table & mobile cards) and `/medicines/:id`.
2. **ISO Stock Timestamps & Automatic >7-Day Stale Warning — `GAP-P1-05`:**
   - Add `lastStockUpdateIso` in `src/config/compliance.ts` and `lastUpdatedIso` in `src/config/medicines.ts`.
   - Implement and unit-test `getStockFreshness()` in `src/utils/catalogue.ts` + `tests/catalogue.test.mjs`.
   - Render an amber stale-stock alert banner on `/medicines` and `/compliance` whenever stock data exceeds 7 days.
3. **Retail vs Hospital Pharmacy Mode & `manufacturerName` + `PTR`/`PTC` — `GAP-P1-04`, `GAP-P2-02`:**
   - Add `pharmacyType: 'retail' | 'hospital'` in `COMPLIANCE_CONFIG` plus an interactive demo mode switch on `/compliance` (Retail Medical Store vs Hospital-Attached Pharmacy).
   - Add `manufacturerName` column and explicit `(PTR)` / `(PTC)` headers + glossary footnote to the Hospital Pharmacy Price Disclosure table.

---

## Phase 3 — Contact QR Access, Standee Polish & Deployment Flexibility (`P2` + `P3`)
*Estimated Effort: ~2.5–3 hours | UX polish, print quality & static export readiness*

1. **Dedicated Counter QR Access Section on `/contact` — `GAP-P2-01`:**
   - Embed a compact `QrStandeeCard` inside `<main>` on `/contact`.
2. **Fix Long URL Truncation on Downloaded QR Standee PNG — `GAP-P2-03`:**
   - Replace `siteUrl.slice(0, 56)` in `QrStandeeCard.tsx` with dynamic font scaling / 2-line wrapping.
3. **Feature-Flag Optional AI Demo Tools — `GAP-P2-04`:**
   - Gate `GeminiRegulatorySearch` and `PharmacyMediaStudio` behind `VITE_ENABLE_DEMO_AI_TOOLS !== 'false'` for effortless static pharmacy deployments.
4. **Catalogue Brand Header, 404 Page, Sitemap & Accessibility Polish — `GAP-P2-05`, `GAP-P3-01`–`GAP-P3-03`:**
   - Clarify `"Medicine / Brand Name"` column header.
   - Add branded `NotFoundPage` for unknown routes, `Skip to main content` link in `App.tsx`, `container.replaceChildren()` in `PharmacyScene.tsx`, and deployment docs for absolute `sitemap.xml` / `robots.txt` URLs.

---

## Phase 4 — Pre-Launch Legal & Field Verification (Non-Code Gate Before Real Pharmacy Rollout)
*Mandatory operational checklist for GyanVaniAI Technologies & onboarded Uttar Pradesh pharmacies:*

1. Obtain and archive the **signed official PDF** of reported UP FSDA Circular `FSDA/OC/2026-27/3208` (and any subsequent extensions/amendments) directly from `https://fsdaup.gov.in/`, `https://shasanadesh.up.gov.in/`, or the jurisdictional District Drugs Inspector / Assistant Commissioner (Drugs).
2. Re-verify exact field obligations against the signed order (e.g., whether numeric stock units are required for standalone retail stores or only hospital pharmacies).
3. Replace all fictional sample files (`src/config/branding.ts`, `pharmacist.ts`, `compliance.ts`, `contact.ts`, `medicines.ts`) with verified pharmacy records, real Form 20/21 licence numbers, real UP Pharmacy Council registration & photo, and `VITE_PUBLIC_SITE_URL` set to the live HTTPS domain.
4. Perform a physical smartphone camera scan test of the printed counter QR standee against the live HTTPS domain and confirm physical counter compliance (framed original licence, on-duty registered pharmacist, physical CDSCO PvPI ADR QR standee with `1800-180-3024`).

---

## Verification Protocol After Approved Implementation
Once you approve any or all phases above, every change will be verified via:
- `node --test tests/catalogue.test.mjs` (expanded unit tests for stock quantity consistency and >7-day staleness detection)
- `compile_applet` + `lint_applet` (`tsc --noEmit` & Vite production build)
- Headless Chromium desktop (`1440×900`) & mobile (`390×844`) regression verification across all routes, QR download inspection, and API validation checks.
