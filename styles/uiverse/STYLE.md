---
name: Uiverse
slug: uiverse
description: Playful dark showcase style from the Uiverse.io community, with a violet-indigo-cyan signature gradient, glowing halos, floating blobs, pill shapes and hover micro-animations.
tags: [dark, gradient, glow, playful, animated, community, glassmorphism]
mood: [playful, vibrant, energetic, creative]
use_cases: [landing page, portfolio, creative tool, component showcase, onboarding, game ui]
color_scheme: dark
fonts: [Poppins, JetBrains Mono]
source:
  type: url
  ref: "https://uiverse.io/ (components taken from the MIT-licensed uiverse-io/galaxy repo; the site itself blocks automated capture)"
  captured: 2026-12-29
---

## Intent
A curated set of Uiverse.io community components unified into a single dark style. Everything sits on a flat `#212121` canvas and gets its energy from one signature gradient (violet, indigo, cyan), soft glows and small, delightful hover animations. Choose it for landing pages, portfolios, creative tools and anything that should feel fun and show-offy rather than corporate.

## Rules
- Page background is always `--color-background` (#212121). Panels and cards use `--color-surface`; input fills, tracks and wells use `--color-surface-raised`; content inside glow-bordered boxes uses `--color-surface-sunken`.
- The primary accent is `--gradient-brand` (`linear-gradient(144deg, violet, indigo 50%, cyan)`). Use it for primary buttons, checked states, active segments, progress fills and focus glows. Never replace it with a flat accent.
- Only one primary-gradient button per view. Showpiece variants (extruded-3d, gradient-border, glow-ghost) appear at most once per view.
- Text is `--color-text` on dark and `--color-on-accent` on gradients. Secondary text is `--color-muted`, and captions and placeholders are `--color-subtle`.
- Shapes are round: inputs, toggles and submit buttons use `--radius-pill`; checkboxes and radio dots use `--radius-round`; buttons use `--radius-sm`; cards use `--radius-lg` (dense) or `--radius-xl` (glow); decorative blobs use `--radius-blob`. No square corners anywhere.
- No borders for structure. Separate things with surface steps and space. 1px borders appear only on the glow-ghost button. Gradient borders are a 3–4px ring (`--border-ring`/`--border-thick`) made with a gradient behind or a masked pseudo-element.
- Glow is the shadow language. Use `--shadow-glow` on active or focused accents, `--blur-halo` (25px) for halos behind cards and fields, and `--blur-aura` (45px) for ambient colour behind loaders. Neutral elevation uses only `--shadow-card`.
- Focus is a 2px ring in `--color-cyan` or `--color-indigo` (with `--shadow-glow` on fields). Never remove focus without a replacement.
- Hover always does something visible within `--motion-duration-fast` to `--motion-duration-base`: inner glow (`--shadow-inner-glow`) on gradient buttons, a 1.04 scale plus 1deg rotate on cards, a blob expanding on ghost buttons, or a hue spin on gradient borders.
- Decorative loops (blob drift, halo spin, gradient shift) use `--motion-duration-loop` or longer and must stop under `prefers-reduced-motion: reduce`.
- Headings are `--font-weight-bold` (800) Poppins; labels and buttons are `--font-weight-semibold` (600). Uppercase only for notification titles and small field labels.

## Do
- Put a blurred colour field (halo or aura) behind one hero element per section to give it depth.
- Use emoji or simple stroke icons (2px, round caps) inside round wells.
- Use the glass card (`#ffffff0d` + `backdrop-filter: blur(--blur-glass)`) only over blobs or patterns so the blur has something to show.
- Use the pattern backgrounds (waves, dot-grid, aurora) for hero sections and empty states.

## Don't
- Don't use light page backgrounds. The aura-field input is the only component with a light fill.
- Don't mix several showpiece effects (3D tilt, rainbow ring, glass blobs) in one cluster. Each effect should stand alone.
- Don't use the rainbow gradient (`--gradient-rainbow`) except on gradient-border buttons.
- Don't add hard drop shadows, except the plum extrusion on the 3D button.
- Don't introduce new hues outside the tokens.

## Typography
Poppins for everything, plus JetBrains Mono for code and captions.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;800&family=JetBrains+Mono:wght@400&display=swap">
```

- Display/H1: `--font-size-2xl` to `--font-size-3xl`, weight 800, tight (line-height 1.1).
- Card titles: `--font-size-lg`, weight 600.
- Body: `--font-size-md`, weight 400, line-height 1.6; secondary copy `--font-size-sm` in `--color-muted`.
- Buttons: `--font-size-md`, weight 600 (showpiece buttons go up to `--font-size-lg`/20px).
- Gradient text (links, hero words): `background: linear-gradient(#b563ff, #535efc, #0ec8ee); background-clip: text; color: transparent`.

## Color usage
- Canvas `--color-background` is about 70% of the screen; surfaces about 25%; gradient accents 5% or less.
- `--gradient-brand` is the action colour. `--gradient-tooltip` (two-stop violet) is for small chips, tags and tooltip triggers. `--gradient-blob` (deep-indigo to magenta) is only for decorative blobs.
- The 3D button uses its own ramp: face `--color-lilac`, rim `--gradient-rim`, extrusion `--color-plum-deep`.
- Ambient glows use `--color-glow-pink` and `--color-glow-periwinkle`, with radial hsl highlights (peach `hsl(17 62% 65%)`, blue `hsl(222 75% 60%)`, mint `hsl(175 78% 66%)`).
- Status: success `--color-success`, warning `--color-warning`, danger `--color-danger`. Show status as a gradient ring around a dark toast, never as a filled background.
- White text on `--gradient-brand` stays at or above about 4.5:1 across the violet and indigo stops. Put labels on the left or centre, not over the cyan end.

## Layout & spacing
- 4px base grid (`--space-*`). Components breathe: 48–64px between showcase items, 20–24px inside cards, 47px horizontal padding inside forms.
- Content max width 1200px, centred. Hero sections sit on a pattern or an aura, with one focal component.
- Compact components (buttons, toggles, checkboxes) are shown centred with generous empty canvas around them, like tiles in a gallery.

## Motion
- `--motion-duration-fast` (200ms): checkbox fill, tooltip scale-in, card hover scale.
- `--motion-duration-base` (350ms): button glow, toggle knob slide, 3D button un-tilt.
- `--motion-duration-slow` (900ms, ease-out): ghost-button blob expansion.
- `--motion-duration-loop` (2s, alternate): blob drift (±10px), loader hop. Halo spin is 4s linear; gradient-border hue rotate is 500ms and plays only while hovered.
- Tooltips scale from 0 to 1 and translate -100% from the trigger centre.
- Respect `prefers-reduced-motion`: disable loops and entrance animations.

## Components
- button: gradient, gradient-icon, extruded-3d, gradient-border, glow-ghost, disabled
- card: glass-blob, glow-border, plain
- checkbox: unchecked, checked, with-label, small, disabled
- input: pill, pill-focus, gradient-search, aura-field
- loader: hopping-dots, gradient-ring, progress-bar
- login-form: default, with-error
- notification: brand, success, warning, danger
- pattern: waves, dot-grid, aurora
- radio-group: segmented, segmented-pill, vertical-dots
- toggle: off, on, theme-light, theme-dark, disabled
- tooltip: top, bottom, gradient-bubble
