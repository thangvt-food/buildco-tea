# DESIGN_SYSTEM.md

> The official design reference for BuildCo Tea (Android). Every future screen,
> component and UI change must follow this file so the app stays consistent.

---

## 1. Project overview

- **Product name:** BuildCo Tea
- **Product type:** Native Android fitness app - training programs, guided workouts, nutrition planning, activity recording
- **Surface profile:** Mobile / Native (Android, Jetpack Compose + Material 3) · Redesign of an existing app
- **Platform:** Android (minSdk 26, target 37), Kotlin + Jetpack Compose
- **Target users:** People who train regularly (gym, home, running) and want one place to plan workouts, follow them set by set, and plan meals
- **Main design goal:** Turn a functional tracker into a fitness product that feels professional and motivating at a glance - clear hierarchy, one hero metric, warm brand personality - without sacrificing the information density the planning screens need

## 2. Brand direction

- **Visual style:** Warm modern - paper-cream surfaces, deep ink text, matcha green as the action color, clay/amber warm accents
- **Mood & tone:** Calm energy. A morning cup of tea before training: focused, encouraging, not aggressive neon
- **Design personality:** Warm-human + sporty. Fitness apps default to neon-on-black or orange-on-white; this one reads like a well-printed training journal
- **Design concept (one sentence):** "A training journal you'd open with your morning tea" - warm paper surfaces and ink-green typography, matcha rings showing progress, Archivo numerals owning every metric, Manrope carrying the prose
- **Adversarial-review verdict:** Cover the name: the palette is not guessable from "fitness" alone (the reflex would be orange/black/neon) - the matcha + cream + clay system is brand-specific. Weakness found and fixed: the first dashboard draft had flat, equal-weight cards; reworked to one hero ring card, then medium stat cells, then small list rows (one big / few medium / many small)
- **Reference style used:**
  - [Mobbin - Fitness app category](https://mobbin.com/explore/mobile/app-categories/health-fitness) (Hevy, Runna, Peloton Strength+): adapted the "hero metric + quiet list" hierarchy
  - [Sleek - Stride fitness template](https://sleek.design/templates/fitness-app): adapted bento-style dashboard tiles with rings and large numerals
  - [Skills UI - One hero metric, zero clutter](https://skillsui.app/blog/fitness-app-dashboard-design): adapted the one-big/few-medium/many-small sizing rule
  - [Appetite UI - Fitness screens](https://www.appetiteui.com/docs/screens-fitness): adapted the "next workout card" placement pattern
- **Voice & UX copy:** Plain and encouraging, verb-first CTAs ("Start recording", "Add workout"), empty states explain the next step, never "No data". English is the base locale; Vietnamese is maintained alongside.

## 3. Color system

Primary seed hue: matcha green (OKLCH hue ~140). All values generated in OKLCH and contrast-verified.

| Role | Color | Hex | Usage |
|---|---|---|---|
| 60% - Dominant | Warm cream | `#F9F7EF` (dark: `#0D110C`) | App background, large surfaces |
| 30% - Secondary | Tonal greens / warm clay | `#EDEBE2`, `#F9DFCB` (dark: `#151A14`, `#643D20`) | Cards, containers, chips |
| 10% - Accent | Matcha | `#37652D` (dark: `#A5D39B`) | Primary buttons, rings, active states |

Full Material 3 roles in `app/src/main/java/de/tadris/fitness/ui/theme/Color.kt` (light + dark).

**Usage rules:**
- Backgrounds: `background` for screens; `surfaceContainerLow` for cards (depth by background contrast, not borders)
- Text: `onSurface` for titles, `onSurfaceVariant` for supporting copy - never lighter than verified AA pairs
- Buttons: `primary` fill + `onPrimary` label; secondary actions are text buttons
- Cards: `surfaceContainerLow` in light, raised containers in dark; no nested elevated cards
- Highlights / focus: `primary`; workout-type colors only on type icons
- Separation: background contrast + tonal elevation only - borders only for input outlines, dividers and focus rings
- **Dark mode:** semantic tokens themed, not inverted hex. Tinted near-black base, surfaces raised by lightness, accent chroma reduced. Every pair re-verified (dark text pairs pass AA, lowest 6.57:1)

**Verified contrast (computed, not eyeballed):** light primary/onPrimary 6.68, onBackground/background 16.41, onSurfaceVariant/surface 6.89; dark primary/onPrimary 8.73, onBackground/background 15.09, onSurfaceVariant/surface 9.52.

## 4. Typography system

- **Brand personality:** Sporty, warm, professional
- **Font family / pairing:** **Archivo** (display, headlines, screen titles, big metric numbers) + **Manrope** (body, labels, buttons). Both bundled as variable TTFs in `res/font/`, weights applied via `FontVariation`.
- **Why:** Archivo's grotesque numerals give metrics a scoreboard voice; Manrope's open humanist forms keep dense plan/editor screens readable - together neither corporate-generic nor playful.
- **Type scale (Material 3 roles, fixed values):**
  - displayLarge 57/64 ExtraBold · displayMedium 45/52 ExtraBold · displaySmall 36/44 ExtraBold (hero numbers)
  - headlineLarge 32/40 ExtraBold · headlineMedium 28/36 Bold · headlineSmall 24/32 Bold (screen headers)
  - titleLarge 22/28 Bold (card titles) · titleMedium 16/24 SemiBold · titleSmall 14/20 SemiBold
  - bodyLarge 16/24 · bodyMedium 14/20 · bodySmall 12/16 (supporting copy)
  - labelLarge 14/20 SemiBold (buttons) · labelMedium 12/16 SemiBold · labelSmall 11/16 SemiBold spaced 0.5
- **Body text:** 16sp default; never below 12sp, and 12sp only for captions
- **Line-height / line-length:** ~1.5 body; long-form screens keep content within a comfortable reading column
- **Button text style:** labelLarge
- **Responsive rules:** Material 3 roles scale with user font settings (sp units); headings never clip - single-line headings use ellipsis, multi-line wrap

## 5. Layout system

- **Container widths:** Phone-first; content padding 16dp horizontal, 12dp top, 104dp bottom over the bottom navigation
- **Section spacing:** 12dp between dashboard blocks, 24dp between unrelated groups
- **Grid rules:** 4-up quick-action row (equal weight), 3-up metric row inside the hero, single-column lists
- **Page anatomy (dashboard):** greeting header + streak chip + settings → weekly hero ring card → quick actions → history section header → workout list / empty state
- **Conversion / CTA flow:** Primary action = start a workout (hero empty state CTA, FAB, quick action). Secondary = open active program, import, add manual workout
- **Mobile rules:** bottom navigation (5 destinations) for top-level screens; push navigation for detail/editor screens; back preserves list state; dialogs via Material 3 AlertDialog; keyboard avoidance handled by Compose insets
- **Full-screen sections:** recording and guided workout screens run as focused full screens without bottom navigation
- **Horizontal rails:** none on the dashboard; program/nutrition editors use vertical lists
- **Breakpoints:** compact width (phones) is the target; typography and paddings follow Material adaptive defaults on tablets
- **Alignment rules:** left-aligned text blocks, centered ring content, metrics centered in equal columns

## 6. Component system

- **Component base / library:** Material 3 (Compose) + in-house brand kit `ui/components/BrandUi.kt` - one base, re-themed to tokens; no third-party registry components
- **Chart / data-viz:** existing MPAndroidChart (legacy views) and Compose Canvas rings (`RingProgress`)
- **Buttons:** M3 Filled (primary), TextButton (secondary), Surface-pill custom CTA in empty states; states default/pressed/focus/disabled from M3
- **Cards:** `Surface`/`Card` with `surfaceContainerLow`, shapes.medium (20dp), no borders; hero card uses shapes.large (28dp)
- **Badges / chips:** `StatPill` (pill, surfaceContainerHighest, labelMedium), streak chip (secondaryContainer)
- **Navbar:** M3 `NavigationBar` with 5 items, icon + label
- **Forms:** M3 text fields with label above content, inline validation where the screen supports it
- **Empty/loading/error states:** `EmptyState` component - decorative ring, title, explanation, one action; every data view must define all three states

## 7. Card & section style

- **Chosen style:** Borderless tonal cards on a warm background; depth via surface lightness, one soft shadow only on floating elements (FAB)
- **Radius:** 12 (inputs) / 16 (chips, small) / 20 (cards) / 28 (hero, dialogs) / 32 (large sheets)
- **Shadow / elevation:** flat by default; FAB and dialogs carry M3 elevation
- **Gradients:** none. Solid tonal fills only
- **Glassmorphism:** none
- **Rule:** no nested elevated surfaces; page base → card → floating element only

## 8. Icon system

- **Icon library:** Material Icons (core set) + the app's own vector drawables (`ic_record_24dp`, `ic_nutrition_24`, `outline_timer_24`, workout-type icons)
- **Icon size:** 24dp in rows, 22dp in quick actions, 14dp inside pills, 32dp in empty states
- **Icon color:** `onPrimaryContainer` in tonal bubbles, `onSurfaceVariant` for neutral, workout-type color for activity icons
- **Usage rules:** never mix icon families on one surface; icon-only controls always carry `contentDescription`; no emoji as structural icons

## 9. Image & asset rules

- **Logo:** current launcher icon is the inherited FitoTrack-style mark - pending a BuildCo Tea brand asset (leaf/motion mark) from the owner
- **User-provided images:** exercise media stored locally, shown in guided workout screens
- **AI-generated images:** only with owner approval, isolated in one asset module so they are swappable
- **Crop style / radius:** exercise media follows the card radius (20dp)
- **Visual treatment:** no decorative photography on data screens; the data is the visual

## 10. Animation & interaction system

- **Animation library:** Compose animation APIs only (`animateFloatAsState`, navigation transitions)
- **Hover states:** n/a on touch; pressed/ripple states from M3 are the feedback
- **Section reveal behavior:** ring progress animates on load (900ms tween); nothing else animates in on scroll
- **Button interaction:** M3 ripple; FAB overlay fades in/out (fadeIn/fadeOut)
- **Cursor pointer rules:** n/a (touch)
- **Interaction states:** every interactive element ships default / pressed / focused / disabled from M3; custom tiles use `Surface(onClick)` or `clickable`
- **Async feedback:** long operations (imports, exports, AI plan parsing) show progress and resolve with explicit success/error text
- **Toast / inline message system:** inline error text for imports (exact reason), M3 Snackbar for transient confirmations
- **Form feedback:** inline validation, errors below the field
- **Data view states:** empty / loading / error defined for every list screen
- **Reduced-motion support:** animations are short and non-essential; respect the system animator scale where Compose does
- **Performance:** only `transform`/`opacity`-style properties animate (ring sweep is a draw-phase value); lists are lazy; no per-frame recomposition from scroll state

## 11. Accessibility rules

- **Contrast rules:** body/supporting text ≥ 4.5:1, large text/UI ≥ 3:1, computed in both themes (see §3)
- **Focus states:** M3 focus indicators kept, never removed
- **Keyboard navigation:** full D-pad/TV-key operation on Android, focus order follows visual order
- **Semantics & ARIA:** Compose semantics on icon-only buttons, state descriptions on toggles, headings where meaningful
- **System adaptation:** supports system font scaling (sp), dark theme, dynamic color (optional user setting), RTL mirroring via Compose layout direction
- **Text readability:** 16sp body minimum; captions 12sp only for metadata
- **Touch targets:** ≥ 48dp (Android), never hover-only, never gesture-only actions

## 12. Anti-AI-slop rules

- **Approved palette:** the Material role set in §3 / `Color.kt` plus the four brand accents (`matchaBright #7FB069`, `clay #C97B4A`, `amber #E0A83E`, `cream #FFF9EA`). Workout-type colors are data, not decoration.
- **Pure `#000`/`#fff` used?** Only Material's own `scrim` and `Color.White` on workout icons over their type color - deliberate, not defaults for surfaces.
- **Concept-test verdict:** passes - the palette and type system are brand-specific, not category-guessable.
- **Project-specific exceptions to the gate:** native Android app, so web-only gate items (hero viewport heights, horizontal rails, WebGL) do not apply; the B4 mobile gate applies instead (touch targets, safe areas, no gesture-only actions).

## 13. Future page instructions

Every future screen must reuse the same colors, typography, spacing, components, icons, cards and motion documented above. Do not introduce a new visual style unless the owner explicitly updates this file. New screens should be composed from `BrandUi.kt` primitives before inventing new ones.

## 14. Update policy

If colors, typography, components, animations, cards, icons or image style change later, update this file in the same change so it never drifts from the live UI.
