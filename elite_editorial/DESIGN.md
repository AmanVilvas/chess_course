---
name: Elite Editorial
colors:
  surface: '#f9f9f7'
  surface-dim: '#dadad8'
  surface-bright: '#f9f9f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f4f2'
  surface-container: '#eeeeec'
  surface-container-high: '#e8e8e6'
  surface-container-highest: '#e2e3e1'
  on-surface: '#1a1c1b'
  on-surface-variant: '#444748'
  inverse-surface: '#2f3130'
  inverse-on-surface: '#f1f1ef'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#5e5d67'
  on-secondary: '#ffffff'
  secondary-container: '#e3e1ed'
  on-secondary-container: '#64636d'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#23005c'
  on-tertiary-container: '#9466ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#e3e1ed'
  secondary-fixed-dim: '#c7c5d1'
  on-secondary-fixed: '#1a1b23'
  on-secondary-fixed-variant: '#46464f'
  tertiary-fixed: '#e9ddff'
  tertiary-fixed-dim: '#d0bcff'
  on-tertiary-fixed: '#23005c'
  on-tertiary-fixed-variant: '#5516be'
  background: '#f9f9f7'
  on-background: '#1a1c1b'
  surface-variant: '#e2e3e1'
typography:
  display-lg:
    fontFamily: Syne
    fontSize: 72px
    fontWeight: '800'
    lineHeight: '1.0'
    letterSpacing: -0.04em
  display-md:
    fontFamily: Syne
    fontSize: 56px
    fontWeight: '800'
    lineHeight: '1.05'
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Syne
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Syne
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: -0.01em
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  section-padding-lg: 120px
  section-padding-sm: 64px
---

## Brand & Style
The design system is a premium, editorial-inspired framework tailored for high-end educational experiences. It merges the gravitas of a luxury publication with the functional clarity of a modern SaaS platform. 

The aesthetic is defined by **Minimalism** and **High-Contrast Boldness**. It utilizes expansive whitespace (or "luxury space") to create a sense of calm and focus, allowing the content to breathe. The emotional response is one of authority and exclusivity—positioning the platform not just as a tool, but as a curator of elite knowledge. Visual interest is maintained through sophisticated transitions between soft, off-white "day" modes and deep, matte-black "night" sections, punctuated by ethereal lavender glows.

## Colors
The palette is built on a foundation of "Near-Black" and "Bone White" to create a high-fashion editorial feel.

- **Primary (#121212):** A matte, deep black used for heavy typography and high-impact background sections.
- **Secondary (#EBE9F5):** A soft, desaturated lavender used for subtle accents and secondary surfaces.
- **Tertiary (#8B5CF6):** A vibrant but muted purple used sparingly for active states, call-to-actions, and atmospheric gradient blurs.
- **Neutral (#F9F9F7):** An off-white, warm neutral that serves as the primary background color, reducing eye strain compared to pure white.

Use a "blocked" color strategy: large sections of the UI should alternate between the Neutral and Primary colors to create a clear visual rhythm during scrolling.

## Typography
Typography is the core of this design system. It uses a high-contrast pairing of an expressive, geometric display face with a highly legible, contemporary sans-serif.

**Syne** is used for all headlines and display text. It should be set with tight line height and negative letter spacing to create a dense, "ink-heavy" editorial appearance. 

**Hanken Grotesk** handles the functional heavy lifting. Body copy is set slightly larger than standard (18px) with generous line height to ensure a premium reading experience. The `label-caps` role is critical for categorization and eyebrow headings, providing a structured, systematic counterpoint to the organic shapes of the headlines.

## Layout & Spacing
The layout follows a **Fixed Grid** model for desktop and a fluid model for mobile.

- **Desktop (1280px+):** 12-column grid with 24px gutters. Use large, asymmetrical margins to push content toward the center or to one side, mimicking magazine layouts.
- **Section Rhythm:** Vertically, use significant padding (`120px`) between major sections to emphasize the "Luxury Space" philosophy.
- **Asymmetry:** Encourage elements (like images or cards) to break the grid slightly or overlap containers to create a "human-designed" feel rather than a rigid, template-like structure.

## Elevation & Depth
This design system avoids traditional drop shadows in favor of **Tonal Layers** and **Atmospheric Blurs**.

- **Surfaces:** Depth is created by placing Neutral-colored cards on a Primary-colored background (or vice versa).
- **Gradients:** Use soft, large-scale radial gradients (Secondary to Tertiary colors) with high blur (100px+) behind key cards or sections. This creates a "glow" rather than a shadow.
- **Glassmorphism:** Navigation bars and overlaying cards should use a backdrop blur (20px) with a 60% opacity fill of the background color to maintain context while elevating the element.
- **Outlines:** Use very thin (1px) borders in the Secondary color for elements on dark backgrounds to define edges without adding visual weight.

## Shapes
The shape language is sophisticated and modern. A standard radius of `0.5rem` is used for functional elements like inputs and smaller cards. 

Large containers and featured course cards use `rounded-xl` (1.5rem) to evoke a friendly, approachable high-end feel. Interactive elements like buttons often utilize pill-shaping to distinguish them from content containers.

## Components

### Buttons
- **Primary:** Matte black background, white text, pill-shaped. On hover, translate upward by 2px with a subtle lavender glow behind it.
- **Secondary:** Transparent background, 1px matte black border, pill-shaped.
- **Ghost:** No border or background, Syne Bold text with a small right-arrow icon.

### Cards
- **Course Cards:** Large `rounded-xl` corners. Use high-quality imagery with a subtle desaturation filter. Labels are placed in the top-left using the `label-caps` style.
- **Interactive States:** On hover, cards should scale slightly (1.02x) and the atmospheric background glow should intensify.

### Input Fields
- Underlined style only for a more "editorial" look, or a light-gray fill with `rounded-sm` corners. Typography inside inputs must be Hanken Grotesk.

### Lists & Navigation
- **Nav Links:** Hanken Grotesk, Medium weight. Use a simple dot or underline indicator for the active state.
- **Progress Bars:** Thin (4px) lines using the Tertiary color for the fill and Secondary for the track.