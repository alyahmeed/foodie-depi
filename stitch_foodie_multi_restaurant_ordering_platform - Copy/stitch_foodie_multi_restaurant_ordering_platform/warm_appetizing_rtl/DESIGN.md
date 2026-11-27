---
name: Warm Appetizing RTL
colors:
  surface: '#fff8f5'
  surface-dim: '#e0d8d5'
  surface-bright: '#fff8f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#faf2ee'
  surface-container: '#f4ece8'
  surface-container-high: '#eee7e3'
  surface-container-highest: '#e9e1dd'
  on-surface: '#1e1b19'
  on-surface-variant: '#584237'
  inverse-surface: '#33302d'
  inverse-on-surface: '#f7efeb'
  outline: '#8c7164'
  outline-variant: '#e0c0b1'
  surface-tint: '#9d4300'
  primary: '#9d4300'
  on-primary: '#ffffff'
  primary-container: '#f97316'
  on-primary-container: '#582200'
  inverse-primary: '#ffb690'
  secondary: '#006e2d'
  on-secondary: '#ffffff'
  secondary-container: '#7cf994'
  on-secondary-container: '#007230'
  tertiary: '#006398'
  on-tertiary: '#ffffff'
  tertiary-container: '#00a2f4'
  on-tertiary-container: '#003554'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbca'
  primary-fixed-dim: '#ffb690'
  on-primary-fixed: '#341100'
  on-primary-fixed-variant: '#783200'
  secondary-fixed: '#7ffc97'
  secondary-fixed-dim: '#62df7d'
  on-secondary-fixed: '#002109'
  on-secondary-fixed-variant: '#005320'
  tertiary-fixed: '#cde5ff'
  tertiary-fixed-dim: '#93ccff'
  on-tertiary-fixed: '#001d32'
  on-tertiary-fixed-variant: '#004b74'
  background: '#fff8f5'
  on-background: '#1e1b19'
  surface-variant: '#e9e1dd'
  canvas-cream: '#FFFAF6'
  surface-white: '#FFFFFF'
  muted-grey: '#78716C'
  positive-green: '#16A34A'
typography:
  display-lg:
    fontFamily: Cairo
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 48px
  display-lg-mobile:
    fontFamily: Cairo
    fontSize: 28px
    fontWeight: '800'
    lineHeight: 38px
  headline-lg:
    fontFamily: Cairo
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 44px
  headline-lg-mobile:
    fontFamily: Cairo
    fontSize: 24px
    fontWeight: '800'
    lineHeight: 34px
  headline-md:
    fontFamily: Cairo
    fontSize: 24px
    fontWeight: '800'
    lineHeight: 34px
  headline-sm:
    fontFamily: Cairo
    fontSize: 20px
    fontWeight: '800'
    lineHeight: 28px
  title-lg:
    fontFamily: Cairo
    fontSize: 18px
    fontWeight: '700'
    lineHeight: 26px
  title-md:
    fontFamily: Cairo
    fontSize: 16px
    fontWeight: '700'
    lineHeight: 24px
  body-lg:
    fontFamily: Cairo
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 26px
  body-md:
    fontFamily: Cairo
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 22px
  label-lg:
    fontFamily: Cairo
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
  label-md:
    fontFamily: Cairo
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 18px
  label-sm:
    fontFamily: Cairo
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.25rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

This design system powers an Arabic-first, right-to-left (RTL) multi-restaurant and restaurant chain food ordering platform. The brand personality is warm, appetizing, energetic, and effortlessly reliable—designed to stimulate appetite while making browsing menus, customizing meals, and tracking deliveries feel fast and frictionless.

The target audience spans everyday diners, families, and busy professionals ordering across mobile and desktop. The UI evokes immediate warmth and culinary freshness, pairing high-resolution food photography with an airy, uncluttered layout.

The visual style blends **Minimalism** with **Corporate / Modern** clarity:
- **Generous whitespace** on a soft cream canvas (`#FFFAF6`) lets vibrant food photography and restaurant branding take center stage.
- **Crisp, rounded white cards** (`20px` radius) with soft ambient shadows create a tactile, approachable hierarchy without visual clutter.
- **Iconography** uses crisp, uniform-stroke Lucide-style icons (2px stroke, rounded caps and joins) that mirror naturally in RTL layouts where directional (such as arrows and chevrons).

## Colors

The palette is built around a warm, appetizing light mode that enhances food photography and maintains high legibility for Arabic script.

- **Primary (`#F97316`)**: A vibrant, appetizing orange used for primary CTAs ("اطلب الآن" / Order Now), active category indicators, cart badges, and key interactive highlights.
- **Secondary / Positive (`#16A34A`)**: A fresh, trustworthy green reserved for positive status indicators, live delivery tracking, "open now" badges, and successful order confirmations.
- **Neutral (`#1C1917`)**: A deep, warm dark ink used for primary headings, body text, and high-contrast icons, avoiding the harshness of pure black.
- **Canvas & Surfaces**: The primary page background uses **Soft Cream (`#FFFAF6`)** to create a warm, inviting backdrop, while **Pure White (`#FFFFFF`)** is reserved for elevated cards, modals, and input fields to establish clear figure-ground separation.
- **Muted Grey (`#78716C`)**: Used for secondary metadata such as delivery times, distance, restaurant categories, and placeholder text.

