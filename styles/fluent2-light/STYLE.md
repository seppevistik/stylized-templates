---
name: Fluent 2 Light
slug: fluent2-light
description: Microsoft Fluent 2 web light theme (Microsoft 365, Teams, Office on the web), with soft neutral greys, a single communication blue (#0f6cbd), 4px rounded controls with an accessible bottom stroke, two-layer ambient and key shadows, Segoe UI type and decelerating 100–300ms motion.
tags: [light, productivity, microsoft, office, enterprise, collaboration, blue]
mood: [calm, approachable, familiar, efficient]
use_cases: [productivity app, team collaboration, office suite, enterprise saas, admin portal, intranet]
color_scheme: light
fonts: [Segoe UI, Consolas]
source:
  type: url
  ref: "https://fluent2.microsoft.design (Fluent UI v9: @fluentui/tokens webLightTheme and the griffel styles of @fluentui/react-button, react-switch, react-input, react-tabs, react-spinner, react-skeleton, react-dialog, react-progress, react-toast). Visual style only, no Microsoft logos or product icons."
  captured: 2026-12-28
---

## Intent
Familiar, comfortable productivity UI. Surfaces are white and very light greys (#fafafa / #f5f5f5) and text is near-black (#242424). Elevation uses soft two-part shadows: a faint ambient blur plus a directional key shadow. Brand blue (#0f6cbd) appears on primary actions, selection, links and focus underlines. Corners are gently rounded (4px controls, 8px surfaces), and motion decelerates quickly into place. Choose it for collaboration tools, document apps, admin portals and enterprise SaaS.

## Rules
- App background is `--color-neutral-bg-3` (#f5f5f5) or `--color-neutral-bg-1` (#ffffff). Panels and cards are `--color-neutral-bg-1` with `--shadow-4`; nested or secondary areas use `--color-neutral-bg-2`.
- Text: `--color-neutral-fg-1` (#242424) for primary text, `--color-neutral-fg-2` for secondary, `--color-neutral-fg-3` for placeholders, captions and icons, `--color-neutral-fg-disabled` for disabled.
- Controls are 32px tall (`--size-control`); small 24px, large 40px. Radius: `--radius-medium` (4px) on buttons, inputs, menus, tooltips and cards; `--radius-small` (2px) on checkboxes and small buttons; `--radius-large` (6px) on large buttons; `--radius-xlarge` (8px) on dialogs and popovers; `--radius-circular` on switches, radios, avatars, badges and circular buttons.
- Buttons: 14px/20px weight 600, padding 5px 12px, min-width 96px, 6px icon gap with 20px icons.
  - Default (secondary): `--color-neutral-bg-1` bg, 1px `--color-neutral-stroke-1` border. Hover uses the `-hover` bg and stroke tokens, pressed the `-pressed` ones.
  - Primary: `--color-brand-bg` with white text and a transparent border; `--color-brand-bg-hover` on hover, `--color-brand-bg-pressed` when pressed.
  - Subtle: transparent, hover `--color-subtle-bg-hover`.
  - Outline: transparent with the stroke border.
  - Transparent: no bg; hover turns text `--color-brand-fg-2`.
- Inputs: bg `--color-neutral-bg-1`, a 1px `--color-neutral-stroke-1` border with the bottom border in `--color-neutral-stroke-accessible` (#616161), radius 4px, padding 0 10px, 14px text. On focus, a 2px `--color-compound-brand-bg` underline (`::after`) grows from the centre. Invalid sets the bottom border to `--color-red-bg-3`, with a message in `--color-danger-fg-1`.
- Focus ring (keyboard): `outline: none` plus a 2px `--color-stroke-focus-2` (black) ring inside a 1px `--color-stroke-focus-1` (white) ring, following the element's radius. Emulate it with `box-shadow: 0 0 0 2px var(--color-stroke-focus-2), inset 0 0 0 1px var(--color-stroke-focus-1)`.
- Elevation uses only the shadow tokens: `--shadow-2` (resting small items), `--shadow-4` (cards), `--shadow-8` (hover cards, toasts), `--shadow-16` (menus, popovers, tooltips, dropdowns), `--shadow-28` (sheets and drawers), `--shadow-64` (dialogs). Each is a 2px ambient blur plus a key shadow.
- Selection: list, nav and tab selection uses `--color-subtle-bg-selected` or white with a brand indicator bar (3px, `--radius-circular`), and 600 weight for selected tab labels.
- Status colours always come as a bg-1 / border-1 / fg-1 triple (success, warning, danger) in message bars, badges and validation.
- All motion uses `--motion-duration-*` and `--motion-curve-*`. Hover and press are 100ms easy-ease. Things entering decelerate (`curve-decelerate-*`) and things exiting accelerate (`curve-accelerate-*`). Under `prefers-reduced-motion: reduce`, set transition and animation durations to 0.01ms (as Fluent does), and run skeleton and indeterminate animations once or show them static.
- Spacing uses only the `--spacing-*` tokens (2, 4, 6, 8, 10, 12, 16, 20, 24, 32px).

## Do
- Use the Teams-like frame: a 68px left app bar on `--color-neutral-bg-5`-ish grey with icon+label items and a brand indicator, a 48px top bar with a centred search box, and content on white cards.
- Use Persona (avatar + name + secondary text) for people everywhere.
- Use MessageBar (inline status banners) at the top of a surface for non-blocking feedback.
- Keep dialogs small (max 600px), with the title at 20/28 600 and the actions right-aligned: primary rightmost.
- Use 20px regular-weight line icons, filled versions only for selected states.

## Don't
- Don't use pure black for text, or heavy dark borders around surfaces.
- Don't use square corners on controls or pill-shaped rectangular buttons (circular is only for icon buttons).
- Don't stack more than one primary button in a group.
- Don't use bouncy or overshooting easing.
- Don't add colour fills to cards; status colour belongs to badges and message bars.

## Typography
Segoe UI is the Fluent typeface. It ships with Windows, and other platforms fall back to -apple-system, Roboto or Helvetica. No web font is loaded.

Fluent 2 web type ramp (size / line-height / weight):
- Caption 2: 10/14, 400.
- Caption 1: 12/16, 400 (strong 600).
- Body 1: 14/20, 400; strong 600 (default UI text).
- Body 2: 16/22, 400.
- Subtitle 2: 16/22, 600.
- Subtitle 1: 20/28, 600 (dialog titles).
- Title 3: 24/32, 600.
- Title 2: 28/36, 600.
- Title 1: 32/40, 600.
- Large title: 40/52, 600.
- Display: 68/92, 600.
- Code: `--font-mono` 14/20. Numbers in dashboards may use `--font-numeric` (Bahnschrift).

## Color usage
- Neutrals carry ~90% of the UI. Use `--color-neutral-bg-1` to `-6` as progressively darker greys: bg-3 for the app canvas, bg-5/6 for the app bar and stencils.
- Brand blue: `--color-brand-bg` for primary buttons, checked checkboxes, radios and switches, and progress; `--color-brand-fg-1` for selected icons and text; `--color-brand-link` for links; `--color-brand-bg-2` (#ebf3fc) for subtle selected fills; `--color-brand-stroke-2` for the spinner track.
- Status: success green (#107c10), warning orange (#f7630c), danger red (#c50f1f), each with its pale bg-1 and border-1.
- `--color-overlay` rgba(0,0,0,0.4) is the dialog backdrop.
- Contrast: fg-1 on white ≈ 16:1, fg-2 ≈ 10:1, fg-3 ≈ 6:1; the accessible stroke (#616161) meets 3:1 for control borders.

## Layout & spacing
- Spacing scale: XXS 2, XS 4, SNudge 6, S 8, MNudge 10, M 12, L 16, XL 20, XXL 24, XXXL 32.
- Frame: a 48px header and a 68px app bar (Teams) or a 260–280px nav drawer with 40px items. Content padding is 24px, with 16px gaps between cards.
- Cards: radius 4px, padding 12px, 12px gap between header, preview and footer.
- Forms: a field label (14/20 600 when required, with a red asterisk) has 4px to the control; a hint (12/16 fg-3) sits 4px below. Fields stack 16px apart.
- Data grid rows are 44px (medium) or 32px (small), with 1px `--color-neutral-stroke-2` dividers and 12/16 600 headers in fg-2.

## Motion
Motion tokens from @fluentui/tokens:
- Durations: ultraFast 50, faster 100, fast 150, normal 200, gentle 250, slow 300, slower 400, ultraSlow 500ms.
- Curves:
  - Accelerate: max (0.9, 0.1, 1, 0.2), mid (1, 0, 1, 1), min (0.8, 0, 0.78, 1).
  - Decelerate: max (0.1, 0.9, 0.2, 1), mid (0, 0, 0, 1), min (0.33, 0, 0.1, 1).
  - Easy-ease: max (0.8, 0, 0.2, 1) and easyEase (0.33, 0, 0.67, 1).
  - Linear.

Component recipes, taken from the v9 griffel styles:
- **Button:** `transition-property: background, border, color` over `--motion-duration-faster` (100ms) `--motion-curve-easy-ease`. No transform.
- **Switch:** the 40×20 track has a 1px `--color-neutral-stroke-accessible` border and a fg-3 thumb indicator. Checked fills `--color-brand-bg` with a white thumb, translated `translateX(20px)`. Track `background, border, color` and thumb `transform` both use `--motion-duration-normal` (200ms) `--motion-curve-easy-ease`.
- **Input focus underline:** `::after` at the bottom, 2px brand, `transform: scaleX(0)` → `scaleX(1)`. Entering uses `--motion-duration-normal` + `--motion-curve-decelerate-mid`; leaving uses `--motion-duration-ultra-fast` (50ms) + `--motion-curve-accelerate-mid`.
- **TabList:** the selected indicator is a 3px (medium) brand bar under the tab with circular radius. It animates between tabs using `transform` (translateX + scaleX from the previous tab's geometry) with `transition: transform var(--motion-duration-slow) var(--motion-curve-decelerate-max)`. Hover shows a `--color-neutral-stroke-1-hover` bar.
- **Dialog:** the backdrop fades in over `--motion-duration-gentle` (250ms). The surface is a Scale presence with `outScale: 0.85`: entering goes from `scale(0.85); opacity: 0` to `scale(1); opacity: 1` over 250ms `--motion-curve-decelerate-mid`, and exiting reverses over 250ms `--motion-curve-accelerate-min`.
- **Popover / menu / tooltip** (Fluent positioning motion, inferred): opacity 0 → 1 plus a 10px slide from the anchor side over `--motion-duration-normal` `--motion-curve-decelerate-mid`. Exit is opacity over `--motion-duration-faster`. Tooltip show and hide delays are 250ms.
- **Toast** (inferred): enters from bottom-end with opacity and `translateY(16px)` → 0 over `--motion-duration-normal` decelerate-mid, then auto-dismisses after 3s (Fluent default timeout). Exit is opacity plus height collapse over `--motion-duration-normal` accelerate-mid.
- **Spinner:** a ring masked to a stroke (2px at ≤28px, 3px at 32–40px, 4px at 44px). The track uses `--color-brand-stroke-2` and the tail `--color-brand-stroke-1`. The container rotates 0 → 360deg over `--motion-duration-spinner` (1.5s) linear infinite. Two tail halves (conic-gradient masked) swing with keyframes 0 → -105deg → 0 and 0 → -225deg → 0 (mirrored with positive angles) over 1.5s, so the arc grows and shrinks while it spins. Sizes: 16, 20, 24, 28, 32, 36, 40, 44px.
- **Skeleton:** the wave (default) is a `linear-gradient(to right, stencil-1 0%, stencil-2 50%, stencil-1 100%)` with `background-size: 300% 100%`, translated `to { transform: translate(100%) }` over `--motion-duration-skeleton-wave` (3s) linear infinite. Pulse uses `opacity: 1 → 0.4 → 1` over 1s ease-in-out infinite. Under reduced motion it runs once at 0.01ms.
- **ProgressBar:** a 2px track (`--color-neutral-bg-6`, radius circular; thick 4px) with a `--color-compound-brand-bg` bar. Width changes with `transition: width 0.3s ease`. The indeterminate bar is 33% wide with a gradient, moving `left: -33%` → `left: 100%` over 3s linear infinite (inferred timing).

## Components
- button: primary, default, outline, subtle, transparent, sizes (small/medium/large), circular and square shapes, icon-only, icon with label, split button, toggle button, disabled.
- input: input with label and hint, appearances (outline, underline, filled-darker, filled-lighter), contentBefore/After, sizes, invalid, disabled, search.
- textarea: textarea with resize, invalid, disabled, character count.
- select: select (native) and dropdown/combobox listbox with checkmark option, multi-select.
- checkbox: checkbox, mixed, circular shape, large size, disabled, required, group.
- radio: radio group vertical/horizontal, label-after-below, disabled.
- toggle: switch with label, checked, disabled, label positions.
- card: card with header, preview, footer; selectable card; filled-alternative and outline appearances.
- nav: Teams-style app bar, top bar with search, nav drawer with sections and selection indicator.
- tabs: TabList with sliding indicator, sizes, vertical, icons, subtle appearance.
- modal: dialog (modal, alert, non-modal) with scale-in surface and backdrop fade.
- toast: toasts (success, warning, error, info, progress) and message bars.
- badge: badges (filled, tint, outline, ghost), counter badge, presence badges, status colours.
- avatar: avatar sizes, initials colours, image placeholder, presence, active ring, persona, avatar group.
- tooltip: tooltip (normal and inverted) and popover with arrow.
- dropdown: menu with icons, sections, dividers, checkable items, submenu hint, shortcuts.
- table: data grid with selection, sorting, row hover and cell actions.
- loading: spinner sizes and labels, skeleton wave and pulse placeholders.
- progress: progress bar (determinate, indeterminate, thickness, colours), and field with progress.
- message-bar: message bars (info, success, warning, error) with actions and dismiss.
- breadcrumb: breadcrumb with overflow and icons.
- accordion: accordion with chevron rotation and panels.
