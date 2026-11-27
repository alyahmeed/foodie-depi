# DESIGN.md — Foodie Platform Design System (RTL)

## 1. Product Identity & Direction
- **Product Name:** Foodie (منصة ذكية لطلب الطعام للمطاعم وسلاسل المطاعم)
- **Supported Modes:**
  1. **Marketplace Mode:** Multi-restaurant food ordering marketplace.
  2. **White-Label Chain Mode:** Single brand chain storefront with multi-branch selection and live theme switching.
- **Language & Reading Direction:** Arabic-first (`lang="ar"`, `dir="rtl"`). Right-aligned navigation, RTL card grids, RTL timelines (right-to-left progression), and consistent English technical/brand tokens (`Foodie`).
- **Visual Personality:** Warm, appetizing, clean, spacious, modern food-tech SaaS. High visual hierarchy, generous whitespace, photography-led food cards, and zero clutter.

## 2. Color Tokens (Default Warm Marketplace Theme)
- `--color-primary`: `#F97316` (Vibrant Appetizing Orange)
- `--color-primary-hover`: `#EA580C` (Deep Orange)
- `--color-primary-soft`: `#FFF1E7` / `#FFF7ED` (Warm Peach Tint)
- `--color-bg-canvas`: `#FFFAF6` (Warm Cream Background)
- `--color-bg-surface`: `#FFFFFF` (Elevated White Cards)
- `--color-bg-dark`: `#1C1917` (Charcoal Dark Surface for sidebars / dark sections)
- `--color-text-main`: `#1C1917` (Rich Espresso Charcoal)
- `--color-text-muted`: `#57534E` / `#78716C` (Warm Stone Gray)
- `--color-border`: `#EBE1D7` / `#F2E7DC` (Soft Warm Hairline)
- `--color-success`: `#16A34A` / soft `#DCFCE7` (Confirmed, Delivered, Open Now)
- `--color-admin-accent`: `#4F46E5` / soft `#EEF2FF` (Super Admin & Branch Management)
- `--color-warning`: `#D97706` / soft `#FEF3C7` (Preparing / Pending)
- `--color-danger`: `#DC2626` / soft `#FEE2E2` (Rejected / Suspended / Delete)

### White-Label Theme Presets (CSS Variables)
1. **Default Warm (`Foodie Market`):** Primary `#F97316`, Background `#FFFAF6`, Surface `#FFFFFF`, Text `#1C1917`.
2. **Flat-Green (`Healthy Chain`):** Primary `#16A34A`, Background `#FFFFFF`, Surface `#F8FAFC`, Borders `1px solid #E2E8F0`, minimal shadows, bottom mobile nav.
3. **Dark Gold (`Luxury Grill Chain`):** Primary `#EAB308`, Background `#121212`, Surface `#1E1E1E`, Text `#FAFAFA`, Border `#333333`.

## 3. Typography
- **Font Family:** `Cairo` (Google Fonts), fallback `system-ui, sans-serif`.
- **Scale & Weights:**
  - Hero / Page Title: `32px–40px`, Weight `800–900` (ExtraBold/Black), tight line-height `1.2`.
  - Section Title: `22px–24px`, Weight `800`.
  - Card Title: `16px–18px`, Weight `700`.
  - Body / Labels: `14px`, Weight `500–600`, line-height `1.6`.
  - Micro / Pills / Badges: `11px–12px`, Weight `700`.

## 4. Layout, Spacing & Elevation
- **Container:** Max width `1200px–1280px`, horizontal padding `20px–24px`.
- **Grid:** 12-column responsive layout (3 columns desktop, 2 columns tablet, 1 column mobile).
- **Border Radius:**
  - Hero Banners: `24px–28px`
  - Feature / Restaurant / Dashboard Cards: `20px`
  - Buttons / Form Inputs / Search Bar: `12px–14px`
  - Category Chips / Filter Pills / Status Badges: `9999px` (full pill)
- **Shadows:** Soft warm elevation `0 12px 32px rgba(28, 25, 23, 0.08)` on light cards.
- **Imagery & Icons:**
  - Crisp `Lucide` line icons (`1.75px` stroke).
  - Clean food photography with `object-fit: cover` and `20px` or `14px` rounded corners.
  - Complete UI states required: `Loading` skeletons, `Empty` states, `Toast` notifications, and inline form `Validation`.
