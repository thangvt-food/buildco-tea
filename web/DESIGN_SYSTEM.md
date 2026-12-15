# DESIGN_SYSTEM.md

> The official design reference for BuildCo Tea. Every future page, section,
> component and UI update follows this file so the design stays consistent.

---

## 1. Project overview

- **Website / product name:** BuildCo Tea
- **Website type:** Single-product commercial storefront — landing page + product detail (PDP) + cart/checkout demo.
- **Platform:** Web. React 19 + Vite 8 + TypeScript 7, pnpm. No backend; cart, subscription intent, orders and B2B leads are client-side demo logic.
- **Target users:** Three segments from the report, in its order: people training 3–5 times a week (running, gym, cycling, badminton, pickleball); high-intensity and endurance athletes (Half/Full Marathon, trail, triathlon); sports organisations (gyms, pickleball and badminton courts, running clubs, race organisers).
- **Main design goal:** Sell the first box on a phone. Photography-led, price and CTA in the first screen, proof and objections answered in the next scroll.
- **Direction (2026-12 rewrite):** A clean FMCG storefront. The earlier editorial “specimen/field-notes” layer (cream paper, mono labels, hand-drawn botanicals, specimen orbit) was removed on request. The product pack and real photography carry the page; typography and layout follow Vietnamese e-commerce conventions.

## 2. Brand direction

- **Visual style:** Bright commercial food/wellness storefront: white ground, forest-green brand, lime only as an accent on dark surfaces.
- **Mood & tone:** Fresh, credible, Vietnamese, shelf-ready. Commercial without looking like a marketplace clone.
- **Design personality:** The packshot is the hero. A white product tile sits on a pale green studio panel with two floating spec badges; the lime CTA appears only on dark bands.
- **Logo:** traced from the packaging — flexed arm + tea cup with gold steam and leaf; “BuildCo” in Montserrat 800 with “Co” in leaf green and “TEA” in gold between hairline rules. Inline SVG (`Logo.tsx` + `logoMark.ts`); `--logo-forest` / `--logo-leaf` / `--logo-gold` switch it to cream/lime/gold on dark surfaces. The favicon uses the same mark on a forest tile.
- **Voice & UX copy:** Concrete Vietnamese, sentence case. Numbers where they exist. No “nâng tầm / đột phá / giải pháp toàn diện” filler and no English jargon on the consumer surface (no “isotonic”, “clean label”, “upcycled”). CTAs are verb-first and consistent (“Mua ngay”, “Thêm vào giỏ”, “Mua hộp đầu tiên”).

## 3. Color system

| Role | Color | Hex | Usage |
|---|---|---|---|
| Page ground | Paper | `#FFFFFF` | Page background, cards |
| Soft section | Paper deep | `#F4F6F1` | Ingredients, process, tiles, ship bar |
| Tinted band | Paper tint | `#EEF4E8` | Partner band, chips, selection |
| Text | Ink | `#14211A` | Headings, body |
| Body soft | Ink soft | `#3D4A43` | Leads, supporting copy |
| Captions | Ink mute | `#647169` | Captions, hints, icon buttons |
| Brand | Leaf | `#1F5B3A` | Primary buttons, price, links, eyebrows |
| Brand deep | Leaf deep | `#163F28` | Dark bands, hover, menu sheet |
| Accent | Lime | `#C8F05A` | CTA on dark, tiny highlights, badges |
| Accent hover | Lime deep | `#B2E13F` | Lime hover |
| Seaweed | Sea | `#2F6F6B` | Formula/seaweed data |
| Watermelon | Melon deep | `#E2705F` | Formula/melon data |
| Carrier | Kraft | `#ECE5D4` | Formula carrier segment |
| Error | Danger | `#B23A2A` | Form errors only |
| Lines | Line / line strong | `#E6EBE5` / `#D3DBD2` | Dividers, card borders |

**Usage rules**

