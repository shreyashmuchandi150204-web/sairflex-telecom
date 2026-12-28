import { apiRequest, ApiError } from "./client";
import type {
  GiftCreditResult,
  LedgerEntry,
  PackCatalogDetail,
  SubscriberProfile,
  VoucherRechargeResult,
} from "./types";

function normalizeProfile(payload: unknown, fallbackMsisdn: string): SubscriberProfile {
  const root = (payload && typeof payload === "object"
    ? payload
    : {}) as Record<string, unknown>;
  const data =
    root.data && typeof root.data === "object"
      ? (root.data as Record<string, unknown>)
      : root;

  const sub =
    data.subscriber && typeof data.subscriber === "object"
      ? (data.subscriber as Record<string, unknown>)
      : data;

  const rawImsi = typeof sub.imsi === "string" ? sub.imsi.trim() : "";
  const rawSupi = typeof sub.supi === "string" ? sub.supi.trim() : "";
  const resolvedImsi =
    rawImsi || (rawSupi.startsWith("imsi-") ? rawSupi.slice(5) : rawSupi) || undefined;

  return {
    subscriberId:
      typeof sub.subscriberId === "number" || typeof sub.subscriberId === "string"
        ? sub.subscriberId
        : undefined,
    msisdn: typeof sub.msisdn === "string" ? sub.msisdn : fallbackMsisdn,
    imsi: resolvedImsi,
    supi: rawSupi || undefined,
    serviceType: typeof sub.serviceType === "string" ? sub.serviceType : undefined,
    status: typeof sub.status === "string" ? sub.status : undefined,
    wallets: Array.isArray(data.wallets) ? (data.wallets as SubscriberProfile["wallets"]) : [],
    buckets: Array.isArray(data.buckets) ? (data.buckets as SubscriberProfile["buckets"]) : [],
    packs: Array.isArray(data.packs) ? (data.packs as SubscriberProfile["packs"]) : [],
  };
}

/**
 * Step 2 (Packs): Resolve subscriber profile and cache IMSI in sessionStorage.
 */
export async function getSubscriberProfile(msisdn: string): Promise<SubscriberProfile> {
  const clean = msisdn.trim();
  const payload = await apiRequest<unknown>(
    `/api/proxy/packs/api/subscribers/${encodeURIComponent(clean)}/profile`
  );
  const profile = normalizeProfile(payload, clean);

  if (profile.imsi && typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem("mobilityImsi", profile.imsi);
    } catch {
      // ignore storage errors
    }
  }
  return profile;
}

/**
 * Step 9 (Mobility): Refresh subscriber profile, balances, and buckets.
 */
export async function getMobilitySubscriberProfile(msisdn: string): Promise<SubscriberProfile> {
  const clean = msisdn.trim();
  const payload = await apiRequest<unknown>(
    `/api/proxy/mobility/api/subscribers/${encodeURIComponent(clean)}/profile`
  );
  return normalizeProfile(payload, clean);
}

/**
 * Step 9 (Pack Catalog): Resolve pack catalog details by packId.
 */
export async function getPackCatalogDetail(packId: string | number): Promise<PackCatalogDetail> {
  const payload = await apiRequest<Record<string, unknown>>(
    `/api/proxy/mobility/api/packs/catalog/${encodeURIComponent(String(packId))}`
  );
  const data =
    payload.data && typeof payload.data === "object"
      ? (payload.data as Record<string, unknown>)
      : payload;

  return {
    packId: String(data.packId ?? data.id ?? packId),
    name:
      (typeof data.name === "string" && data.name) ||
      (typeof data.packName === "string" && data.packName) ||
      `Pack #${packId}`,
    description: typeof data.description === "string" ? data.description : undefined,
    category: typeof data.category === "string" ? data.category : undefined,
    validityDays: typeof data.validityDays === "number" ? data.validityDays : undefined,
    raw: data,
  };
}

/**
 * Step 9 / Transactions: Read ABMF subscriber ledger.
 */
export async function fetchLedgerTransactions(msisdn: string): Promise<LedgerEntry[]> {
  const payload = await apiRequest<unknown>(
    `/api/proxy/mobility/api/ledger/msisdn/${encodeURIComponent(msisdn.trim())}`
  );

  let rawList: unknown[] = [];
  if (Array.isArray(payload)) {
    rawList = payload;
  } else if (payload && typeof payload === "object") {
    const root = payload as Record<string, unknown>;
    const candidate = root.data ?? root.ledger ?? root.transactions ?? root.content ?? [];
    if (Array.isArray(candidate)) rawList = candidate;
  }

  return rawList
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
    .map((item, idx) => ({
      id: String(item.id ?? item.transactionId ?? item.reference ?? idx),
      date: String(item.createdAt ?? item.date ?? item.timestamp ?? ""),
      type: String(item.type ?? item.transactionType ?? item.category ?? "LEDGER"),
      description: String(
        item.description ?? item.comments ?? item.remarks ?? item.narration ?? "Ledger entry"
      ),
      amount: Number(item.amount ?? item.value ?? 0),
      currency: typeof item.currency === "string" ? item.currency : undefined,
      reference:
        typeof item.reference === "string"
          ? item.reference
          : typeof item.transactionId === "string"
            ? item.transactionId
            : undefined,
      balanceAfter:
        typeof item.balanceAfter === "number" ? item.balanceAfter : undefined,
    }));
}

