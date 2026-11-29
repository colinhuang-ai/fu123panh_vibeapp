---
name: Văn Học Scholarly Editorial
colors:
  surface: '#fcf9f4'
  surface-dim: '#dcdad5'
  surface-bright: '#fcf9f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3ee'
  surface-container: '#f0ede9'
  surface-container-high: '#ebe8e3'
  surface-container-highest: '#e5e2dd'
  on-surface: '#1c1c19'
  on-surface-variant: '#414845'
  inverse-surface: '#31302d'
  inverse-on-surface: '#f3f0eb'
  outline: '#717975'
  outline-variant: '#c1c8c4'
  surface-tint: '#44655a'
  primary: '#052920'
  on-primary: '#ffffff'
  primary-container: '#1e3f35'
  on-primary-container: '#87aa9d'
  inverse-primary: '#aacec0'
  secondary: '#97472e'
  on-secondary: '#ffffff'
  secondary-container: '#fe997a'
  on-secondary-container: '#772f18'
  tertiary: '#381d00'
  on-tertiary: '#ffffff'
  tertiary-container: '#53320b'
  on-tertiary-container: '#c99a6a'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c6ebdc'
  primary-fixed-dim: '#aacec0'
  on-primary-fixed: '#002018'
  on-primary-fixed-variant: '#2c4d42'
  secondary-fixed: '#ffdbd0'
  secondary-fixed-dim: '#ffb59f'
  on-secondary-fixed: '#3a0a00'
  on-secondary-fixed-variant: '#793019'
  tertiary-fixed: '#ffdcbd'
  tertiary-fixed-dim: '#f0bd8b'
  on-tertiary-fixed: '#2c1600'
  on-tertiary-fixed-variant: '#623f18'
  background: '#fcf9f4'
  on-background: '#1c1c19'
  surface-variant: '#e5e2dd'
typography:
  headline-xl:
    fontFamily: Newsreader
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Newsreader
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.015em
  headline-lg:
    fontFamily: Newsreader
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Newsreader
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Newsreader
    fontSize: 28px
    fontWeight: '500'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Newsreader
    fontSize: 22px
    fontWeight: '500'
    lineHeight: 30px
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  body-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  label-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Be Vietnam Pro
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.03em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system embodies a **Modern Editorial & Warm Academic** aesthetic tailored for a Vietnamese Literature tutoring center serving grades 6–9. It balances the intellectual gravitas of classic literary publishing with the approachable warmth of a welcoming classroom.

- **Brand Personality:** Scholarly, nurturing, articulate, and inspiring. It respects the depth of Vietnamese literature while remaining accessible and encouraging to middle school students and their parents.
- **Target Audience:** Students aged 11–15 (grades 6–9) developing critical reading and essay-writing skills, alongside parents seeking a trustworthy, structured, and enriching academic environment.
- **Emotional Response:** Calm focus, intellectual curiosity, and a sense of timeless craft—evoking the tactile comfort of ink on fine ivory paper.
- **Design Style:** A hybrid of **Minimalism** (generous whitespace, unhurried editorial pacing, restrained color palette) and **Corporate / Modern** (clear information hierarchy, accessible contrast, and structured grids).

## Colors

The palette is anchored in warm, natural tones that reduce eye strain during long reading sessions and evoke the atmosphere of a classic study.

- **Primary (`#1E3F35` — Deep Forest Green):** Used for primary actions, key navigation highlights, active states, and authoritative academic badges. It conveys stability, growth, and scholarly depth.
- **Secondary (`#C86D51` — Warm Terracotta):** Reserved for secondary calls-to-action, literary quote accents, and interactive highlights that require gentle warmth.
- **Tertiary (`#D4A373` — Muted Gold):** Applied sparingly for subtle decorative rules, achievement markers, and editorial callout borders.
- **Neutral (`#FAF7F2` — Warm Cream/Ivory Paper):** Serves as the foundational canvas background, paired with pure white (`#FFFFFF`) or slightly deeper ivory (`#F3EFE6`) for elevated card surfaces.
- **Text & Ink:** Primary body text uses dark charcoal ink (`#1F2937`) for crisp legibility, while secondary metadata and captions use muted slate (`#4B5563` or `#6B7280`).

## Typography

The typographic pairing contrasts literary heritage with modern clarity, ensuring full, crisp support for Vietnamese diacritics across all weights.

