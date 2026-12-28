---
name: Guardian Light
slug: guardian-light
description: Editorial news UI in The Guardian's Source design system, with a navy masthead, serif headlines with coloured pillar kickers, hairline column rules, square image cards, pill call-to-action buttons and a springy 0.2s overshoot ease.
tags: [light, editorial, news, media, serif, publishing]
mood: [authoritative, editorial, warm, trustworthy]
use_cases: [news site, magazine, blog, long-form article, newsletter landing, media homepage]
color_scheme: light
fonts: [Guardian Headline, Guardian Text Egyptian, Guardian Text Sans, Georgia]
source:
  type: url
  ref: "https://theguardian.design (Guardian Source design system: @guardian/source 14.0.0 palette, typography, space, size, transitions, focus-halo and component styles). Visual style only; no Guardian wordmark, logo or proprietary fonts are reproduced."
  captured: 2026-12-28
---

## Intent
A serious, highly readable newspaper on the web. Navy and white frame the page, and serif headlines dominate. Each story's section ("pillar") is shown by a coloured kicker and rule: red news, orange opinion, blue sport, brown culture, pink lifestyle. The grid is drawn with hairline rules, images are square-cornered, and only the buttons are rounded (pills). Choose it for news, magazines, blogs and long-form reading.

## Rules
- Page background is `--color-neutral-100` (white). The masthead, footer and pillar nav sit on `--color-brand-400` (#052962). Body text is `--color-text` (#121212), secondary text `--color-text-secondary` (#545454), and timestamps and meta `--color-text-supporting` (#707070).
- Every story card shows a pillar kicker (headline font, bold) in that pillar's 400 colour, followed by the headline in `--color-text`. Pillar colours appear only on kickers, 4px rules, quote marks, drop caps and the selected nav bar.
- Structure comes from rules, not boxes. Sections start with a 1px `--color-border` (#dcdcdc) top rule; columns are separated by 1px vertical rules; there are no card shadows and no card backgrounds except the opinion (`--color-opinion-800`) and special-report tints.
- Corners: `--radius-none` for images, cards, containers, banners, modals and tables. `--radius-control` (4px) for text inputs, selects, checkboxes and choice cards. `--radius-pill` for buttons and tags only.
- Buttons are pills: 44px (`--size-cta-medium`, padding 0 20px, sans bold 17px), 36px (padding 0 16px, sans bold 15px) or 24px (padding 0 12px, 14px), with `padding-bottom: 2px` optical offset. Primary bg `--color-brand-400` and white text; secondary bg `--color-brand-800` and `--color-brand-400` text; tertiary has a 1px `--color-brand-400` border on a transparent bg; subdued is a text-only underlined link; reader-revenue bg `--color-brand-alt-400` with `--color-brand-400` text.
- Button hover shifts the bg luminosity (Source `calculateHoverColour`): primary → `--color-hover-primary` (#03183a), secondary → `--color-hover-secondary`, reader-revenue → `--color-hover-reader-revenue`, tertiary → `--color-hover-tertiary` (10% navy tint), and white buttons on navy → `--color-hover-on-brand`. The transition is `--motion-duration-medium` `--motion-ease-in-out`.
- Arrow icons inside buttons and links nudge `translateX(4px / 2)` (2px) on hover with `--motion-duration-short` `--motion-ease-short` (overshoot).
- Inputs: 44px, `--radius-control`, 1px `--color-border-input` (#707070) border, padding 0 8px, sans 17px. Error: 2px `--color-error-400` border plus an inline error message (sans bold 15px, `--color-error-400`, with an alert icon). Success: 2px `--color-success-400` border. Labels are sans bold 17px; "Optional" and supporting text sans 15px `--color-text-supporting`.
- Focus: `box-shadow: var(--shadow-focus-halo)` (3px `--color-focus-400`) on inputs and controls; `outline: 5px solid var(--color-focus-400); outline-offset: 3px` on buttons and links (focusHaloSpaced).
- Links in body copy are `--color-brand-500`-ish blue in articles (use the pillar 400 colour for in-article links), underlined with `text-decoration-thickness: 2px` and a `--color-border` underline that darkens to the link colour on hover.
- Typography: headlines `--font-headline` at line-height 1.15; article body `--font-body` 17px / 1.4; UI, nav, buttons, labels and meta `--font-sans` 12–17px / 1.3. Never set body copy in sans.
- Motion uses only the `--motion-*` tokens. The springy `--motion-ease-short` is for small control feedback (arrows, checkbox, radio, chevrons). Layout changes use `--motion-ease-in-out`. Honor `prefers-reduced-motion: reduce` (no transforms or overshoot).
- Spacing comes only from the Source scale (`--space-0` = 2px … `--space-24` = 96px). Gutters are 20px (`--space-5`).

## Do
- Build fronts as rows of containers: section title (headline bold 24–28px, coloured) in a 160–220px left column, cards in a 12-column grid to the right, all under a 1px top rule.
- Give cards: a 5:3 image (square corners), kicker + headline (headline medium 17–24px), an optional standfirst (Egyptian 14–15px, secondary), and meta (sans 12px supporting: "2h ago", comment count).
- Mark live coverage with a red `--color-news-400` "LIVE" kicker preceded by a pulsing dot.
- Use large drop caps (titlepiece font, pillar colour, 4 lines) and pull quotes with pillar-coloured quote marks in articles.
- Use the yellow reader-revenue button only for support/contribute prompts.

## Don't
- Don't round images, cards or containers.
- Don't add drop shadows to cards; overlays (menus, modals) are the only shadowed elements.
- Don't use pillar colours as large background fills (except the pale 800 tints for opinion and special report).
- Don't set headlines in sans or UI labels in serif.
- Don't reproduce the Guardian wordmark; use a generic serif masthead title.

## Typography
The Guardian's fonts are proprietary (Guardian Headline, Guardian Text Egyptian, Guardian Text Sans, Guardian Titlepiece). Each token stack names the real font first, then falls back to Georgia (serif) or Helvetica Neue/Arial (sans), which keeps the editorial feel without a licence. No web font is loaded.

Presets (size / line-height / weight):
- Titlepiece 42 / 50 / 70px, 1.15, 700 (masthead title, drop caps).
- Headline light / medium / bold at 14, 15, 17, 20, 24, 28, 34, 42, 50 and 64px, 1.15, weights 300 / 500 / 700. Article headlines are medium 34–42px; card headlines medium 17–24px; kickers bold, same size as the headline.
- Article body (Egyptian) 15 / 17px, 1.4, 400 (bold 700, italic). Text Egyptian 14 / 15 / 17px at 1.3 for standfirsts and captions.
- Text sans 12 / 14 / 15 / 17 / 20 / 24 / 28 / 34 / 42px, 1.3, 400 / 700, for UI, nav, labels, buttons and meta.

## Color usage
- Navy `--color-brand-400` is the institutional colour (masthead, footer, primary buttons). Lighter blues `--color-brand-500` / `--color-brand-800` are used for links, secondary buttons and the spinner track.
- Yellow `--color-brand-alt-400` is reserved for reader-revenue calls to action on navy.
- Pillar colours: news `--color-news-400`, opinion `--color-opinion-400`, sport `--color-sport-400`, culture `--color-culture-400`, lifestyle `--color-lifestyle-400`. The 500 shades appear on navy (nav underlines); the 800 shades are pale backgrounds.
- Neutrals: `--color-neutral-86` for rules, `--color-neutral-93` / `--color-skeleton` for placeholders, `--color-neutral-97` for subtle panels.
- Error `--color-error-400` and success `--color-success-400` are used only in forms and status messages.
- `--color-text` on white is ~18:1; `--color-text-supporting` is ~5:1, so use it for meta only.

## Layout & spacing
- Breakpoints: mobile 320, mobileMedium 375, mobileLandscape 480, phablet 660, tablet 740, desktop 980, leftCol 1140, wide 1300.
- Grid: 4 columns (mobile), 12 (tablet/desktop) and 14 (leftCol/wide, with a 160–220px left column for section titles). 20px gutters; max content width 1300px.
- Vertical rhythm: 12px (`--space-3`) inside cards, 24–36px between containers, with a 1px rule at each container top.
- Article column max 620px with 20px side padding; body paragraphs 17px / 1.4 with 16px spacing.
- Masthead: 1–2 rows on navy (support message + yellow buttons, title right-aligned), then the pillar nav row (sans bold 17–22px, white, 1px vertical separators), then a white sub-nav with a bottom rule.

## Motion
Source defines three transitions (`foundations/animation/transitions.js`):
- `short`: `.2s cubic-bezier(.64, .57, .67, 1.53)`. A springy overshoot (`--motion-duration-short` + `--motion-ease-short`).
- `medium`: `.3s ease-in-out` (`--motion-duration-medium` + `--motion-ease-in-out`).
- `long`: `.65s ease-in-out` (`--motion-duration-long`).

Component behaviour (from react-components styles):
- **Button:** `transition: .3s ease-in-out` (all) for bg and colour on hover. An icon on the right moves `translate(2px, 0)` on hover/focus with `short` (springy); an icon on the left moves -2px.
- **Checkbox:** the box's box-shadow transitions with `short`. The tick is two strokes (short and long arm, rotated 45°) whose width and height grow with `transition: all .2s ease-in-out`, staggered by `--motion-delay-tick-1` (50ms), `--motion-delay-tick-2` (80ms) and `--motion-delay-tick-3` (100ms), so the tick draws itself. The box is 24px, radius 4px, with a 1px `--color-neutral-46` border that becomes 2px `--color-brand-500` on hover and when checked; the tick is `--color-brand-500`.
- **Radio:** a 24px circle with a 1px `--color-neutral-46` border (2px `--color-brand-500` on hover or when checked). The inner dot goes from `transform: scale(0)` to `scale(0.6)` with `short` (it pops with overshoot) after an 80ms delay; box-shadow transitions with `short`.
- **Choice card:** on select, `@keyframes labelFadeOutIn { 0% {opacity:1} 1%, 80% {opacity:0} 100% {opacity:1} }` and `@keyframes tickFadeInOut { 0% {opacity:0} 10%, 40% {opacity:1} 70% {opacity:0} }` both run over `--motion-duration-choice` (1s). The label briefly hides while a tick flashes, then the label returns. The border becomes 2px `--color-brand-500`.
- **Accordion:** the chevron rotates 180° with `short`; the panel uses `max-height` 0 → 500px with `medium`.
- **Spinner:** an SVG (viewBox 30, r 12.5, stroke-width 5) with a `--color-brand-800` track circle and a `--color-brand-400` arc (`stroke-dasharray: 82`). The group rotates 360° over `--motion-duration-spinner-rotate` (2.5s) linear infinite, while the arc's `stroke-dashoffset` animates 164 → 0 over `--motion-duration-spinner-dash` (3.5s) linear infinite. Sizes are 20 / 26 / 30px.
- **Live dot:** a 0.7em `--color-news-400` circle whose opacity pulses 1 → 0 → 1 over 1s ease-in-out infinite (inferred from guardian.com, not in Source).
- **Skeleton placeholders** (inferred): `--color-skeleton` blocks with a 1.5s ease-in-out opacity pulse; static under reduced motion.
- **Overlays:** Source has no modal or toast, so they are designed in the house idiom. A modal / sign-in gate slides up 16px and fades in over `medium`. A bottom banner (support or cookie) slides up from `translateY(100%)` over `long` (0.65s ease-in-out). Toasts slide up 8px with `medium`. Menus fade and drop 4px with `short`.

## Components
- button: primary, secondary, tertiary, subdued, reader-revenue, sizes (medium/small/xsmall), icon left/right with arrow nudge, icon-only, link button, loading, disabled.
- input: text input with label, optional, supporting text, error, success, width variants, disabled.
- textarea: text area with character count, error.
- select: select with chevron, error, success, disabled.
- checkbox: checkbox with self-drawing tick, supporting text, indeterminate, error, group.
- radio: radio group with pop-in dot, supporting text, error.
- toggle: toggle switch (designed in house style) and choice cards with tick flash.
- card: news cards (standard, with image, opinion, live, special report, video), contributor card.
- nav: navy masthead with support CTA, pillar navigation with coloured bars, sub-nav, mobile menu.
- tabs: tabs for most viewed / latest / sports tables.
- modal: sign-in gate modal and consent dialog.
- toast: confirmation toasts and a bottom support banner.
- badge: pillar kickers, LIVE badge, labels (Sponsored, Paid content), tags.
- avatar: contributor cutouts, bylines, comment avatars.
- tooltip: tooltip and info popover.
- dropdown: edition switcher and "My account" menu.
- table: football league table and results.
- loading: spinner sizes, skeleton cards.
- accordion: accordion with springy chevron and expanding panel.
- article: article page with headline, standfirst, byline, drop cap, pull quote and body links.
- footer: navy footer with link columns, reader-revenue CTA and back-to-top.
