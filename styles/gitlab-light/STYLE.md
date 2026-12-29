---
name: GitLab (Pajamas) Light
slug: gitlab-light
description: GitLab's Pajamas design system in light mode. Warm neutral grays, near-black confirm buttons, 8px-rounded controls drawn with inset rings, pastel status badges, a blue focus ring, and GitLab Sans at a dense 14px base.
tags: [saas, devtools, design-system, enterprise, dense, neutral, pajamas]
mood: [practical, calm, technical, utilitarian]
use_cases: [developer tools, ci/cd dashboard, issue tracker, code review, admin console, internal tools]
color_scheme: light
fonts: [GitLab Sans, GitLab Mono]
source:
  type: manual
  ref: "GitLab UI / Pajamas (@gitlab/ui 147.1.1 shipped CSS :root variables and component CSS, @gitlab/svgs icons, @gitlab/fonts). Values measured from rendered GitLab UI markup."
  captured: 2026-12-29
---

## Intent
This is the light theme of GitLab's Pajamas design system, the dense, practical UI GitLab uses for repositories, merge requests, pipelines and issues. Surfaces are white with warm neutral grays (#ecebea, #dcdbd9). The primary "confirm" action is a near-black button, and color is reserved for status. Choose it for developer tools, CI/CD and issue-tracking dashboards, and admin consoles that need many controls on one page without visual noise.

