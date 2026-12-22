# Motion specification (implemented in CSS only; no JS animation libs, no 3D)
| Area | Implementation |
|---|---|
| Hero sequence | `.seq` + `--d` delays in `pages/index.vue`: bg 0 → machine 300 → brand 900 → headline masks 1100 (+80ms/line) → text 1700 → CTAs 2000 ms |
| Reduced motion | `@media (prefers-reduced-motion)` in `base.css` removes all `.seq`/`.mask` animation: all six hero elements visible immediately |
| Hover | Category/industry/mega-menu images scale ≤1.05; arrow nudge on buttons and cards (mirrored in RTL) |
| Navigation | Mega-menu fade+8px slide (`dur-ui`); animated active underline; full-screen mobile menu |
| Forms | Focus ring, inline icon+text errors, loading spinner, success panel |
| Not built (by design) | Parallax, scroll-pinned sections, page-transition masks, video. Add only if needed, within the limits in brief §8 |

# Prototype flows (all routes exist and are linked)
1. Industry → Category → Product → Quote: `/industries#construction` → `/products/wheel-loaders` → `/products/wheel-loaders/tbc` → `/request-a-quote?category=wheel-loaders` (Step 1 pre-selected; industry also pre-selected when coming from /industries).
2. Header CTA `Request a Quote` on every page; WhatsApp in header, footer, Contact (large), floating on mobile.
3. Parts: `/parts` form requires Machine Brand (CAT/SEM); brand is repeated in the success panel.
4. Language switch AR/EN keeps the current route.

# Section 19 status (honest)
Verified by build + SSR smoke test: all routes return 200, unknown category → 404, AR renders `lang=ar dir=rtl`, enquiry API accepts a valid payload and runs in dev mode without Directus.
NOT yet verified (needs a browser/design review): visual QA at 1440/1280/768/390, measured WCAG contrast, keyboard walk-through, Lighthouse/LCP/page-weight targets, RTL pixel review, real Arabic copy.
Not built: dedicated tablet/laptop compositions beyond fluid CSS breakpoints, news article/used-listing data wiring to Directus (placeholders only), mega-menu image content, rate limiting on `/api/enquiry`, Directus schema snapshot (spec in directus/SCHEMA.md).
