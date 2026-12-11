import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Filter,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  ShieldAlert,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { MEDICINE_CATEGORIES } from '../config/branding';
import { COMPLIANCE_CONFIG } from '../config/compliance';
import {
  MEDICINES_DATA,
  type AvailabilityStatus,
  type PrescriptionRequirement,
} from '../config/medicines';
import {
  DEFAULT_FILTERS,
  type MedicineFilterState,
  type SortOption,
  computeStockSummary,
  filterMedicines,
  formatInr,
  getUniqueFacetValues,
  paginateItems,
  sortMedicines,
} from '../utils/catalogue';

const PharmacyScene = lazy(() => import('../components/three/PharmacyScene'));

const PAGE_SIZE = 12;

export default function MedicinesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [filters, setFilters] = useState<MedicineFilterState>(() => ({
    ...DEFAULT_FILTERS,
    query: searchParams.get('q') || '',
    category: searchParams.get('category') || 'All',
  }));
  const [sortBy, setSortBy] = useState<SortOption>('name-asc');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [page, setPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [missingMedName, setMissingMedName] = useState('');

  // Sync URL query params into filter state when navigated from Home/Footer
  useEffect(() => {
    const qParam = searchParams.get('q') || '';
    const catParam = searchParams.get('category') || 'All';
    setFilters((prev) => {
      if (prev.query === qParam && prev.category === catParam) return prev;
      return { ...prev, query: qParam, category: catParam };
    });
    setPage(1);
  }, [searchParams]);

  const facets = useMemo(() => getUniqueFacetValues(MEDICINES_DATA), []);
  const overallSummary = useMemo(() => computeStockSummary(MEDICINES_DATA), []);

  const filteredAndSorted = useMemo(() => {
    const filtered = filterMedicines(MEDICINES_DATA, filters);
    return sortMedicines(filtered, sortBy);
  }, [filters, sortBy]);

  const { pageItems, totalPages, currentPage } = useMemo(
    () => paginateItems(filteredAndSorted, page, PAGE_SIZE),
    [filteredAndSorted, page],
  );

  const updateFilter = <K extends keyof MedicineFilterState>(
    key: K,
    value: MedicineFilterState[K],
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const clearAllFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setSearchParams({});
    setPage(1);
  };

  const renderStatus = (status: AvailabilityStatus) => {
    if (status === 'In Stock') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 whitespace-nowrap">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
          In Stock
        </span>
      );
    }
    if (status === 'Limited Stock') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 whitespace-nowrap">
          <AlertCircle className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
          Limited Stock
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 whitespace-nowrap">
        <ShieldAlert className="h-3.5 w-3.5 text-rose-600" aria-hidden="true" />
        Out of Stock
      </span>
    );
  };

  const filterFormBody = (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-base font-bold text-slate-900 flex items-center gap-2 whitespace-nowrap">
          <SlidersHorizontal className="h-4 w-4 text-sky-700 shrink-0" aria-hidden="true" />
          Filters
        </h2>
        <button
          type="button"
          onClick={clearAllFilters}
          aria-label="Clear all filters"
          className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-900 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Clear all
        </button>
      </div>

      {/* Category */}
      <div>
        <label htmlFor="filter-category" className="block text-xs font-semibold text-slate-700">
          Medicine Category
        </label>
        <select
          id="filter-category"
          value={filters.category}
          onChange={(e) => updateFilter('category', e.target.value)}
          className="mt-1.5 min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
        >
          <option value="All">All Categories ({MEDICINES_DATA.length})</option>
          {MEDICINE_CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>
      </div>

      {/* Manufacturer */}
      <div>
        <label htmlFor="filter-manufacturer" className="block text-xs font-semibold text-slate-700">
          Manufacturer
        </label>
        <select
          id="filter-manufacturer"
          value={filters.manufacturer}
          onChange={(e) => updateFilter('manufacturer', e.target.value)}
          className="mt-1.5 min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
        >
          <option value="All">All Manufacturers</option>
          {facets.manufacturers.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      {/* Generic Name */}
      <div>
        <label htmlFor="filter-generic" className="block text-xs font-semibold text-slate-700">
          Generic Name / Salt
        </label>
        <input
          id="filter-generic"
          type="text"
          value={filters.genericName}
          onChange={(e) => updateFilter('genericName', e.target.value)}
          placeholder="e.g. Paracetamol, Metformin"
          className="mt-1.5 min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
        />
      </div>

      {/* Dosage Form */}
      <div>
        <label htmlFor="filter-dosage" className="block text-xs font-semibold text-slate-700">
          Dosage Form
        </label>
        <select
          id="filter-dosage"
          value={filters.dosageForm}
          onChange={(e) => updateFilter('dosageForm', e.target.value)}
          className="mt-1.5 min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
        >
          <option value="All">All Forms</option>
          {facets.dosageForms.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </div>

      {/* Strength */}
      <div>
        <label htmlFor="filter-strength" className="block text-xs font-semibold text-slate-700">
          Strength
        </label>
        <input
          id="filter-strength"
          type="text"
          value={filters.strength}
          onChange={(e) => updateFilter('strength', e.target.value)}
          placeholder="e.g. 500 mg, 40 mg"
          className="mt-1.5 min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
        />
      </div>

      {/* Availability */}
      <div>
        <span className="block text-xs font-semibold text-slate-700">
          Availability Status
        </span>
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          {(['All', 'In Stock', 'Limited Stock', 'Out of Stock'] as const).map(
            (st) => (
              <button
                key={st}
                type="button"
                onClick={() => updateFilter('availability', st)}
                aria-pressed={filters.availability === st}
                className={`min-h-[38px] rounded-xl border px-2.5 text-xs font-medium transition ${
                  filters.availability === st
                    ? 'border-sky-700 bg-sky-700 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {st}
              </button>
            ),
          )}
        </div>
      </div>

      {/* Prescription Requirement */}
      <div>
        <span className="block text-xs font-semibold text-slate-700">
          Prescription Requirement
        </span>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {(['All', 'Rx Required', 'OTC'] as Array<PrescriptionRequirement | 'All'>).map(
            (rx) => (
              <button
                key={rx}
                type="button"
                onClick={() => updateFilter('prescription', rx)}
                aria-pressed={filters.prescription === rx}
                className={`min-h-[38px] rounded-xl border px-2 text-xs font-medium transition ${
                  filters.prescription === rx
                    ? 'border-teal-700 bg-teal-700 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {rx === 'Rx Required' ? 'Rx Only' : rx}
              </button>
            ),
          )}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <span className="block text-xs font-semibold text-slate-700">
          Sample Price Range (₹)
        </span>
        <div className="mt-1.5 grid grid-cols-2 gap-2">
          <div>
            <label htmlFor="filter-min-price" className="sr-only">
              Minimum price
            </label>
            <input
              id="filter-min-price"
              type="number"
              min={0}
              placeholder="Min ₹"
              value={filters.minPrice ?? ''}
              onChange={(e) =>
                updateFilter(
                  'minPrice',
                  e.target.value === '' ? null : Number(e.target.value),
                )
              }
              className="min-h-[40px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="filter-max-price" className="sr-only">
              Maximum price
            </label>
            <input
              id="filter-max-price"
              type="number"
              min={0}
              placeholder="Max ₹"
              value={filters.maxPrice ?? ''}
              onChange={(e) =>
                updateFilter(
                  'maxPrice',
                  e.target.value === '' ? null : Number(e.target.value),
                )
              }
              className="min-h-[40px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm tabular-nums"
            />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="overflow-x-clip">
      {/* SECTION 1: COMPACT MEDICINE CATALOGUE HERO */}
      <section className="aurora-medicines pt-6 pb-10 lg:pt-10 lg:pb-12 border-b border-sky-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-semibold text-sky-800">
                Illustrative Demonstration Catalogue · {overallSummary.total} Sample Records
              </p>
              <h1 className="font-display text-[34px] sm:text-[48px] font-extrabold tracking-tight text-slate-950 leading-[1.08]">
                Find Your Medicines
              </h1>
              <p className="max-w-xl text-base sm:text-lg text-slate-600">
                Search our medicine catalogue and explore current demonstration
                stock availability.
              </p>

              <div className="relative pt-2 max-w-2xl">
                <label htmlFor="catalogue-main-search" className="sr-only">
                  Search medicines by name, generic salt, or manufacturer
                </label>
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 mt-1 h-5 w-5 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="catalogue-main-search"
                  type="search"
                  value={filters.query}
                  onChange={(e) => updateFilter('query', e.target.value)}
                  placeholder="Search by medicine name, generic salt, manufacturer, or category..."
                  className="min-h-[52px] w-full rounded-2xl border border-sky-200 bg-white pl-12 pr-4 text-base text-slate-900 shadow-sm focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-200"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-[240px] sm:h-[280px] w-full rounded-3xl border border-white/90 bg-gradient-to-br from-sky-100/50 via-white/50 to-teal-50/50 shadow-md">
                <Suspense
                  fallback={
                    <div className="flex h-full items-center justify-center text-sm text-sky-800">
                      Loading 3D Medicine Showcase...
                    </div>
                  }
                >
                  <PharmacyScene variant="medicines" className="h-full w-full rounded-3xl" />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 & 3: FILTERS + CATALOGUE */}
      <section className="py-10 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Illustrative Data Banner */}
          <div className="mb-6 rounded-2xl border border-sky-200 bg-white px-4 py-3 text-xs sm:text-sm text-slate-700 flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong className="text-slate-900">Demonstration Notice:</strong> All
              MRPs, selling prices, and stock availability indicators below are
              illustrative demonstration records only. No online ordering or cart
              checkout is enabled.
            </span>
            <span className="font-mono text-xs text-slate-500 whitespace-nowrap">
              Last updated: {COMPLIANCE_CONFIG.lastStockUpdate}
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 items-start">
            {/* Desktop Sidebar Filter */}
            <aside
              aria-label="Catalogue Filters"
              className="hidden lg:block lg:col-span-3 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sticky top-24"
            >
              {filterFormBody}
            </aside>

            {/* Main Catalogue Column */}
            <div className="min-w-0 lg:col-span-9 space-y-5">
              {/* Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setMobileFilterOpen(true)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 lg:hidden"
                  >
                    <Filter className="h-4 w-4" aria-hidden="true" />
                    Filters
                  </button>
                  <p className="text-sm text-slate-600 tabular-nums" data-testid="catalogue-result-count">
                    Showing{' '}
                    <strong className="text-slate-900">
                      {filteredAndSorted.length}
                    </strong>{' '}
                    of {MEDICINES_DATA.length} sample medicines
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <label htmlFor="catalogue-sort" className="sr-only">
                    Sort medicines
                  </label>
                  <select
                    id="catalogue-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-3 text-xs font-medium text-slate-800"
                  >
                    <option value="name-asc">Name: A to Z</option>
                    <option value="name-desc">Name: Z to A</option>
                    <option value="price-asc">Sample Price: Low to High</option>
                    <option value="price-desc">Sample Price: High to Low</option>
                    <option value="availability">Availability First</option>
                  </select>

                  <div
                    role="group"
                    aria-label="Catalogue layout toggle"
                    className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('table')}
                      aria-pressed={viewMode === 'table'}
                      aria-label="Table view"
                      className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition ${
                        viewMode === 'table'
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <List className="h-3.5 w-3.5" aria-hidden="true" />
                      Table
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('cards')}
                      aria-pressed={viewMode === 'cards'}
                      aria-label="Card grid view"
                      className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition ${
                        viewMode === 'cards'
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                      Cards
                    </button>
                  </div>
                </div>
              </div>

              {/* Empty State */}
              {pageItems.length === 0 ? (
                <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
                  <p className="font-display text-lg font-bold text-slate-900">
                    No matching sample medicines found
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Try adjusting your search keywords, price range, or filter
                    criteria — or enquire below for a specific medicine.
                  </p>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sky-700 px-5 text-sm font-semibold text-white hover:bg-sky-600"
                  >
                    Clear All Filters
                  </button>
                </div>
              ) : viewMode === 'table' ? (
                /* Solid High-Readability Data Table */
                <div className="w-full max-w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                  <div className="w-full overflow-x-auto">
                    <table className="w-full min-w-[740px] border-collapse text-left text-sm">
                      <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                        <tr>
                          <th className="px-4 py-3.5">Medicine &amp; Generic</th>
                          <th className="px-3 py-3.5">Strength &amp; Form</th>
                          <th className="px-3 py-3.5">Manufacturer</th>
                          <th className="px-3 py-3.5 text-right">Sample Price</th>
                          <th className="px-3 py-3.5">Availability</th>
                          <th className="px-3 py-3.5">Rx / OTC</th>
                          <th className="px-4 py-3.5 text-right">Details</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {pageItems.map((med) => (
                          <tr
                            key={med.id}
                            className="transition-colors hover:bg-sky-50/40"
                          >
                            <td className="px-4 py-3.5">
                              <Link
                                to={`/medicines/${med.id}`}
                                className="font-semibold text-slate-900 transition-colors hover:text-sky-800"
                              >
                                {med.name}
                              </Link>
                              <p className="text-xs text-slate-500">
                                {med.genericName} · {med.packSize}
                              </p>
                            </td>
                            <td className="px-3 py-3.5 text-xs text-slate-700 tabular-nums">
                              <p className="font-medium text-slate-900">
                                {med.strength}
                              </p>
                              <p className="text-slate-500">{med.dosageForm}</p>
                            </td>
                            <td className="px-3 py-3.5 text-xs text-slate-700">
                              {med.manufacturer}
                            </td>
                            <td className="px-3 py-3.5 text-right tabular-nums whitespace-nowrap">
                              <p className="font-semibold text-slate-900">
                                {formatInr(med.sampleSellingPrice)}
                              </p>
                              <p className="text-[11px] text-slate-500 line-through">
                                MRP {formatInr(med.sampleMrp)}
                              </p>
                            </td>
                            <td className="px-3 py-3.5">
                              {renderStatus(med.availability)}
                              <p className="mt-0.5 text-[11px] text-slate-400 tabular-nums whitespace-nowrap">
                                {med.lastUpdated}
                              </p>
                            </td>
                            <td className="px-3 py-3.5 text-xs font-medium text-slate-700 whitespace-nowrap">
                              {med.prescriptionRequired}
                            </td>
                            <td className="px-4 py-3.5 text-right">
                              <Link
                                to={`/medicines/${med.id}`}
                                aria-label={`View details for ${med.name}`}
                                className="inline-flex min-h-[36px] items-center rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-900 transition hover:bg-sky-700 hover:text-white whitespace-nowrap"
                              >
                                View Details
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                /* Card Grid View */
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {pageItems.map((med) => (
                    <article
                      key={med.id}
                      className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-sky-300"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-medium text-sky-800">
                            {med.category} · {med.dosageForm}
                          </p>
                          {renderStatus(med.availability)}
                        </div>
                        <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                          <Link
                            to={`/medicines/${med.id}`}
                            className="transition-colors hover:text-sky-800"
                          >
                            {med.name}
                          </Link>
                        </h3>
                        <p className="text-xs text-slate-600">{med.genericName}</p>

                        <dl className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs">
                          <div className="flex justify-between gap-2">
                            <dt className="text-slate-500">Strength</dt>
                            <dd className="font-medium text-slate-900 tabular-nums">
                              {med.strength}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-slate-500">Pack Size</dt>
                            <dd className="font-medium text-slate-900">{med.packSize}</dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-slate-500">Manufacturer</dt>
                            <dd className="truncate font-medium text-slate-900">
                              {med.manufacturer}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-slate-500">Prescription</dt>
                            <dd className="font-medium text-slate-900">
                              {med.prescriptionRequired}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-4">
                        <div className="tabular-nums">
                          <p className="text-[11px] text-slate-500">
                            Sample Price · {med.lastUpdated}
                          </p>
                          <p className="font-display text-lg font-bold text-slate-900">
                            {formatInr(med.sampleSellingPrice)}{' '}
                            <span className="text-xs font-normal text-slate-400 line-through">
                              {formatInr(med.sampleMrp)}
                            </span>
                          </p>
                        </div>
                        <Link
                          to={`/medicines/${med.id}`}
                          aria-label={`View details for ${med.name}`}
                          className="inline-flex min-h-[40px] items-center rounded-xl bg-teal-700 px-3.5 text-xs font-semibold text-white transition hover:bg-teal-600 whitespace-nowrap"
                        >
                          View Details
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <nav
                  aria-label="Catalogue pagination"
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3"
                >
                  <button
                    type="button"
                    disabled={currentPage <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-slate-300 px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Previous
                  </button>
                  <p className="text-xs font-medium text-slate-600 tabular-nums">
                    Page <strong className="text-slate-900">{currentPage}</strong> of{' '}
                    {totalPages}
                  </p>
                  <button
                    type="button"
                    disabled={currentPage >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-slate-300 px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </nav>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: STOCK UPDATE INFORMATION & TIMELINE */}
      <section className="py-14 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm font-semibold text-teal-700">
                Inventory Transparency
              </p>
              <h2 className="font-display text-3xl font-bold text-slate-900">
                Stock Update Summary
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Last inventory refresh:{' '}
                <strong className="text-slate-900">
                  {COMPLIANCE_CONFIG.lastStockUpdate}
                </strong>
                . All numbers reflect illustrative demonstration sample stock.
              </p>
              <div className="grid grid-cols-3 gap-3 pt-2 tabular-nums">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                  <p className="text-2xl font-bold text-emerald-900">
                    {overallSummary.inStock}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-emerald-800">
                    In Stock
                  </p>
                </div>
                <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
                  <p className="text-2xl font-bold text-amber-900">
                    {overallSummary.limitedStock}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-amber-800">
                    Limited
                  </p>
                </div>
                <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4">
                  <p className="text-2xl font-bold text-rose-900">
                    {overallSummary.outOfStock}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-rose-800">
                    Out of Stock
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Illustrative Weekly Stock Update Timeline
              </h3>
              <ol className="mt-4 space-y-3">
                {COMPLIANCE_CONFIG.weeklyStockHistory.map((entry) => (
                  <li
                    key={entry.id}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-900 tabular-nums">
                        {entry.date} · {entry.window}
                      </span>
                      <span className="text-slate-600 tabular-nums">
                        {entry.inStockCount} In Stock · {entry.limitedCount} Limited ·{' '}
                        {entry.outOfStockCount} Out
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-slate-600">{entry.notes}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: MEDICINE ENQUIRY CTA */}
      <section className="py-12 bg-gradient-to-r from-sky-50 via-teal-50 to-emerald-50 border-t border-slate-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-white bg-white/95 p-6 sm:p-8 shadow-sm flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="max-w-lg">
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Cannot Find a Medicine in the Catalogue?
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Enter the medicine name below to send a quick availability
                enquiry to our pharmacy desk.
              </p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                navigate(
                  missingMedName.trim()
                    ? `/contact?medicine=${encodeURIComponent(missingMedName.trim())}`
                    : '/contact',
                );
              }}
              className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
            >
              <label htmlFor="missing-medicine-input" className="sr-only">
                Medicine name to enquire about
              </label>
              <input
                id="missing-medicine-input"
                type="text"
                value={missingMedName}
                onChange={(e) => setMissingMedName(e.target.value)}
                placeholder="Enter medicine name..."
                className="min-h-[44px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900"
              />
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-emerald-900 px-5 text-sm font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
              >
                Send Enquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter Medicine Catalogue"
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/55 lg:hidden"
          onClick={() => setMobileFilterOpen(false)}
        >
          <div
            className="h-full w-full max-w-sm overflow-y-auto bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
              <span className="font-display text-base font-bold text-slate-900">
                Filters
              </span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filter drawer"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {filterFormBody}
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="mt-6 w-full min-h-[44px] rounded-xl bg-sky-700 text-sm font-semibold text-white"
            >
              Show {filteredAndSorted.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
