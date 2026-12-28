import assert from "node:assert/strict";
import test from "node:test";
import {
  checkRateLimit,
  clearRateLimitStoreForTests,
  enforceCustomerIsolation,
  hasSafePathSegments,
  isAllowedProxyRoute,
  sanitizeNextPath,
} from "../src/lib/server/security";
import {
  getMerchantConfig,
  isValidProxyService,
  resolveUpstreamUrl,
} from "../src/lib/server/teletok-config";

test("Proxy service validation and route allowlist block undocumented/admin paths", () => {
  assert.equal(isValidProxyService("crm"), true);
  assert.equal(isValidProxyService("admin"), false);

  assert.equal(isAllowedProxyRoute("auth", ["auth", "otp", "generate"], "POST"), true);
  assert.equal(isAllowedProxyRoute("auth", ["auth", "otp", "generate"], "GET"), false);
  assert.equal(isAllowedProxyRoute("auth", ["auth", "admin", "users"], "GET"), false);

  assert.equal(
    isAllowedProxyRoute("crm", ["crm", "api", "v1", "service-activations", "initiate"], "POST"),
    true
  );
  assert.equal(
    isAllowedProxyRoute("crm", ["crm", "api", "v1", "service-activations", "90", "submit"], "PUT"),
    true
  );
  assert.equal(
    isAllowedProxyRoute("crm", ["crm", "api", "v1", "service-activations", "90", "submit"], "POST"),
    false
  );

  // Path traversal protection
  assert.equal(hasSafePathSegments(["crm", "..", "admin"]), false);
  assert.equal(hasSafePathSegments(["crm", "api", "v1"]), true);
  assert.equal(isAllowedProxyRoute("crm", ["crm", "..", "customers"], "GET"), false);
});

test("Customer isolation blocks cross-subscriber tampering and allows alternate-MSISDN voucher recharge", () => {
  const sessionMsisdn = "6745550101";

  // 1. Packs profile mismatch
  assert.equal(
    enforceCustomerIsolation({
      service: "packs",
      pathSegments: ["api", "subscribers", "6745559999", "profile"],
      searchParams: new URLSearchParams(),
      sessionMsisdn,
    }).allowed,
    false
  );
  assert.equal(
    enforceCustomerIsolation({
      service: "packs",
      pathSegments: ["api", "subscribers", "+6745550101", "profile"],
      searchParams: new URLSearchParams(),
      sessionMsisdn,
    }).allowed,
    true
  );

  // 2. ABMF ledger mismatch
  assert.equal(
    enforceCustomerIsolation({
      service: "mobility",
      pathSegments: ["api", "ledger", "msisdn", "6745559999"],
      searchParams: new URLSearchParams(),
      sessionMsisdn,
    }).allowed,
    false
  );

  // 3. CRM customer search keyword mismatch
  assert.equal(
    enforceCustomerIsolation({
      service: "crm",
      pathSegments: ["crm", "api", "v1", "customers", "search"],
      searchParams: new URLSearchParams({ keyword: "6745559999" }),
      sessionMsisdn,
    }).allowed,
    false
  );
  assert.equal(
    enforceCustomerIsolation({
      service: "crm",
      pathSegments: ["crm", "api", "v1", "customers", "search"],
      searchParams: new URLSearchParams({ keyword: "6745550101" }),
      sessionMsisdn,
    }).allowed,
    true
  );

  // 4. Service activation initiate MSISDN tampering
  assert.equal(
    enforceCustomerIsolation({
      service: "crm",
      pathSegments: ["crm", "api", "v1", "service-activations", "initiate"],
      searchParams: new URLSearchParams(),
      bodyText: JSON.stringify({ characteristics: { msisdn: "6745559999" } }),
      sessionMsisdn,
    }).allowed,
    false
  );

  // 5. Gift credit gifter spoofing
  assert.equal(
    enforceCustomerIsolation({
      service: "mobility",
      pathSegments: ["rest-services", "generic", "giftCredit"],
      searchParams: new URLSearchParams(),
      bodyText: "gifteeSubscriptionIdentifier=6745550102&gifterSubscriptionIdentifier=6745559999&BankTypeToCredit=WalletBank%3B%3B5",
      sessionMsisdn,
    }).allowed,
    false
  );
  assert.equal(
    enforceCustomerIsolation({
      service: "mobility",
      pathSegments: ["rest-services", "generic", "giftCredit"],
      searchParams: new URLSearchParams(),
      bodyText: "gifteeSubscriptionIdentifier=6745550102&gifterSubscriptionIdentifier=6745550101&BankTypeToCredit=WalletBank%3B%3B5",
      sessionMsisdn,
    }).allowed,
    true
  );

  // 6. Voucher recharge explicitly permits gifting to another subscriber MSISDN
  assert.equal(
    enforceCustomerIsolation({
      service: "mobility",
      pathSegments: ["rest-services", "vms", "recharge"],
      searchParams: new URLSearchParams(),
      bodyText: "msisdn=6745550102&pin=99887766",
      sessionMsisdn,
    }).allowed,
    true
  );
});

