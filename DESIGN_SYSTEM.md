# SairFlex Telecom — Design System

This document defines the reusable visual language and design tokens for SairFlex Telecom. All tokens are implemented in `src/app/globals.css` using Tailwind CSS v4 `@theme inline` and CSS custom properties.

---

## 1. Brand Personality

- **Calm, authoritative, modern telecommunications**
- Deep midnight navy anchors navigation, hero banners, and enterprise surfaces.
- Refined ocean teal drives primary actions, active states, and data visualizations.
- Controlled coral is reserved strictly for subtle highlights, badges, warnings, or featured emphasis — never large garish fills.
- Generous open whitespace, crisp hairline borders, soft layered shadows, and strong typographic hierarchy.

---

## 2. Colour Tokens

### Core Brand
| Token | CSS Variable | Hex | Usage |
|---|---|---|---|
| **Navy 950** | `--color-navy-deep` | `#070d1a` | Hero radial depth, footer base |
| **Navy 900** | `--color-navy` | `#0f172a` | Primary brand dark, headings, dark buttons |
| **Navy 800** | `--color-navy-light` | `#1e293b` | Dark elevated surfaces, secondary dark text |
| **Navy 700** | `--color-navy-muted` | `#334155` | Dark borders, secondary body text on light |
| **Teal 600** | `--color-teal-dark` | `#0d9488` | Hover states, high-contrast teal text on light |
| **Teal 500** | `--color-teal` | `#14b8a6` | Primary CTAs, focus rings, active indicators |
| **Teal 400** | `--color-teal-bright` | `#2dd4bf` | Teal text/icons on dark navy backgrounds |
| **Teal 50** | `--color-teal-soft` | `#f0fdfa` | Soft icon pills, active sidebar background |
| **Coral 600** | `--color-coral-dark` | `#dc4f3d` | Error/alert text on light surfaces |
| **Coral 500** | `--color-coral` | `#f97360` | Controlled highlight accents, alert badges |
| **Coral 50** | `--color-coral-soft` | `#fff1ef` | Alert/demo notice soft backgrounds |

### Neutrals & Surfaces
| Token | CSS Variable | Hex | Usage |
|---|---|---|---|
| **White** | `--color-white` | `#ffffff` | Cards, header, modals, inputs |
| **Canvas** | `--color-off-white` | `#f8fafc` | Page background, alternating section tint |
| **Surface Muted** | `--color-surface-muted` | `#f1f5f9` | Table headers, segmented control tracks, subtle wells |
| **Border** | `--color-slate-mist` | `#e2e8f0` | Hairline card borders, dividers, input borders |
| **Border Strong** | `--color-border-strong` | `#cbd5e1` | Hover borders, disabled outlines |
| **Text Secondary** | `--color-slate-text` | `#475569` | Body copy on light backgrounds (WCAG AA+ >= 7:1 on white) |
| **Text Muted** | `--color-text-muted` | `#64748b` | Captions, metadata, helper text |
| **Text On Dark** | `--color-text-on-dark` | `#cbd5e1` | Body copy on navy backgrounds (WCAG AA+ >= 10:1 on `#0f172a`) |

### Semantic Status
| Token | Hex | Usage |
|---|---|---|
| **Success** | `#059669` / bg `#ecfdf5` | Active status, paid invoice, strong signal |
| **Warning** | `#d97706` / bg `#fffbeb` | Demo notice, pending renewal, fair signal |
| **Error** | `#dc2626` / bg `#fef2f2` | Validation errors, overdue/limited signal |
| **Info** | `#0284c7` / bg `#f0f9ff` | Helpful tips, neutral notices |

---

## 3. Typography

Loaded efficiently with `next/font/google` in `src/app/layout.tsx` (zero layout shift, automatic self-hosting):

- **Display / Headings:** `Plus Jakarta Sans` (`--font-display`, weights 500–800) — crisp geometric telecom authority with tight tracking (`-0.025em` on hero/section headings).
- **Body / UI:** `Inter` (`--font-sans`, weights 400–700) — high legibility at small UI sizes and tabular numbers (`tabular-nums`) for pricing, balances, speeds, and invoices.

