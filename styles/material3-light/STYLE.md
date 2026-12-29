---
name: Material 3 Light
slug: material3-light
description: Google Material Design 3 baseline light theme, with a tonal purple palette (primary #6750a4), a soft lavender surface (#fef7ff) and five surface-container steps for depth, pill-shaped 40px buttons, 56px text fields with floating labels, translucent state layers, Roboto type on the 15-role M3 type scale and emphasized easing.
tags: [light, material, google, android, tonal, purple, rounded, app]
mood: [friendly, soft, approachable, modern, playful]
use_cases: [android app, web app, mobile app, dashboard, settings, productivity app, consumer app]
color_scheme: light
fonts: [Roboto, Material Symbols Outlined]
source:
  type: url
  ref: "https://m3.material.io (color roles, typography, shape, elevation, motion, layout, component specs) and the official generated token files in github.com/material-components/material-web tokens/versions/v0_192 (_md-sys-color, _md-ref-palette, _md-sys-typescale, _md-sys-shape, _md-sys-elevation, _md-sys-motion, _md-sys-state, _md-comp-*), plus material-web elevation/internal/_elevation.scss and tokens/_md-comp-focus-ring.scss. Baseline (#6750a4 seed) scheme only; visual style only, no Google logos or product marks."
  captured: 2026-12-29
---

## Intent
Material 3 (Material You) as shipped in Android 12+ and Google's web apps. Calm lavender-tinted surfaces, near-black warm text (#1d1b20), and a purple primary used sparingly for the highest-emphasis action. Depth comes mostly from tonal surface colors, with only light two-part shadows. Shapes are generous and component-specific: pill buttons, 12px cards, 28px dialogs. Interaction feedback is a translucent "state layer" of the content color, not a darker hex. Choose it for Android-flavored web apps, consumer apps, settings screens and dashboards that should feel friendly and familiar.

## Rules
- Use only the `--color-*` role tokens. Every filled container is paired with its `on-` role: `primary`/`on-primary`, `primary-container`/`on-primary-container`, `secondary-container`/`on-secondary-container`, `tertiary-container`/`on-tertiary-container`, `error`/`on-error`, `error-container`/`on-error-container`, `inverse-surface`/`inverse-on-surface`.
- Page background is `--color-surface` (#fef7ff). Text is `--color-on-surface`; secondary text, icons and placeholders are `--color-on-surface-variant`.
- Depth uses the surface-container ladder: `--color-surface-container-lowest` → `-low` → `container` → `-high` → `-highest`. Navigation bar and menus use `surface-container`; dialogs and search bars `surface-container-high`; filled cards, filled text fields, switch/slider/progress tracks `surface-container-highest`; elevated cards and buttons `surface-container-low`.
- Shadows are only the `--elevation-level1`…`level5` tokens (key shadow at 0.3 plus ambient at 0.15, both black). Level 1: elevated button, elevated card, modal drawer, slider handle. Level 2: menus, rich tooltips, top app bar on scroll. Level 3: FAB, dialogs, snackbar. Everything else is level 0 (flat).
- Corner radius per component, from the `--shape-corner-*` tokens:
  - full (pill): buttons, icon buttons, segmented buttons, switches, search bar, badges, navigation indicators.
  - small (8px): chips.
  - extra-small (4px): text fields (filled: top corners only), menus, snackbars, plain tooltips.
  - medium (12px): cards, rich tooltips.
  - large (16px): FAB, navigation drawer (end corners).
  - extra-large (28px): dialogs, bottom sheets (top corners).
  - Checkboxes are 2px.
- Buttons: height `--size-button` (40px), radius full, `label-large` (14/20, 500, 0.1px), 8px icon gap, 18px icon, min-width 64px. Padding 24px each side (16px on the icon side when an icon is present). Text buttons pad 12px (16px on the trailing side when there is a leading icon).
  - Filled: `primary` bg, `on-primary` text.
  - Tonal: `secondary-container` bg, `on-secondary-container` text.
  - Outlined: transparent with a 1px `outline` border, `primary` text.
  - Elevated: `surface-container-low` bg, `primary` text, level1 shadow.
  - Text: no container, `primary` text.
- State layers: hover, focus and press add an overlay of the component's content (on-) color at `--state-hover-opacity` (0.08), `--state-focus-opacity` (0.12), `--state-pressed-opacity` (0.12), `--state-dragged-opacity` (0.16). Implement it as a `::before` with `background: currentColor; opacity: …`. Never swap to a darker hex. Filled and elevated buttons also rise one elevation level on hover.
- Disabled: the container is `on-surface` at `--state-disabled-container-opacity` (0.12) and the content is `on-surface` at `--state-disabled-content-opacity` (0.38). No shadow.
- Focus (keyboard only, `:focus-visible`): 3px `--color-secondary` outline with 2px outward offset, following the element's shape.
- Text fields are 56px tall with a floating label (`body-large` at rest, `body-small` when floated) and 16px side padding.
  - Filled: `surface-container-highest` bg, top corners 4px, 1px `on-surface-variant` bottom indicator that turns 2px `primary` on focus.
  - Outlined: 1px `outline` border, 4px radius, 2px `primary` on focus, with the label sitting in a notch of the border.
  - Supporting text is `body-small` `on-surface-variant`, 4px below, 16px inset. Errors switch the indicator, label and supporting text to `--color-error`.
- Selection uses `secondary-container` / `on-secondary-container`: navigation indicators (64×32 pill in the navigation bar, 56×32 in the rail, 56px-tall full-width pill in the drawer), selected filter chips (with a check icon), selected segmented buttons and menu items. Primary tabs instead use a 3px `primary` indicator with 3px top corners and `primary` label.
- Typography uses only the 15 `--type-*` roles (display/headline/title/body/label × large/medium/small) in `--font-plain` (Roboto). Weights are 400, except title-medium/small and every label role, which are 500. Sentence case everywhere; no all-caps labels.
- Icons are Material Symbols Outlined at 24px (18px inside buttons and chips) with weight 400, grade 0, fill 0; active navigation icons switch to fill 1.
- Interactive targets are at least 48×48px (`--size-touch-target`), even when the visible control is smaller (checkbox 18px, radio 20px, icon button 40px).
- Spacing is on a 4px grid via `--space-*`; component padding is 16px (cards, lists, fields) or 24px (dialogs, page margins on medium+ windows).
- Motion: `--motion-easing-standard` for small utility transitions and state changes, `--motion-easing-emphasized-decelerate` for things entering, `--motion-easing-emphasized-accelerate` for things leaving. Durations: `short` (50–200ms) for state layers and selection, `medium` (250–400ms) for components appearing, `long` (450–600ms) for large containers. Under `prefers-reduced-motion: reduce`, replace movement with opacity or none.

## Do
- Keep one filled button per region for the primary action; use tonal or outlined for the rest, and text buttons in dialogs.
- Use at most one FAB per screen, for the single most common constructive action, placed bottom-end 16px from the edges.
- Adapt navigation to the window: navigation bar (bottom, 3–5 destinations) under 600px, navigation rail 600–1199px, standard navigation drawer (360px) at 1200px and up.
- Use tonal surfaces (surface-container steps) to separate regions before reaching for borders or shadows.
- Use `outline-variant` 1px dividers between list sections and in outlined cards; use `outline` only for control borders (outlined buttons, text fields, chips).
- Use the snackbar (`inverse-surface`) for brief confirmations with at most one `inverse-primary` text action.

## Don't
- Don't use M2 conventions: no all-caps button text, no 4px-radius rectangular buttons, no dark top app bar in `primary`, no heavy drop shadows on cards.
- Don't add success or warning colors; Material 3 baseline has only primary, secondary, tertiary and error roles. Use `tertiary` or `tertiary-container` for positive accents and `error` for problems.
- Don't place `primary` text or icons on `primary-container`; use `on-primary-container`.
- Don't darken or lighten colors for hover or press; use the state-layer opacities.
- Don't mix corner sizes within one component type, or round cards beyond 12px.
- Don't use pure white page backgrounds or pure black text; use `surface` and `on-surface`.

## Typography
Roboto for all text (`--font-brand` and `--font-plain` are both Roboto in the baseline theme) and Material Symbols Outlined for icons:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0" rel="stylesheet">
```

M3 type scale (size / line-height, weight, tracking). Each role is available as `--type-<role>-size`, `-line-height`, `-weight` and `-tracking`:
- display-large 57/64, 400, -0.25px; display-medium 45/52, 400, 0; display-small 36/44, 400, 0.
- headline-large 32/40, 400, 0; headline-medium 28/36, 400, 0; headline-small 24/32, 400, 0 (dialog titles).
- title-large 22/28, 400, 0 (top app bar title); title-medium 16/24, 500, 0.15px; title-small 14/20, 500, 0.1px (tabs, list subheaders).
- body-large 16/24, 400, 0.5px (field input, list item labels); body-medium 14/20, 400, 0.25px (default body, dialog text); body-small 12/16, 400, 0.4px (supporting text, plain tooltip).
- label-large 14/20, 500, 0.1px (buttons, chips); label-medium 12/16, 500, 0.5px (navigation bar labels); label-small 11/16, 500, 0.5px (badges).

The source tokens are in rem (16px root): for example, display-large is 3.5625rem and tracking -0.015625rem.

## Color usage
- Surfaces: `surface` (#fef7ff) for the page, top app bar, navigation rail, standard drawer, outlined cards, list items, tabs and table cells. The containers step down in lightness: lowest #ffffff, low #f7f2fa, container #f3edf7, high #ece6f0, highest #e6e0e9. `surface-dim` #ded8e1 is for the darkest backdrop areas.
- Primary #6750a4: filled buttons, the FAB icon on `primary-container` (#eaddff), selected checkboxes, radios, switches, sliders, progress indicators, active tab label and indicator, links, the text-field caret and focused indicator.
- Secondary #625b71 is rarely used as a fill. Its main jobs are `secondary-container` (#e8def8) for selection and tonal buttons, and the focus ring color.
- Tertiary #7d5260 / `tertiary-container` #ffd8e4: contrasting accents such as highlighted badges, illustrations and positive or attention chips.
- Error #b3261e: badges (small 6px dot or 16px count pill), field errors, destructive actions. `error-container` #f9dedc for error banners.
- Inverse: `inverse-surface` #322f35 with `inverse-on-surface` #f5eff7 for the snackbar and plain tooltips; `inverse-primary` #d0bcff for snackbar actions.
- Lines: `outline` #79747e for control borders (3:1 on surface); `outline-variant` #cac4d0 for dividers and outlined cards (decorative).
- Scrim behind modal dialogs and sheets: `--color-scrim` at `--state-scrim-opacity` (0.32).
- Contrast: on-surface on surface ≈ 16:1; on-surface-variant on surface ≈ 8.5:1; on-primary on primary ≈ 6.4:1.

## Layout & spacing
- 4px baseline grid (spacing scale 4, 8, 12, 16, 20, 24, 32, 40, 48, 64). Material publishes the grid and component paddings rather than named spacing tokens, so `--space-*` is a convenience scale on that grid.
- Window size classes: compact < 600px (16px margins, navigation bar, single pane), medium 600–839px (24px margins, navigation rail), expanded 840–1199px (rail or drawer, up to two panes), large 1200–1599px and extra-large ≥ 1600px (standard drawer). Panes are separated by a 24px spacer.
- Fixed component metrics (`--size-*`):
  - Top app bar: small 64px (title-large); center-aligned variant; medium 112px; large 152px.
  - Navigation: bar 80px, rail 80px wide, drawer 360px.
  - List items: 56, 72 or 88px (one, two or three lines).
  - Other: tabs 48px (64px with icon); menu items 48px; text fields 56px; chips 32px; buttons and icon buttons 40px; FAB 56px (small 40px, large 96px).
- Dialogs are 280–560px wide with 24px padding: 16px below the headline, 24px above the actions, and 8px between action buttons, which are right-aligned.
- Cards pad 16px and stack with 8–16px gaps. Lists use 16px leading and trailing padding, 16px between the leading element and text, and 40px leading avatars.

## Motion
From the M3 motion tokens (`--motion-*`):
- Easing:
  - standard (0.2, 0, 0, 1), standard-decelerate (0, 0, 0, 1), standard-accelerate (0.3, 0, 1, 1).
  - emphasized (0.2, 0, 0, 1), emphasized-decelerate (0.05, 0.7, 0.1, 1), emphasized-accelerate (0.3, 0, 0.8, 0.15).
  - legacy (0.4, 0, 0.2, 1), legacy-decelerate (0, 0, 0.2, 1), legacy-accelerate (0.4, 0, 1, 1); linear.
- Durations: short1–4 50/100/150/200ms, medium1–4 250/300/350/400ms, long1–4 450/500/550/600ms, extra-long1–4 700/800/900/1000ms.
- The true "emphasized" curve is a two-segment path. In CSS it is approximated by `cubic-bezier(0.2, 0, 0, 1)` (identical to standard), as in the token file.

Component recipes (timings from material-web, Google's reference implementation of M3):
- **State layer:** the hover layer fades over `short3` (150ms) linear. A press starts a ripple at the pointer at 20% of the container size and grows to cover it (plus 10px) over `long1` (450ms) `standard`. It is held for at least 225ms, then fades.
- **Focus ring:** on `:focus-visible` it grows outward to 8px over the first 25% of `long4` (600ms), then settles to 3px over the remaining 75%, with `emphasized` easing.
- **Switch:** the handle slides 300ms with a slight overshoot, `cubic-bezier(0.175, 0.885, 0.32, 1.275)`, and grows from 16px to 24px (28px while pressed) over 250ms `standard`. The handle color changes over 67ms linear.
- **Floating label:** moves from the field center to the top and shrinks from body-large to body-small over 150ms `standard`. The focused indicator thickens from 1px to 2px.
- **Dialog open:** 500ms `emphasized`.
  - The dialog translates from `translateY(-50px)` to 0 while its container grows from 35% to 100% height.
  - The scrim fades 0 → 0.32 linear.
  - The headline and content fade in over 250ms after a 20% hold; the actions fade in over 300ms after a 50% hold.
- **Dialog close:** 150ms `emphasized-accelerate` (translateY to -50px, height to 35%), with the scrim fading out over 150ms.
- **Menu:** opens over 500ms `emphasized`, growing in height from the anchor edge. The surface fades in over 50ms and the items fade in over 250ms each, staggered so that all of them finish within 500ms.
- **Tabs:** the indicator moves to the new tab with `translateX` plus `scaleX` from the previous tab's geometry over 250ms `emphasized`.
- **Navigation bar / rail indicator:** the pill fades and widens from its center over 100ms `standard`.
- **Progress:**
  - Linear determinate: width changes over 250ms `cubic-bezier(0.4, 0, 0.6, 1)`; indeterminate runs two bars over 2s linear infinite.
  - Circular: rotates over about 1568ms linear infinite while the arc expands and contracts over 1333ms `legacy` easing (a 5332ms cycle).
- **Snackbar (unverified):** material-web has no snackbar. Following the M3 guidelines, it fades in and rises slightly over `medium1` (250ms) `emphasized-decelerate`, exits over `short3`–`short4` `emphasized-accelerate`, and auto-dismisses after 4–10s.
- Reduced motion: drop translate, scale and ripple growth, and keep short opacity fades (≤ `short2`) or none.

## Components
- button: filled, tonal, outlined, elevated and text buttons, with and without leading icon, hover, pressed and focus states, disabled.
- icon-button: standard, filled, tonal and outlined icon buttons, toggle selected and unselected, disabled.
- fab: FAB small, standard and large in primary, secondary, tertiary and surface colors, extended FAB, lowered FAB.
- segmented-button: single-select and multi-select segmented buttons with check icons, with icons, disabled segment.
- chip: assist, filter (selected with check), input (with avatar and remove) and suggestion chips, flat and elevated, disabled.
- input: filled and outlined text fields with floating label, leading and trailing icons, prefix and suffix, supporting text, character counter, error, disabled.
- textarea: filled and outlined multi-line text fields with counter, error, disabled.
- select: filled and outlined select fields with a dropdown menu, selected option, disabled.
- checkbox: unchecked, checked, indeterminate, error, disabled, with labels in a list.
- radio: radio group, selected, disabled, with labels.
- toggle: switches unselected and selected, with handle icons, disabled, in list rows.
- slider: continuous, discrete with tick marks and value label, range, disabled.
- progress: linear determinate and indeterminate, circular determinate, four-color variant.
- loading: circular indeterminate indicator sizes and a loading list placeholder.
- card: elevated, filled and outlined cards with media, headline, supporting text and actions.
- list: one-, two- and three-line list items with leading icon, avatar, image, trailing text, checkbox and switch, dividers, subheader.
- modal: basic dialog, dialog with icon and hero, full-screen dialog, scrim.
- dropdown: menu with leading icons, trailing shortcuts, dividers, selected item, submenu hint.
- toast: single-line and two-line snackbars with action and close icon.
- tooltip: plain tooltip and rich tooltip with subhead and actions.
- badge: small dot and large count badges on icons and navigation items.
- nav: small, center-aligned, medium and large top app bars, flat and on-scroll.
- navigation-bar: bottom navigation bar with active pill indicator, labels and badges.
- sidebar: navigation rail with FAB and navigation drawer (standard and modal) with headline, sections and badges.
- tabs: primary tabs (text, icon and label), secondary tabs, scrollable tabs.
- search: search bar with leading icon and avatar, and search view with suggestions.
- table: data table with header, selectable rows, sorting and pagination footer.
- hero: landing page header with a display headline, body-large supporting text, filled and tonal buttons and a filled-card feature row.
