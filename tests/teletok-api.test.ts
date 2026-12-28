import assert from "node:assert/strict";
import test from "node:test";
import { ApiError, apiRequest, onUnauthorized } from "../src/lib/api/client";
import { filterBundlesForSim } from "../src/lib/api/inventoryApi";
import {
  assertSuccessfulVoucherRecharge,
  giftWalletCredit,
  rechargeVoucher,
} from "../src/lib/api/mobilityApi";
import {
  initiateServiceActivation,
  submitServiceActivation,
} from "../src/lib/api/crmApi";
import {
  checkSingleOrderStatus,
  mapTrackingStatus,
} from "../src/lib/api/rechargeTracking";
import { getMerchantConfig } from "../src/lib/server/teletok-config";
import type { MobilityBundle } from "../src/lib/api/types";

test("mapTrackingStatus maps all documented terminal and pending statuses", () => {
  for (const s of ["COMPLETED", "COMPLETE", "SUCCESS", "SUCCESSFUL", "FULFILLED"]) {
    assert.equal(mapTrackingStatus(s), "COMPLETED");
  }
  for (const s of ["FAILED", "FAILURE", "ERROR", "REJECTED", "CANCELLED", "CANCELED", "ABORTED"]) {
    assert.equal(mapTrackingStatus(s), "FAILED");
  }
  for (const s of ["", "IN_PROGRESS", "ORDER_SUBMITTED", "QUEUED", undefined]) {
    assert.equal(mapTrackingStatus(s), "PENDING");
  }
});

test("filterBundlesForSim enforces DATA_ONLY benefits and WALLET exclusion", () => {
  const bundles: MobilityBundle[] = [
    { id: 1, name: "Data 5GB", status: "ACTIVE", serviceTypes: ["MOBILE"], benefits: ["DATA"], amount: 10, currency: "NZD", offeringsCount: 1 },
    { id: 2, name: "Combo Pack", status: "ACTIVE", serviceTypes: ["MOBILE"], benefits: ["DATA", "VOICE", "SMS"], amount: 15, currency: "NZD", offeringsCount: 1 },
    { id: 3, name: "WALLET Topup 20", status: "ACTIVE", serviceTypes: ["MOBILE"], benefits: ["DATA"], amount: 20, currency: "NZD", offeringsCount: 1 },
  ];

  const recommended = filterBundlesForSim(bundles, "DATA_ONLY", "recommended");
  assert.deepEqual(recommended.map((b) => b.id), [1]);

  const allPlans = filterBundlesForSim(bundles, "DATA_ONLY", "all");
  assert.deepEqual(allPlans.map((b) => b.id), [1, 2]);
});

test("assertSuccessfulVoucherRecharge rejects business-level failure on HTTP 200", () => {
  assert.throws(
    () => assertSuccessfulVoucherRecharge({ success: false, message: "Invalid voucher" }),
    (err: unknown) => err instanceof ApiError && err.message.includes("Invalid voucher")
  );
  assert.throws(
    () => assertSuccessfulVoucherRecharge({ data: { rechargeStatus: "FAILED", message: "Voucher already used" } }),
    (err: unknown) => err instanceof ApiError
  );
  const ok = assertSuccessfulVoucherRecharge({ data: { status: "OK", reference: "VMS-991" }, message: "Credited" });
  assert.equal(ok.reference, "VMS-991");
});

