# SairFlex Telecom — Teletok API Integration Map

This document maps every endpoint documented in `Teletok-Recharge-Order-API-Guide.docx` to the corresponding SairFlex Next.js App Router pages, server-side BFF routes, and client API modules.

---

## 1. Proxy & BFF Architecture

All browser requests target same-origin Next.js Route Handlers (`/api/proxy/[service]/[...path]`, `/api/auth/*`, `/api/mmoney/merchant`) so private upstream IPs (`172.18.12.120:*`), merchant credentials, and customer JWTs (stored in `HttpOnly` cookies) are never exposed to client-side JavaScript.

| Proxy Prefix | Upstream Env Variable | Default Upstream (Server-Side Only) |
|---|---|---|
| `/api/proxy/auth/` | `TELETOK_AUTH_UPSTREAM` | `http://172.18.12.120:8090/` (or `${TELETOK_ORIGIN}/api/proxy/auth/`) |
| `/api/proxy/crm/` | `TELETOK_CRM_UPSTREAM` | `http://172.18.12.120:8088/` (or `${TELETOK_ORIGIN}/api/proxy/crm/`) |
| `/api/proxy/packs/` | `TELETOK_PACKS_UPSTREAM` | `http://172.18.12.120:8512/` (or `${TELETOK_ORIGIN}/api/proxy/packs/`) |
| `/api/proxy/mobility/` | `TELETOK_MOBILITY_UPSTREAM` | `http://172.18.12.120:8512/` (or `${TELETOK_ORIGIN}/api/proxy/mobility/`) |
| `/api/proxy/inventory/` | `TELETOK_INVENTORY_UPSTREAM` | `http://172.18.12.120:8092/` (or `${TELETOK_ORIGIN}/api/proxy/inventory/`) |
| `/api/proxy/mmoney/` | `TELETOK_MMONEY_UPSTREAM` | `http://172.18.12.120:8188/` (or `${TELETOK_ORIGIN}/api/proxy/mmoney/`) |
| `/api/proxy/aaa-core/` | `TELETOK_AAACORE_UPSTREAM` | `http://172.18.12.120:8518/` (or `${TELETOK_ORIGIN}/api/proxy/aaa-core/`) |

---

## 2. Endpoint-to-Page Mapping

| Frontend Page | Functionality | API Endpoint | HTTP Method | Implementation Status |
|---|---|---|---|---|
| `/login` | Generate customer OTP | `/api/proxy/auth/auth/otp/generate?username={msisdn}` | `POST` | Implemented |
| `/login` | Customer OTP / MPIN composite login | `/api/proxy/auth/auth/loginComposite` (via `/api/auth/login`) | `POST` | Implemented |
| `/portal/*` | Session check & logout | `/api/auth/session`, `/api/auth/logout` | `GET` / `POST` | Implemented |
| `/portal/recharge`, `/portal/account` | Resolve CRM Customer ID | `/api/proxy/crm/crm/api/v1/customers/search?keyword={msisdn}` | `GET` | Implemented |
| `/portal/recharge`, `/portal/dashboard`, `/portal/account` | Resolve subscriber profile & IMSI | `/api/proxy/packs/api/subscribers/{msisdn}/profile` | `GET` | Implemented |
| `/portal/recharge`, `/portal/account` | Retrieve SIM ICCID & `serviceType` | `/api/proxy/inventory/inv/api/sims/imsi/{imsi}` | `GET` | Implemented |
| `/portal/recharge`, `/mobile` | Load active Mobility bundles (paginated) | `/api/proxy/crm/crm/api/v1/catalog/bundles/bundles/portal?status=ACTIVE&page=0&size=100&sort=id%2Cdesc` | `GET` | Implemented |
| `/portal/recharge` | Initiate Mobility bundle service order | `/api/proxy/crm/crm/api/v1/service-activations/initiate` | `POST` | Implemented |
| `/portal/recharge` | Submit initiated service activation | `/api/proxy/crm/crm/api/v1/service-activations/{activationId}/submit` | `PUT` | Implemented |
| `/portal/recharge` | Poll service order tracking status (`tmfOrderId`) | `/api/proxy/crm/crm/api/v1/service-activations/{tmfOrderId}/tracking` | `GET` | Implemented |
| `/portal/dashboard`, `/portal` | Refresh mobility subscriber profile & buckets | `/api/proxy/mobility/api/subscribers/{msisdn}/profile` | `GET` | Implemented |
| `/portal/dashboard`, `/portal` | Resolve pack catalog details by `packId` | `/api/proxy/mobility/api/packs/catalog/{packId}` | `GET` | Implemented |
| `/portal/transactions`, `/portal/dashboard` | Read ABMF subscriber ledger | `/api/proxy/mobility/api/ledger/msisdn/{msisdn}` | `GET` | Implemented |
| `/portal/gift` | Redeem voucher PIN (form-encoded) | `/api/proxy/mobility/rest-services/vms/recharge` | `POST` | Implemented |
| `/portal/gift` | Gift WalletBank credit (form-encoded) | `/api/proxy/mobility/rest-services/generic/giftCredit` | `POST` | Implemented |
| `/portal/recharge`, `/broadband` | Load FWA FTTH plans | `/api/proxy/aaa-core/aaa-core/api/v1/ftth/plans?page=0&size=10` | `GET` | Implemented |
| `/portal/recharge`, `/portal/dashboard` | Read mobile-money customer wallet | `/api/proxy/mmoney/mmoney/api/v1/customer/wallet` | `GET` | Implemented |
| `/portal/settings`, `/portal/recharge` | Enroll or update wallet transaction PIN | `/api/proxy/mmoney/mmoney/api/v1/security/pin` | `PUT` | Implemented |
| `/portal/recharge` | FWA merchant payment (server-verified config) | `/api/proxy/mmoney/mmoney/api/v1/payments/merchant` (via `/api/mmoney/merchant`) | `POST` | Implemented (requires `RECHARGE_MERCHANT_USER_REF`) |
| `/portal/transactions`, `/portal/billing` | Read mobile-money transaction history | `/api/proxy/mmoney/mmoney/api/v1/customer/transactions?page=0&size=20` | `GET` | Implemented |
| `/topup` | Direct Amount Top-up (wallet credit) | *None documented* | — | Disabled (No backend balance-credit endpoint) |
| `/contact-us` | Contact inquiry submission | *None documented* | — | Validated UI only (`POST /api/contact` undocumented) |
| `/register` | Customer self-registration | *None documented* | — | Validated UI only (`POST /api/auth/register` undocumented) |
| `/coverage` | District/address GIS coverage lookup | *None documented* | — | Illustrative UI only (`GET /api/coverage` undocumented) |
