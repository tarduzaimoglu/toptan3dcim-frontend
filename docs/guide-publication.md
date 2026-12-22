# Toptan3Dcim guide publication
Preview branch experiment/toptan-rehber. No CMS writes.
- Canonical index /rehber; canonical article /rehber/<slug>. Published old /blog/<slug> redirects permanently to same article; nonexistent slugs 404.
- Footer discoverability + modest contextual keychain PDP link. Homepage remains catalogue-first.
- Initial guide in lib/guides.ts uses actual published catalogue Papatya Anahtarlık media (source: /backend/uploads/Papatya_Anahtarlik_f1193f0ba3.png, manifest-verified 1280 WebP). Text is a practical buyer guide based on existing product minimums, color options, cart WhatsApp and corporate quote flows; no external numerical claims.
- Existing Strapi /api/blog-posts accepts published Title, Slug, Summary, Content (Blocks), CoverImage, created/updated/published timestamps; only published content read. CMS slug wins over local source-controlled article. Five-minute fetch cache, sitemap includes guide canonicals only; preview robots inherited noindex and sitemap empty.
- Future publication: separately approved article/media-only token, create draft and verify actual rendered title/summary/sections/source and media, then publish and GET-check canonical/links. Never use the frontend read credential or broad admin token for writing. Do not create a parallel CMS schema without approval.
