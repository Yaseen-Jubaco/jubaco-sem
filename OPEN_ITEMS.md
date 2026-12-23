# Open items register
- [TBC] Official dealer name (contract) · official SEM Dealer Mark SVGs (both versions) · SEM dealership date
- [TBC] All product names/specs/brochures · photography · brand FAQ document
- Assumptions: AR+EN bilingual; header logo swap (blue/white-border -> white/standard); footer uses SEM Blue brand band; Western digits; quote step 3 requires Name+Phone only
- Arabic strings are `[AR draft — native review required]`
- Arabic: headlines + UI labels drafted; body paragraphs fall back to English until supplied (`fallbackLocale: en`)
- Proposed copy (approve/replace): Track Type Tractors, Motor Graders, Soil Compactors heroes; FAQ hero; industry intros; parts/why-quality text; SEM page intro
- Category claims (e.g. industry ↔ category links) are generic mappings in `data/company.ts`: confirm
- Set `NUXT_PUBLIC_SITE_URL` (i18n SEO baseUrl), `NUXT_DIRECTUS_READ_TOKEN` (read-only content role), `NUXT_DIRECTUS_CREATE_TOKEN` (create-only role for `enquiries`), and `NUXT_CACHE_PURGE_SECRET`
- Contact/Quote forms: confirm required fields; consent text and privacy policy needed
