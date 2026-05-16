---
name: Industrial Realism
colors:
  surface: '#f6f9ff'
  surface-dim: '#d5dae1'
  surface-bright: '#f6f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4fb'
  surface-container: '#e9eef5'
  surface-container-high: '#e4e9f0'
  surface-container-highest: '#dee3ea'
  on-surface: '#171c21'
  on-surface-variant: '#5b403f'
  inverse-surface: '#2b3136'
  inverse-on-surface: '#ecf1f8'
  outline: '#906f6f'
  outline-variant: '#e4bdbc'
  surface-tint: '#bc0d2e'
  primary: '#b9082c'
  on-primary: '#ffffff'
  primary-container: '#dd2d42'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb3b2'
  secondary: '#575f6a'
  on-secondary: '#ffffff'
  secondary-container: '#d8e0ed'
  on-secondary-container: '#5b636e'
  tertiary: '#00694d'
  on-tertiary: '#ffffff'
  tertiary-container: '#008562'
  on-tertiary-container: '#f5fff8'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad9'
  primary-fixed-dim: '#ffb3b2'
  on-primary-fixed: '#410008'
  on-primary-fixed-variant: '#920020'
  secondary-fixed: '#dbe3f0'
  secondary-fixed-dim: '#bfc7d4'
  on-secondary-fixed: '#141c25'
  on-secondary-fixed-variant: '#3f4752'
  tertiary-fixed: '#7ef9ca'
  tertiary-fixed-dim: '#60dcaf'
  on-tertiary-fixed: '#002116'
  on-tertiary-fixed-variant: '#00513b'
  background: '#f6f9ff'
  on-background: '#171c21'
  surface-variant: '#dee3ea'
  panel-surface: '#f0f2f5'
  recessed-base: '#d1d9e6'
  safety-orange: '#ff4757'
  status-green: '#2ed573'
  chassis-text: '#2d3436'
  carbon-fiber: '#0e0e0e'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  technical-label:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  technical-data:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '700'
    lineHeight: '1.2'
  embossed-label:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '800'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 16px
  panel-margin: 24px
  inner-padding: 12px
  component-gap: 8px
---

## Brand & Style

This design system is built on the principles of **Industrial Skeuomorphism**, simulating a physical control panel milled from high-grade polymers and aerospace-grade aluminum. The aesthetic prioritizes tactile feedback, mechanical precision, and "over-engineered" durability. It targets technical operators and power users who value clarity, physical metaphors, and a sense of "heavy-duty" software.

The interface utilizes a **Tactile / Neumorphic** approach, where elements are not merely drawn on a screen but extruded from or recessed into a physical chassis. Every interaction is designed to feel mechanical, utilizing high-fidelity shadows, noise textures, and specific material finishes like carbon fiber to ground the digital experience in reality.

## Colors

The palette mimics a physical equipment enclosure. The **Chassis (#e0e5ec)** serves as the structural foundation, while **Panel (#f0f2f5)** represents the interactable faceplates. 

**Safety Orange** is reserved strictly for high-priority actions, warnings, and active states, ensuring immediate visual acquisition. **Recessed (#d1d9e6)** is used for slots, input wells, and subtracted geometry. 

Lighting is fixed at a **45-degree top-left angle**. Highlighting should use pure white (`#FFFFFF`) with varying opacities, while shadows should utilize the muted blue-grey tones found in the chassis rather than pure black to maintain a realistic material look.

## Typography

Typography is treated as functional marking on hardware. **Inter** provides high legibility for UI controls and headings, while **JetBrains Mono** is utilized for data readouts, status codes, and technical labels to evoke the feeling of a digital terminal or engraved serial number.

**Embossed Text Effect:** For non-interactive labels on the panel surface, apply a "stamped" effect using a subtle inner shadow and a highlight on the bottom edge to simulate physical indentation. 
**Recessed Data:** Text inside input slots should appear "sunken," utilizing the technical-data style for maximum precision.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy, mirroring a rack-mounted system. Components are organized into distinct "Panels" (modules) separated by 16px gutters.

- **Desktop:** 12-column grid with panels spanning 3, 4, 6, or 12 columns.
- **Mobile:** Single column stack with increased vertical padding (32px) to accommodate touch interaction for "heavy" buttons.
- **Rhythm:** Use a 4px baseline. Every component should feel "bolted" into the layout, with uniform margins between the panel edges and the components contained within.

## Elevation & Depth

Depth is the core of this system. It is achieved through **Dual Neumorphic Shadows**:
- **Extruded (Buttons/Cards):** A light highlight (`#FFFFFF` at 80% opacity) at -4px, -4px and a dark shadow (`#b8c2d1` at 100% opacity) at 4px, 4px.
- **Recessed (Inputs/Wells):** An inner shadow (top-left) using `#a3b1c6` and a light bottom-right inner highlight.

**Material Textures:** Apply a subtle 10% opacity "Noise" grain to all panel surfaces. For secondary containers or "heavy" dividers, use a **Carbon Fiber** pattern (`#0E0E0E` at 5% opacity overlay) to provide visual weight.

## Shapes

The shape language is "Soft-Industrial." While the grid is rigid, component corners are slightly rounded to suggest molded parts rather than sharp-cut metal.

- **Soft (0.25rem):** Standard for buttons, input wells, and small modules.
- **Rounded-lg (0.5rem):** Used for primary panel enclosures.
- **Corner Screws:** Every major panel component must feature four "screws" (one in each corner), styled with a radial gradient to simulate a brushed metal Phillips-head screw.
- **Ventilation Slots:** Use repeating recessed vertical lines (2px width) to create visual interest in empty panel areas.

## Components

### Buttons & Switches
Buttons must feel mechanical. In their default state, they are extruded. On `active` (click), they transition to a recessed state with a 1px offset shift. Toggle switches should resemble physical rocker switches with a distinct orange "on" indicator.

### Input Fields (Recessed Slots)
Inputs are never flat boxes. They are "milled" into the panel surface using inner shadows. Text is set in `JetBrains Mono` and should appear slightly dimmed to simulate a screen behind glass.

### LED Status Indicators
Small circular elements with a heavy radial gradient. 
- **Green:** `#2ed573` with a soft outer glow when "on."
- **Orange:** `#ff4757` for standby or caution.
- **Off:** A dark, desaturated version of the base color with no glow.

### Cards (Modules)
Cards are the primary containers. They feature a 1px border (`#ffffff` top/left, `#d1d9e6` bottom/right) and the corner screw detail.

### Mechanical Easing
All transitions (hover, press, toggle) must use a **Mechanical Easing** curve: `cubic-bezier(0.2, 0.8, 0.2, 1)`. This mimics the physical inertia and "click" of a heavy spring-loaded switch.