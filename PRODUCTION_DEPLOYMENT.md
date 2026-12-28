# SairFlex Telecom — Production Deployment Guide

---

## 1. Hosting & Architecture

- **Framework:** Next.js 16.5.3 (App Router) with `src/proxy.ts` route protection and `/api/*` BFF Route Handlers.
- **Recommended Hosting:** Vercel (Node.js runtime) or containerized Node.js (`next start`) inside the Teletok VPC.
- **Why Server-Side BFF Matters:** All requests to Teletok microservices run server-side through `/api/proxy/[service]/[...path]`, `/api/auth/login`, and `/api/mmoney/merchant` so private IPs (`172.18.12.120:*`), `HttpOnly` JWTs, and `RECHARGE_MERCHANT_USER_REF` never reach client browsers.

---

## 2. Required Environment Variables

Configure in Vercel (**Project Settings → Environment Variables**) or `.env.local` (never commit `.env*` secrets):

| Variable | Required | Example | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes | `https://sairflex.nr` | Canonical URL for Open Graph, `sitemap.xml`, `robots.txt` |
| `TELETOK_ORIGIN` | Yes (unless direct VPC) | `https://selfcare.teletok.net` | Public/gateway origin for `/api/proxy/*` |
| `TELETOK_USE_DIRECT_UPSTREAMS` | Optional (`false`) | `true` (inside VPC only) | Routes directly to `TELETOK_*_UPSTREAM` |
| `TELETOK_*_UPSTREAM` | Only if direct=true | `http://172.18.12.120:8088` | Auth, CRM, Packs, Mobility, Inventory, Mmoney, AAA-core |
| `RECHARGE_MERCHANT_ID` | For FWA payments | `3` | Authorized merchant ID (server-only) |
| `RECHARGE_MERCHANT_USER_REF` | For FWA payments | `usr_...` | Authorized non-placeholder merchant ref (server-only) |
| `TELETOK_CURRENCY` | Yes | `NZD` or `AUD` | Must match actual backend merchant/wallet settlement currency |

---

## 3. HTTPS, Cookies & CORS

- Terminate TLS at Vercel / reverse proxy (`https://...` forwarding `X-Forwarded-Proto: https`).
- `sairflex_jwt` and `sairflex_msisdn` cookies are `HttpOnly`, `SameSite=Lax`, and automatically `Secure` on HTTPS in production.
- No browser CORS changes are required on Teletok microservices because the browser only talks same-origin to Next.js `/api/*`.

---

## 4. Health Checks, Monitoring & Rollback

- **Health Check Endpoint:** `GET /api/health` returns `{ ok: true, service: "sairflex-telecom", mode, merchantConfigured, timestamp }` with `Cache-Control: no-store`.
- **Error Monitoring:** Attach Sentry or hosting log drains to Next.js server logs; verify no OTP/MPIN/PIN/JWT fields are ever logged.
- **Rollback Strategy:** On Vercel, promote the previous verified deployment from **Deployments → Instant Rollback**. On self-hosted Node.js, tag release commits (`git tag`) and keep the previous `.next` build artifact for immediate `next start` rollback.

---

## 5. Pre-Launch Checklist

- [ ] Fix `/api/proxy/inventory/` and `/api/proxy/mmoney/` Nginx routing on `selfcare.teletok.net` (or run inside VPC with `TELETOK_USE_DIRECT_UPSTREAMS=true`).
- [ ] Set real `RECHARGE_MERCHANT_USER_REF` and confirm `TELETOK_CURRENCY` (`AUD` vs `NZD`).
- [ ] Run live sandbox E2E tests (OTP/MPIN login, Mobility purchase, Voucher, GiftCredit, FWA payment, Dashboard/Ledgers).
- [ ] Replace `*.example` contacts in `src/lib/site-config.ts` and complete legal review of `/privacy` and `/terms`.
