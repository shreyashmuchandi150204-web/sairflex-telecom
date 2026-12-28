import assert from "node:assert/strict";
import test from "node:test";
import { ApiError, apiRequest, onUnauthorized } from "../src/lib/api/client";
import {
  clearCachedSessionContext,
  generateOtp,
  loginWithMpin,
  loginWithOtp,
} from "../src/lib/api/authApi";
import { filterBundlesForSim, getSimByImsi } from "../src/lib/api/inventoryApi";
import {
  assertSuccessfulVoucherRecharge,
  fetchLedgerTransactions,
  getMobilitySubscriberProfile,
  getPackCatalogDetail,
  getSubscriberProfile,
  giftWalletCredit,
  rechargeVoucher,
} from "../src/lib/api/mobilityApi";
import {
  fetchActiveMobilityBundles,
  initiateServiceActivation,
  resolveCustomerId,
  submitServiceActivation,
} from "../src/lib/api/crmApi";
import {
  checkSingleOrderStatus,
  mapTrackingStatus,
  pollServiceOrderStatus,
} from "../src/lib/api/rechargeTracking";
import {
  getCustomerWallet,
  getFwaPlans,
  getMobileMoneyTransactions,
  payMerchantFwa,
  setTransactionPin,
} from "../src/lib/api/walletApi";
import type { MobilityBundle } from "../src/lib/api/types";