## Typography

**Cairo** is the sole typeface across the design system, chosen for its geometric clarity, balanced proportions, and crisp legibility in Arabic RTL interfaces.

- **Headings (`800` ExtraBold)**: Used for hero banners, restaurant names, section headers, and category titles to create strong visual anchors.
- **Body (`500` Medium)**: Used for menu item descriptions, delivery addresses, and general UI copy, ensuring comfortable reading at 14px–16px.
- **RTL & Numeric Alignment**: All text is right-aligned by default (`dir="rtl"`). Prices, delivery times, and ratings use tabular numerals (`font-variant-numeric: tabular-nums`) so lists and cart summaries align cleanly.

## Layout & Spacing

The design system uses a **12-column fluid grid** on desktop and tablet, collapsing to a **4-column fluid grid** on mobile, with generous breathing room between restaurant cards and menu sections.

- **Mobile (< 640px)**: 4 columns, `1rem` (`16px`) outer margins, `0.75rem` (`12px`) gutters. Restaurant cards stack in a single column; category chips scroll horizontally.
- **Tablet (640px – 1024px)**: 8 columns, `1.5rem` (`24px`) outer margins, `1rem` (`16px`) gutters. Restaurant grids display 2 columns.
- **Desktop (> 1024px)**: 12 columns centered within a `1280px` max-width container, `1.5rem` (`24px`) outer margins, `1.25rem` (`20px`) gutters. Restaurant grids display 3 to 4 columns, with a sticky cart summary sidebar on checkout and menu pages.

All layout spacing follows a strict `4px` (`0.25rem`) base unit, ensuring consistent padding inside cards (`space-md` to `space-lg`) and generous vertical rhythm between sections (`space-xl`).

## Elevation & Depth

Visual hierarchy is achieved through **tonal surface contrast** (Pure White `#FFFFFF` cards resting on Soft Cream `#FFFAF6`) paired with **soft ambient shadows**.

- **Resting Cards**: Use a subtle, warm-tinted ambient shadow (`0 4px 20px -2px rgba(28, 25, 23, 0.06)`) to lift restaurant and menu cards gently off the cream background.
- **Hover / Active Cards**: On pointer hover, cards elevate slightly with a deeper shadow (`0 10px 28px -4px rgba(28, 25, 23, 0.1)`) and a subtle upward translation (`-2px`).
- **Sticky Headers & Floating Cart**: Use a crisp bottom/top border (`1px solid rgba(28, 25, 23, 0.06)`) combined with a soft shadow (`0 8px 24px rgba(28, 25, 23, 0.08)`) to separate floating navigation from scrolling food photography.

## Shapes

The shape language is **friendly, modern, and tactile**, centered around generous roundedness:

- **Cards & Containers**: Restaurant cards, menu item cards, and modals use a **20px (`1.25rem`)** border radius, softening the grid and framing food photography cleanly.
- **Buttons & Inputs**: Primary buttons and search/address inputs use a **12px (`0.75rem`)** to **16px (`1rem`)** radius, while filter chips and status badges use full pill rounding (`9999px`).
- **Food Thumbnails**: Inside cards, food images either bleed to the top `20px` corners or sit inset with a `12px` radius.

## Components

- **Buttons**:
  - *Primary*: Solid `#F97316` background, `#FFFFFF` Cairo Bold text, `12px`–`16px` radius, `48px` minimum height for comfortable mobile tapping. Hover darkens slightly to `#EA580C`.
  - *Secondary*: `#FFFFFF` background with a `1px` border (`rgba(28, 25, 23, 0.12)`) and `#1C1917` text.
  - *Ghost / Icon*: Transparent background with `#1C1917` or `#78716C` Lucide-style icons, transitioning to a soft `#F97316` 10% tint on hover.
- **Restaurant & Menu Cards**: Pure White (`#FFFFFF`) surface, `20px` border radius, soft ambient shadow, and `16px` (`space-md`) internal padding. Top-aligned 16:9 or 4:3 appetizing food photography, followed by ExtraBold title, Muted Grey (`#78716C`) cuisine/delivery metadata, and a Positive Green (`#16A34A`) rating or "free delivery" badge.
- **Chips (Categories & Filters)**: Pill-shaped (`9999px`), `8px 16px` padding. Inactive chips use `#FFFFFF` with `#1C1917` text; active chips use `#F97316` with `#FFFFFF` text.
- **Input Fields**: `#FFFFFF` background, `12px`–`16px` radius, `1px` subtle border (`rgba(28, 25, 23, 0.12)`), and `#78716C` leading Lucide icons (e.g., search, map-pin). Focus state applies a `2px` `#F97316` ring.
- **Checkboxes & Radio Buttons**: Used for meal customization (sizes, add-ons). `20px` touch target with `#F97316` active fill and crisp white checkmarks.
- **Lists & Cart Summary**: Clean vertical stacks separated by `1px` dividers (`rgba(28, 25, 23, 0.06)`), featuring item thumbnails, quantity steppers (`+` / `-` in `#F97316`), and right-aligned Arabic labels paired with left-aligned tabular prices.