## Rules
- Base text is 14px/20px (`--font-size-300`, `--font-line-height-20`) in `--font-family-regular` (GitLab Sans), color `--color-text-color-default` (#3a383d). Headings use weight `--font-weight-heading` (600), line-height `--font-line-height-heading` (1.25), color `--color-text-color-heading` (#18171d). Never use font weight 700.
- Code, SHAs, branch names and paths use `--font-family-monospace` (GitLab Mono) at 13px or 14px.
- Buttons: medium is 32px tall, padding `0 12px`, small is 24px tall, padding `0 8px`. Radius `--radius-button` (8px). Label is 14px/16px, weight 400. Icons are 16px with an 8px gap.
- Button variants:
  - Confirm/primary: bg `--color-button-confirm-primary-background-color-default` (#3a383d), white text. Hover #18171d, active #050408.
  - Default: white bg, real 1px solid border #c1bfbe, text #3a383d. Hover bg #ecebea with border #8a8888, active bg #dcdbd9.
  - Danger: #c52042, hover #ac203a.
  - Tertiary: transparent, with hover bg `--color-action-neutral-background-color-hover` (rgba(5,5,6,.06)).
  - Do not use blue fill for normal primary actions.
- Inputs and selects are 32px tall, padding `8px 12px`, radius `--radius-control` (8px), bg white, no CSS border. The border is `box-shadow: inset 0 0 0 1px --color-control-border-color-default` (#8a8888). Hover #646163; focus adds the focus ring. Error state uses #de1d4b. Placeholder `--color-control-placeholder-color` (#747273).
- The focus ring is always `--shadow-focus` (`0 0 0 1px #fff, 0 0 0 3px #1f73ca`), applied on `:focus-visible`. Never use the default browser outline.
- Checked checkbox, radio and toggle fill is `--color-control-background-color-selected-default` (#3a383d) with a white indicator. Checkboxes are 16px with 4px radius; radios are 16px circles.
- Badges are 20px-tall pills (`--radius-full`), padding `2px 6px`, 12px/16px, weight 400. Use the badge triplet tokens (`--color-badge-<variant>-background-color-default`, `-text-color-default`, `-icon-color-default`) for neutral, muted, info, success, warning, danger and tier. Never put white text on a saturated fill.
- Labels are 20px pills (radius 12px) with no visible border. Scoped labels (`key::value`) use a 2px inset border in the label color: the key segment is filled with the label color, the value segment is white.
- Alerts have a 1px border, `--radius-alert` (8px), and padding `8px 32px` with a 16px status icon absolutely placed at left 8px, top 8px. Background and border come from `--color-feedback-<variant>-background-color` / `-border-color`, title 14px weight 600.
- Elevation uses only `--shadow-sm` (sticky elements), `--shadow-md` (dropdowns, toasts), and `--shadow-lg` (modals). Every layer uses rgba(5,5,6,.16).
- Overlays:
  - Dropdown panels: bg white, `--radius-dropdown` (8px), no border. Elevation is `filter: --shadow-tooltip-drop` (layered drop-shadows), not box-shadow. The list has 4px vertical padding.
  - Dropdown items sit in 4px side gutters with 2px vertical margin. Content is padded 0 8px with radius 4px, text 14px/16px. Hover bg rgba(5,5,6,.06), selected bg #ecebea with a 16px check icon.
  - Modals: `--radius-modal` (16px), `--shadow-lg`, backdrop `--color-background-color-overlay` (rgba(5,5,6,.24)).
  - Toasts and tooltips are dark: `--color-feedback-strong-background-color` (#3a383d), white text, radius 8px. Toasts are padded 16px 24px with `--shadow-md`, stacked bottom-left (24px inset, 12px gap). Toast action links are #64a7e9, weight 600. Tooltips use `--shadow-tooltip-drop` and 12px text.
- Cards: shell bg `--color-background-color-strong` (#ecebea) with a 1px transparent border, `--radius-card` (12px) and 4px padding. Inside is a white body panel (`--color-background-color-default`) with 8px radius and 8px padding. There is no card shadow and no hover shadow.
- Tables: no outer border, transparent cells. Every cell has a 1px #dcdbd9 bottom border, 16px padding (8px for `table-sm`), 14px/16px text, and top vertical alignment. Header cells are weight 600, color `--color-text-color-heading`.
- Navigation items (super sidebar) have min-height 28px (1.75rem) and padding 2px 8px, radius 8px, text 14px weight 425, color #646163.
  - Hover: bg #dcdbd9, text #18171d.
  - Selected: weight 600, text #18171d, bg #dcdbd9, plus a 2px `--color-nav-item-selected-indicator-color` (#c74816) bar at the item's left edge, inset 4px top and bottom.
  - Sidebar background is `--color-application-chrome-background-color` (#ecebea).
- Links are `--color-text-color-link` (#27599f), not underlined at rest, underlined on hover.
- Icons are 16px monochrome @gitlab/svgs glyphs filled with `currentColor` or `--color-icon-color-*`. Never use the GitLab tanuki logo.
- Spacing uses `--space-*` only. The steps (px) are 0, 1, 2, 4, 6, 8, 12, 16, 24, 32, 40, 48, 56, 64, 80, 96.
- Motion comes only from the Motion section: 200ms `--motion-ease-gl` for buttons, badges, toggles and tabs; 150ms linear fades; and the exact loader keyframes.

## Do
- Make the near-black confirm button the single main action in each area. Pair it with default (outlined) buttons for secondary actions.
- Use pastel status badges and alerts (blue info, green success, orange warning, red danger, purple tier) to carry meaning.
- Keep density high: 32px controls, 14px text, 8–16px gaps.
- Use the dark feedback-strong surface for toasts and tooltips.
- Use GitLab Mono for SHAs, branch names, file paths and code.

## Don't
- Don't use blue as the brand fill for buttons. Blue is for links, info and the focus ring.
- Don't put CSS borders on inputs, selects or textareas; draw them with inset box-shadow rings. Buttons, by contrast, use a real 1px border.
- Don't use the tanuki/GitLab logo or orange brand gradients in components.
- Don't use font weights above 600, or letter-spacing on body text.
- Don't add bouncy, spring or slide animations. Pajamas motion is short color and opacity transitions.

## Typography
Families: "GitLab Sans" (UI) and "GitLab Mono" (code), both SIL OFL 1.1 from `@gitlab/fonts`. Load them with:

```html
<style>
@font-face { font-family: "GitLab Sans"; font-style: normal; font-weight: 100 900; font-display: swap;
  src: url("https://cdn.jsdelivr.net/npm/@gitlab/fonts@1.3.1/gitlab-sans/GitLabSans.woff2") format("woff2"); }
@font-face { font-family: "GitLab Mono"; font-style: normal; font-weight: 100 900; font-display: swap;
  src: url("https://cdn.jsdelivr.net/npm/@gitlab/fonts@1.3.1/gitlab-mono/GitLabMono.woff2") format("woff2"); }
</style>
```

Fixed scale, as size/line-height in px:

| Step | Size / line-height |
|---|---|
| 100 | 12/16 |
| 200 | 13/16 |
| 300 (base) | 14/20 |
| 400 | 16/24 |
| 500 | 18/24 |
| 600 | 21/28 |
| 700 | 24/32 |
| 800 | 28/36 |

Page titles use the fluid `--font-size-*-fluid` clamps (e.g. h1 = size-800 fluid 28–36px). Weights are 400 normal, 500 semibold, 600 bold/heading, 425 nav items and 600 selected nav items. Headings get no letter-spacing.

## Color usage
- Surfaces:
  - Page background white (`--color-background-color-default`).
  - Subtle panels #f7f7f5.
  - Strong / hover fills #ecebea.
  - Application chrome (sidebar) #ecebea.
- Text: default #3a383d, subtle #646163, strong/heading #18171d, disabled #8a8888, link #27599f.
- Status text: danger #c52042, success #0c7265, warning #b34013.
- Borders: default #dcdbd9 (dividers, cards, dropdowns), subtle #ecebea, strong #c1bfbe (default button ring). Control rings are #8a8888.
- Status triplets, as badge bg / text / icon:

  | Status | Background | Text | Icon |
  |---|---|---|---|
  | info | #c8e0f9 | #27599f | #1f73ca |
  | success | #bee6d0 | #0b645a | #0d8070 |
  | warning | #fada9c | #9e3811 | #c74816 |
  | danger | #ffd3d7 | #ac203a | #ac203a |
  | neutral | #dcdbd9 | #4d4b4e | #747273 |
  | tier | #e1daf7 | #5b46b8 | #5b46b8 |

  Alert fills are the lighter 50 steps: #e8f2fd, #e6f5ea, #fdf0d5, #feeef0, #ecebea.
- Avatar fallbacks use translucent pastel fills (`--color-avatar-fallback-background-color-*`) with dark text in the matching color.

## Layout & spacing
- Density: controls 32px (24px small).
- Spacing:
  - Card: shell padding 4px. Header padding 4px 8px 8px; footer padding 8px 8px 4px in subtle text. The body is a white inset panel with 8px padding and no border (a #dcdbd9 border appears only under `prefers-contrast: more`).
  - Alert padding 8px 32px.
  - Table cells 16px.
  - Dropdown items: 4px side gutters, content padding 0 8px with 8px vertical padding on the text.
- Super sidebar is 256px (`--space-*` does not cover it; it is a layout width) on #ecebea. Nav items are 28px minimum with 8px horizontal padding. The width and gutters are unverified because the super sidebar lives in the GitLab app, not @gitlab/ui.
- Content area is white, max width 1280px (`container-limited`), with 16–24px page gutters.
- Section headers use a 16px gap; form fields stack with 16px vertical gaps, labels 14px weight 600 above the control with 8px padding-bottom. Control text is 14px/16px; the 32px height is 16px line + 8px top and bottom padding.

## Motion
Pajamas motion is short and functional. The house easing is `--motion-ease-gl` = `cubic-bezier(.22,.61,.36,1)`. All of the following come from GitLab UI's shipped CSS, and every component disables them under `prefers-reduced-motion: reduce`.

| Element | Property | Timing |
|---|---|---|
| Buttons (`.gl-button`) | color, background-color, border-color, box-shadow (and the ::before border ring) | 200ms `--motion-ease-gl` |
| Badges, pagination items | color, background-color, border-color, box-shadow | 200ms `--motion-ease-gl` |
| Form controls (inputs, selects, checkbox/radio boxes) | border-color, box-shadow / background-color | 150ms ease-in-out |
| Toggle | track color, background-color, box-shadow | 200ms `--motion-ease-gl` |
| Toggle knob (`.toggle-icon`) | transform, sliding by translateX | 200ms `--motion-ease-gl` |
| Toggle inner dot | transform scale(.75) and background-color | 200ms `--motion-ease-gl` |
| Tabs (`.gl-tab-nav-item`) | box-shadow, background-color | 200ms `--motion-ease-gl` |
| Tabs | border-radius | 100ms |
| Tabs active indicator (`::before`, 2px #050408) | border-bottom, translate | 200ms `--motion-ease-gl` |
| Avatar links | (ring is an outline, so no visible change) | 400ms ease |
| Dropdown items | background-color | 100ms `--motion-ease-gl` |
| Dropdown items | box-shadow (focus) | 200ms `--motion-ease-gl` |
| Dropdown scroll scrims | opacity | 100ms |
| Dropdown panel | none; shows and hides instantly (display toggle) | — |
| Tooltip | opacity (0 to 1) | 150ms linear |
| Modal (`.fade`) | opacity | 150ms linear |
| Modal dialog | transform, from translateY(-50px) to none | 300ms ease-out |
| Modal backdrop | none: rgba(5,5,6,.24) at opacity 1 (GitLab's rule overrides Bootstrap's fade) | instant |
| Toast | opacity fade (`.fade`) | 150ms linear |
| Toast stack reflow | view transition `gl-toast` (all 200ms `--motion-ease-gl` in Firefox) | 200ms `--motion-ease-gl` |
| Collapse / accordion | height | 350ms ease |
| Progress bar (`.gl-progress`) | transform | 600ms `--motion-ease-gl` |
| Bootstrap progress bar | width | 600ms ease |
| Striped progress | `progress-bar-stripes`, background-position 1rem 0 to 0 0 | 1s linear infinite |
| Spinner (`.gl-spinner`) | `@keyframes gl-spin { to { transform: rotate(1turn) } }` | 600ms linear infinite |
| Dots loader | `@keyframes gl-dots-loader-animation { 0%,80%,to { transform: scale(0) } 40% { transform: scale(1) } }` | 1.4s ease-in-out infinite |

- Spinner: 16px ring, 2px border, track #dcdbd9, segment #4d4b4e.
- Dots loader: three dots, 6px (md 8px), color `--color-icon-color-subtle`, delays -0.3s / -0.15s / 0s.

## Components
- button: confirm, default, danger, tertiary, confirm/danger secondary, selected, link, icon-only, count, small/medium, loading, disabled
- input: default, hover, focus, error, disabled, readonly, with label and help text, search, sizes
- select: native select with chevron, focus, error, disabled
- checkbox: unchecked, checked, indeterminate, disabled, with help text
- radio: unselected, selected, disabled, group
- toggle: off, on, loading, disabled, label positions
- badge: neutral, muted, info, success, warning, danger, tier, with icon, icon-only, pipeline status, in button
- label: standard light and dark, scoped key::value, removable
- avatar: image, fallback initials (6 colors), circle and square, sizes, avatar with label
- tabs: tabs with counts, active indicator animation, scrollable
- table: header, sortable, hover row, status badges, pipeline row actions
- modal: header, body, footer, backdrop, fade and slide animation
- toast: dark toast with action and close, enter and exit
- alert: info, success, warning, danger, neutral (tip), with title and actions, dismissible, sticky
- dropdown: disclosure, listbox with check, search, grouped, divider
- tooltip: top, bottom, left, right, fade
- loading: spinner sizes, dots loader, skeleton lines
- progress: progress bar variants, striped animated
- breadcrumb: path with separators, collapsed overflow
- sidebar: super sidebar with sections, active indicator, counts
- card: basic, with header and actions, with footer, with list
- pagination: prev/next, numbered pages, active, disabled
- filtered-search: tokens (type, operator, value), input, clear
