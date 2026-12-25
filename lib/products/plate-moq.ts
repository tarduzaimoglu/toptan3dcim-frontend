// Verified feasible P1S full-plate minima, 25 Dec 2026. No global optimum or actual print claimed.
// Keep only the approved local quote-only SKU IDs here; reconcile stale guest carts for these only.
const plateMoq: Readonly<Record<string, number>> = {
  'makerworld-680898': 49,
  'makerworld-3470075': 20,
};
export function approvedPlateMoq(productId: string): number | undefined {
  return Object.prototype.hasOwnProperty.call(plateMoq, productId) ? plateMoq[productId] : undefined;
}