- 90% of the page is white/neutral. Green is reserved for primary actions, price and links.
- Lime is only used on dark green (final CTA, menu sheet, check icons) or as tiny accents; never lime text on white.
- Form borders use ink-mute so the boundary meets 3:1.
- Every pair is computed in `scripts/check-contrast.mjs`; all pairs pass AA.

## 4. Typography system

- **Family:** Be Vietnam Pro only — 400/500/600/700/800. Barlow Condensed and IBM Plex Mono were removed with the editorial layer.
- **Headings:** 800, letter-spacing -0.02em, sentence case. `h1` `clamp(2.35rem, 3.9vw, 3.5rem)`; `h2` `clamp(1.85rem, 3vw, 2.55rem)`; `h3` `clamp(1.2rem, 1.7vw, 1.45rem)`.
- **Body:** 16 px / 1.62. Lead `clamp(1.02rem, 1.3vw, 1.15rem)`. Small 0.9 / 0.8 / 0.7 rem.
- **Numbers:** `font-variant-numeric: tabular-nums` on prices, quantities and table values.
- **Case:** no uppercase headings. Uppercase is only for eyebrows and small labels (0.14em tracking).

## 5. Layout system

- **Container:** `min(100% - 2 * gutter, 1200px)`; gutter `clamp(1.1rem, 4vw, 2.5rem)`.
- **Section spacing:** `clamp(3.5rem, 7vw, 6.5rem)`; tight variant available.
- **Page anatomy:** announcement → sticky header → hero (copy + product card) → benefit strip → buy box (gallery + purchase) → ingredients (3 photo cards + formula bar) → usage (photo + 3 moments) → app (dark phone mock + 3 facts) → comparison table → process (3 steps + impact stats + technical accordion) → partner form → FAQ → final CTA → footer. Cart and checkout are overlays.
- **Hero:** two columns ≥961 px; media first below 961 px so the product is visible on a phone. Copy: eyebrow → h1 → sub → 3 checks → price + CTA → trust line. Product tile is a white card on a pale green panel; floating badges “1.000 mg L-citrulline” and “GI = 0”.
- **Buy box (PDP):** gallery left (sticky ≥961 px), purchase panel right; gallery order set → stick → box → brewed glass.
- **Breakpoints:** 1100, 960, 760, 560 px.
- **Mobile-first behaviour:** single column; product image first in the hero; sticky add-to-cart bar after the inline CTA leaves the viewport; comparison table scrolls horizontally with a sticky first column; technical table stacks into labelled rows; footer columns 3 → 2 → 1.

## 6. Component system

- **Base:** native semantic HTML + React primitives + CSS custom properties. Icons are a custom 1.6 px stroke SVG set in `Icons.tsx`.
- **Buttons:** `.btn` primary = leaf background, white text, 48 px min height, 10 px radius; `.btn--lime` only on dark surfaces (final CTA, menu sheet); `.btn--ghost` outline. States: hover, active (1 px translate), focus-visible, disabled.
- **Cards:** white, 1 px line border, 16 px radius, soft shadow. Ingredient cards use a 4:3 photo with a dark stat badge; process/usage cards are text-only on white.
- **Header:** white sticky bar, dark green announcement, five anchor links, B2B link, green cart pill, right menu sheet below 960 px.
- **Gallery:** main 4:5 stage, four thumbnails, lightbox dialog. Product images use `object-fit: contain` on white; photography uses `object-fit: cover`.
- **Purchase panel:** price (leaf, tabular), purchase mode (one-time / monthly delivery at the same price), quantity stepper 1–20, free-shipping bar, primary CTA, trust rows, three accordions (ingredients, usage & storage, shipping & returns).
- **Formula bar:** stacked horizontal bar from `FORMULA` percentages + 3-column legend (desktop) / 2-column (tablet) / single flow (mobile).
- **Usage:** portrait photo (3:4) with caption overlay + three numbered moment cards + mix note on dark green.
- **Comparison:** data table with the BuildCo column highlighted (`lime` 26% mix); header flag labels; horizontal scroll region on mobile.
- **Process:** three numbered steps, four impact stats, then a `<details>` “Chi tiết kỹ thuật & kiểm nghiệm” containing the specification table, label gaps and references.
- **Partner form:** three labelled fields (name, organisation, email/phone), inline validation on blur, confirmation state; stored in `localStorage`.
- **FAQ:** native `<details name="buildco-faq">` accordion, one open at a time.
- **Checkout:** unchanged three-step flow (contact → delivery/payment → review), now with green primary buttons and sentence-case headings.

