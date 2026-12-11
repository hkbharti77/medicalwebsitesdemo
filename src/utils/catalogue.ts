import type {
  AvailabilityStatus,
  MedicineRecord,
  PrescriptionRequirement,
} from '../config/medicines';

export interface MedicineFilterState {
  query: string;
  category: string;
  manufacturer: string;
  genericName: string;
  dosageForm: string;
  strength: string;
  availability: AvailabilityStatus | 'All';
  prescription: PrescriptionRequirement | 'All';
  minPrice: number | null;
  maxPrice: number | null;
}

export type SortOption = 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc' | 'availability';

export const DEFAULT_FILTERS: MedicineFilterState = {
  query: '',
  category: 'All',
  manufacturer: 'All',
  genericName: '',
  dosageForm: 'All',
  strength: '',
  availability: 'All',
  prescription: 'All',
  minPrice: null,
  maxPrice: null,
};

export function filterMedicines(
  items: MedicineRecord[],
  filters: MedicineFilterState,
): MedicineRecord[] {
  const q = filters.query.trim().toLowerCase();
  const genericQ = filters.genericName.trim().toLowerCase();
  const strengthQ = filters.strength.trim().toLowerCase();

  return items.filter((item) => {
    if (q) {
      const hay = `${item.name} ${item.genericName} ${item.manufacturer} ${item.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (filters.category !== 'All' && item.category !== filters.category) {
      return false;
    }
    if (filters.manufacturer !== 'All' && item.manufacturer !== filters.manufacturer) {
      return false;
    }
    if (genericQ && !item.genericName.toLowerCase().includes(genericQ)) {
      return false;
    }
    if (filters.dosageForm !== 'All' && item.dosageForm !== filters.dosageForm) {
      return false;
    }
    if (strengthQ && !item.strength.toLowerCase().includes(strengthQ)) {
      return false;
    }
    if (filters.availability !== 'All' && item.availability !== filters.availability) {
      return false;
    }
    if (filters.prescription !== 'All' && item.prescriptionRequired !== filters.prescription) {
      return false;
    }
    if (filters.minPrice !== null && item.sampleSellingPrice < filters.minPrice) {
      return false;
    }
    if (filters.maxPrice !== null && item.sampleSellingPrice > filters.maxPrice) {
      return false;
    }
    return true;
  });
}

const AVAILABILITY_RANK: Record<AvailabilityStatus, number> = {
  'In Stock': 0,
  'Limited Stock': 1,
  'Out of Stock': 2,
};

export function sortMedicines(items: MedicineRecord[], sortBy: SortOption): MedicineRecord[] {
  const copy = [...items];
  copy.sort((a, b) => {
    switch (sortBy) {
      case 'name-desc':
        return b.name.localeCompare(a.name);
      case 'price-asc':
        return a.sampleSellingPrice - b.sampleSellingPrice;
      case 'price-desc':
        return b.sampleSellingPrice - a.sampleSellingPrice;
      case 'availability': {
        const diff = AVAILABILITY_RANK[a.availability] - AVAILABILITY_RANK[b.availability];
        return diff !== 0 ? diff : a.name.localeCompare(b.name);
      }
      case 'name-asc':
      default:
        return a.name.localeCompare(b.name);
    }
  });
  return copy;
}

export function paginateItems<T>(
  items: T[],
  page: number,
  pageSize: number,
): { pageItems: T[]; totalPages: number; currentPage: number } {
  const safeSize = Math.max(1, pageSize);
  const totalPages = Math.max(1, Math.ceil(items.length / safeSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * safeSize;
  return {
    pageItems: items.slice(start, start + safeSize),
    totalPages,
    currentPage,
  };
}

export function getAutocompleteSuggestions(
  items: MedicineRecord[],
  query: string,
  limit = 6,
): MedicineRecord[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const scored = items
    .map((item) => {
      const nameL = item.name.toLowerCase();
      const genL = item.genericName.toLowerCase();
      let score = 0;
      if (nameL.startsWith(q)) score = 4;
      else if (genL.startsWith(q)) score = 3;
      else if (nameL.includes(q)) score = 2;
      else if (genL.includes(q) || item.category.toLowerCase().includes(q)) score = 1;
      return { item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name));

  return scored.slice(0, limit).map((e) => e.item);
}

export function computeStockSummary(items: MedicineRecord[]) {
  let inStock = 0;
  let limitedStock = 0;
  let outOfStock = 0;
  let rxCount = 0;
  let otcCount = 0;

  for (const item of items) {
    if (item.availability === 'In Stock') inStock += 1;
    else if (item.availability === 'Limited Stock') limitedStock += 1;
    else outOfStock += 1;

    if (item.prescriptionRequired === 'Rx Required') rxCount += 1;
    else otcCount += 1;
  }

  return {
    total: items.length,
    inStock,
    limitedStock,
    outOfStock,
    rxCount,
    otcCount,
  };
}

export function getUniqueFacetValues(items: MedicineRecord[]) {
  const manufacturers = Array.from(new Set(items.map((i) => i.manufacturer))).sort();
  const dosageForms = Array.from(new Set(items.map((i) => i.dosageForm))).sort();
  const categories = Array.from(new Set(items.map((i) => i.category)));
  return { manufacturers, dosageForms, categories };
}

export function formatInr(amount: number): string {
  return `₹${amount.toFixed(2)}`;
}

export function getMedicineById(
  items: MedicineRecord[],
  id: string | undefined,
): MedicineRecord | undefined {
  if (!id) return undefined;
  const normalized = id.trim().toLowerCase();
  return items.find((item) => item.id.toLowerCase() === normalized);
}

export function getRelatedMedicines(
  items: MedicineRecord[],
  current: MedicineRecord,
  limit = 4,
): MedicineRecord[] {
  return items
    .filter((item) => item.category === current.category && item.id !== current.id)
    .sort((a, b) => {
      const rankDiff =
        AVAILABILITY_RANK[a.availability] - AVAILABILITY_RANK[b.availability];
      return rankDiff !== 0 ? rankDiff : a.name.localeCompare(b.name);
    })
    .slice(0, limit);
}

export interface EnquiryFormValues {
  fullName: string;
  mobile: string;
  email: string;
  medicineName: string;
  category: string;
  message: string;
  consent: boolean;
}

export type EnquiryFormErrors = Partial<Record<keyof EnquiryFormValues, string>>;

export function validateEnquiryForm(values: EnquiryFormValues): EnquiryFormErrors {
  const errors: EnquiryFormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const digits = values.mobile.replace(/[\s\-+()]/g, '');
  if (!digits || !/^(91)?[6-9]\d{9}$/.test(digits)) {
    errors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
  }

  if (
    !values.email.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
  ) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.category.trim()) {
    errors.category = 'Please choose an enquiry category.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a short message (at least 10 characters).';
  }

  if (!values.consent) {
    errors.consent = 'Please confirm that you understand this is a demonstration form.';
  }

  return errors;
}
