# SairFlex Telecom — Security Audit Report

**Audit Date:** December 28, 2026  
**Scope:** Next.js App Router frontend, `src/proxy.ts`, `/api/*` BFF Route Handlers, session management, dependencies, and HTTP security headers.

---

## 1. Security Controls Implemented & Verified

| Control | Implementation | Verification |
|---|---|---|
| **JWT Storage & Transport** | Stored exclusively in `HttpOnly`, `SameSite=Lax`, `Secure` (over HTTPS in prod) cookie `sairflex_jwt`. Never written to `localStorage`, `sessionStorage`, URLs, or response bodies. | Code audit + `login/route.ts` |
| **Admin Token Prevention** | `/api/proxy/[service]/[...path]` ignores any client-supplied `Authorization` header and injects `Bearer <sairflex_jwt>` solely on the server. | Code audit + `proxy/route.ts` |
| **Protected Portal Routes** | `src/proxy.ts` blocks unauthenticated requests to `/portal/:path*` and redirects to `/login?next=...` (`sanitizeNextPath` blocks open redirects like `//evil.example`). | Automated test (`sanitizeNextPath`) + build |
| **Customer Session Isolation** | `enforceCustomerIsolation()` verifies the logged-in `sairflex_msisdn` owns `packs`/`mobility` profile & ledger reads, CRM customer search `keyword`, `service-activations/initiate` `characteristics.msisdn`, and `giftCredit` `gifterSubscriptionIdentifier`. Returns HTTP `403` on tampering. | Automated tests (`tests/security-proxy.test.ts`) |
| **Proxy Route & Method Allowlist** | `isAllowedProxyRoute()` restricts `/api/proxy/*` to documented Teletok paths/methods and rejects `..`/null-byte traversal. | Automated tests (`tests/security-proxy.test.ts`) |
| **Rate Limiting** | In-memory sliding-window rate limiter on OTP generation (5 req/min/IP+MSISDN), login (10 req/min/IP+MSISDN), and FWA merchant payment (5 req/min/MSISDN), returning HTTP `429`. | Automated tests (`checkRateLimit`) |
| **No Sensitive Secret Logging** | Zero `console.log` of OTPs, MPINs, transaction PINs, voucher PINs, or JWTs. `raw` CRM objects stripped before caching `customerProfile` in `sessionStorage`. | Static codebase scan |
| **Merchant Payment Safety** | `RECHARGE_MERCHANT_ID` & `RECHARGE_MERCHANT_USER_REF` injected server-side in `/api/mmoney/merchant`; placeholder references are rejected; no automatic retry of uncertain payments. | Automated tests (`getMerchantConfig`) |
| **Security Headers** | `next.config.ts` sets `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `X-DNS-Prefetch-Control: off`, `Strict-Transport-Security`, and `Cache-Control: no-store` on `/api/*` and `/portal/*`. | `next.config.ts` |
| **Dependency Vulnerabilities** | `npm audit --omit=dev` | **0 vulnerabilities** (observed Dec 28, 2026) |

---

## 2. Residual Security Considerations for Production

1. **Multi-Instance Rate Limiting:** The built-in rate limiter uses process memory (`Map`). For multi-region/serverless production deployments (e.g., Vercel), back rate limiting with Redis/Upstash or WAF rules at the edge.
2. **CSP Tuning:** Consider adding a strict `Content-Security-Policy` once final analytics/CDN domains are finalized.
3. **Auth Brute-Force & Account Lockout:** Upstream Teletok `/auth` must also enforce OTP expiry, attempt limits, and JWT expiration.
