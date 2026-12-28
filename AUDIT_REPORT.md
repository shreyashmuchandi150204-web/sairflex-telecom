# SairFlex Telecom — Repository Audit Report

**Audit Date:** December 28, 2026  
**Repository:** `d:\Projects\Neotel-website\sairflex-telecom`  
**Stack:** Next.js 16.5.3 (App Router, Turbopack, Cache Components, Partial Prefetching), React 19.3.1, TypeScript 5, Tailwind CSS 4.3.3 (`@tailwindcss/turbopack`), Lucide React 1.96.0, ESLint 10

---

## 1. Existing Routes & Functionality

All 19 App Router routes compile and prerender as static content in `next build`:

| Route | Type | Current State |
|---|---|---|
| `/` | Public | Renders Hero, Services, PlansSection; `min-h-[200vh]` bloat; mixed currency (`₦` vs `MUR`) |
| `/mobile` | Public | Static prepaid/postpaid/data bundle cards; broken `/contact` link; unused `Smartphone` import |
| `/broadband` | Public | Static fiber plans; speed parser bug turns `"Up to 1 Gbps"` into `"1 Mbps"`; unused `Router` import |
| `/business` | Public | Static services & SME tiers; 5 broken `/business/*` sub-routes + `/contact`; unescaped JSX quotes |
| `/coverage` | Public | Static placeholder map; hallucinated region data (`"Moscow"` listed under Mauritius); non-functional form |
| `/about-us` | Public | Mission, vision, timeline, values; `min-h-[200vh]` bloat |
| `/contact-us` | Public | Contact cards & static HTML form with no validation or handler; unescaped JSX quotes |
| `/support` | Public | Quick help links + static FAQ links to 4 missing `/support/*` routes; broken `/contact` link |
| `/topup` | Public | Static buttons, non-functional custom amount input, misleading "0% fees / instant credit" claims |
| `/login` | Public | Static form with no handler, missing `key` prop, broken `/forgot-password` link, dead OAuth buttons |
| `/register` | Public | Static form with no handler, missing `key` prop, non-functional checkboxes |
| `/privacy` | Public | Missing shared Header/Footer; `DateDisplay` triggers ESLint `react-hooks/set-state-in-effect` error |
| `/terms` | Public | Missing shared Header/Footer; `DateDisplay` triggers ESLint `react-hooks/set-state-in-effect` error |
| `/portal` | Portal | Uses public layout instead of dashboard sidebar; hardcoded balances; broken `/invoice/[month]` links |
| `/portal/dashboard` | Portal | Duplicates `/portal` hero/content; unused imports |
| `/portal/account` | Portal | Static editable form with no handler; broken `/change-pin` link; unused `accountInfo` variable |
| `/portal/billing` | Portal | Hardcoded invoice; broken `/invoice` link; typo `max-w-2xz`; non-functional pay button |
| `/portal/settings` | Portal | Broken anchor sidebar links (all point to `/portal/settings`); non-functional toggles; broken `/change-pin` |
| `/_not-found` | System | `min-h-[200vh]` bloat; unescaped quotes; dark/light color contrast defects |

---

## 2. Broken Links Inventory

| Source File | Broken Href | Issue |
|---|---|---|
| `src/components/Header.tsx` | `/contact` | Target route does not exist (actual route is `/contact-us`) |
| `src/app/mobile/page.tsx` | `/contact` | Should link to `/contact-us` |
| `src/app/business/page.tsx` | `/contact` | Should link to `/contact-us` |
| `src/app/business/page.tsx` | `/business/leased-lines`, `/business/cloud`, `/business/datacenter`, `/business/security`, `/business/collaboration` | Routes do not exist |
| `src/app/support/page.tsx` | `/contact` | Should link to `/contact-us` |
| `src/app/support/page.tsx` | `/support/mobile`, `/support/broadband`, `/support/billing`, `/support/account` | Routes do not exist |
| `src/app/login/page.tsx` | `/forgot-password` | Route does not exist |
| `src/app/portal/page.tsx` | `/invoice/${bill.month}` | Route does not exist |
| `src/app/portal/billing/page.tsx` | `/invoice` | Route does not exist |
| `src/app/portal/account/page.tsx` | `/change-pin` | Route does not exist |
| `src/app/portal/settings/page.tsx` | `/change-pin` | Route does not exist |

---

## 3. Non-Functional Interactive Controls

- **Header mobile menu button**: `Header.tsx` is a Server Component with no state, toggle handler, or drawer markup (`X` icon imported but unused).
- **Contact form** (`/contact-us`): No client state, validation, or submission handler.
- **Coverage checker** (`/coverage`): Form submit reloads page; "View Full Map" button has no handler.
- **Top-up page** (`/topup`): Amount selector pills and custom input do not update state or calculate totals.
- **Login & Register** (`/login`, `/register`): Forms have no validation/handler; Google/Facebook buttons have no handler.
- **Portal forms & actions**: Account profile save, payment method management, bill payment button, invoice download buttons, and settings toggles/sidebar navigation are non-functional static markup.

