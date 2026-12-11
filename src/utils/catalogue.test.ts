import test from 'node:test';
import assert from 'node:assert/strict';
import { MEDICINES_DATA } from '../config/medicines';
import {
  DEFAULT_FILTERS,
  computeStockSummary,
  filterMedicines,
  formatInr,
  getAutocompleteSuggestions,
  getMedicineById,
  getRelatedMedicines,
  paginateItems,
  sortMedicines,
  validateEnquiryForm,
} from './catalogue';

test('dataset includes at least 40 demonstration medicines', () => {
  assert.ok(MEDICINES_DATA.length >= 40, `Expected >= 40 records, got ${MEDICINES_DATA.length}`);
});

test('stock summary sums to total medicine count', () => {
  const summary = computeStockSummary(MEDICINES_DATA);
  assert.equal(summary.total, MEDICINES_DATA.length);
  assert.equal(
    summary.inStock + summary.limitedStock + summary.outOfStock,
    summary.total,
  );
  assert.equal(summary.rxCount + summary.otcCount, summary.total);
});

test('filterMedicines matches brand name, generic name, category, and price range', () => {
  const byGeneric = filterMedicines(MEDICINES_DATA, {
    ...DEFAULT_FILTERS,
    query: 'Metformin',
  });
  assert.ok(byGeneric.length >= 2);
  assert.ok(byGeneric.every((m) => m.genericName.toLowerCase().includes('metformin')));

  const byCategoryAndStatus = filterMedicines(MEDICINES_DATA, {
    ...DEFAULT_FILTERS,
    category: 'Heart Care',
    availability: 'In Stock',
  });
  assert.ok(byCategoryAndStatus.length >= 3);
  assert.ok(
    byCategoryAndStatus.every(
      (m) => m.category === 'Heart Care' && m.availability === 'In Stock',
    ),
  );

  const byPriceRange = filterMedicines(MEDICINES_DATA, {
    ...DEFAULT_FILTERS,
    minPrice: 100,
    maxPrice: 250,
  });
  assert.ok(byPriceRange.length > 0);
  assert.ok(
    byPriceRange.every(
      (m) => m.sampleSellingPrice >= 100 && m.sampleSellingPrice <= 250,
    ),
  );
});

test('sortMedicines orders by price and availability deterministically', () => {
  const asc = sortMedicines(MEDICINES_DATA, 'price-asc');
  for (let i = 1; i < asc.length; i++) {
    assert.ok(asc[i - 1].sampleSellingPrice <= asc[i].sampleSellingPrice);
  }

  const byAvail = sortMedicines(MEDICINES_DATA, 'availability');
  assert.equal(byAvail[0].availability, 'In Stock');
  assert.equal(byAvail[byAvail.length - 1].availability, 'Out of Stock');
});

test('paginateItems clamps page bounds safely', () => {
  const page1 = paginateItems(MEDICINES_DATA, 1, 12);
  assert.equal(page1.pageItems.length, 12);
  assert.equal(page1.currentPage, 1);

  const clampedHigh = paginateItems(MEDICINES_DATA, 99, 12);
  assert.equal(clampedHigh.currentPage, clampedHigh.totalPages);
  assert.ok(clampedHigh.pageItems.length > 0);
});

test('autocomplete prioritizes prefix matches on medicine name', () => {
  const suggestions = getAutocompleteSuggestions(MEDICINES_DATA, 'Dolo', 5);
  assert.equal(suggestions[0]?.name, 'Dolo-650');
});

test('formatInr formats currency with two decimals', () => {
  assert.equal(formatInr(125), '₹125.00');
  assert.equal(formatInr(33.76), '₹33.76');
});

test('validateEnquiryForm flags missing/invalid fields and accepts valid submission', () => {
  const invalidErrors = validateEnquiryForm({
    fullName: '',
    mobile: '12345',
    email: 'invalid-email',
    medicineName: '',
    category: '',
    message: 'hi',
    consent: false,
  });
  assert.ok(invalidErrors.fullName);
  assert.ok(invalidErrors.mobile);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.category);
  assert.ok(invalidErrors.message);
  assert.ok(invalidErrors.consent);

  const validErrors = validateEnquiryForm({
    fullName: 'Ananya Mishra',
    mobile: '+91 98390 12345',
    email: 'ananya@example.com',
    medicineName: 'Dolo-650',
    category: 'Medicine Availability Enquiry',
    message: 'Could you confirm if Dolo-650 is currently available at the counter?',
    consent: true,
  });
  assert.deepEqual(validErrors, {});
});

test('getMedicineById resolves valid ids case-insensitively and handles missing ids', () => {
  const found = getMedicineById(MEDICINES_DATA, 'MED-001');
  assert.equal(found?.name, 'Dolo-650');
  assert.equal(getMedicineById(MEDICINES_DATA, 'med-does-not-exist'), undefined);
  assert.equal(getMedicineById(MEDICINES_DATA, undefined), undefined);
});

test('getRelatedMedicines returns up to limit same-category items excluding current with In Stock first', () => {
  const current = getMedicineById(MEDICINES_DATA, 'med-001');
  assert.ok(current);
  const related = getRelatedMedicines(MEDICINES_DATA, current, 4);
  assert.equal(related.length, 4);
  assert.ok(related.every((m) => m.category === current.category));
  assert.ok(related.every((m) => m.id !== current.id));
  assert.equal(related[0].availability, 'In Stock');
});
