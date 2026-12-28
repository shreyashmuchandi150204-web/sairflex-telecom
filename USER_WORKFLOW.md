# SairFlex Telecom — End-to-End Customer Workflows

This document describes the customer journeys implemented against `Teletok-Recharge-Order-API-Guide.docx`.

---

## 1. Customer Sign-In (`/login`)

1. Customer opens `/login` and chooses **OTP Login** or **MPIN Login**.
2. **OTP flow:**
   - Enter MSISDN and click **Generate OTP** (`POST /api/proxy/auth/auth/otp/generate?username={msisdn}`).
   - Enter numeric OTP and submit (`POST /api/auth/login` → upstream `POST /api/proxy/auth/auth/loginComposite` with `otp` and `mpin: null`).
3. **MPIN flow:**
   - Enter MSISDN and login MPIN (`POST /api/auth/login` → upstream `loginComposite` with `otp: null` and `mpin`).
4. Server extracts the customer JWT (`token | accessToken | access_token | jwt | bearerToken`), stores it in an `HttpOnly` cookie (`sairflex_jwt`), and redirects to `/portal/dashboard`.

---

## 2. Mobility Bundle Purchase & Order Tracking (`/portal/recharge`)

1. **Resolve CRM Customer ID:** `GET /api/proxy/crm/crm/api/v1/customers/search?keyword={msisdn}` (cached in `sessionStorage`, never substitutes ABMF `subscriberId`).
2. **Resolve IMSI:** `GET /api/proxy/packs/api/subscribers/{msisdn}/profile` (reads `subscriber.imsi` with `supi` `imsi-` fallback).
3. **Retrieve SIM Type:** `GET /api/proxy/inventory/inv/api/sims/imsi/{imsi}` (`DATA_ONLY` Recommended view includes `DATA` benefits and excludes `VOICE`/`SMS`; `All Plans` bypasses SIM restriction; `WALLET`-prefixed bundles are always excluded).
4. **Load Catalog:** Paginated `GET /api/proxy/crm/crm/api/v1/catalog/bundles/bundles/portal?status=ACTIVE&page=0&size=100&sort=id%2Cdesc`.
5. **Initiate Order:** `POST /api/proxy/crm/crm/api/v1/service-activations/initiate` (`workflowKey: "NEW_PLAN_CHANGE"`, `paymentType: "WALLET"`, `action: "unbar"`, `X-Correlation-Id: SLF-PLANCH-<timestamp>`).
6. **Submit Activation:** `PUT /api/proxy/crm/crm/api/v1/service-activations/{activationId}/submit` (no body, reuses `X-Correlation-Id`, extracts `tmfOrderId`).
7. **Poll Order Tracking:** `GET /api/proxy/crm/crm/api/v1/service-activations/{tmfOrderId}/tracking` (max 30 attempts, 2s interval, 10s timeout per read, retries exceptions).
   - `COMPLETED` / `COMPLETE` / `SUCCESS` / `SUCCESSFUL` / `FULFILLED` → Completed (green), refreshes profile & ledger.
   - `FAILED` / `FAILURE` / `ERROR` / `REJECTED` / `CANCELLED` / `CANCELED` / `ABORTED` → Failed (red).
   - Any other/missing status or exhausted attempts → Pending (amber) with **Check Status** button polling the same `tmfOrderId`.

---

## 3. Voucher Redemption & Wallet Gifting (`/portal/gift`)

- **Redeem Voucher:** Defaults MSISDN to logged-in subscriber (editable for another MSISDN), sends `application/x-www-form-urlencoded` `msisdn` + `pin` to `POST /api/proxy/mobility/rest-services/vms/recharge`, detects business-level failures even on HTTP 200, clears PIN on success, and refreshes profile & ledger.
- **Gift WalletBank Credit:** Locks `gifterSubscriptionIdentifier` to logged-in MSISDN, validates recipient MSISDN and positive NZD amount, sends `BankTypeToCredit=WalletBank;;<amount>` to `POST /api/proxy/mobility/rest-services/generic/giftCredit`, and refreshes ABMF ledger.

---

## 4. FWA Plan Purchase (`/portal/recharge` → FWA Plans) & Transaction PIN (`/portal/settings`)

1. Loads FWA plans from `GET /api/proxy/aaa-core/aaa-core/api/v1/ftth/plans?page=0&size=10`.
2. Loads mobile-money wallet from `GET /api/proxy/mmoney/mmoney/api/v1/customer/wallet` (`ACTIVE` status, `senderUserRef`, balance).
3. Customer enrolls/changes wallet transaction PIN via `PUT /api/proxy/mmoney/mmoney/api/v1/security/pin` on `/portal/settings`.
4. Customer enters the 4–6 digit transaction PIN in the FWA checkout modal; `/api/mmoney/merchant` injects server-side `RECHARGE_MERCHANT_ID` and `RECHARGE_MERCHANT_USER_REF` and submits `POST /api/proxy/mmoney/mmoney/api/v1/payments/merchant`.
5. **Amount Top-up** remains disabled because no wallet-credit endpoint exists in the Teletok guide.

---

## 5. Dashboard & Transaction History (`/portal/dashboard`, `/portal/transactions`)

- `/portal/dashboard` loads subscriber profile, resolves distinct `packId` entries via `GET /api/proxy/mobility/api/packs/catalog/{packId}`, joins `buckets.sourceId` to `packs.packInstanceId`, displays mobile-money wallet balance, and shows recent ABMF ledger rows.
- `/portal/transactions` separates **ABMF Subscriber Ledger** (`GET /api/proxy/mobility/api/ledger/msisdn/{msisdn}`) from **Mobile-Money Transaction History** (`GET /api/proxy/mmoney/mmoney/api/v1/customer/transactions?page=0&size=20`).
