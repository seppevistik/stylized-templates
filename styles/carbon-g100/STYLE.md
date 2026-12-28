---
name: Carbon g100
slug: carbon-g100
description: IBM Carbon Design System in the g100 dark theme, with stepped charcoal layers (#161616 → #262626 → #393939), square corners everywhere, bottom-border fields, 48px blue buttons with right-aligned icons, IBM Plex type and precise productive/expressive motion curves.
tags: [dark, enterprise, productivity, data, dashboard, square, ibm]
mood: [precise, technical, serious, efficient]
use_cases: [enterprise dashboard, data platform, cloud console, admin tool, analytics, developer console]
color_scheme: dark
fonts: [IBM Plex Sans, IBM Plex Mono]
source:
  type: url
  ref: "https://carbondesignsystem.com (Carbon v11: @carbon/themes 11.88.0 g100, @carbon/motion 11.59.0, @carbon/type 11.73.0, @carbon/layout 11.65.0, @carbon/styles 1.122.0). Visual style only, no IBM logo or 8-bar mark."
  captured: 2026-12-28
---

## Intent
A rigorous, data-dense dark workspace for enterprise tools. Depth comes from stepped flat layers, not shadows. Each nested surface is one step lighter (`background` → `layer-01` → `layer-02` → `layer-03`). Every corner is square. One blue (#0f62fe / #4589ff) drives primary action and focus, and support colours mark status. Motion is short and mechanical: "productive" curves for UI feedback, "expressive" curves for larger moments like modals. Choose it for consoles, dashboards, data tables and admin tools in dark mode.

## Rules
- Page background is `--color-background` (#161616). Each nested container steps up one layer: `--color-layer-01` (#262626) on the background, `--color-layer-02` on layer-01, `--color-layer-03` on layer-02. Hover on a layer uses its `--color-layer-hover-0X`. Never put a darker layer on a lighter one.
- `border-radius: 0` on every element (buttons, inputs, tiles, modals, menus, notifications). The exceptions are: tags, which are pill-shaped at 1rem (Carbon v11 source); checkboxes, at 2px; the toggle track (`--radius-toggle`, 12px); and round items (radio, toggle knob, avatar, spinner), which use `--radius-round`.
- Text: `--color-text-primary` (#f4f4f4), `--color-text-secondary` (#c6c6c6) for labels, `--color-text-helper` (#a8a8a8) for helper text, `--color-text-placeholder` for placeholders. Never pure white for body text.
- Buttons: 48px tall (`--size-lg`), sm 32px, md 40px, xl 64px. Label left-aligned at 14px/18px 400 with 0.16px tracking; padding `14px 63px 14px 15px` (icon area on the right); a 16px icon sits 16px from the right edge. No border radius and no shadow.
- Button kinds: primary `--color-button-primary` (#0f62fe) with white text; secondary `--color-button-secondary` (#6f6f6f); tertiary is transparent with a 1px `--color-button-tertiary` (white) border and white text, inverting on hover (bg `--color-button-tertiary-hover`, text `--color-text-inverse`); ghost is transparent with `--color-link-primary` text and `--color-background-hover` on hover; danger `--color-button-danger`. Each kind has `-hover` and `-active` tokens.
- Button focus: `border-color: var(--color-focus); box-shadow: var(--shadow-focus-button)` (inset 1px white plus 2px background gap). Fields, tiles and other controls use `outline: 2px solid var(--color-focus); outline-offset: -2px`.
- Text inputs, selects and textareas: bg `--color-field-01` (`--color-field-02` when on layer-01), no border except a 1px bottom border `--color-border-strong-01`, 40px tall (sm 32 / lg 48), padding 0 16px, 14px text. Label above: 12px/16px `--color-text-secondary` with 0.32px tracking and an 8px gap. Helper text below: 12px `--color-text-helper`. Invalid: `outline: 2px solid var(--color-support-error); outline-offset: -2px`, an error icon at the right, and a `--color-text-error` message.
- Menus, dropdown lists, popovers and toasts use `--shadow-menu` (0 2px 6px `--color-shadow`). Tiles, tables and modals have no shadow (modals sit on `--color-overlay`).
- Dividers: 1px `--color-border-subtle-01` between rows and on layer edges; `--color-border-subtle-00` inside the background layer.
- Selected/active indicators: 3px left border `--color-border-interactive` (side nav, contained list) or 2px bottom border (tabs). Selected rows use `--color-layer-selected-01`.
- Tags: 24px tall (sm 18px, lg 32px), 12px/16px 400 with 0.32px tracking, padding 0 8px (lg 0 12px), pill-shaped (`border-radius: 1rem`, as @carbon/styles v11 ships; square tags only arrive with the v12 flag). Colours come from the `--color-tag-{hue}-bg` / `-text` pairs.
- Type is IBM Plex Sans; code and numbers in tables use IBM Plex Mono. Weights are only 300 (heading-06/07), 400 and 600.
- All transitions use the `--motion-*` duration and easing tokens. Small UI feedback uses `fast-01` / `fast-02` with productive curves; modals and large panels use `moderate-02` with expressive curves. Under `prefers-reduced-motion: reduce` remove transitions and animations (the spinner keeps rotating, slowed).
- Spacing comes only from `--spacing-01` … `--spacing-13` (2px base, 8px rhythm).

## Do
- Use the 2x grid: 16 columns at ≥1056px, 32px gutters, 16px margins; tiles align to columns.
- Put primary actions bottom-right in forms and modals; modal footers are full-bleed button rows (two or three equal buttons, 64px tall, no gaps).
- Use data tables with a toolbar (search, filter, settings icons, primary "Add" button) on layer-01.
- Use inline notifications with a 3px left border in the support colour and the matching filled icon.
- Use IBM Plex Mono for IDs, timestamps and numeric columns.

## Don't
- Don't round corners or use pill buttons (pills are reserved for tags).
- Don't use drop shadows to show elevation; use the layer tokens.
- Don't use more than one primary button per group; pair primary with secondary or ghost.
- Don't use pure black (#000) backgrounds; the base is #161616.
- Don't bounce or overshoot; Carbon curves never exceed 1.

## Typography
Load IBM Plex from Google Fonts:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400&family=IBM+Plex+Sans:wght@300;400;600&display=swap" rel="stylesheet">
```
Type tokens (size / line-height / weight / tracking):
- label-01 and helper-text-01: 12/16, 400, 0.32px.
- body-compact-01: 14/18, 400, 0.16px (default UI). body-compact-02: 16/22. body-01: 14/20, 0.16px. body-02: 16/24.
- heading-compact-01: 14/18, 600, 0.16px. heading-compact-02: 16/22, 600. heading-01: 14/20, 600. heading-02: 16/24, 600.
- heading-03: 20/28, 400. heading-04: 28/36, 400. heading-05: 32/40, 400. heading-06: 42/50, 300. heading-07: 54/64, 300.
- code-01: 12/16 mono, 0.32px. code-02: 14/20 mono, 0.32px.

## Color usage
- Surfaces: ~70% `--color-background`, with tiles, tables and side panels on `--color-layer-01` and nested items on `--color-layer-02`.
- Blue: `--color-button-primary` (#0f62fe) for primary buttons; `--color-interactive` / `--color-border-interactive` (#4589ff) for selected indicators, the spinner, progress, and checked checkboxes and radios; `--color-link-primary` (#78a9ff) for links.
- Support colours: error `--color-support-error` (#fa4d56), success `--color-support-success` (#42be65, also the toggle "on" colour), warning `--color-support-warning` (#f1c21b, black icon glyph), info `--color-support-info`.
- Focus is white (`--color-focus`), highly visible on the dark layers.
- Contrast: text-primary on #161616 ≈ 16:1, text-secondary ≈ 11:1, text-helper ≈ 8:1, placeholder (40% alpha) for hints only.

## Layout & spacing
- Spacing scale: 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 160px.
- UI shell: 48px header (`--size-header`) on `--color-background` with a 1px `--color-border-subtle-00` bottom border. A 256px side nav on `--color-background` has 32px items and a 3px interactive left border on the selected item. Content has 16–32px padding.
- Tiles: `--color-layer-01`, padding 16px, min-height 64px; clickable tiles hover to `--color-layer-hover-01`.
- Data table rows: 48px (default), 40px (md), 32px (sm), 24px (xs). Header row on `--color-layer-accent-01` with 14px/18px 600 text; body rows separated by 1px `--color-border-subtle-01`.
- Modal sizes: xs 320px, sm 384–480px, md 768px, lg 1024px. Padding is 16px top, 16px sides, and 48px before the footer; the footer is a full-bleed button row.

## Motion
Carbon motion tokens (@carbon/motion):
- Durations: fast-01 70ms, fast-02 110ms, moderate-01 150ms, moderate-02 240ms, slow-01 400ms, slow-02 700ms.
- Easings: standard productive cubic-bezier(0.2, 0, 0.38, 0.9) and expressive (0.4, 0.14, 0.3, 1); entrance productive (0, 0, 0.38, 0.9) and expressive (0, 0, 0.3, 1); exit productive (0.2, 0, 1, 0.9) and expressive (0.4, 0.14, 1, 1).

Component recipes (from @carbon/styles):
- **Button:** `transition: background, box-shadow, border-color, outline` over `--motion-duration-fast-01` (70ms) `--motion-entrance-productive`. Press swaps to the `-active` colour.
- **Text input / select:** `transition: outline 70ms standard-productive`.
- **Toggle:** track 48×24, radius 12px, bg `--color-toggle-off` → `--color-support-success`, `transition: background-color 70ms exit-productive`. Knob is 18px white, `transition: transform 70ms exit-productive`, moving `translateX(24px)`. Small variant: 32×16 track, 10px knob, `translateX(16px)`, with a checkmark in the knob when on.
- **Checkbox:** 16px square, 1px `--color-icon-primary` border; checked fills `--color-icon-primary` with a `--color-background` checkmark, background over fast-01.
- **Dropdown / listbox:** the menu opens with `max-height` 0 → content height over `--motion-duration-fast-02` (110ms) `--motion-entrance-productive` (close: standard-productive). The chevron rotates 180° (`transform 110ms standard-productive`). Item backgrounds change over 70ms.
- **Tabs:** label `color 70ms standard-productive`; the selected tab has a 2px `--color-border-interactive` bottom border and 600 weight. Contained tabs use layer backgrounds.
- **Tags and table rows:** `background-color 70ms entrance-productive`.
- **Accordion:** the chevron rotates (`transform 110ms standard-productive`); content expands with `all 110ms entrance-productive`.
- **Modal:** the overlay (`--color-overlay`) goes from `opacity: 0; visibility: hidden` to visible over `--motion-duration-moderate-02` (240ms) `--motion-entrance-expressive`. Exit uses `opacity 240ms exit-expressive, visibility 0ms linear 240ms`. The container moves `translate3d(0, -24px, 0)` → `translate3d(0, 0, 0)` with `transform 240ms entrance-expressive` (exit: back to -24px, exit-expressive).
- **Loading (spinner):** an SVG with viewBox -75 -75 150 150, circle r=44, stroke-width 10, `stroke-dasharray: 276.46 276.46`. The stroke is `--color-interactive` with `stroke-dashoffset: 52.53` (81% drawn) and the track is `--color-layer-accent-01`. The container runs `@keyframes rotate { 0% { transform: rotate(0deg) } 100% { transform: rotate(360deg) } }` over `--motion-duration-spinner` (690ms) linear infinite. It is 88px (`--size-spinner`); the small 16px version draws 48% (`stroke-dashoffset: 143.76`). Stopping plays rotate-end-p1 (to 360°) then p2 (to −360°) over 700ms each with `--motion-ease-out`.
- **Skeleton:** the base is `--color-skeleton-background`, with a `::before` in `--color-skeleton-element`. It runs `animation: 3000ms ease-in-out skeleton infinite` with these keyframes, then stops under reduced motion:

  | Step | opacity | transform | transform-origin |
  |---|---|---|---|
  | 0% | 0.3 | scaleX(0) | left |
  | 20% | 1 | scaleX(1) | left |
  | 28% | | scaleX(1) | right |
  | 51% | | scaleX(0) | right |
  | 58% | | scaleX(0) | right |
  | 82% | | scaleX(1) | right |
  | 83% | | scaleX(1) | left |
  | 96% | | scaleX(0) | left |
  | 100% | 0.3 | scaleX(0) | left |

- **Progress bar:** the determinate bar uses `inline-size 110ms standard-productive`. The indeterminate track `::after` is a 25% `--color-interactive` strip running `@keyframes { 0% { transform: translateX(-100%) } 80%, 100% { transform: translateX(420%) } }` over 1400ms linear infinite.
- **Toast notification** (designed, since Carbon ships none): slides in from the right 16px with an opacity fade over 240ms entrance-productive and exits over 110ms exit-productive.

## Components
- button: primary, secondary, tertiary, ghost, danger (primary/tertiary/ghost), sizes (sm/md/lg/xl), icon-only, with icon, button set, disabled, loading.
- input: text input with label and helper, sizes, invalid, warning, disabled, read-only, password with toggle, search.
- textarea: text area with counter, invalid, disabled.
- select: select and dropdown with listbox, invalid, disabled, inline.
- checkbox: checkbox, indeterminate, group, invalid, disabled.
- radio: radio button group, horizontal and vertical, disabled.
- toggle: toggle default and small, with labels, disabled, read-only.
- card: tiles (read-only, clickable, selectable, expandable), stat tile.
- nav: UI shell header with actions and side navigation with selected indicator.
- tabs: line tabs and contained tabs with icons.
- modal: passive, transactional and danger modals with overlay and slide-down.
- toast: toast notifications and inline notifications (error, success, warning, info), actionable notification.
- badge: tags in all colours, sizes, dismissible and filter tags, status indicators.
- avatar: user avatar initials, sizes, header avatar.
- tooltip: tooltip, definition tooltip, toggletip.
- dropdown: overflow menu with danger item and dividers.
- table: data table with toolbar, selection, sorting, batch actions and pagination.
- loading: spinner (large/small), inline loading states, skeleton text, placeholders and table.
- progress: progress bar (determinate/indeterminate) and progress indicator steps.
- accordion: accordion with chevron rotation.
- breadcrumb: breadcrumb and page header.
- form: realistic "Create deployment" form combining input, select, radio, number, date, checkbox, toggle and a full-bleed button set; default, invalid-on-submit, submitting.
