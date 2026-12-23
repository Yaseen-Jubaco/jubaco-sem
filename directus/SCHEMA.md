# Directus data model (all content + enquiries come from Directus)
Create these collections. Every content collection has `status` (draft/published), `sort`, and a **translations** O2M (`languages` collection: `en`, `ar`).
Every factual field has a sibling flag in a JSON field `verified` (e.g. `{"engine_power":true}`) and optional `show_placeholder` JSON. Front-end shows a field only when `verified[field]===true` (see composables/useVerified.ts).

| Collection | Type | Fields |
|---|---|---|
| company | singleton | phone, whatsapp, email, city, address, hours, dealer_name (null = TBC), social_links (json) |
| product_categories | collection | slug (unique), hero_image (file), card_image (file), applications (m2m) + translations: name, tagline, intro |
| products | collection | category (m2o), model, main_image, gallery (files), brochure (file), related (m2m self), verified, show_placeholder + translations: name, description, benefits |
| product_specs | collection | product (m2o), key (operating_weight, engine_power, rated_payload, bucket_capacity, dimensions, performance), value, unit, verified |
| industries | collection | slug, image, categories (m2m) + translations: name, intro, applications |
| news_articles | collection | slug, category (enum 6), published_at, featured_image + translations: headline, body (wysiwyg) |
| used_listings | collection | photo, brand, model, year, hours, condition, location, category (m2o), verified |
| faqs | collection | category (enum 8) + translations: question, answer, verified |
| enquiries | collection (write-only for Public role) | type (contact/quote/parts/service/rental/used), full_name, company, phone, email, enquiry_type, product_category, machine_brand (CAT/SEM), machine_model, serial_number, part, details, payload (json), locale, consent (bool), status |

## Roles
- **Public**: READ published items of all content collections + `company`; **CREATE only** on `enquiries` (no read).
- Content reads use `NUXT_DIRECTUS_READ_TOKEN` and are proxied through Nuxt server routes. Enquiry writes use a separate `NUXT_DIRECTUS_CREATE_TOKEN` create-only token.
- Add a Directus Flow on `enquiries.create` to email contact@jubacocat.com.
