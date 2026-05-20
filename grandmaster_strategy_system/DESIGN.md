---
name: Grandmaster Strategy System
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#c6c5d5'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#908f9e'
  outline-variant: '#454652'
  surface-tint: '#bdc2ff'
  primary: '#bdc2ff'
  on-primary: '#121f8b'
  primary-container: '#5e6ad2'
  on-primary-container: '#fdfaff'
  inverse-primary: '#4854bb'
  secondary: '#ffb95f'
  on-secondary: '#472a00'
  secondary-container: '#ee9800'
  on-secondary-container: '#5b3800'
  tertiary: '#4edea3'
  on-tertiary: '#003824'
  tertiary-container: '#00845a'
  on-tertiary-container: '#eefff3'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dfe0ff'
  primary-fixed-dim: '#bdc2ff'
  on-primary-fixed: '#000965'
  on-primary-fixed-variant: '#2e3aa2'
  secondary-fixed: '#ffddb8'
  secondary-fixed-dim: '#ffb95f'
  on-secondary-fixed: '#2a1700'
  on-secondary-fixed-variant: '#653e00'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
  surface-card: '#F8FAFC'
  node-locked: '#334155'
  node-unlocked: '#5E6AD2'
  node-completed: '#10B981'
  achievement-gold: '#F59E0B'
  active-gradient-start: '#5E6AD2'
  active-gradient-end: '#8B5CF6'
typography:
  headline-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  mono-label:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  container-max-width: 1280px
---

## Brand & Style

The design system is engineered to evoke the focused, disciplined atmosphere of a professional chess grandmaster's study, blended with the precision of high-performance developer tools. It targets serious learners who value intellectual depth and technical rigor.

The visual style is **Modern Corporate with Glassmorphism and Minimalist Brutalism touches**. It utilizes heavy whitespace, precision-engineered spacing, and a "Strategy Notebook" aesthetic where nodes and lines represent the logical flow of a learning path. Surfaces use subtle translucency and ultra-fine borders to create a layered, "Elite Tech" feel reminiscent of high-end productivity software.

## Colors

The palette is anchored by **Dark Charcoal (#0F172A)** for the primary canvas, creating a high-contrast environment that reduces eye strain during long study sessions. 

- **Primary (Deep Indigo):** Used for primary actions, active navigation states, and "Unlocked" roadmap nodes.
- **Secondary (Amber/Gold):** Reserved exclusively for achievements, streaks, and "Elite" milestones to denote value and prestige.
- **Tertiary (Emerald Green):** Indicates progress, completed lessons, and positive growth metrics.
- **Surface Neutrals:** We use **Soft Gray/Warm White (#F8FAFC)** for high-priority card content and information density, often with reduced opacity to create glassmorphic effects against the dark background.

## Typography

Typography focuses on technical clarity and structural hierarchy. 

**Geist** is used for headlines and labels to provide a precise, monospaced-adjacent feel that fits the "Strategy Notebook" aesthetic. **Inter** is utilized for body copy to ensure maximum legibility across dense information blocks. 

For roadmap labels and technical data, we employ a **Label-Caps** style to create a distinct separation between "content" and "meta-data."

## Layout & Spacing

This design system utilizes a **12-column fixed grid** for desktop, centering the content at a max-width of 1280px to maintain focus. 

- **Grid Spacing:** A base unit of 4px governs all padding and margins. 
- **The Sidebar:** A fixed 280px right-hand sidebar houses high-frequency data (streaks, leaderboard) to keep the central roadmap clear for focus.
- **Mobile Adaptivity:** On mobile, the grid collapses to a single column. The sidebar widgets reflow into a horizontal "Status Bar" at the top of the roadmap or are tucked into a bottom-sheet.
- **Rhythm:** Generous vertical spacing (64px+) is used between roadmap sections to represent progress "chapters."

## Elevation & Depth

Hierarchy is achieved through a combination of **Tonal Layering** and **Glassmorphism**:

1.  **Level 0 (Background):** Solid #0F172A.
2.  **Level 1 (Cards/Widgets):** Semi-transparent #1E293B at 60% opacity with a 12px backdrop-blur and a 1px border (#334155).
3.  **Level 2 (Interactive/Hover):** When a card is hovered, the backdrop-blur increases, the border brightens to #475569, and a deep, diffused shadow (0px 20px 25px -5px rgba(0, 0, 0, 0.5)) is applied to "lift" the element.

Strategy lines connecting nodes are rendered at Level 0.5—appearing "etched" into the background with low-opacity strokes.

## Shapes

The shape language balances professional rigidity with modern approachability. 

- **Standard Elements:** Cards, buttons, and input fields use a **0.5rem (8px)** radius.
- **Roadmap Nodes:** Circular or highly rounded icons (pill-shaped) to represent junctions in the user's journey.
- **Connectors:** Lines between nodes are strictly 2px wide, using 90-degree angles or smooth "S" curves to mimic technical schematics.

## Components

### Roadmap Nodes
- **Locked:** Greyscale (#334155), dashed border, 40% opacity.
- **Unlocked:** Primary Indigo glow, solid 2px border, high-contrast icon.
- **Completed:** Emerald green fill, checkmark icon, subtle success-tinted shadow.

### Topic Cards
Large-format containers for lesson modules. They feature a glassmorphic background. On hover, the card "scales" by 1.02x and the border glows with a primary-to-secondary gradient.

### Sidebar Widgets
- **Streak Calendar:** Minimalist grid where "active" days are amber (#F59E0B) nodes. Non-active days are dim dots.
- **Circular Progress:** Uses a thin 4px stroke. The "track" is the background color, and the "progress" is an emerald-to-indigo gradient.

### Buttons
- **Primary:** Solid indigo background, no border, geist-bold text.
- **Secondary (Achievement):** Amber border with a faint gold outer glow.
- **Ghost:** Transparent background with a 1px slate border, used for secondary roadmap paths.

### Input Fields
Dark-mode optimized. Deep charcoal fill, 1px slate border that turns indigo on focus. Typeface is Geist Mono for a technical, data-entry feel.