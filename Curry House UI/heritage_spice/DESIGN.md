---
name: Heritage & Spice
colors:
  surface: '#141313'
  surface-dim: '#141313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2b2a2a'
  surface-container-highest: '#353434'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c4c7c7'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c8c6c5'
  primary: '#c8c6c5'
  on-primary: '#313030'
  primary-container: '#161616'
  on-primary-container: '#817f7f'
  inverse-primary: '#5f5e5e'
  secondary: '#c8c6c2'
  on-secondary: '#31302d'
  secondary-container: '#474743'
  on-secondary-container: '#b7b5b0'
  tertiary: '#ffb3b1'
  on-tertiary: '#630c16'
  tertiary-container: '#360005'
  on-tertiary-container: '#cd5c5e'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474746'
  secondary-fixed: '#e5e2dd'
  secondary-fixed-dim: '#c8c6c2'
  on-secondary-fixed: '#1c1c19'
  on-secondary-fixed-variant: '#474743'
  tertiary-fixed: '#ffdad8'
  tertiary-fixed-dim: '#ffb3b1'
  on-tertiary-fixed: '#410007'
  on-tertiary-fixed-variant: '#83242a'
  background: '#141313'
  on-background: '#e5e2e1'
  surface-variant: '#353434'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 84px
    fontWeight: '700'
    lineHeight: 96px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.01em
  headline-xl:
    fontFamily: Playfair Display
    fontSize: 56px
    fontWeight: '600'
    lineHeight: 68px
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '500'
    lineHeight: 48px
  subheading-lg:
    fontFamily: EB Garamond
    fontSize: 24px
    fontWeight: '400'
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
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.15em
  button-text:
    fontFamily: Poppins
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  section-gap-lg: 120px
  section-gap-md: 80px
  container-padding: 40px
  gutter: 24px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style

The design system is centered on a cinematic, ultra-premium editorial experience that mirrors the atmosphere of a Michelin-starred South Indian dining room. The brand personality is sophisticated, cultural, and deeply evocative, targeting a discerning audience that values heritage and culinary artistry.

The design style is a hybrid of **Minimalism** and **Glassmorphism**, emphasizing high-quality photography and expansive whitespace to create a sense of breathability and luxury. The emotional response should be one of calm anticipation, where the interface acts as a quiet, elegant frame for vibrant, high-contrast imagery of spices, textures, and architectural details. Key attributes include:
- **Cinematic Pacing:** Using large-scale imagery and intentional gaps to slow down the user's journey.
- **Editorial Precision:** Strict adherence to a sophisticated typographic hierarchy inspired by high-end fashion and lifestyle publications.
- **Modern Heritage:** Balancing traditional South Indian motifs with sharp, modern UI conventions.

## Colors

The palette is rooted in the rich, deep tones of South Indian evenings and traditional spices. 

- **Deep Charcoal (#161616):** The foundational canvas, providing a dramatic backdrop that makes food photography and gold accents glow.
- **Warm Ivory (#F7F4EF):** Used sparingly for high-contrast sections or cards to introduce warmth and remind the user of fine linen and bone china.
- **Dark Burgundy (#7A1E24):** A subtle reference to the rich dyes and dried chilies of the region, used for deep accents and hover states.
- **Burnt Gold (#CFA35B):** The signature highlight color. It represents luxury and warmth, reserved for primary calls to action, decorative borders, and subtle iconography.
- **Text Hierarchy:** Pure white is avoided to reduce eye strain; instead, Soft White (#FAFAFA) and Muted Silver (#B8B8B8) maintain the sophisticated, low-glare aesthetic.

## Typography

The typography system follows a traditional editorial logic. 

**Playfair Display** serves as the "voice" of the restaurant—authoritative and elegant. Use it for major section headings and dish names. **EB Garamond** (as a sophisticated substitute for Cormorant) adds a layer of literary charm, ideal for menu descriptions and storytelling quotes, particularly in italics. 

**Inter** provides a necessary utilitarian counterpoint for body copy, ensuring the luxury aesthetic remains functional and easy to read. **Poppins** is reserved exclusively for buttons and navigational elements to provide a modern, geometric clarity that prompts user action. 

Large-scale display types (84px+) should be used with significant tracking adjustments (-0.02em) to maintain a tight, high-fashion look.

## Layout & Spacing

This design system utilizes a **12-column fixed-grid** for desktop (max-width 1440px) to maintain the precision of a printed menu. The layout philosophy is "luxury through vacancy"—whitespace is used as a deliberate design element rather than a void.

- **Breakpoints:** Desktop (1440px), Tablet (768px), Mobile (375px).
- **Vertical Rhythm:** Section gaps are aggressive (80px to 120px) to ensure no two major pieces of content compete for attention.
- **Asymmetry:** Occasional use of offset images (spanning columns 2-7 while text spans 8-11) creates an editorial, non-linear flow.
- **Mobile Reflow:** On mobile, section gaps shrink to 64px, and 12 columns collapse to a single column with 20px side margins.

## Elevation & Depth

Depth is conveyed through lighting and material rather than traditional drop shadows.

- **The Navigation Bar:** Uses a high-fidelity **Glassmorphism** effect with a background blur (20px) and a subtle 1px border in Burnt Gold at 20% opacity.
- **Floating Elements:** Cards and featured images use extremely soft, multi-layered shadows. Avoid harsh black shadows; use the Deep Charcoal color at 40% opacity with a large 40px blur radius to create a "lifting" effect.
- **Tonal Layering:** Interactive surfaces use subtle shifts in value. A card might be slightly lighter (#1C1C1C) than the background (#161616) to denote hover states.
- **Gilded Borders:** Use 1px Burnt Gold outlines for secondary buttons and dividers to add a jewelry-like finish to the UI.

## Shapes

The shape language is contemporary and soft, avoiding the industrial feel of sharp corners or the casual feel of pills. 

A consistent radius of **20px to 28px** is applied to primary images and container cards. This "squircle-adjacent" look feels organic and high-end, reminiscent of modern luxury furniture or architectural curves. 

Secondary elements like input fields and smaller buttons follow a slightly tighter 12px radius, while decorative icons may use circular containers to contrast against the broad, soft corners of the main layout.

## Components

- **Primary Buttons:** Solid Burnt Gold (#CFA35B) backgrounds with Soft White text. Use Poppins SemiBold in all-caps with 0.05em tracking. Hover state involves a subtle scale-up (1.02x) and an inner glow.
- **Secondary Buttons:** Ghost style with a 1px Burnt Gold border. The label is in Burnt Gold.
- **Menu Cards:** Use a subtle background of #1C1C1C. The dish title is Playfair Display, the price is Burnt Gold, and the description is Inter in Muted Text.
- **Input Fields:** Bottom-border only (1px Muted Text) to mimic high-end stationery. Focused state changes the border to Burnt Gold.
- **Reservation Modal:** A centered overlay with a heavy background blur (backdrop-filter: blur(15px)) and a Warm Ivory (#F7F4EF) container for high-contrast readability during the booking process.
- **Storytelling Chips:** Small, rounded-pill tags used for dietary labels (e.g., "Vegan", "Signature"). These use a Dark Burgundy background with gold text at a very small scale.