---

## 4. Critical Visual, CSS & Accessibility Defects

1. **Tailwind CSS v4 configuration mismatch**: `src/app/globals.css` uses Tailwind v3 directives (`@tailwind base; @tailwind components; @tailwind utilities;`) instead of `@import "tailwindcss";` and `@theme inline { ... }`. As a result, custom brand classes (`bg-navy`, `bg-navy-light`, `text-teal`, `bg-off-white`, `border-slate-mist`, `bg-coral`) are **not generated**.
2. **Severe color contrast bugs**: Many cards apply `bg-navy-light` (`#1e293b`) with dark `text-navy` (`#0f172a`) text, and dark hero sections apply `text-navy-light` on `bg-navy` (`#0f172a`). Once Tailwind tokens resolve, text becomes effectively unreadable unless corrected.
3. **Excessive vertical whitespace**: Almost every page wrapper specifies `min-h-[200vh]`, forcing artificial blank space below footers.
4. **Missing accessible labels & semantic landmarks**: Portal forms omit `htmlFor`/`id` bindings; custom toggle switches use unassociated `div` elements; skip-to-content link and `aria-current` navigation indicators are missing.
5. **Typography loading**: `globals.css` uses a render-blocking CSS `@import url(...)` for Roboto instead of `next/font/google`.
6. **Reduced motion**: No `@media (prefers-reduced-motion: reduce)` safeguard exists.

---

## 5. Content & Data Integrity Issues

- **Mixed currencies**: Homepage, `/mobile`, `/broadband`, and `/business` show Nigerian Naira (`₦`), while `/topup` and `/portal/*` show Mauritian Rupees (`MUR`) alongside Mauritius contact details (`Port Louis`, `+230`).
- **Incorrect geography**: `/coverage` lists `"Moscow"` as a region of Mauritius along with fictional/mismatched area names.
- **Speed parsing bug**: `/broadband` executes `plan.speed.split(' ')[2] Mbps`, rendering `"Up to 1 Gbps"` as `"1 Mbps"`.
- **Unsupported marketing claims & fake testimonials**: `"50k+ Satisfied Customers"`, `"99.9% Uptime Reliability"`, `"Tech Solutions Ltd"`, and `"Global Trade Corp"` are unverified placeholders presented as real claims.
- **Fake/unlabeled account balances**: Portal pages present static balances, invoice totals, and payment methods without labeling them as demonstration data.

---

## 6. Performance, SEO & Hygiene Issues

- **Missing SEO files**: No `src/app/sitemap.ts`, `src/app/robots.ts`, `metadataBase`, canonical URLs, or Open Graph metadata.
- **Default starter assets**: `public/` contains unused `create-next-app` SVGs (`next.svg`, `vercel.svg`, `file.svg`, `globe.svg`, `window.svg`).
- **Nested stray directory**: `sairflex-telecom/D:Projects/...` (with Unicode colon ``) exists in the repo root and triggers a `git status` `Filename too long` warning. Recommended to remove manually outside source control if no longer needed.
- **Missing `.env.example` & generic `README.md`**: Documentation still reflects default `create-next-app` boilerplate.

---

## 7. Baseline Tooling Results

- **`npm run lint`**: Failed — **27 problems (15 errors, 12 warnings)**
  - `react/no-unescaped-entities`: `business`, `contact-us`, `login`, `not-found`, `support`
  - `react/jsx-key`: `login`, `register`
  - `react-hooks/set-state-in-effect`: `privacy/components/DateDisplay.tsx`, `terms/components/DateDisplay.tsx`
  - `@typescript-eslint/no-unused-vars`: `broadband`, `mobile`, `portal/account`, `portal/dashboard`, `portal`, `portal/settings`, `register`, `Header`
- **`npx tsc --noEmit`**: Passed (0 errors)
- **`npm run build`**: Passed (21 static routes compiled in 2.7s via Turbopack)

---

## 8. Deployment Blockers

1. **ESLint errors (15)** must be resolved so CI/Vercel lint checks pass.
2. **Tailwind v4 `@import "tailwindcss"` + `@theme` migration** required so brand styles actually render in production.
3. **Broken internal routes (11+)** and dead interactive controls must be fixed before public release.
4. **Backend integrations** (authentication, billing/payments, contact submission, live coverage lookup, top-up gateway) are not yet connected and must be isolated behind typed service interfaces with clear demo-mode labeling.