/**
 * Phase 5: Inspect voucher recharge body for business-level failure even on HTTP 200.
 */
export function assertSuccessfulVoucherRecharge(payload: unknown): {
  reference?: string;
  message: string;
} {
  if (!payload || typeof payload !== "object") {
    return { message: "Voucher recharge submitted." };
  }

  const root = payload as Record<string, unknown>;
  const containers = [root];
  for (const key of ["data", "response", "result", "payload"]) {
    const val = root[key];
    if (val && typeof val === "object") {
      containers.push(val as Record<string, unknown>);
    }
  }

  const failureRegex = /(failure|error|invalid|expired|not\s*found|used)/i;

  for (const box of containers) {
    if (box.success === false) {
      const msg =
        (typeof box.message === "string" && box.message) ||
        (typeof box.error === "string" && box.error) ||
        "Voucher recharge was rejected by the server.";
      throw new ApiError(msg, 400, "BAD_REQUEST", payload);
    }

    for (const statusKey of ["status", "state", "trackingStatus", "rechargeStatus"]) {
      const val = box[statusKey];
      if (typeof val === "string" && failureRegex.test(val)) {
        const msg =
          (typeof box.message === "string" && box.message) ||
          `Voucher recharge failed (${val}).`;
        throw new ApiError(msg, 400, "BAD_REQUEST", payload);
      }
    }

    for (const msgKey of ["message", "error", "errorMessage", "description"]) {
      const val = box[msgKey];
      if (typeof val === "string" && failureRegex.test(val)) {
        throw new ApiError(val, 400, "BAD_REQUEST", payload);
      }
    }
  }

  const ref =
    (typeof root.reference === "string" && root.reference) ||
    (typeof root.transactionId === "string" && root.transactionId) ||
    (containers[1] && typeof containers[1].reference === "string"
      ? (containers[1].reference as string)
      : undefined);

  const okMsg =
    (typeof root.message === "string" && root.message) ||
    "Voucher redeemed successfully.";

  return { reference: ref, message: okMsg };
}

/**
 * Phase 5: Voucher recharge (form-urlencoded, msisdn + pin).
 */
export async function rechargeVoucher(
  msisdn: string,
  pin: string
): Promise<VoucherRechargeResult> {
  const cleanMsisdn = msisdn.trim();
  const cleanPin = pin.trim();
  if (!cleanMsisdn || !cleanPin) {
    throw new ApiError("Target MSISDN and voucher PIN are required.", 400, "VALIDATION_ERROR");
  }

  const formBody = new URLSearchParams({
    msisdn: cleanMsisdn,
    pin: cleanPin,
  }).toString();

  const res = await apiRequest<unknown>(
    "/api/proxy/mobility/rest-services/vms/recharge",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formBody,
      allowEmptyResponse: true,
    }
  );

  const validated = assertSuccessfulVoucherRecharge(res);
  return {
    success: true,
    reference: validated.reference,
    message: validated.message,
  };
}

/**
 * Phase 6: Gift WalletBank credit (form-urlencoded, HTTP-level validation only).
 */
export async function giftWalletCredit(params: {
  gifteeMsisdn: string;
  gifterMsisdn: string;
  amount: number;
  comments?: string;
}): Promise<GiftCreditResult> {
  const giftee = params.gifteeMsisdn.trim();
  const gifter = params.gifterMsisdn.trim();
  const amount = Number(params.amount);

  if (!giftee || !gifter) {
    throw new ApiError("Recipient and gifter MSISDNs are required.", 400, "VALIDATION_ERROR");
  }
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new ApiError("Gift amount must be greater than zero.", 400, "VALIDATION_ERROR");
  }

  const commentText =
    params.comments?.trim() ||
    `Gift WalletBank of $${amount} from ${gifter} to ${giftee}`;

  const formBody = new URLSearchParams({
    gifteeSubscriptionIdentifier: giftee,
    gifterSubscriptionIdentifier: gifter,
    BankTypeToCredit: `WalletBank;;${amount}`,
    Comments: commentText,
  }).toString();

  const res = await apiRequest<unknown>(
    "/api/proxy/mobility/rest-services/generic/giftCredit",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formBody,
      allowEmptyResponse: true,
    }
  );

  let reference: string | undefined;
  if (res && typeof res === "object") {
    const rec = res as Record<string, unknown>;
    const rawRef = rec.reference ?? rec.transactionId ?? rec.id;
    if (typeof rawRef === "string" || typeof rawRef === "number") {
      reference = String(rawRef);
    }
  }

  return {
    success: true,
    reference,
    message:
      "Gift credit request accepted at HTTP level. Review the ABMF ledger to confirm the balance movement before retrying.",
  };
}