- **Headlines (`Newsreader`):** A classic editorial serif with refined proportions. Used for page titles, section headers, and literary excerpts to establish an authoritative, bookish tone.
- **Body & UI (`Be Vietnam Pro`):** A clean, geometric-humanist sans-serif engineered for Vietnamese legibility. Generous line heights (`1.5x` to `1.625x`) ensure comfortable reading for long-form curriculum descriptions and student essays.
- **Responsive Scaling:** Display headlines larger than `32px` step down on mobile viewports (`headline-xl-mobile`, `headline-lg-mobile`) to preserve balanced proportions and prevent awkward line wrapping on narrow screens.

## Layout & Spacing

The layout uses a **Fixed Grid** with a maximum container width of `1200px` centered on the warm ivory canvas, evoking the structured margins of a printed book.

- **Grid Structure:** A 12-column grid on desktop (`>= 1024px`) with `24px` (`1.5rem`) gutters, collapsing to 8 columns on tablet (`768px–1023px`) and 4 columns on mobile (`< 768px`).
- **Editorial Pacing:** Generous vertical whitespace (`space-xl` and multiples thereof) separates major content sections, allowing literary quotes, curriculum cards, and student work to breathe.
- **Responsive Reflow:** Multi-column editorial layouts (such as 3-column grade-level cards or 2-column split hero sections) stack into single-column flows on mobile while maintaining consistent `1.5rem` outer margins.

## Elevation & Depth

Visual hierarchy is achieved through **Low-Contrast Outlines** and subtle **Tonal Layers**, avoiding heavy drop shadows that would disrupt the flat, paper-like editorial feel.

- **Surface Tiers:** The base canvas (`#FAF7F2`) sits beneath crisp white (`#FFFFFF`) or soft parchment (`#F3EFE6`) cards.
- **Subtle Borders:** Cards and containers are defined by `1px` solid borders in a warm, low-opacity neutral (`rgba(31, 41, 55, 0.1)` or `#E5E0D5`), creating clean separation without visual heaviness.
- **Interactive Lift:** Hover states on clickable cards or buttons may introduce a whisper-quiet ambient shadow (`0 4px 12px rgba(30, 63, 53, 0.06)`) paired with a slight border darkening.

## Shapes

The shape language uses **Soft** roundedness (`0.25rem` base, `0.5rem` for cards, `0.75rem` for large containers). This subtle softening of sharp corners keeps the interface feeling approachable and modern for middle school students while preserving the crisp, structured geometry of editorial print.

## Components

- **Buttons:**
  - *Primary:* Solid Deep Forest Green (`#1E3F35`) background with `#FAF7F2` text, `0.25rem` border radius, and `label-lg` typography. Hover darkens slightly to `#162F28`.
  - *Secondary:* Outlined with a `1px` `#1E3F35` border and transparent background, or solid Warm Terracotta (`#C86D51`) for high-priority enrollment actions.
- **Cards:** White (`#FFFFFF`) or soft ivory (`#F3EFE6`) surfaces with `0.5rem` border radius, `1px` warm neutral border (`#E5E0D5`), and `space-lg` (`1.5rem`) internal padding. Ideal for grade-level curriculum modules (Lớp 6–9) and teacher profiles.
- **Chips & Tags:** Compact pills (`0.25rem` radius) with tinted backgrounds (e.g., 10% opacity `#D4A373` or `#1E3F35`) and `label-sm` text to denote grade levels, literary genres, or class schedules.
- **Input Fields:** Clean white backgrounds with `1px` `#D1D5DB` borders, `0.25rem` radius, and generous internal padding (`space-sm` vertical, `space-md` horizontal). Focus states highlight with a `2px` Deep Forest Green (`#1E3F35`) ring.
- **Lists & Curriculum Accordions:** Structured with subtle horizontal dividers (`#E5E0D5`) and generous vertical spacing (`space-md`), using `Newsreader` for module titles and `Be Vietnam Pro` for lesson descriptions.
- **Checkboxes & Radio Buttons:** Custom-styled with `1.5px` neutral borders that fill with `#1E3F35` when selected, ensuring clear touch targets (`44px` minimum hit area) for parent registration forms.
- **Literary Callout Blocks:** A signature component featuring a `3px` left border in Warm Terracotta (`#C86D51`) or Muted Gold (`#D4A373`), italicized `Newsreader` text, and a soft `#F3EFE6` background for highlighting classic Vietnamese poetry and prose excerpts.