# SairFlex Telecom — Backend Requirements & Missing Contracts

This document lists every missing backend endpoint, infrastructure gap, and business contract required before full production launch.

---

## 1. Live Infrastructure Fix Required on `selfcare.teletok.net`

Live HTTPS probes against `https://selfcare.teletok.net` showed that Nginx correctly proxies `/api/proxy/auth/`, `/crm/`, `/packs/`, `/mobility/`, and `/aaa-core/`, **but returns the Vite SPA `index.html` (`200 text/html`) for:**
- `/api/proxy/inventory/` (`172.18.12.120:8092`)
- `/api/proxy/mmoney/` (`172.18.12.120:8188`)

**Required DevOps Action:** Either add Nginx `location /api/proxy/inventory/` and `location /api/proxy/mmoney/` blocks on `selfcare.teletok.net`, OR deploy SairFlex inside the same private VPC with `TELETOK_USE_DIRECT_UPSTREAMS=true`.

---

## 2. Undocumented / Missing Backend Endpoints

| Feature | Current State | Required Endpoint & Contract | Auth | Owner |
|---|---|---|---|---|
| **Amount Top-Up** | Disabled (`/topup`, `/portal/recharge`) | Dedicated wallet-credit / airtime top-up API accepting MSISDN + amount + payment confirmation and returning ledger reference | Customer JWT | Teletok Mobility / ABMF |
| **FWA Provisioning** | Merchant payment only (no provisioning step) | Post-payment FWA service activation / order-tracking endpoint (similar to CRM `service-activations`) linked to `aaa-core` FTTH plan ID | Customer JWT | Teletok AAA-Core / CRM |
| **Postpaid Billing & Invoices** | Payment history only (`/portal/billing`) | `GET /api/portal/invoices` (JSON list) + `GET /api/portal/invoices/{id}/pdf` (statement PDF) | Customer JWT | Billing / BSS |
| **Contact Us Submission** | Client validation only (`/contact-us`) | `POST /api/contact` accepting `{ fullName, email, phone?, subject, message }` and returning ticket reference | Public + Rate Limit / CAPTCHA | CRM / Support |
| **Customer Registration** | Client validation only (`/register`) | `POST /api/auth/register` or documented eKYC onboarding flow creating CRM customer + ABMF subscriber | Public + Verification | Auth / CRM |
| **GIS Coverage Lookup** | Illustrative 14-district dataset (`/coverage`) | `GET /api/coverage?query=...` returning authoritative 4G/5G/FTTH availability per Nauru locality | Public | Network / GIS |

---

## 3. Required Production Configuration & Business Decisions

1. **Authorized Test Account:** Test MSISDN, OTP/MPIN credentials, and sandbox wallet balance for live QA.
2. **Merchant Configuration:** Real `RECHARGE_MERCHANT_ID` and non-placeholder `RECHARGE_MERCHANT_USER_REF` (`usr_...`).
3. **Currency Contract Approval (Critical):** Confirm whether Teletok production catalogs, ABMF wallets, and `mmoney` merchant settlement operate in **AUD** (Nauru currency) or **NZD** (guide examples), and specify tax/FX rules before enabling live payments.
4. **Nauru Business Details:** Finalize official street address, `+674` hotline, operating hours, retail `AUD` tariffs, and legal review of `/privacy` and `/terms`.
