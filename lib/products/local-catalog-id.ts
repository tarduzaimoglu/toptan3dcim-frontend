// Stable pre-CMS ID for quote-only products. Never transmit these to Strapi cart.
export const LOCAL_CATALOG_PREFIX='makerworld-';
export const isLocalCatalogId=(id:string)=>id.startsWith(LOCAL_CATALOG_PREFIX);
