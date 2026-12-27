// Verified feasible P1S full-plate minima, 25 Dec 2026; no global optimum or actual print claim.
// The CMS records below are explicit verified-geometry quote-only overrides, not inferred values.
// Before restoring priced/member checkout, sync the approved CMS minimums to the backend transaction records.
import { SHOW_MEMBERSHIP_UI, SHOW_PRICES } from '@/lib/config';

const localPlateMoq: Readonly<Record<string, number>> = {
  'makerworld-680898': 49,
  'makerworld-3470075': 20,
  'makerworld-372777': 9,
  'makerworld-3530021': 3,
  'makerworld-2401366': 47,
  'makerworld-3232578': 24,
  'makerworld-3560797': 45,
  'makerworld-194146': 1,
  'makerworld-108490': 7,
  'makerworld-1138840': 17,
  'makerworld-2325102': 48,
  'makerworld-3399157': 47,
};
const cmsPlateMoq = [
  {id: '367', documentId: 'bvb6z8v04tuw5gtwda1cr787', slug: 'volkswagen-anahtarlik', min: 14},
  {id: '364', documentId: 'a32v4zhz3qqwexs65ktuiomk', slug: 'audi-anahtarlik', min: 16},
  {id: '366', documentId: 'tb69gbcozrzd1ztqmda8xbfx', slug: 'hyundai-anahtarlik', min: 15},
  {id: '360', documentId: 'wmmz97730k8wlj578p9bvfxy', slug: 'opel-anahtarlik', min: 16},
] as const;
const quoteOnly = !SHOW_PRICES && !SHOW_MEMBERSHIP_UI;

// Map the stable database document and slug together; published row IDs may change on later CMS revisions.
export function approvedCmsPlateMoq(documentId: unknown, slug: unknown): number | undefined {
  return quoteOnly ? cmsPlateMoq.find(row => row.documentId === documentId && row.slug === slug)?.min : undefined;
}

// Guest carts persist the concrete SKU ID. Include the known exact published IDs so saved quantities reconcile too.
export function approvedPlateMoq(productId: string): number | undefined {
  if (Object.prototype.hasOwnProperty.call(localPlateMoq, productId)) return localPlateMoq[productId];
  return quoteOnly ? cmsPlateMoq.find(row => row.id === productId || row.documentId === productId)?.min : undefined;
}
