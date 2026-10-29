# Finesse Touch Catering - Design System & Visual Foundation

This document specifies the design system, visual identity tokens, component APIs, accessibility standards, and engineering guidelines for **Finesse Touch Catering** (Dallas, Texas).

---

## 1. Design Philosophy

The visual identity of Finesse Touch Catering celebrates authentic Nigerian culinary craftsmanship and warm hospitality. The design language is characterized by:
- **Refined Editorial Elegance**: High visual clarity, serif editorial display typography, and intentional whitespace.
- **Warmth and Hospitality**: Grounded earth tones derived from Nigerian culinary heritage (Burnt Orange, Deep Brown, Soft Peach, Warm Cream).
- **Usability & Restraint**: Strict avoidance of generic SaaS templates, bulbous glassmorphism, heavy drop-shadows, and unnecessary complex animations.
- **Commerce-Ready Structure**: Built to house food menus, variations, and modifiers pulled from Square, while ensuring customers experience an intuitive pickup ordering flow.

---

## 2. Official Brand Colors & Semantic Tokens

### Brand Palette
| Color Name | Hex Code | Tailwind Token | Description |
| :--- | :--- | :--- | :--- |
| **Burnt Orange** | `#CC4E00` | `brand-orange` / `bg-brand-orange` | Primary brand accent, primary CTA background, focus ring |
| **Soft Peach** | `#F9C7B0` | `brand-peach` / `bg-brand-peach` | Warm background tint, secondary badge, subtle highlights |
| **Deep Brown** | `#75371F` | `brand-brown` / `text-brand-brown` | Wordmark, display headings, secondary CTA background |
| **Black** | `#000000` | `brand-black` | Pure dark accent |

### Semantic Surface & Background Tokens
- **Page Background (`var(--background)`)**: `#FDFBF7` (Warm cream / off-white)
- **Surface (`var(--surface)`)**: `#FFFFFF` (Card surfaces, modals, input backgrounds)
- **Surface Muted (`var(--surface-muted)`)**: `#F7F2EE` (Footer background, alternating rows, input disabled state)
- **Surface Dark (`var(--surface-dark)`)**: `#1C1917` (High-contrast dark surfaces)

### Semantic Text Tokens
- **Text Primary (`var(--text-primary)`)**: `#1C1917` (Deep charcoal / Stone-900 for WCAG AAA contrast against cream/white)
- **Text Secondary (`var(--text-secondary)`)**: `#57534E` (Stone-600, legible supporting text)
- **Text Muted (`var(--text-muted)`)**: `#78716C` (Stone-500, timestamps, placeholders)
- **Text Inverse (`var(--text-inverse)`)**: `#FFFFFF` (White text on Burnt Orange or Deep Brown buttons)

### Semantic Border Tokens
- **Subtle (`var(--border-subtle)`)**: `#EFE8E2` (Subtle dividers, header bottom border)
- **Default (`var(--border-default)`)**: `#E2D7CE` (Input borders, card borders)
- **Strong (`var(--border-strong)`)**: `#A8998C` (Active/focused card borders)

### Semantic State Tokens
- **Success**: Text `#166534`, Background `#F0FDF4`, Border `#BBF7D0` (Availability, success alerts)
- **Error**: Text `#991B1B`, Background `#FEF2F2`, Border `#FECACA` (Validation errors, sold out, failed charges)
- **Warning**: Text `#854D0E`, Background `#FEFCE8`, Border `#FEF08A` (Limited quantities, notices)
- **Focus Ring (`var(--ring-focus)`)**: `#CC4E00` (2px solid outline with 2px offset)

---

## 3. Typography System

### Font Stacks
1. **Display & Headings**: `Playfair Display` (Serif)
   - Fallback: `Cormorant Garamond`, `Georgia`, `Cambria`, `Times New Roman`, `serif`
   - Class: `font-serif`
2. **Body & Interface**: `Plus Jakarta Sans` (Sans-Serif)
   - Fallback: `-apple-system`, `BlinkMacSystemFont`, `"Segoe UI"`, `Roboto`, `sans-serif`
   - Class: `font-sans`

### Type Scale Hierarchy
- **Display / Hero**: `font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-brown`
- **Page Titles**: `font-serif text-3xl sm:text-4xl font-bold text-stone-900`
- **Section Headings**: `font-serif text-2xl sm:text-3xl font-semibold text-stone-900`
- **Card / Dish Titles**: `font-serif text-lg sm:text-xl font-bold text-stone-900`
- **Subheadings**: `font-sans text-base sm:text-lg font-medium text-stone-700`
- **Body Text**: `font-sans text-sm sm:text-base leading-relaxed text-stone-700`
- **Small Supporting / Helpers**: `font-sans text-xs text-stone-500`
- **Eyebrow / Overline**: `font-sans text-xs font-semibold uppercase tracking-widest text-brand-orange`
- **Button Text**: `font-sans text-sm font-semibold tracking-wide`
- **Price Display**: `font-serif font-bold tabular-nums text-brand-brown`

---

## 4. Spacing, Layout & Responsive Tokens

### Container Widths
- `Container size="narrow"`: `max-w-3xl` (Forms, policies, editorial articles)
- `Container size="default"`: `max-w-6xl` (Menu grids, catering tiers)
- `Container size="wide"`: `max-w-7xl` (Header, hero, footer)
- Gutters: `px-4 sm:px-6 lg:px-8` applied consistently