test("Rate limiter throttles excessive attempts and sanitizeNextPath prevents open redirects", () => {
  clearRateLimitStoreForTests();
  assert.equal(checkRateLimit("test:otp", 2, 60_000).allowed, true);
  assert.equal(checkRateLimit("test:otp", 2, 60_000).allowed, true);
  const blocked = checkRateLimit("test:otp", 2, 60_000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSec >= 1);

  assert.equal(sanitizeNextPath("/portal/recharge"), "/portal/recharge");
  assert.equal(sanitizeNextPath("https://evil.example"), "/portal/dashboard");
  assert.equal(sanitizeNextPath("//evil.example"), "/portal/dashboard");
  assert.equal(sanitizeNextPath("/\\evil"), "/portal/dashboard");
});

test("resolveUpstreamUrl honors TELETOK_ORIGIN vs TELETOK_USE_DIRECT_UPSTREAMS and strips proxy prefix", () => {
  const prevOrigin = process.env.TELETOK_ORIGIN;
  const prevDirect = process.env.TELETOK_USE_DIRECT_UPSTREAMS;
  try {
    process.env.TELETOK_ORIGIN = "https://selfcare.teletok.net";
    process.env.TELETOK_USE_DIRECT_UPSTREAMS = "false";
    assert.equal(
      resolveUpstreamUrl("crm", ["crm", "api", "v1", "customers", "search"], "?keyword=123"),
      "https://selfcare.teletok.net/api/proxy/crm/crm/api/v1/customers/search?keyword=123"
    );

    process.env.TELETOK_USE_DIRECT_UPSTREAMS = "true";
    assert.equal(
      resolveUpstreamUrl("crm", ["crm", "api", "v1", "customers", "search"], "?keyword=123"),
      "http://172.18.12.120:8088/crm/api/v1/customers/search?keyword=123"
    );
  } finally {
    if (prevOrigin === undefined) delete process.env.TELETOK_ORIGIN;
    else process.env.TELETOK_ORIGIN = prevOrigin;
    if (prevDirect === undefined) delete process.env.TELETOK_USE_DIRECT_UPSTREAMS;
    else process.env.TELETOK_USE_DIRECT_UPSTREAMS = prevDirect;
  }
});

test("getMerchantConfig rejects missing or placeholder merchant reference", () => {
  const prev = process.env.RECHARGE_MERCHANT_USER_REF;
  try {
    delete process.env.RECHARGE_MERCHANT_USER_REF;
    assert.equal(getMerchantConfig().merchantUserRef, null);
    process.env.RECHARGE_MERCHANT_USER_REF = "usr_merchant_reference";
    assert.equal(getMerchantConfig().merchantUserRef, null);
    process.env.RECHARGE_MERCHANT_USER_REF = "usr_live_merchant_42";
    assert.equal(getMerchantConfig().merchantUserRef, "usr_live_merchant_42");
  } finally {
    if (prev === undefined) delete process.env.RECHARGE_MERCHANT_USER_REF;
    else process.env.RECHARGE_MERCHANT_USER_REF = prev;
  }
});
