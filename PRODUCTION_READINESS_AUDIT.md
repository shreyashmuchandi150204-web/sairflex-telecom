# SairFlex Telecom — Production Readiness Audit

**Audit Date:** December 28, 2026  
**Repository:** `D:\Projects\Neotel-website\sairflex-telecom`  
**Stack:** Next.js 16.5.3 (App Router, Turbopack), React 19.3.1, TypeScript 5, Tailwind CSS 4.3.3, Lucide React 1.96.0

> **Classification Rule:** Simulated/mocked tests are **never** classified as live integration verification.

---

## 1. Component & Workflow Readiness Matrix

| Area / Route | Classification | Notes & Observed Evidence |
|---|---|---|
| **Public Marketing Pages** (`/`, `/mobile`, `/broadband`, `/business`, `/about-us`, `/support`, `/privacy`, `/terms`, `/404`, `/sitemap.xml`, `/robots.txt`) | **Complete and verified** (code & build); **Requires business approval** (tariffs & legal copy) | Nauru localization (`AUD`, `Pacific/Nauru UTC+12`, `+674`, 14 districts); HTTP 200 verified; `/privacy` & `/terms` require legal review |
| **Next.js BFF Proxy & Security Controls** (`/api/proxy/[service]/[...path]`, `/api/health`, `src/proxy.ts`) | **Complete and verified** (unit tests + static build); **Implemented but not live-tested** with customer JWT | Route/method allowlist, traversal checks, `HttpOnly` JWT injection, MSISDN isolation, rate limiting, security headers, SPA fallback detection |
| **Customer Authentication** (`/login`, `/api/auth/login`, `/api/auth/session`, `/api/auth/logout`) | **Implemented but not live-tested** | OTP generate (`POST .../otp/generate`) & composite login (`POST .../loginComposite`) wired; `selfcare.teletok.net` auth endpoint verified reachable (HTTP 500 `User not found` on dummy body); needs authorized test MSISDN/OTP/MPIN |
| **Mobility Bundle Purchase & Tracking** (`/portal/recharge`) | **Implemented but not live-tested** | Full 9-step CRM/Packs/Inventory flow, 30-attempt polling (`tmfOrderId`), pending **Check Status** recovery; `crm` and `packs` verified reachable on `selfcare.teletok.net`, **but `inventory` returned SPA HTML fallback** on `selfcare.teletok.net` |
| **Voucher Redemption** (`/portal/gift`) | **Implemented but not live-tested** | Form-urlencoded `vms/recharge`, HTTP 200 business-failure detector, PIN cleared on success; `mobility` verified reachable on `selfcare.teletok.net` |
| **Gift Wallet Credit** (`/portal/gift`) | **Implemented but not live-tested** | Form-urlencoded `generic/giftCredit`, gifter locked to session MSISDN; guide lacks strict body schema & separate tracking endpoint |
| **Customer Dashboard & Account Details** (`/portal/dashboard`, `/portal/account`) | **Implemented but not live-tested** | Live `mobility`, `packs`, `crm`, `inventory`, and `mmoney` integration; hardcoded demo balances removed |
| **Transactions & Billing Payment History** (`/portal/transactions`, `/portal/billing`) | **Implemented but not live-tested** | Separated ABMF ledger (`mobility`) and mobile-money history (`mmoney`); itemized invoice PDF & bill-pay endpoints not documented |
| **Wallet Transaction PIN** (`/portal/settings`) | **Implemented but not live-tested** | `PUT /mmoney/api/v1/security/pin` (6-digit enroll / 4–6 digit change) wired; blocked on `selfcare.teletok.net` by missing Nginx `/api/proxy/mmoney/` route |
| **FWA Plan Payment** (`/portal/recharge` → FWA) | **Blocked by backend** | 1) `/api/proxy/mmoney/` on `selfcare.teletok.net` returns HTML SPA fallback; 2) `RECHARGE_MERCHANT_USER_REF` not provided; 3) FWA post-payment provisioning endpoint is undocumented |
| **Amount Top-Up** (`/topup`) | **Blocked by backend** (intentionally disabled) | No wallet-credit endpoint exists in `Teletok-Recharge-Order-API-Guide.docx` |
| **Contact Us / Registration / Coverage APIs** (`/contact-us`, `/register`, `/coverage`) | **Incomplete** (client validation / illustrative dataset only) | No `POST /api/contact`, `POST /api/auth/register`, or `GET /api/coverage` endpoint documented in Teletok guide |

---

## 2. Live Backend Connectivity Probe Results (`December 28, 2026`)

Probed `https://selfcare.teletok.net` (`13.54.200.36`) and private VPC IP `172.18.12.120`:

- **DNS & TLS:** `selfcare.teletok.net` resolves to `13.54.200.36`. Valid Let's Encrypt certificate (`ValidTo: Jan 17 02:57:44 2027 GMT`, `authorized: true`).
- **Private VPC (`172.18.12.120`):** All 6 ports (`8090, 8088, 8512, 8092, 8188, 8518`) timed out externally (reachable only inside private VPC/VPN).
- **Live Proxy Path Observations on `https://selfcare.teletok.net`:**
  - `/api/proxy/auth/` → **Reachable** (returned JSON `User not found` on empty test login)
  - `/api/proxy/crm/` → **Reachable** (returned HTTP `403` JSON `Forbidden` without JWT)
  - `/api/proxy/packs/` → **Reachable** (returned HTTP `403` JSON `Forbidden` without JWT)
  - `/api/proxy/mobility/` → **Reachable** (returned HTTP `403` JSON `Forbidden` without JWT)
  - `/api/proxy/aaa-core/` → **Reachable** (returned HTTP `403` JSON `Forbidden` without JWT)
  - `/api/proxy/inventory/` → **Nginx Routing Defect**: returned HTTP `200 text/html` (SPA `index.html` fallback)
  - `/api/proxy/mmoney/` → **Nginx Routing Defect**: returned HTTP `200 text/html` (SPA `index.html` fallback)

---

## 3. Currency Model Discrepancy (Phase 6 Blocker)

- Public marketing catalog (`src/lib/plans.ts`) displays illustrative **AUD** prices for the Republic of Nauru.
- Teletok backend examples (`crm`, `aaa-core`, `mmoney`, `giftCredit`) return **NZD** (`TELETOK_CURRENCY=NZD`).
- **Current safeguard:** Authenticated portal pages display exact backend currencies verbatim without silent AUD↔NZD conversion or relabeling.
- **Required before enabling real transactions:** Business/backend confirmation of settlement currency, tax rules, and whether Teletok catalog/wallet accounts are provisioned in `AUD` or `NZD`.
