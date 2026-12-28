# SairFlex Telecom

Modern telecommunications platform built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Lucide React**.

> **Preview Status:** This repository provides the complete public website and a clearly labeled **demonstration** Customer Portal. Live backend integrations (authentication, billing/payments, GIS coverage lookup, and email submission) are isolated behind typed service interfaces in `src/lib/services/`.

---

## Documentation

- [`AUDIT_REPORT.md`](./AUDIT_REPORT.md) — Baseline repository audit, broken links, defects, and fixes.
- [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) — Colour tokens, typography, spacing, shadows, component variants, and motion principles.

---

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server (Turbopack) |
| `npm run lint` | Run ESLint across the repository |
| `npx tsc --noEmit` | Run TypeScript type check |
| `npm run build` | Build optimized production bundle |
| `npm run start` | Serve production build locally |

---

## Routes Overview

### Public Pages
- `/` — Landing page (hero, services, interactive plan switcher, fiber & enterprise spotlights)
- `/mobile` — Prepaid, postpaid, data bundles, roaming info
- `/broadband` — Fiber broadband tiers (50 Mbps – 1 Gbps) and onboarding steps
- `/business` — Enterprise capabilities and SME starting packages
- `/coverage` — Searchable Mauritius district coverage explorer (illustrative data)
- `/topup` — Interactive prepaid airtime & data bundle summary builder (demo)
- `/support` — Searchable & filterable FAQ help center
- `/about-us` — Mission, vision, roadmap, and core values
- `/contact-us` — Validated inquiry form (demo — requires `POST /api/contact`)
- `/login` — Sign-in UI, password recovery preview, and demo portal entry
- `/register` — Account registration UI with client-side validation (demo)
- `/privacy` — Draft privacy policy
- `/terms` — Draft terms of service
- `/sitemap.xml` & `/robots.txt` — SEO routes

### Customer Portal (Demonstration Data Only)
- `/portal` — Overview & recent activity
- `/portal/dashboard` — Usage meters, daily data chart, subscribed services
- `/portal/account` — Editable profile preview & placeholder payment channels
- `/portal/billing` — Statement breakdown, invoice modal, client-side TXT download
- `/portal/settings` — Notification toggles, PIN validation preview, region preferences

---

## Environment Variables

Copy `.env.example` to `.env.local` for local overrides. Never commit `.env.local` or secret API keys.

| Variable | Scope | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public | Base URL for `metadataBase`, `sitemap.xml`, and `robots.txt` |

---

## Required Backend Integrations for Live Production

Replace `src/lib/services/demo-service.ts` with real API adapters adhering to `src/lib/services/types.ts`:

| Endpoint | Purpose |
|---|---|
| `POST /api/auth/login` | Real session/JWT authentication with CSRF & rate limiting |
| `POST /api/auth/register` | Account onboarding & email/SMS verification |
| `POST /api/auth/forgot-password` | Recovery token email dispatch |
| `POST /api/contact` | Validated contact & sales inquiry delivery (CRM / SMTP) |
| `GET /api/coverage?query=...` | Live GIS / street-level fiber & mobile coverage check |
| `GET /api/portal/me` | Authenticated customer profile & subscriptions |
| `PATCH /api/portal/profile` | Persist contact detail updates |
| `GET /api/portal/usage` | Live data, voice, and SMS telemetry |
| `GET /api/portal/invoices` | Signed invoice records & PDF downloads |
| `POST /api/portal/payments/intent` | PCI-compliant payment processor checkout |
| `POST /api/topup` | Live prepaid airtime / bundle provisioning |
| `PATCH /api/portal/preferences` | Persist notification & language settings |

---

## Deploying to Vercel

1. Push the repository to GitHub/GitLab/Bitbucket (set **Root Directory** to `sairflex-telecom` if importing the parent monorepo folder).
2. Add `NEXT_PUBLIC_SITE_URL` in **Project Settings → Environment Variables**.
3. Framework Preset: **Next.js** (build command `npm run build`, default output).
4. Deploy and verify `/sitemap.xml`, `/robots.txt`, `/404`, and all core navigation routes.

### Pre-Launch Production Checklist
- [ ] Replace `*.example` URLs/emails in `src/lib/site-config.ts` and `.env.local`
- [ ] Connect real auth, billing, top-up, contact, and GIS coverage APIs
- [ ] Have Privacy Policy and Terms of Service reviewed by legal counsel
- [ ] Confirm final MUR tariffs, taxes, and commercial copy
- [ ] Confirm `npm run lint`, `npx tsc --noEmit`, and `npm run build` pass with zero errors
- [ ] Clean up any accidental untracked local folder (`D:Projects/...`) if present on Windows