## 7. Image & asset rules

- **Product imagery:** crops of the packaging image inside `BuildCoTea.docx` — `product-set.webp` (box + stick), `product-box.webp`, `product-stick.webp`. White background, WebP, displayed on white tiles; `mix-blend-mode: multiply` only where a tile overlays a tinted panel.
- **Photography:** Pexels images under the Pexels license (free for commercial use, no attribution required — credited here and in README):
  - Brewed glass — Photo by Sóc Năng Động, Pexels photo 33526960.
  - Runner drinking — Photo by Andres Ayrton, Pexels photo 6551469.
  - Watermelon — Photo by Tamanna Rumee, Pexels photo 8755166.
  - Tea leaves — Photo by Quang Nguyen Vinh, Pexels photo 6870854.
  - Seaweed — Photo by Kindel Media, Pexels photo 8849620.
- **Rejected photos:** runner/triathlon shots with sponsor logos and event jerseys with third-party brand marks (Credibom, Estoril Praia, event bibs) were downloaded and rejected — do not ship photos that imply third-party endorsement.
- **No AI-generated imagery in this build:** ImageGen was blocked in the session. Do not add AI packshots that rewrite the printed Vietnamese label.
- **Social card:** `pack-set.webp` (the docx packaging image) is still the `og:image`.
- **Rules:** alt text on every content image; explicit width/height; lazy loading below the fold; no stock photos presented as customers; no fake UGC or testimonials.

## 8. Animation & interaction system

- Hover states on links/buttons/cards; 160–260 ms transitions.
- Toast on add-to-cart; sticky buy bar via IntersectionObserver; native dialogs with focus restore.
- No scroll reveals, no parallax, no auto-playing motion. `prefers-reduced-motion` disables transitions and the toast animation.

## 9. Accessibility rules

- **Contrast:** computed in `scripts/check-contrast.mjs`; all text pairs pass AA (body 16 px minimum).
- **Focus:** `:focus-visible` 2 px leaf on light, lime on dark; never removed.
- **Semantics:** one `h1`, landmarks, real buttons/links/labels, fieldset/legend for radios, table captions and `scope`, `aria-live` for price/toast, labelled scroll region for the comparison table.
- **Forms:** label above input, inline error on blur with `aria-invalid`/`aria-describedby`, `role="alert"`.
- **Touch targets:** ≥44 px for icon buttons and steppers.

## 10. Anti-AI-slop rules

- No invented reviews, star ratings, viewer counters, countdowns or “only X left”.
- No claims beyond the FID 2026 report. Anything not measured (mineral mg, caffeine mg, shelf life, self-declaration) is listed in the technical accordion as missing.
- No trial pack, quantity discount or subscription discount: the report prices one box (79.000đ) and one wholesale price (58.000đ).
- No fake brand endorsements and no AI-mangled Vietnamese on imagery.
- No editorial specimen layer, mono labels or cream-paper backgrounds. Do not reintroduce them without an explicit direction change.
- Gradients only as soft washes on the hero panel and final CTA; no gradient text.

## 11. Update policy

If colours, typography, layout, components, images or motion change, update this file immediately so it never drifts from the live UI. New sections should reuse an existing pattern (product tile, photo card, comparison table, numbered steps, form card) instead of inventing a new visual language.