| Scale | Class | Size / Line-Height | Tracking |
|---|---|---|---|
| **Display Hero** | `text-4xl sm:text-5xl lg:text-6xl font-bold` | 36px → 60px / 1.08 | `-0.03em` |
| **Page Title** | `text-3xl sm:text-4xl lg:text-5xl font-bold` | 30px → 48px / 1.12 | `-0.025em` |
| **Section Title** | `text-2xl sm:text-3xl lg:text-4xl font-bold` | 24px → 36px / 1.18 | `-0.02em` |
| **Card Title** | `text-lg sm:text-xl font-semibold` | 18px → 20px / 1.3 | `-0.01em` |
| **Body Large** | `text-base sm:text-lg leading-relaxed` | 16px → 18px / 1.65 | normal |
| **Body** | `text-sm sm:text-[15px] leading-relaxed` | 14px → 15px / 1.6 | normal |
| **Label / Eyebrow** | `text-xs font-semibold uppercase tracking-[0.14em]` | 12px / 1.2 | `0.14em` |

---

## 4. Spacing & Layout

- **Max Container Width:** `1280px` (`max-w-7xl`) via `<Container />` with responsive horizontal padding (`px-4 sm:px-6 lg:px-8`).
- **Section Rhythm:** `py-16 sm:py-20 lg:py-24` for major marketing bands; `py-10 sm:py-14` for compact callouts or hero sub-banners.
- **No artificial page heights:** Never use `min-h-[200vh]`. All pages use `min-h-screen flex flex-col` with `<main className="flex-1">`.
- **Card Padding:** `p-6 sm:p-8` for feature/pricing cards; `p-5 sm:p-6` for portal KPI widgets.
- **Grid Gaps:** `gap-5 sm:gap-6 lg:gap-8` consistently across grids.

---

## 5. Border Radius

- **Buttons / Inputs:** `rounded-xl` (`12px`) for modern tactile feel; pills (`rounded-full`) for segmented toggles, badges, and status chips.
- **Cards / Panels:** `rounded-2xl` (`16px`) for standard cards and `rounded-3xl` (`24px`) for hero imagery frames and CTA banners.
- **Icon Containers:** `rounded-xl` (`12px`) or `rounded-full` for avatar/status dots.

---

## 6. Shadows & Borders

- **Hairline Border Default:** `border border-slate-mist` (`1px solid #e2e8f0`).
- **Soft Card:** `shadow-[0_1px_2px_rgba(15,23,42,0.04),0_4px_16px_-4px_rgba(15,23,42,0.06)]` (`--shadow-card`).
- **Elevated / Hover Card:** `shadow-[0_8px_30px_-8px_rgba(15,23,42,0.12)]` (`--shadow-elevated`).
- **Focus Ring:** `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2`.

---

## 7. Component Variants

### Buttons (`src/components/ui/Button.tsx`)
- `primary`: Teal fill (`bg-teal`), deep navy text (`text-navy-deep`) for crisp contrast (WCAG AA+), hover `bg-teal-bright`.
- `secondary`: Navy fill (`bg-navy`), white text, hover `bg-navy-light`.
- `outline`: Transparent with `border-slate-mist` (light) or `border-white/25` (dark via `outline-dark`).
- `ghost`: Borderless hover wash for tertiary actions and portal toolbar controls.
- `accent`: Coral fill (`bg-coral`), deep navy/white contrast for rare high-priority alerts.
- Sizes: `sm`, `md`, `lg`.

### Cards (`src/components/ui/Card.tsx`)
- `surface`: White card with hairline border and subtle lift on hover when interactive.
- `muted`: Off-white/canvas inset card for grouped specs or summary strips.
- `dark`: Navy-800 card on dark sections with translucent `border-white/10`.
- `featured`: White card with teal ring (`ring-2 ring-teal/70`) and elevated shadow for recommended plans.

---

## 8. Responsive Breakpoints

Standard Tailwind breakpoints validated at target viewports:
- `375px` / `390px`: Single-column stacks, collapsible mobile navigation drawer, full-width touch-friendly buttons (`min-h-[44px]`), horizontally scrollable tables when wide.
- `768px` (`md`): 2-column grids, expanded form rows, balanced tablet spacing.
- `1024px` (`lg`): 3-column pricing/service grids, desktop navigation bar, persistent portal sidebar (`256px`).
- `1440px` (`xl`): Optimal desktop reading width inside `1280px` container.
- `1920px` (`2xl`): Full-bleed dark/light section bands with centered `1280px` content to avoid overly stretched lines.

---

## 9. Animation Principles

- **Restrained and purposeful:** Subtle `200ms–250ms` ease-out transitions on color, border, opacity, and slight `translate-y-[-2px]` card lifts.
- **No jarring bounce, heavy parallax, or infinite pulsing clutter.**
- **Reduced Motion:** Global `@media (prefers-reduced-motion: reduce)` rule disables transitions and smooth scrolling for users sensitive to motion.
