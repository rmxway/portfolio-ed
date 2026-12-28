---
name: Precision Editorial
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#444748'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f1f1f1'
  outline: '#7e7576'
  outline-variant: '#c4c7c7'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#5e5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e1dfdf'
  on-secondary-container: '#636262'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#00174b'
  on-tertiary-container: '#497cff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#e4e2e2'
  secondary-fixed-dim: '#c7c6c6'
  on-secondary-fixed: '#1b1c1c'
  on-secondary-fixed-variant: '#464747'
  tertiary-fixed: '#dbe1ff'
  tertiary-fixed-dim: '#b4c5ff'
  on-tertiary-fixed: '#00174b'
  on-tertiary-fixed-variant: '#003ea8'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
  electric-blue: '#497cff'
  dark-surface: '#141414'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 56px
    fontWeight: '600'
    lineHeight: 60px
    letterSpacing: -0.04em
  display-lg-mobile:
    fontFamily: Geist
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Geist
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.04em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 34px
    letterSpacing: -0.04em
  headline-md:
    fontFamily: Geist
    fontSize: 28px
    fontWeight: '500'
    lineHeight: 36px
    letterSpacing: -0.025em
  headline-sm:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Geist
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.04em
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

**Precision Editorial** is a minimalist, engineering-focused design system built for developer portfolios, technical showcases, and high-craft digital products. It pairs Swiss-style typographic discipline with architectural hairline grids and subtle technical telemetry.

- **Target Audience:** Engineering leaders, product teams, and design-conscious clients seeking technical rigor and clarity.
- **Emotional Response:** Trust, precision, calm authority, and modern craftsmanship.
- **Design Style:** **Minimalism** with **Low-Contrast Outlines** and **High-Contrast Section Alternation**. The interface relies on generous whitespace, crisp `1px` structural borders, monospaced metadata, and restrained electric-blue accents rather than decorative shadows or heavy gradients.

## Colors

The palette is anchored in a monochrome light-mode canvas (`#f9f9f9`) with pure black (`#000000`) primary ink and neutral grays (`#5e5e5e`, `#444748`) for secondary hierarchy.

- **Accent Usage:** Electric blue (`#497cff` / `#3982ec`) is reserved strictly for active status indicators, interactive hover states, technical coordinates, and primary dark-mode CTAs.
- **Section Contrast:** Key narrative sections ("About" and "Contact") invert to a deep charcoal surface (`#141414`) with subtle radial blue spotlighting (`rgba(73, 124, 255, 0.18)`), creating clear visual pacing without breaking the monochrome discipline.

## Typography

**Geist** serves as the unified sans-serif typeface across display, headline, body, and label roles, paired with **Geist Mono** for technical metadata, section indices (`01`, `02`), and coordinate labels.

- **Tight Display Tracking:** Display and headline levels use negative letter spacing (`-0.025em` to `-0.04em`) to create compact, authoritative typographic blocks.
- **Responsive Scaling:** Display and large headline tokens step down on mobile viewports (`display-lg-mobile` at `36px`, `headline-lg-mobile` at `28px`) to preserve readability and prevent awkward line wraps.

## Layout & Spacing

The layout uses a **fixed-width centered grid** (`max-w-[1200px]`) with a 12-column structure on desktop (`lg:grid-cols-12`) and `1.5rem` (`24px`) gutters.

- **Responsive Adaptation:**
  - **Mobile (`< 768px`):** Single-column stack with `1.5rem` horizontal canvas margins and vertical section padding of `4rem–5rem`.
  - **Tablet (`768px – 1023px`):** Horizontal margins expand to `2.5rem` (`px-10`); 2-column splits activate for metadata and capability cards.
  - **Desktop (`>= 1024px`):** Full 12-column asymmetric splits (e.g., `5/7` for project showcases, `4/8` for narrative sections) with `3rem` (`gap-12`) column gaps.

## Elevation & Depth

This system is strictly **flat and shadowless**. Visual hierarchy and spatial separation are achieved through:

1. **Low-Contrast Outlines:** Crisp `1px` hairline borders (`#c4c7c7` on light surfaces, `rgba(255, 255, 255, 0.1)` on dark surfaces) define cards, list dividers, and architectural frames.
2. **Tonal Surface Tiers:** Subtle shifts between `#f9f9f9` (`surface`), `#ffffff` (`surface-container-lowest`), and `#eeeeee` (`surface-container`) separate interactive cards from the page canvas.
3. **Atmospheric Spotlights:** Dark sections use low-opacity radial gradients (`rgba(73, 124, 255, 0.18)`) rather than drop shadows to create focal depth.

## Shapes

The shape language balances **soft technical precision** (`0.125rem`–`0.5rem` base radii) with **pill-shaped interactive controls** (`rounded-full`) and generous `1rem`–`1.5rem` (`rounded-2xl` / `rounded-3xl`) radii on major showcase frames and bento containers.

## Components

- **Buttons:**
  - *Primary:* Pill-shaped (`rounded-full`), `px-6 py-3`, solid `#000000` (light mode) or `#497cff` (dark mode) with `#ffffff` text. Hover transitions to `#3982ec` / `#2563eb`.
  - *Secondary / Ghost:* Pill-shaped with `1px` border (`#c4c7c7` on light, `rgba(255,255,255,0.2)` on dark), transitioning border color on hover.
- **Chips & Tags:**
  - Pill-shaped (`rounded-full`), `px-3 py-1`, `label-md` (`12px`), `bg-surface-container` (`#eeeeee`) with a `1px` border (`#c4c7c7` at 50% opacity).
- **Cards:**
  - Flat `bg-surface-container-lowest` (`#ffffff`) with `1px` `border-outline-variant` (`#c4c7c7`), `rounded-2xl`, and `1.5rem` (`p-6`) internal padding.
- **Lists & Experience Rows:**
  - Bordered container (`rounded-2xl`, `border-outline-variant`) with `1px` horizontal dividers (`divide-outline-variant`) and subtle row hover (`hover:bg-surface-container-low`).
- **Inputs, Checkboxes & Radio Buttons:**
  - Flat `1px` bordered fields (`#c4c7c7` resting, `#497cff` focus ring) with `0.25rem` (`rounded-lg`) corners for text inputs and `rounded-full` for radio controls, maintaining zero drop shadows.