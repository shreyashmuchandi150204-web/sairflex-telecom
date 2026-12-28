# SairFlex Telecom

Production-ready Next.js 16 (App Router) telecommunications platform integrated with the **Teletok Selfcare Recharge & Order API**.

---

## Documentation

- [`API_INTEGRATION_MAP.md`](./API_INTEGRATION_MAP.md) — Endpoint-to-page mapping & BFF proxy routes
- [`USER_WORKFLOW.md`](./USER_WORKFLOW.md) — Step-by-step customer auth, Mobility order, voucher, gifting, FWA & ledger flows
- [`INTEGRATION_STATUS.md`](./INTEGRATION_STATUS.md) — Implemented integrations, test results & verification scope
- [`BACKEND_DEPENDENCIES.md`](./BACKEND_DEPENDENCIES.md) — Upstream services, missing endpoints & deployment blockers
- [`AUDIT_REPORT.md`](./AUDIT_REPORT.md) & [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) — Frontend audit & design tokens

---

## Local Development

```bash
npm install
cp .env.example .env.local
# Configure TELETOK_ORIGIN (or TELETOK_USE_DIRECT_UPSTREAMS=true + upstreams) and RECHARGE_MERCHANT_USER_REF
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Verification & Build Commands

```bash
npm run lint
npx tsc --noEmit
npx tsc -p tsconfig.test.json && node --test .test-dist/tests/teletok-api.test.js
npm run build
```

---

## Server-Side BFF Proxy & Security

Browser requests call same-origin Next.js Route Handlers:
- `/api/auth/login`, `/api/auth/session`, `/api/auth/logout` — stores the customer JWT in an `HttpOnly`, `SameSite=Lax` cookie (`sairflex_jwt`).
- `/api/proxy/[service]/[...path]` — injects `Authorization: Bearer <customer-jwt>`, forwards `X-Correlation-Id` / `X-Request-ID`, enforces timeouts (`10s` tracking / `15s` default), and catches HTML SPA fallbacks.
- `/api/mmoney/merchant` — injects `RECHARGE_MERCHANT_ID` and `RECHARGE_MERCHANT_USER_REF` server-side and blocks placeholder merchant references.

Private upstream IPs (`172.18.12.120:*`), merchant references, and customer JWTs are never exposed to client-side JavaScript.

---

## Deploying to Vercel / Node.js Hosting

1. Set **Root Directory** to `sairflex-telecom` if deploying from the parent repository.
2. Configure environment variables from `.env.example`:
   - `NEXT_PUBLIC_SITE_URL`
   - `TELETOK_ORIGIN` (must be reachable from the deployment runtime) or `TELETOK_USE_DIRECT_UPSTREAMS=true` with private VPC/VPN access
   - `RECHARGE_MERCHANT_ID` and `RECHARGE_MERCHANT_USER_REF` (required for FWA merchant payments)
3. Build command: `npm run build` · Start command: `npm run start`.
