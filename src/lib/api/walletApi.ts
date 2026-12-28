import { apiRequest, ApiError } from "./client";
import type {
  FwaPlan,
  MerchantPaymentResult,
  MobileMoneyTransaction,
  MobileMoneyWallet,
} from "./types";

function extractArray(payload: unknown, keys: string[]): Record<string, unknown>[] {
  if (Array.isArray(payload)) {
    return payload.filter((x): x is Record<string, unknown> => Boolean(x && typeof x === "object"));
  }
  if (!payload || typeof payload !== "object") return [];
  const root = payload as Record<string, unknown>;
  for (const key of keys) {
    const val = root[key];
    if (Array.isArray(val)) {
      return val.filter((x): x is Record<string, unknown> => Boolean(x && typeof x === "object"));
    }
    if (val && typeof val === "object") {
      const nested = val as Record<string, unknown>;
      for (const innerKey of keys) {
        if (Array.isArray(nested[innerKey])) {
          return (nested[innerKey] as unknown[]).filter(
            (x): x is Record<string, unknown> => Boolean(x && typeof x === "object")
          );
        }
      }
    }
  }
  return [];
}

/**
 * Phase 7 Step 1: Retrieve FWA plans (first page only, separate from Mobility catalog).
 */
export async function getFwaPlans(): Promise<FwaPlan[]> {
  const payload = await apiRequest<unknown>(
    "/api/proxy/aaa-core/aaa-core/api/v1/ftth/plans?page=0&size=10"
  );
  const rawList = extractArray(payload, ["content", "data", "plans"]);

  return rawList.map((item, idx) => {
    const rawAmount = item.price ?? item.monthlyFee ?? item.amount ?? 0;
    const amount = Number(rawAmount);
    const name =
      (typeof item.name === "string" && item.name) ||
      (typeof item.planName === "string" && item.planName) ||
      (typeof item.displayName === "string" && item.displayName) ||
      `FWA Plan ${idx + 1}`;

    return {
      id: String(item.id ?? item.planId ?? idx + 1),
      name,
      amount: Number.isFinite(amount) ? amount : 0,
      currency: typeof item.currency === "string" ? item.currency : "NZD",
      speedLabel:
        typeof item.speed === "string"
          ? item.speed
          : typeof item.bandwidth === "string"
            ? item.bandwidth
            : undefined,
      description: typeof item.description === "string" ? item.description : undefined,
    };
  });
}

/**
 * Phase 7 Step 2: Read mobile-money customer wallet.
 */
export async function getCustomerWallet(): Promise<MobileMoneyWallet> {
  const payload = await apiRequest<Record<string, unknown>>(
    "/api/proxy/mmoney/mmoney/api/v1/customer/wallet"
  );
  const data =
    payload.data && typeof payload.data === "object"
      ? (payload.data as Record<string, unknown>)
      : payload;

  const senderUserRef =
    (typeof data.userRef === "string" && data.userRef) ||
    (typeof data.senderUserRef === "string" && data.senderUserRef) ||
    (typeof data.userId === "string" && data.userId) ||
    (typeof data.customerRef === "string" && data.customerRef) ||
    "";

  const balanceNum = Number(data.balance ?? data.availableBalance ?? 0);

  return {
    walletId:
      data.walletId !== undefined ? String(data.walletId) : undefined,
    senderUserRef: senderUserRef.trim(),
    status: String(data.status ?? "UNKNOWN").toUpperCase(),
    balance: Number.isFinite(balanceNum) ? balanceNum : 0,
    currency: typeof data.currency === "string" ? data.currency : "NZD",
  };
}

/**
 * Phase 7 Step 3: Set or change wallet transaction PIN (4-6 digits, 6 digits for first-time enrollment).
 */
export async function setTransactionPin(params: {
  pin: string;
  currentPin?: string;
}): Promise<{ message: string }> {
  const pin = params.pin.trim();
  const currentPin = params.currentPin?.trim();

  if (currentPin) {
    if (!/^\d{4,6}$/.test(currentPin) || !/^\d{4,6}$/.test(pin)) {
      throw new ApiError("PIN values must be 4 to 6 digits.", 400, "VALIDATION_ERROR");
    }
  } else if (!/^\d{6}$/.test(pin)) {
    throw new ApiError("First-time transaction PIN enrollment requires a 6-digit PIN.", 400, "VALIDATION_ERROR");
  }

  const body = currentPin ? { currentPin, pin } : { pin };

  const res = await apiRequest<Record<string, unknown>>(
    "/api/proxy/mmoney/mmoney/api/v1/security/pin",
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      allowEmptyResponse: true,
    }
  );

  if (res && res.success === false) {
    throw new ApiError(
      typeof res.message === "string" ? res.message : "Failed to update transaction PIN.",
      400,
      "BAD_REQUEST",
      res
    );
  }

  return {
    message:
      (res && typeof res.message === "string" && res.message) ||
      "Transaction PIN updated successfully.",
  };
}

/**
 * Phase 7 Step 4: Execute FWA merchant payment via server-side /api/mmoney/merchant.
 * Does NOT imply FWA provisioning is complete.
 */
export async function payMerchantFwa(params: {
  senderUserRef: string;
  amount: number;
  pin: string;
  currency?: string;
}): Promise<MerchantPaymentResult> {
  const requestId = `SLF-PAY-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  const res = await apiRequest<Record<string, unknown>>("/api/mmoney/merchant", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      senderUserRef: params.senderUserRef,
      amount: params.amount,
      pin: params.pin,
      currency: params.currency,
      requestId,
    }),
  });

  if (res && res.success === false) {
    throw new ApiError(
      typeof res.message === "string" ? res.message : "Merchant payment failed.",
      400,
      "BAD_REQUEST",
      res
    );
  }

  const data =
    res?.data && typeof res.data === "object"
      ? (res.data as Record<string, unknown>)
      : res;

  const ref =
    (typeof data?.reference === "string" && data.reference) ||
    (typeof data?.transactionId === "string" && data.transactionId) ||
    requestId;

  return {
    success: true,
    requestId,
    reference: ref,
    message:
      "Merchant payment accepted. Note: this confirms payment only and does not automatically prove FWA provisioning completion.",
  };
}

/**
 * Phase 7 Step 6 / Phase 9: Read mobile-money transaction history (separate from ABMF ledger).
 */
export async function getMobileMoneyTransactions(
  page = 0,
  size = 20
): Promise<MobileMoneyTransaction[]> {
  const payload = await apiRequest<unknown>(
    `/api/proxy/mmoney/mmoney/api/v1/customer/transactions?page=${page}&size=${size}`
  );
  const rawList = extractArray(payload, ["content", "data", "transactions"]);

  return rawList.map((item, idx) => ({
    id: String(item.id ?? item.transactionId ?? item.reference ?? idx),
    date: String(item.createdAt ?? item.date ?? item.timestamp ?? ""),
    type: String(item.transactionType ?? item.type ?? "PAYMENT"),
    status: String(item.status ?? "UNKNOWN"),
    amount: Number(item.amount ?? 0),
    currency: typeof item.currency === "string" ? item.currency : "NZD",
    reference:
      typeof item.reference === "string"
        ? item.reference
        : typeof item.transactionId === "string"
          ? item.transactionId
          : undefined,
    description:
      typeof item.description === "string" ? item.description : undefined,
  }));
}
