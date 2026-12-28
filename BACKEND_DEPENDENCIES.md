# SairFlex Telecom — Backend Dependencies & Limitations

This document records all upstream service dependencies, undocumented endpoints, and known backend limitations identified against `Teletok-Recharge-Order-API-Guide.docx`.

---

## 1. Documented Upstream Services

| Prefix | Default Private Upstream | Purpose |
|---|---|---|
| `/api/proxy/auth/` | `http://172.18.12.120:8090/` | OTP generation & composite OTP/MPIN login |
| `/api/proxy/crm/` | `http://172.18.12.120:8088/` | Customer search, active bundle catalog, service-activation initiate/submit/tracking |
| `/api/proxy/packs/` | `http://172.18.12.120:8512/` | Subscriber profile & IMSI/SUPI resolution |
| `/api/proxy/mobility/` | `http://172.18.12.120:8512/` | Subscriber profile, pack catalog, ABMF ledger, VMS voucher recharge, `giftCredit` |
| `/api/proxy/inventory/` | `http://172.18.12.120:8092/` | SIM ICCID & `serviceType` lookup by IMSI |
| `/api/proxy/mmoney/` | `http://172.18.12.120:8188/` | Customer wallet, transaction PIN (`PUT /security/pin`), merchant payment, wallet transactions |
| `/api/proxy/aaa-core/` | `http://172.18.12.120:8518/` | FWA / FTTH plans catalog |

---

## 2. Missing / Undocumented Backend Contracts

1. **Amount Top-up (Wallet Credit):** No dedicated balance-credit endpoint is implemented. Top-up remains disabled until a verified backend flow is provided.
2. **FWA Provisioning After Merchant Payment:** `POST /api/proxy/mmoney/mmoney/api/v1/payments/merchant` confirms payment only; no post-payment FWA provisioning or order-tracking endpoint is defined in the guide.
3. **Gift Wallet Credit Tracking / Strict Schema:** `giftCredit` only has HTTP-level validation in the guide; no separate tracking endpoint or strict body schema exists.
4. **Voucher Recharge Tracking:** `vms/recharge` has no separate tracking endpoint; do not substitute CRM order tracking.
5. **Public Site Endpoints:** `POST /api/contact`, `POST /api/auth/register`, `GET /api/coverage`, and notification/region preference persistence endpoints are not part of the Teletok guide.
6. **Payment Idempotency:** Merchant payment generates a fresh `X-Request-ID` per invocation; uncertain outcomes must be reconciled in mobile-money transaction history before retrying.
7. **Deployment Blocker for FWA Payments:** `RECHARGE_MERCHANT_USER_REF` must be configured with an authorized non-placeholder merchant reference before FWA merchant payments can execute.
