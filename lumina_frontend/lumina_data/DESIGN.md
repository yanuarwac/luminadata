---
name: Lumina Data
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#424841'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#727971'
  outline-variant: '#c2c8bf'
  surface-tint: '#456648'
  primary: '#426446'
  on-primary: '#ffffff'
  primary-container: '#5a7d5d'
  on-primary-container: '#f7fff2'
  inverse-primary: '#abd0ab'
  secondary: '#5a605d'
  on-secondary: '#ffffff'
  secondary-container: '#dce1de'
  on-secondary-container: '#5e6462'
  tertiary: '#506050'
  on-tertiary: '#ffffff'
  tertiary-container: '#687968'
  on-tertiary-container: '#f7fff3'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c6ecc6'
  primary-fixed-dim: '#abd0ab'
  on-primary-fixed: '#01210a'
  on-primary-fixed-variant: '#2d4e32'
  secondary-fixed: '#dfe4e1'
  secondary-fixed-dim: '#c2c8c5'
  on-secondary-fixed: '#171d1b'
  on-secondary-fixed-variant: '#424846'
  tertiary-fixed: '#d6e7d3'
  tertiary-fixed-dim: '#bacbb8'
  on-tertiary-fixed: '#111f13'
  on-tertiary-fixed-variant: '#3b4b3c'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  mono-data:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1440px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The design system focuses on the heavy-duty requirements of data operators—clarity, precision, and reduced cognitive load. The aesthetic is rooted in **Corporate Minimalism**, prioritizing functional density without sacrificing breathing room. 

The emotional response should be one of "calm efficiency." By using a soft sage palette instead of aggressive "tech blues," the interface lowers the stress levels associated with managing complex data pipelines. High-quality whitespace and a systematic hierarchy ensure that users can scan large datasets and error logs without visual fatigue. The design avoids unnecessary decorative flourishes, leaning instead on perfect alignment and subtle tonal shifts to communicate structure.

## Colors

The palette is centered around **Soft Sage (#6B8E6D)**, a muted green that signifies growth and stability while remaining easy on the eyes during long sessions. 

- **Primary Sage:** Used for main actions, active states, and brand highlights.
- **Secondary Mist:** A very light green-tinted neutral used for subtle backgrounds and grouping elements.
- **Deep Forest:** A high-contrast dark green for primary text and headers to maintain legibility.
- **Functional Mutes:** Error and Success states use desaturated versions of red and green. This avoids the "alarmist" feel of high-vibrancy alerts, replacing it with a professional, status-oriented communication style.
- **Neutral Grays:** A slate-leaning gray scale handles borders, secondary text, and iconography.

## Typography

This design system utilizes **Inter** for its exceptional legibility in data-heavy environments. The typeface is optimized for screen performance and features a neutral character that doesn't distract from the content.

For data tables and specific code-like values (IDs, hex codes, file paths), a secondary font, **JetBrains Mono**, is introduced to ensure character differentiation (e.g., distinguishing '0' from 'O'). 

**Hierarchy Rules:**
- **Body-md (14px)** is the default size for all interface labels and table cell content.
- **Label-md** is used exclusively for table headers and section overlines, always in uppercase with increased tracking to create a clear "anchor" for the eyes.
- **Mobile scaling:** For small screens, `display` drops to 28px and `headline-lg` drops to 24px.

## Layout & Spacing

The design system employs a **12-column fluid grid** for dashboard views and a **fixed-center layout (800px max-width)** for focused import flows and wizards. 

**Spacing Principles:**
- Use a **4px base unit** to ensure mathematical harmony.
- **Data Density:** In data tables, vertical padding is reduced to `8px` (stack-sm) to maximize information per screen.
- **Workflow Focus:** In the "Dropzone" or configuration views, padding is increased to `48px` or `64px` to create a "zen" focus area.
- **Breakpoints:** 
  - Mobile: < 600px (1 column, 16px margins)
  - Tablet: 600px - 1024px (6 columns, 24px margins)
  - Desktop: > 1024px (12 columns, 40px margins)

## Elevation & Depth

To maintain a clean, professional look, the design system avoids heavy shadows. Instead, it uses **Tonal Layering** and **Low-Contrast Outlines**.

- **Surface 0 (Background):** #F8FAFB.
- **Surface 1 (Cards/Containers):** Pure white (#FFFFFF) with a 1px border in #E2E8F0. No shadow.
- **Surface 2 (Popovers/Modals):** Pure white with a 1px border and a very soft ambient shadow (0px 10px 25px rgba(0,0,0,0.04)).
- **Depth through Tone:** Interaction states (hover) are signaled by shifting the background color to a slightly darker shade (e.g., #F1F5F9) rather than lifting the element physically.

## Shapes

The design system uses a **Soft (0.25rem)** roundedness profile. This level of rounding provides a professional and modern feel without the "playfulness" associated with high-radius corners.

- **Buttons & Inputs:** 4px (rounded-sm)
- **Cards & Modals:** 8px (rounded-lg)
- **Data Rows:** 0px (Sharp) to maintain the linear continuity of the grid, except for the outermost corners of the table container.

## Components

### Buttons
- **Primary:** Solid Sage (#6B8E6D) with white text. No gradient. 
- **Secondary:** Transparent background with Sage border and text.
- **Ghost:** No border, Neutral Gray text. Used for "Cancel" or "Go Back" actions.

### Data Tables
- **Header:** Background #F1F5F9, text Label-md (uppercase).
- **Rows:** 1px bottom border only (#E2E8F0). Hover state: #F8FAFB.
- **Cell Content:** Body-sm or Mono-data for technical strings.

### Dropzone Area
- **Idle:** Dashed border (2px) in #CBD5E1. Background is Secondary Mist at 50% opacity.
- **Active (Drag Over):** Border changes to Primary Sage. Background becomes solid Secondary Mist.
- **Iconography:** Large, centered "Upload" icon in desaturated Sage.

### Progress Bars
- **Track:** #E2E8F0, 8px height, 4px radius.
- **Indicator:** Solid Primary Sage. For "Error" states, the indicator turns desaturated red (#B26E6E).

### Form Inputs
- **Border:** 1px #CBD5E1. 
- **Focus State:** 1px Primary Sage border with a 3px soft outer glow (Sage at 10% opacity).
- **Labels:** Body-sm, Semi-bold, Deep Forest color.

### Chips/Tags
- Small 2px radius. 
- **Success:** Pale green background, Success text.
- **Warning:** Pale amber background, Amber text.
- **Neutral:** Pale gray background, Neutral text.