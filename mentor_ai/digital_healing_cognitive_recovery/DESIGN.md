---
name: Digital Healing & Cognitive Recovery
colors:
  surface: '#f9f9f8'
  surface-dim: '#d9dad9'
  surface-bright: '#f9f9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f3'
  surface-container: '#edeeed'
  surface-container-high: '#e7e8e7'
  surface-container-highest: '#e1e3e2'
  on-surface: '#191c1c'
  on-surface-variant: '#3f4848'
  inverse-surface: '#2e3131'
  inverse-on-surface: '#f0f1f0'
  outline: '#707978'
  outline-variant: '#bfc8c8'
  surface-tint: '#2a6767'
  primary: '#0c5252'
  on-primary: '#ffffff'
  primary-container: '#2d6a6a'
  on-primary-container: '#abe8e7'
  inverse-primary: '#95d1d1'
  secondary: '#4b6626'
  on-secondary: '#ffffff'
  secondary-container: '#cdee9d'
  on-secondary-container: '#516d2b'
  tertiary: '#674100'
  on-tertiary: '#ffffff'
  tertiary-container: '#865704'
  on-tertiary-container: '#ffd6a4'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#b1eeed'
  primary-fixed-dim: '#95d1d1'
  on-primary-fixed: '#002020'
  on-primary-fixed-variant: '#074f4f'
  secondary-fixed: '#cdee9d'
  secondary-fixed-dim: '#b1d184'
  on-secondary-fixed: '#112000'
  on-secondary-fixed-variant: '#354e0f'
  tertiary-fixed: '#ffddb5'
  tertiary-fixed-dim: '#fabb65'
  on-tertiary-fixed: '#2a1800'
  on-tertiary-fixed-variant: '#643f00'
  background: '#f9f9f8'
  on-background: '#191c1c'
  surface-variant: '#e1e3e2'
typography:
  display-lg:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.01em
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 28px
    fontWeight: '600'
    lineHeight: '1.3'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
  section-gap: 64px
---

## Brand & Style
The design system is centered on a "Calm & Focused" aesthetic, specifically tailored for users undergoing cognitive recovery. The brand personality is empathetic, steady, and restorative. It aims to evoke a sense of safety and clarity, reducing sensory overwhelm through a refined Minimalist approach combined with subtle Tactile elements. 

The visual strategy prioritizes low cognitive load by utilizing expansive whitespace and a logical information hierarchy. Every interaction is designed to feel deliberate and supportive rather than demanding. The style avoids aggressive prompts, instead using soft transitions and organic shapes to guide the user through their healing journey.

## Colors
This design system utilizes a palette rooted in biophilic design to promote wellness and concentration. 

- **Primary (Deep Teal):** Used for focus areas, primary navigation, and interactive states. It provides a grounded, professional anchor for the UI.
- **Secondary (Soft Green):** Representing healing and growth, this color is used for success states, progress indicators, and restorative content blocks.
- **Tertiary (Soft Amber):** Reserved for subtle gamification elements such as achievement badges and milestone markers. It provides a warm contrast without creating visual anxiety.
- **Neutral (Off-White/Sage Gray):** The foundation of the UI. Backgrounds use a slightly tinted off-white to reduce the harshness of pure white light, easing eye strain during recovery.

## Typography
The design system employs **Manrope** for its exceptional legibility and balanced, modern proportions. The type scale is generous to ensure readability for users who may have visual processing sensitivities. 

Line heights are intentionally kept loose (1.6 for body text) to prevent "text crowding." Headings use a slightly tighter tracking and heavier weight to provide clear structural anchors on the page. All typographic choices prioritize the reduction of "visual noise," ensuring that the content remains the primary focus without unnecessary decorative flourish.

## Layout & Spacing
The layout philosophy follows a **Fixed Grid** system on desktop and a **Fluid Grid** on mobile devices. A 12-column structure is used for desktop layouts to allow for significant side margins, pushing content into a central "focus zone."

- **Desktop:** 12 columns with 24px gutters. The wide margins (40px+) create a sense of calm and prevent content from feeling cramped.
- **Mobile:** 4 columns with 16px margins.
- **Rhythm:** An 8px linear scale governs all padding and margin decisions. Generous vertical spacing (section gaps of 64px+) is encouraged to separate different cognitive tasks or information blocks, allowing the user to process one concept at a time.

## Elevation & Depth
This design system uses **Ambient Shadows** and **Tonal Layers** to establish hierarchy. Surfaces do not "float" aggressively; instead, they lift slightly from the background to indicate interactivity.

- **Background:** The base layer is the neutral off-white.
- **Surface (Cards/Containers):** Uses pure white with a very soft, diffused shadow (Blur: 20px, Opacity: 4%, Color: Deep Teal).
- **Interactive States:** Buttons and active cards use a slightly deeper shadow upon hover to provide tactile feedback.
- **Backdrop Blurs:** High-level modals or overlays use a soft 12px blur on the background to maintain context while focusing the user's attention on the immediate task.

## Shapes
The shape language is defined by "Rounded" geometry. Hard edges are avoided to ensure the UI feels approachable and safe. 

Standard components like buttons and input fields use a **0.5rem (8px)** corner radius. Larger containers, such as content cards or focus sections, utilize **1rem (16px)** or **1.5rem (24px)** for a softer, more organic appearance. Progress rings and circular achievement badges provide a visual counterpoint to the rectangular grid, softening the overall interface.

## Components
- **Buttons:** Primary buttons are solid Deep Teal with white text. Secondary buttons use a Ghost style with a Soft Green border. All buttons have 16px horizontal padding to ensure a large, accessible hit area.
- **Input Fields:** Use a subtle Off-White fill with a 1px border in a light teal-gray. Focus states transition the border to Deep Teal with a soft outer glow.
- **Cards:** White backgrounds, 16px corner radius, and ambient shadows. Padding within cards should never be less than 24px.
- **Progress Rings:** Used for daily goals. Thin strokes in Soft Green for the "completed" portion and a very faint teal-gray for the "remaining" path.
- **Achievement Badges:** Small, circular icons using the Soft Amber palette. These should appear with a "pop" animation but remain physically small to keep gamification subtle.
- **Focus Timers:** Large, clean display typography centered within generous whitespace, utilizing the Soft Green to indicate "active" session time.