### Section Spacing
- `Section spacing="sm"`: `py-8 sm:py-12`
- `Section spacing="md"`: `py-12 sm:py-16 lg:py-20` (Default)
- `Section spacing="lg"`: `py-16 sm:py-24 lg:py-32`

### Radii & Shadows
- **Border Radii**: Refined and understated.
  - `rounded-sm`: 2px (Tags, small pills)
  - `rounded`: 4px (Buttons, inputs)
  - `rounded-md`: 6px (Product cards, alerts)
  - `rounded-lg`: 8px (Modals, surfaces)
  - `rounded-full`: Pill badges and icons
- **Shadows**: Warm ambient shadows with Deep Brown undertones:
  - `shadow-subtle`: `0 1px 3px 0 rgba(117, 55, 31, 0.05)`
  - `shadow-warm`: `0 4px 14px 0 rgba(117, 55, 31, 0.08)`
  - `shadow-warm-lg`: `0 12px 28px -4px rgba(117, 55, 31, 0.12)`

### Breakpoints
- `sm`: 640px (Large phones / small tablets)
- `md`: 768px (Tablets / header navigation transition)
- `lg`: 1024px (Laptops / multi-column grids)
- `xl`: 1280px (Desktop / wide layouts)

---

## 5. Reusable Component Conventions

All components are located in `src/components/` and exported via `src/components/index.ts`.

### Button (`src/components/ui/Button.tsx`)
```tsx
import { Button } from "@/components";

// Variants: primary | secondary | outline | ghost
<Button variant="primary" size="md">Add to Order</Button>
<Button variant="secondary" size="md">Explore Catering</Button>
<Button variant="outline" size="sm">Details</Button>
<Button variant="primary" isLoading>Processing</Button>
```

### Form Controls (`src/components/ui/`)
- `FormField`: Handles label, input slot, helper text, and error rendering with accessible IDs.
- `Input`: Text, email, tel, number with icon slots.
- `Textarea`: Multi-line input with error state.
- `Select`: Accessible dropdown with styled chevron.
- `Checkbox` & `Radio`: Native inputs with custom focus rings and labels.

```tsx
import { FormField, Input } from "@/components";

<FormField label="Full Name" htmlFor="customer-name" required error={errors.name}>
  <Input id="customer-name" placeholder="Amara Okafor" />
</FormField>
```

### Badges, Alerts & Dividers (`src/components/ui/`)
```tsx
import { Badge, Alert, Divider } from "@/components";

<Badge variant="orange">Signature Dish</Badge>
<Badge variant="success">Available for Pickup</Badge>

<Alert variant="warning" title="Pickup Notice">
  Pickup ready times are approximately 25-35 minutes.
</Alert>

<Divider label="Or explore catering" />
```

### Commerce Conventions (`src/components/commerce/`)
- `PriceLabel`: Formats cents into USD using tabular numbers.
- `QuantityControl`: Accessible `- / +` quantity changer.
- `ProductCardFrame`: Structural frame for dishes.

```tsx
import { PriceLabel, QuantityControl, ProductCardFrame, Button } from "@/components";

<ProductCardFrame
  title="Jollof Rice & Smoked Beef"
  description="Slow-simmered aromatic rice with native spices and tender beef."
  priceSlot={<PriceLabel amountInCents={1850} />}
  actionSlot={<Button size="sm">Select Options</Button>}
/>
```

### Layout Foundations (`src/components/layout/`)
- `Header`: Sticky, responsive header with brand wordmark, navigation links, and cart access trigger.
- `Footer`: Comprehensive footer with Dallas, TX location, navigation, and legal placeholders.
- `Container`: Max-width boundary with responsive gutters.
- `Section`: Vertical padding wrapper with optional header block.

---

## 6. Accessibility Standards (WCAG 2.2 AA)

- **Semantic HTML**: Buttons use `<button>`, links use Next.js `<Link>`, sections use `<section>`, headings follow `<h1>`-`<h6>` hierarchy.
- **Color Contrast**: All normal text combinations satisfy WCAG AA contrast (minimum 4.5:1). High-contrast `#1C1917` text is used on light backgrounds. White text is used on `#CC4E00` (bold, large) and `#75371F` (ratio > 7:1).
- **Visible Focus**: Clear 2px focus ring (`ring-brand-orange ring-offset-2`) is applied across all interactive elements via `:focus-visible`.
- **Keyboard Navigation**: Form inputs, buttons, select dropdowns, and mobile menu toggles are fully navigable using keyboard alone.
- **Assistive Technology Labels**: Interactive controls have descriptive `aria-label`, `aria-expanded`, `aria-busy`, and `aria-live` attributes.
- **Reduced Motion**: All CSS transitions respect `@media (prefers-reduced-motion: reduce)` by clamping transition durations to `0.01ms`.

---

## 7. Animation & Interaction Conventions

- Restrained micro-interactions only (`duration-fast`: 150ms, `duration-smooth`: 300ms).
- Subtle color shifts on hover.
- Soft shadow elevations on hover (`hover:shadow-warm`).
- No heavy third-party animation libraries or distracting scroll entrance animations.

---

## 8. Guidelines for Extending the System in Later Phases

- When integrating Square menu items (Phase 3), slot real catalog data into `ProductCardFrame` and `PriceLabel`.
- When constructing the shopping cart and checkout (Phase 4), wire `Header`'s `cartItemCount` and `onCartClick` to the cart state.
- When creating the catering inquiry form (Phase 5), use `FormField`, `Input`, `Select`, `Textarea`, and `Button`.
- Do not introduce arbitrary colors or one-off styles; always utilize the established Tailwind semantic tokens.