test("apiRequest handles HTML SPA fallback, 401 unauthorized, and invalid JSON", async () => {
  const originalFetch = globalThis.fetch;
  let unauthorizedCount = 0;
  const unsub = onUnauthorized(() => {
    unauthorizedCount++;
  });

  try {
    globalThis.fetch = async () =>
      new Response("<!DOCTYPE html><html><body>SPA</body></html>", {
        status: 200,
        headers: { "Content-Type": "text/html" },
      });
    await assert.rejects(
      () => apiRequest("/api/proxy/crm/test"),
      (err: unknown) => err instanceof ApiError && err.code === "SPA_FALLBACK"
    );

    globalThis.fetch = async () =>
      new Response(JSON.stringify({ message: "Expired JWT" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    await assert.rejects(
      () => apiRequest("/api/proxy/crm/test"),
      (err: unknown) => err instanceof ApiError && err.code === "UNAUTHORIZED"
    );
    assert.equal(unauthorizedCount, 1);

    globalThis.fetch = async () =>
      new Response("{bad-json", {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    await assert.rejects(
      () => apiRequest("/api/proxy/crm/test"),
      (err: unknown) => err instanceof ApiError && err.code === "INVALID_JSON"
    );
  } finally {
    unsub();
    globalThis.fetch = originalFetch;
  }
});

test("Simulated Mobility initiate -> submit -> tracking uses exact documented contract", async () => {
  const originalFetch = globalThis.fetch;
  const calls: Array<{ url: string; method: string; headers: Record<string, string>; body?: string }> = [];

  try {
    globalThis.fetch = async (input, init) => {
      const url = String(input);
      const method = init?.method || "GET";
      const headers = (init?.headers || {}) as Record<string, string>;
      const body = typeof init?.body === "string" ? init.body : undefined;
      calls.push({ url, method, headers, body });

      if (url.endsWith("/service-activations/initiate")) {
        return new Response(
          JSON.stringify({
            success: true,
            correlationId: headers["X-Correlation-Id"],
            data: { status: "INITIATED", activationId: 90, activationReference: "ACT-90" },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      if (url.endsWith("/service-activations/90/submit")) {
        return new Response(
          JSON.stringify({
            success: true,
            data: { status: "ORDER_SUBMITTED", tmfOrderId: "TMF-555" },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      return new Response(
        JSON.stringify({
          success: true,
          data: { status: "COMPLETED", serviceOrderId: "TMF-555" },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    };

    const init = await initiateServiceActivation({
      customerId: "15",
      msisdn: "6421000000",
      bundleId: 25,
      bundleName: "HikuUli",
      amount: 15,
      imsi: "530010000000001",
    });
    assert.equal(init.activationId, "90");

    const initBody = JSON.parse(calls[0].body || "{}");
    assert.equal(initBody.workflowKey, "NEW_PLAN_CHANGE");
    assert.equal(initBody.customerId, "15");
    assert.equal(calls[0].headers["X-Correlation-Id"], initBody.externalId);
    assert.equal(initBody.characteristics.paymentType, "WALLET");
    assert.equal(initBody.characteristics.action, "unbar");

    const sub = await submitServiceActivation(init.activationId, init.correlationId);
    assert.equal(sub.tmfOrderId, "TMF-555");
    assert.equal(calls[1].method, "PUT");
    assert.equal(calls[1].body, undefined);
    assert.equal(calls[1].headers["X-Correlation-Id"], init.correlationId);

    const track = await checkSingleOrderStatus(sub.tmfOrderId);
    assert.equal(track.state, "COMPLETED");
    assert.equal(track.serviceOrderId, "TMF-555");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Simulated voucher recharge and giftCredit send application/x-www-form-urlencoded", async () => {
  const originalFetch = globalThis.fetch;
  const captured: Array<{ url: string; contentType: string; body: string }> = [];

  try {
    globalThis.fetch = async (input, init) => {
      const headers = (init?.headers || {}) as Record<string, string>;
      captured.push({
        url: String(input),
        contentType: headers["Content-Type"] || "",
        body: String(init?.body || ""),
      });
      return new Response(JSON.stringify({ success: true, reference: "REF-1" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    };

    const vRes = await rechargeVoucher("6421000000", "12345678");
    assert.equal(vRes.success, true);
    assert.equal(captured[0].contentType, "application/x-www-form-urlencoded");
    assert.ok(captured[0].body.includes("msisdn=6421000000"));
    assert.ok(captured[0].body.includes("pin=12345678"));

    const gRes = await giftWalletCredit({
      gifteeMsisdn: "6421000001",
      gifterMsisdn: "6421000000",
      amount: 5,
    });
    assert.equal(gRes.success, true);
    assert.equal(captured[1].contentType, "application/x-www-form-urlencoded");
    assert.ok(captured[1].body.includes("BankTypeToCredit=WalletBank%3B%3B5"));
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("getMerchantConfig blocks placeholder merchant reference", () => {
  const prev = process.env.RECHARGE_MERCHANT_USER_REF;
  try {
    process.env.RECHARGE_MERCHANT_USER_REF = "usr_merchant_reference";
    const cfg = getMerchantConfig();
    assert.equal(cfg.merchantUserRef, null);
    assert.equal(cfg.merchantId, 3);
  } finally {
    if (prev === undefined) delete process.env.RECHARGE_MERCHANT_USER_REF;
    else process.env.RECHARGE_MERCHANT_USER_REF = prev;
  }
});
