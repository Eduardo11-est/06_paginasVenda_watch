---
name: Lumina Chronos
colors:
  surface: '#051424'
  surface-dim: '#051424'
  surface-bright: '#2c3a4c'
  surface-container-lowest: '#010f1f'
  surface-container-low: '#0d1c2d'
  surface-container: '#122131'
  surface-container-high: '#1c2b3c'
  surface-container-highest: '#273647'
  on-surface: '#d4e4fa'
  on-surface-variant: '#b9caca'
  inverse-surface: '#d4e4fa'
  inverse-on-surface: '#233143'
  outline: '#849495'
  outline-variant: '#3a494a'
  surface-tint: '#00dce5'
  primary: '#e9feff'
  on-primary: '#003739'
  primary-container: '#00f5ff'
  on-primary-container: '#006c71'
  inverse-primary: '#00696e'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#4a4949'
  on-secondary-container: '#bab8b7'
  tertiary: '#fafaff'
  on-tertiary: '#263143'
  tertiary-container: '#d3def6'
  on-tertiary-container: '#576276'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#63f7ff'
  primary-fixed-dim: '#00dce5'
  on-primary-fixed: '#002021'
  on-primary-fixed-variant: '#004f53'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474646'
  tertiary-fixed: '#d8e3fb'
  tertiary-fixed-dim: '#bcc7de'
  on-tertiary-fixed: '#111c2d'
  on-tertiary-fixed-variant: '#3c475a'
  background: '#051424'
  on-background: '#d4e4fa'
  surface-variant: '#273647'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 72px
    fontWeight: '800'
    lineHeight: 80px
    letterSpacing: -0.04em
  display-lg-mobile:
    fontFamily: Montserrat
    fontSize: 40px
    fontWeight: '800'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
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
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 24px
  margin-mobile: 20px
  section-gap: 120px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style
The design system is engineered to evoke a sense of precision, performance, and future-forward luxury. It targets a demographic that values both peak physical health and cutting-edge technological integration. The brand personality is "Technical Elegance"—a fusion of high-performance sports equipment and premium horology.

The visual style utilizes **Modern Glassmorphism** and **Minimalism**. By leveraging deep, layered backgrounds with frosted translucent overlays, the system creates a sense of physical depth. Heavy use of whitespace ensures the product photography remains the focal point, while high-contrast accents drive user focus toward conversion goals.

## Colors
The palette is rooted in a "True Dark" philosophy to maximize the impact of OLED displays and emphasize the vibrant accent color.

- **Primary (Electric Cyan):** Used exclusively for high-priority CTAs, active health metrics, and critical interactive states.
- **Secondary (Obsidian):** The foundation of the UI, providing a deep, ink-like background that allows glass effects to pop.
- **Tertiary (Slate):** Used for surface containers, borders, and subtle structural elements.
- **Neutral (Steel):** Reserved for secondary text and non-critical iconography.

All background surfaces should utilize a slight radial gradient to prevent "flatness" in the dark mode environment.

## Typography
The typography system balances the bold, aggressive nature of sportswear with the clean, systematic clarity of developer tools.

- **Headlines:** Use Montserrat with tight letter spacing for a compact, powerful look. Display sizes should use "ExtraBold" to command attention.
- **Body:** Inter is used for all long-form content to ensure maximum readability against dark backgrounds. 
- **Technical Labels:** JetBrains Mono is introduced for specs, sensor data, and timestamps to reinforce the "tech-focused" narrative.

For mobile, scale down display sizes significantly but maintain the heavy font weights to preserve the premium feel.

## Layout & Spacing
The layout follows a **12-column fluid grid** for desktop and a **4-column grid** for mobile. 

A "Breathable Content" philosophy is applied: 
1. **Vertical Rhythm:** Sections are separated by large gaps (120px+) to allow the eye to rest and focus on one feature at a time.
2. **Asymmetric Balance:** Product images should often bleed off-screen or overlap section boundaries to create a dynamic, modern feel.
3. **Safe Zones:** High-conversion elements like the sticky CTA bar must maintain a 100% width container but respect internal 24px margins.

## Elevation & Depth
This design system utilizes **Multi-Layered Glassmorphism** to establish hierarchy.

- **Level 0 (Base):** Deep Obsidian (#121212).
- **Level 1 (Cards):** Translucent Slate (#1E293B at 40% opacity) with a 20px backdrop blur and a 1px white border at 10% opacity.
- **Level 2 (Popovers/Modals):** Lighter Translucent Slate with 40px backdrop blur and a subtle outer glow using the primary accent color at 5% opacity.

Shadows are not black; they are "Ambient Glows"—extra-diffused shadows that inherit a faint blue tint from the accent color to simulate the light of a watch screen reflecting on a surface.

## Shapes
The shape language is "Squircle-based," mirroring the physical industrial design of a modern smartwatch. 

Avoid sharp corners to maintain a "friendly-tech" approachable feel. Interactive elements like buttons should utilize the `rounded-lg` (16px) or `rounded-xl` (24px) tokens to create a soft, tactile appearance that invites touch. Input fields and spec tables should use the standard 8px (Level 2) roundedness for structural stability.

## Components

- **Buttons:**
  - **Primary CTA:** Solid Electric Cyan with black text. On hover, apply a subtle cyan outer glow.
  - **Sticky CTA:** A slim, full-width glass bar at the bottom of the viewport on mobile, featuring the product name on the left and a "Buy Now" primary button on the right.
- **Feature Cards:** Use the Glassmorphism style defined in Elevation. Icons must be 24px thin-line strokes in Electric Cyan.
- **Spec Tables:** Use alternating row fills with 5% white opacity. Text should be aligned in JetBrains Mono for a technical, data-driven look.
- **Chips:** Small, pill-shaped outlines used for "New" or "In Stock" badges. Use `label-caps` typography.
- **Input Fields:** Dark background with a 1px Slate border. On focus, the border transitions to Electric Cyan with a soft inner glow.
- **Checkboxes:** Custom squares with 4px rounded corners. When checked, they fill with the Primary color and a white checkmark.