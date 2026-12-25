# SEO technical release
Base: 37b88a6 (live catalogue). No backend or price/business changes.
- Production robots exposes canonical sitemap, leaves product media crawlable; preview robots blocks all, metadata noindex/nofollow.
- Canonical www→apex redirects only GET/HEAD on public frontend routes. API, proxy uploads, assets and POST behavior unchanged.
- Sitemap contains published active product canonical URLs, real CMS categories, public service and policy pages; only verified CMS timestamps emitted, not build dates.
- Progressive catalogue retains automatic loading and return navigation, adds crawlable next-page href. Single actual CMS categories have indexable canonical URLs; combinations/search/color/sort and invalid page counts are noindex.
- Individual service, article, corporate and policy metadata; transaction/account pages noindex.
- Quote-only PDP uses WebPage and BreadcrumbList instead of invalid Google product-rich-result markup; no invented price, stock or reviews; optimized preview images for OG.
- Legacy open ID 354 remains 308 to Gül keychain; retired figure route remains redirect; arbitrary unknown paths stay 404.
Verification: production build and 104 sitemap URL GETs (79 products, 15 categories, 10 static) each 200 with one H1 and matching canonical (apex slash normalized). Preview build with noindex/nofollow, empty sitemap, scoped www redirect and unchanged API/asset behavior tested. No Search Console submission from code.
References: https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading ; https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites

- 2026-12-25: GSC 14–23 Dec 41 clicks/586 impressions overall; relevant PDP entry signals were Hareketli Tilki 1/11, Benzin Bidonu 1/5, BMW 1/5, and Stanley Termos 1/5. Four visible-copy-based snippets use the live minimum quantity, and natural cross-links tie BMW and Benzin Bidonu to the existing automotive guide. No new catalogue entries or pricing claims; existing two guides retained. Small samples are opportunity signals, not proof of causal SEO growth.