test("Authentication: OTP generation, OTP login, and MPIN login payloads match guide", async () => {
  const originalFetch = globalThis.fetch;
  const requests: Array<{ url: string; method: string; body?: string }> = [];
  clearCachedSessionContext();

  try {
    globalThis.fetch = async (input, init) => {
      requests.push({
        url: String(input),
        method: init?.method || "GET",
        body: typeof init?.body === "string" ? init.body : undefined,
      });
      if (String(input).includes("/otp/generate")) {
        return new Response(JSON.stringify({ success: true, message: "OTP sent" }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      return new Response(JSON.stringify({ authenticated: true, msisdn: "6745550101" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    };

    const otpGen = await generateOtp("6745550101");
    assert.equal(otpGen.message, "OTP sent");
    assert.ok(requests[0].url.endsWith("/api/proxy/auth/auth/otp/generate?username=6745550101"));
    assert.equal(requests[0].method, "POST");

    const otpSession = await loginWithOtp("6745550101", "123456");
    assert.equal(otpSession.authenticated, true);
    assert.deepEqual(JSON.parse(requests[1].body || "{}"), {
      username: "6745550101",
      password: "",
      otp: "123456",
      mpin: null,
    });

    const mpinSession = await loginWithMpin("6745550101", "4321");
    assert.equal(mpinSession.authenticated, true);
    assert.deepEqual(JSON.parse(requests[2].body || "{}"), {
      username: "6745550101",
      password: "",
      otp: null,
      mpin: "4321",
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("CRM customer ID resolution blocks invalid/missing IDs and does not use ABMF subscriberId", async () => {
  const originalFetch = globalThis.fetch;
  clearCachedSessionContext();
  try {
    globalThis.fetch = async () =>
      new Response(
        JSON.stringify({
          data: [{ customerId: 42, subscriberId: 999, msisdn: "6745550101", firstName: "Lia" }],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );

    const cust = await resolveCustomerId("6745550101");
    assert.equal(cust.customerId, "42");

    globalThis.fetch = async () =>
      new Response(JSON.stringify({ data: [] }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });

    await assert.rejects(
      () => resolveCustomerId("6745550101"),
      (err: unknown) => err instanceof ApiError && err.code === "NOT_FOUND"
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("IMSI resolution supports supi fallback and SIM inventory supports nested wrapper", async () => {
  const originalFetch = globalThis.fetch;
  try {
    globalThis.fetch = async (input) => {
      if (String(input).includes("/packs/api/subscribers/")) {
        return new Response(
          JSON.stringify({
            subscriber: { subscriberId: 12, msisdn: "6745550101", supi: "imsi-536010000000123" },
            wallets: [],
            buckets: [],
            packs: [],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      return new Response(
        JSON.stringify({
          data: { sim: { iccid: "896740001", imsi: "536010000000123", serviceType: "DATA_ONLY" } },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    };

    const profile = await getSubscriberProfile("6745550101");
    assert.equal(profile.imsi, "536010000000123");
    assert.equal(profile.subscriberId, 12);

    const sim = await getSimByImsi("536010000000123");
    assert.equal(sim.serviceType, "DATA_ONLY");
    assert.equal(sim.iccid, "896740001");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Bundle catalog fetches all pages, sums offerings with pricing fallback, and excludes WALLET prefix", async () => {
  const originalFetch = globalThis.fetch;
  try {
    globalThis.fetch = async (input) => {
      const url = String(input);
      if (url.includes("page=0")) {
        return new Response(
          JSON.stringify({
            totalPages: 2,
            content: [
              {
                id: 25,
                name: "Data 10GB",
                status: "ACTIVE",
                offerings: [{ priceList: [{ price: 15, currency: "NZD" }], productSpecification: { serviceType: "MOBILE" }, benefitType: "DATA" }],
              },
              {
                id: 26,
                name: "WALLET Recharge 50",
                status: "ACTIVE",
                offerings: [{ priceList: [{ price: 50, currency: "NZD" }], productSpecification: { serviceType: "MOBILE" } }],
              },
            ],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      return new Response(
        JSON.stringify({
          totalPages: 2,
          content: [
            {
              id: 27,
              name: "Voice + Data Combo",
              status: "ACTIVE",
              offerings: [
                { priceList: [], pricing: [{ amount: 12, currency: "NZD" }], productSpecification: { serviceType: "MOBILE" }, benefits: ["DATA", "VOICE"] },
                { priceList: [{ price: 3, currency: "NZD" }], productSpecification: { serviceType: "MOBILE" }, benefits: ["SMS"] },
              ],
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    };

    const bundles = await fetchActiveMobilityBundles();
    assert.equal(bundles.length, 2);
    assert.equal(bundles[0].amount, 15);
    assert.equal(bundles[1].amount, 15);

    const recommendedDataOnly = filterBundlesForSim(bundles, "DATA_ONLY", "recommended");
    assert.deepEqual(recommendedDataOnly.map((b) => b.id), [25]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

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

  assert.deepEqual(filterBundlesForSim(bundles, "DATA_ONLY", "recommended").map((b) => b.id), [1]);
  assert.deepEqual(filterBundlesForSim(bundles, "DATA_ONLY", "all").map((b) => b.id), [1, 2]);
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

test("apiRequest handles 400, 401, 403, 404, 405, 500, timeout, HTML SPA fallback, and invalid JSON", async () => {
  const originalFetch = globalThis.fetch;
  let unauthorizedCount = 0;
  const unsub = onUnauthorized(() => {
    unauthorizedCount++;
  });

  try {
    for (const [status, expectedCode] of [
      [400, "BAD_REQUEST"],
      [401, "UNAUTHORIZED"],
      [403, "FORBIDDEN"],
      [404, "NOT_FOUND"],
      [405, "METHOD_NOT_ALLOWED"],
      [500, "SERVER_ERROR"],
    ] as const) {
      globalThis.fetch = async () =>
        new Response(JSON.stringify({ message: `Err ${status}` }), {
          status,
          headers: { "Content-Type": "application/json" },
        });
      await assert.rejects(
        () => apiRequest("/api/proxy/crm/test"),
        (err: unknown) => err instanceof ApiError && err.code === expectedCode && err.status === status
      );
    }
    assert.equal(unauthorizedCount, 1);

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
      new Response("{bad-json", {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    await assert.rejects(
      () => apiRequest("/api/proxy/crm/test"),
      (err: unknown) => err instanceof ApiError && err.code === "INVALID_JSON"
    );

    globalThis.fetch = async () => {
      const err = new Error("Aborted");
      err.name = "AbortError";
      throw err;
    };
    await assert.rejects(
      () => apiRequest("/api/proxy/crm/test"),
      (err: unknown) => err instanceof ApiError && err.code === "TIMEOUT"
    );
  } finally {
    unsub();
    globalThis.fetch = originalFetch;
  }
});

test("Simulated Mobility initiate -> submit -> tracking uses exact documented contract & handles pending abort", async () => {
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
      msisdn: "6745550101",
      bundleId: 25,
      bundleName: "Data 10GB",
      amount: 15,
      imsi: "536010000000123",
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

    const abortController = new AbortController();
    abortController.abort();
    const paused = await pollServiceOrderStatus(sub.tmfOrderId, { signal: abortController.signal });
    assert.equal(paused.state, "PENDING");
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

    const vRes = await rechargeVoucher("6745550101", "12345678");
    assert.equal(vRes.success, true);
    assert.equal(captured[0].contentType, "application/x-www-form-urlencoded");
    assert.ok(captured[0].body.includes("msisdn=6745550101"));
    assert.ok(captured[0].body.includes("pin=12345678"));

    const gRes = await giftWalletCredit({
      gifteeMsisdn: "6745550102",
      gifterMsisdn: "6745550101",
      amount: 5,
    });
    assert.equal(gRes.success, true);
    assert.equal(captured[1].contentType, "application/x-www-form-urlencoded");
    assert.ok(captured[1].body.includes("BankTypeToCredit=WalletBank%3B%3B5"));
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Simulated FWA catalog, wallet, transaction PIN, merchant payment, and ledgers", async () => {
  const originalFetch = globalThis.fetch;
  try {
    globalThis.fetch = async (input) => {
      const url = String(input);
      if (url.includes("/ftth/plans")) {
        return new Response(
          JSON.stringify({ content: [{ id: 101, planName: "FWA Unlimited", monthlyFee: 25, currency: "NZD" }] }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      if (url.includes("/customer/wallet")) {
        return new Response(
          JSON.stringify({ data: { walletId: 7, userRef: "usr_cust_1", status: "ACTIVE", balance: 80, currency: "NZD" } }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      if (url.includes("/security/pin")) {
        return new Response(JSON.stringify({ success: true, message: "PIN updated" }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      if (url.includes("/api/mmoney/merchant")) {
        return new Response(JSON.stringify({ success: true, data: { reference: "MNY-12" } }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      if (url.includes("/customer/transactions")) {
        return new Response(
          JSON.stringify({ content: [{ id: "tx1", transactionType: "P2M_PAYMENT", status: "SUCCESS", amount: 25, currency: "NZD" }] }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      if (url.includes("/packs/catalog/")) {
        return new Response(JSON.stringify({ id: 55, name: "HikuUli 10GB" }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      if (url.includes("/mobility/api/ledger/")) {
        return new Response(
          JSON.stringify([{ id: "L1", type: "DEBIT", description: "Bundle Purchase", amount: 15, currency: "NZD" }]),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      return new Response(
        JSON.stringify({
          subscriber: { subscriberId: 12, msisdn: "6745550101", imsi: "536010000000123" },
          wallets: [{ name: "Main", balance: 12.5, currency: "NZD" }],
          buckets: [{ id: "b1", sourceId: "pi1", remaining: 8, total: 10, unit: "GB" }],
          packs: [{ packInstanceId: "pi1", packId: 55, status: "ACTIVE" }],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    };

    const plans = await getFwaPlans();
    assert.equal(plans[0].name, "FWA Unlimited");

    const wallet = await getCustomerWallet();
    assert.equal(wallet.senderUserRef, "usr_cust_1");
    assert.equal(wallet.status, "ACTIVE");

    await assert.rejects(() => setTransactionPin({ pin: "123" }), ApiError);
    const pinRes = await setTransactionPin({ pin: "123456" });
    assert.equal(pinRes.message, "PIN updated");

    const payRes = await payMerchantFwa({ senderUserRef: wallet.senderUserRef, amount: 25, pin: "123456" });
    assert.equal(payRes.reference, "MNY-12");

    const mmTx = await getMobileMoneyTransactions(0, 20);
    assert.equal(mmTx[0].type, "P2M_PAYMENT");

    const mobProfile = await getMobilitySubscriberProfile("6745550101");
    assert.equal(mobProfile.packs.length, 1);

    const cat = await getPackCatalogDetail(55);
    assert.equal(cat.name, "HikuUli 10GB");

    const ledger = await fetchLedgerTransactions("6745550101");
    assert.equal(ledger[0].type, "DEBIT");
  } finally {
    globalThis.fetch = originalFetch;
  }
});
