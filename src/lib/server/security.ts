import type { ProxyServiceKey } from "./teletok-config";

/**
 * Validates that path segments do not attempt directory traversal or null-byte injection.
 */
export function hasSafePathSegments(segments: string[]): boolean {
  if (!Array.isArray(segments) || segments.length === 0) return false;
  return segments.every((seg) => {
    if (!seg || seg === "." || seg === "..") return false;
    if (seg.includes("/") || seg.includes("\\") || seg.includes("\0")) return false;
    return true;
  });
}

interface AllowedRouteRule {
  service: ProxyServiceKey;
  methods: string[];
  pattern: RegExp;
}

/**
 * Strict allowlist of documented Teletok Selfcare proxy routes.
 * Prevents the BFF proxy from being used to probe undocumented internal/admin APIs.
 */
const ALLOWED_PROXY_ROUTES: AllowedRouteRule[] = [
  // Auth
  { service: "auth", methods: ["POST"], pattern: /^auth\/otp\/generate$/ },
  { service: "auth", methods: ["POST"], pattern: /^auth\/loginComposite$/ },

  // CRM
  { service: "crm", methods: ["GET"], pattern: /^crm\/api\/v1\/customers\/search$/ },
  { service: "crm", methods: ["GET"], pattern: /^crm\/api\/v1\/catalog\/bundles\/bundles\/portal$/ },
  { service: "crm", methods: ["POST"], pattern: /^crm\/api\/v1\/service-activations\/initiate$/ },
  { service: "crm", methods: ["PUT"], pattern: /^crm\/api\/v1\/service-activations\/[^/]+\/submit$/ },
  { service: "crm", methods: ["GET"], pattern: /^crm\/api\/v1\/service-activations\/[^/]+\/tracking$/ },

  // Packs
  { service: "packs", methods: ["GET"], pattern: /^api\/subscribers\/[^/]+\/profile$/ },

  // Mobility
  { service: "mobility", methods: ["GET"], pattern: /^api\/subscribers\/[^/]+\/profile$/ },
  { service: "mobility", methods: ["GET"], pattern: /^api\/packs\/catalog\/[^/]+$/ },
  { service: "mobility", methods: ["GET"], pattern: /^api\/ledger\/msisdn\/[^/]+$/ },
  { service: "mobility", methods: ["POST"], pattern: /^rest-services\/vms\/recharge$/ },
  { service: "mobility", methods: ["POST"], pattern: /^rest-services\/generic\/giftCredit$/ },

  // Inventory
  { service: "inventory", methods: ["GET"], pattern: /^inv\/api\/sims\/imsi\/[^/]+$/ },

  // Mobile Money
  { service: "mmoney", methods: ["GET"], pattern: /^mmoney\/api\/v1\/customer\/wallet$/ },
  { service: "mmoney", methods: ["PUT"], pattern: /^mmoney\/api\/v1\/security\/pin$/ },
  { service: "mmoney", methods: ["POST"], pattern: /^mmoney\/api\/v1\/payments\/merchant$/ },
  { service: "mmoney", methods: ["GET"], pattern: /^mmoney\/api\/v1\/customer\/transactions$/ },

  // AAA Core (FWA)
  { service: "aaa-core", methods: ["GET"], pattern: /^aaa-core\/api\/v1\/ftth\/plans$/ },
];

export function isAllowedProxyRoute(
  service: ProxyServiceKey,
  pathSegments: string[],
  method: string
): boolean {
  if (!hasSafePathSegments(pathSegments)) return false;
  const joined = pathSegments.join("/");
  const upperMethod = method.toUpperCase();
  return ALLOWED_PROXY_ROUTES.some(
    (rule) =>
      rule.service === service &&
      rule.methods.includes(upperMethod) &&
      rule.pattern.test(joined)
  );
}

function normalizeMsisdn(value: string): string {
  return value.trim().replace(/\s+/g, "").replace(/^\+/, "");
}

