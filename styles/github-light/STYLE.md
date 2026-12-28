---
name: GitHub Light
slug: github-light
description: Dense, utilitarian developer-tool UI in GitHub's Primer light theme, with white canvas, hairline gray borders, 6px corners, green primary actions, blue links, and crisp 80ms state transitions.
tags: [light, dev-tools, developer, dense, utilitarian, primer]
mood: [functional, trustworthy, technical, neutral]
use_cases: [developer tool, code hosting, issue tracker, admin dashboard, documentation, settings pages]
color_scheme: light
fonts: [system-ui, Mona Sans, ui-monospace]
source:
  type: url
  ref: "https://primer.style (Primer design system: primer/primitives tokens and primer/react component CSS). Visual style only, no logos or brand marks."
  captured: 2026-12-28
---

## Intent
Information-dense, neutral UI built for long working sessions on code, issues and settings. Hierarchy comes from hairline borders, gray "subtle" surfaces, and weight, not from color or depth. Color is semantic: green means create or merge, blue means link or focus or selection, red means destructive, purple means done or merged. Choose it for developer tools, dashboards, issue trackers and documentation.

## Rules
- Page background is `--color-canvas` (#ffffff). Headers of boxes, toolbars, table heads, sidebars and the global header use `--color-canvas-subtle` (#f6f8fa). Nothing is gray-on-gray darker than `--color-control-bg-active`.
- Every container border is `--border-thin` solid `--color-border` (#d1d9e0). Row dividers inside a box use the same border. Never use 2px borders on containers.
- Corner radii: `--radius-md` (6px) for buttons, inputs, boxes, cards, menu items, tooltips and toggle tracks. `--radius-lg` (12px) only for overlays (dialogs, menus, popovers). `--radius-sm` (3px) only for checkboxes and progress bars. `--radius-full` only for labels, counters, state badges and avatars of users (organisation avatars use `--radius-md`).
- Default UI text is 14px (`--font-size-sm`) / 1.5 weight 400 in `--font-sans`. Body copy never goes below 12px.
- Controls are `--control-md` (32px) tall by default; `--control-sm` 28px and `--control-lg` 40px are the only other sizes. Horizontal padding 12px (`--space-3`), icon gap 8px (`--space-2`).
- Primary button: bg `--color-primary` (green), text `--color-fg-on-emphasis`, border 1px `--color-border-translucent`, weight 500. Exactly one primary button per view region.
- Default button: bg `--color-control-bg`, text `--color-control-fg`, border 1px `--color-border`, shadow `--shadow-button`, weight 500. Hover `--color-control-bg-hover`, active `--color-control-bg-active`.
- Danger button: default button shape with text `--color-fg-danger`; on hover bg `--color-danger-emphasis`, text white, border `--color-border-translucent`.
- Links are `--color-fg-accent`, no underline at rest, underline on hover. No color transition on links.
- Focus ring on every interactive element: `outline: 2px solid var(--color-focus); outline-offset: -2px` for inputs and buttons, `outline-offset: 2px` for links and avatars. Use `:focus-visible`.
- Inputs: bg `--color-canvas`, border 1px `--color-border`, shadow `--shadow-inset`, radius 6px, 32px high. Focus: border `--color-focus` plus the 2px outline. Error: border `--color-danger-emphasis` and a validation message in `--color-fg-danger` 12px.
- Semantic fills always come in pairs: muted bg (`--color-*-muted`) + muted border (`--color-*-border`) + fg (`--color-fg-*`) for flashes and labels; emphasis bg (`--color-*-emphasis`) + white text for state badges (Open green, Merged/Done purple, Closed red, Draft `--color-neutral-emphasis`).
- Tab navigation (UnderlineNav): selected tab has 600 weight and a 2px `--color-underline-active` (coral #fd8c73) bar flush with the nav's bottom border, radius 6px. Unselected tabs are `--color-fg` at 400 weight; hover bg `--color-control-transparent-hover`.
- Shadows: resting surfaces use none or `--shadow-resting-sm`. Menus/tooltips/popovers use `--shadow-floating-sm`; dialogs `--shadow-floating-lg`; toasts `--shadow-floating-md`. No colored shadows, no glows.
- Icons: 16px Octicon-style outline glyphs, `fill: currentColor`, `--color-fg-muted` beside text, never decorative color.
- Motion uses only `--motion-*` tokens. Buttons and form controls animate only color, fill, background-color and border-color over `--motion-duration-control` (80ms) `--motion-ease-control`; `:active` sets `transition: none`. No transforms or scale on buttons.
- All entrance animations for overlays, dialogs, toasts, skeleton shimmer and progress shimmer are wrapped in `@media (prefers-reduced-motion: no-preference)`. Spinners always rotate.
- Spacing comes only from `--space-*`. No gradients anywhere except the skeleton shimmer mask.

## Do
- Group related rows in a "Box": 1px border, 6px radius, `--color-canvas-subtle` header row, white body rows separated by 1px borders.
- Put counts in a `Counter` pill (neutral-muted bg, 12px/500) next to tab and button labels.
- Right-align secondary actions in box headers; keep primary actions bottom-right in forms and dialogs (Cancel default, then primary).
- Use `--font-mono` 12–13px for commit SHAs, branch names, file paths and code.
- Use muted text (`--color-fg-muted`) for metadata such as timestamps, authors and descriptions.

## Don't
- Don't use brand-colored backgrounds for large areas; color is for state and action only.
- Don't round containers beyond 6px, or overlays beyond 12px.
- Don't add hover lifts, scale effects, or bouncy easing.
- Don't use more than one primary (green) button in a group.
- Don't use font weights above 600 or below 400 in the product UI (300 only for display marketing type).
- Don't use pure black (#000) for text; use `--color-fg` (#1f2328).

## Typography
UI text uses the system stack `--font-sans`, which is what github.com renders. Display headings (hero, marketing, empty states) may use Mona Sans via `--font-display`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Mona+Sans:wght@400..700&display=swap" rel="stylesheet">
```
Scale (size / line-height / weight):
- Display: 40px / 1.375 / 500, letter-spacing -0.01em (`--font-display`).
- Title large: 32px / 1.5 / 600. Title medium: 20px / 1.625 / 600. Title small: 16px / 1.5 / 600.
- Subtitle: 20px / 1.625 / 400, `--color-fg-muted`.
- Body large: 16px / 1.5 / 400 (markdown content). Body medium: 14px / 1.5 / 400 (default UI). Body small: 12px / 1.625 / 400.
- Caption: 12px / 1.25 / 400. Labels and counters: 12px / 500.
- Code block: 13px / 1.5 `--font-mono` on `--color-canvas-subtle`, 16px padding, 6px radius. Inline code: 85% size, `--color-neutral-muted` bg, 6px radius, 0.2em 0.4em padding.

## Color usage
- ~90% of the screen is `--color-canvas` white; `--color-canvas-subtle` for headers, sidebars and code; borders everywhere at `--color-border`.
- Text: `--color-fg` for primary content and titles, `--color-fg-muted` for metadata. Both pass WCAG AA on white and on `--color-canvas-subtle`.
- Accent blue `--color-fg-accent` / `--color-accent-emphasis`: links, focus rings, selected items, checked checkboxes and toggles, info flashes, active nav marker in sidebars.
- Green `--color-primary`: only the primary call-to-action and "Open" states. Purple `--color-done-emphasis`: merged and completed. Red: destructive actions, errors and "Closed". Yellow `--color-attention-*`: warnings and pending.
- Coral `--color-underline-active` appears only as the selected-tab underline.

## Layout & spacing
- 4px base with the Primer scale `--space-0-5` (2px) to `--space-24` (96px). Most gaps are 8, 12 or 16px.
- Global header 64px high on `--color-header-bg` with a bottom border; repository/page nav (UnderlineNav) 48px directly below it.
- Content max width 1280px with 24–32px side padding; settings pages use a 256px left NavList plus a fluid main column, separated by 24px.
- Box rows: 8px 16px padding (dense) or 16px (comfortable). Box header 16px padding on `--color-canvas-subtle`.
- Dialog widths 320 / 480 / 640 / 960px; overlay menus min 192px, typical 256–320px; overlays sit 4px from their anchor.

## Motion
Primer motion is quick and functional, with no spring or overshoot. Values come straight from primer/react CSS:
- **Buttons, links, inputs:** `transition: color, fill, background-color, border-color` `--motion-duration-control` (80ms) `--motion-ease-control` (cubic-bezier(0.65, 0, 0.35, 1)). `:active` uses `transition: none` for an instant pressed color.
- **ToggleSwitch:** track background and border plus knob `transform` over 80ms `--motion-ease-toggle` (cubic-bezier(0.5, 1, 0.89, 1)). Checked knob is `translateX(calc(100% - 2px))`. Reduced motion: `transition: none`.
- **Checkbox:** box bg and border 80ms `--motion-ease-overlay`. The check glyph is revealed with `clip-path: inset(16px 0 0 0)` → `inset(0)` over 80ms `--motion-ease-control`, after an 80ms delay (`checkmarkIn`). Unchecking plays the reverse (`checkmarkOut`).
- **ActionList / menu items:** `transition: background 33.333ms linear` (`--motion-duration-instant`, `--motion-ease-linear`). Hover only under `@media (hover: hover)`.
- **Overlay / ActionMenu / popover:** `@keyframes overlay-appear { from { opacity: 0 } to { opacity: 1 } }` 200ms `--motion-ease-overlay`. Opacity only. No exit animation.
- **Tooltip:** `tooltip-appear` opacity 0 → 1 over 100ms `ease-in`, fill-mode forwards, no delay and no exit animation.
- **Dialog:** backdrop fades in over 200ms `--motion-ease-overlay`. The dialog plays `scaleFade` from `opacity: 0; transform: scale(0.5)` to `opacity: 1; transform: scale(1)` over 200ms `--motion-ease-overlay` with a 1ms delay. Side sheets slide in over 250ms (`--motion-duration-sheet`); a narrow-screen bottom sheet slides up from `translateY(100%)`.
- **Toast:** enters from `translateY(100%); opacity: 0` to `translateY(0); opacity: 1` over 180ms (`--motion-duration-toast`) `--motion-ease-toast`. It exits with opacity → 0 over 200ms `--motion-ease-in`.
- **Spinner:** `rotate(360deg)` over 1000ms (`--motion-duration-loop`) linear, infinite, always on. 16/32/64px, 2px stroke, with a faint full-circle track and a quarter arc in `currentColor`.
- **Skeleton and animated ProgressBar:** a `::before` layer at `left: -200%; width: 300%` with `mask-image: linear-gradient(75deg, #000 30%, rgb(0 0 0 / 0.65) 80%)` translates from `translateX(0)` to `translateX(calc(200% / 3))` over 1000ms, infinite, with default easing. Base fill is `--color-skeleton`. Only under `prefers-reduced-motion: no-preference`.
- **Disclosure chevrons** rotate 90° over `--motion-duration-short` `--motion-ease-in-out`.
- Generic semantic transitions: hover `--motion-duration-micro` `--motion-ease`; state change `--motion-duration-short` `--motion-ease-in-out`; enter `--motion-duration-medium` `--motion-ease-out`; exit `--motion-duration-short` `--motion-ease-in`.

## Components
- button: primary, default, danger, outline, invisible, sizes, icon-only, with counter, button group, loading spinner, disabled.
- input: text input with leading icon and keyboard hint, sizes, form control with label and caption, validation, disabled, readonly.
- textarea: textarea with label, caption, character counter, error and disabled.
- select: native select with chevron, sizes, error, disabled, and branch-picker button.
- checkbox: Primer checkbox with clip-path checkmark animation, indeterminate, disabled, group.
- radio: radio group with captions, disabled, and selectable radio cards.
- toggle: ToggleSwitch (md and sm, on/off, disabled, loading) and SegmentedControl.
- card: Box with header and rows, repository card, stat card, blankslate.
- nav: global app header with search and repository UnderlineNav with coral indicator.
- tabs: UnderlineNav with overflow, box tabnav, subnav links, vertical tabs.
- badge: labels, counters, state badges (Open, Closed, Merged, Draft), topic tags, issue labels.
- avatar: user and org avatars in all sizes, AvatarStack that spreads on hover, presence dot.
- tooltip: TooltipV2 in four directions, label and description tooltips, 100ms fade-in.
- dropdown: ActionMenu overlay with groups, descriptions, shortcuts, single-select, danger and disabled items.
- modal: Dialog with scaleFade entrance and backdrop fade, confirm and side-sheet variants.
- toast: info, success, warning, danger and loading toasts with slide-up entrance and auto-dismiss.
- flash: info, success, warning and danger flashes, full-width flash, and banner with actions.
- progress: ProgressBar sizes, inline, multi-segment language bar, animated shimmer.
- loading: Spinner sizes, Skeleton text, avatar and box with shimmer, loading page state.
- table: repository file browser and sortable data table with selection and pagination.
- sidebar: NavList with groups, counters, accent selection line and expandable sub-items.
- hero: repository page header and marketing display hero.
- composer: comment box with Write and Preview tabs, markdown toolbar and submit actions.
- message: issue timeline with comment cards, event rows, reactions and avatars.
- footer: compact site footer and multi-column marketing footer.