export interface IsolationCheckInput {
  service: ProxyServiceKey;
  pathSegments: string[];
  searchParams: URLSearchParams;
  bodyText?: string;
  contentType?: string | null;
  sessionMsisdn: string;
}

export interface IsolationResult {
  allowed: boolean;
  reason?: string;
}

/**
 * Enforces customer session isolation: an authenticated subscriber cannot
 * read another subscriber's CRM profile, ABMF profile/ledger, initiate an
 * order for another MSISDN, or spoof gifterSubscriptionIdentifier.
 *
 * Note: VMS voucher recharge (`rest-services/vms/recharge`) explicitly allows
 * an alternate target MSISDN per the Teletok guide.
 */
export function enforceCustomerIsolation(
  input: IsolationCheckInput
): IsolationResult {
  const joined = input.pathSegments.join("/");
  const owner = normalizeMsisdn(input.sessionMsisdn);
  if (!owner) {
    return { allowed: false, reason: "Authenticated session MSISDN is missing." };
  }

  // 1. Subscriber profile & ledger path parameters
  if (
    (input.service === "packs" || input.service === "mobility") &&
    /^api\/subscribers\/([^/]+)\/profile$/.test(joined)
  ) {
    const target = normalizeMsisdn(joined.split("/")[2] || "");
    if (target !== owner) {
      return {
        allowed: false,
        reason: "Cannot access another subscriber's profile.",
      };
    }
  }

  if (input.service === "mobility" && /^api\/ledger\/msisdn\/([^/]+)$/.test(joined)) {
    const target = normalizeMsisdn(joined.split("/")[3] || "");
    if (target !== owner) {
      return {
        allowed: false,
        reason: "Cannot access another subscriber's ABMF ledger.",
      };
    }
  }

  // 2. CRM customer search keyword must match logged-in MSISDN
  if (input.service === "crm" && joined === "crm/api/v1/customers/search") {
    const keyword = normalizeMsisdn(input.searchParams.get("keyword") || "");
    if (!keyword || keyword !== owner) {
      return {
        allowed: false,
        reason: "CRM customer lookup is restricted to the logged-in MSISDN.",
      };
    }
  }

  // 3. CRM service activation initiate must target logged-in MSISDN
  if (
    input.service === "crm" &&
    joined === "crm/api/v1/service-activations/initiate" &&
    input.bodyText
  ) {
    try {
      const parsed = JSON.parse(input.bodyText) as {
        characteristics?: { msisdn?: unknown };
      };
      const charMsisdn =
        typeof parsed?.characteristics?.msisdn === "string"
          ? normalizeMsisdn(parsed.characteristics.msisdn)
          : "";
      if (!charMsisdn || charMsisdn !== owner) {
        return {
          allowed: false,
          reason: "Bundle activation MSISDN must match the logged-in subscriber.",
        };
      }
    } catch {
      return { allowed: false, reason: "Invalid JSON payload for order initiation." };
    }
  }

  // 4. Gift credit gifterSubscriptionIdentifier must match logged-in MSISDN
  if (
    input.service === "mobility" &&
    joined === "rest-services/generic/giftCredit" &&
    input.bodyText
  ) {
    const params = new URLSearchParams(input.bodyText);
    const gifter = normalizeMsisdn(params.get("gifterSubscriptionIdentifier") || "");
    if (!gifter || gifter !== owner) {
      return {
        allowed: false,
        reason: "Gifter MSISDN must match the logged-in subscriber.",
      };
    }
  }

  return { allowed: true };
}

interface RateBucket {
  count: number;
  resetAt: number;
}

const rateStore = new Map<string, RateBucket>();

export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const existing = rateStore.get(key);

  if (!existing || existing.resetAt <= now) {
    rateStore.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (existing.count >= maxRequests) {
    const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return { allowed: false, retryAfterSec };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export function clearRateLimitStoreForTests() {
  rateStore.clear();
}

export function sanitizeNextPath(raw: string | null | undefined, fallback = "/portal/dashboard"): string {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.startsWith("/\\")) {
    return fallback;
  }
  return trimmed;
}
