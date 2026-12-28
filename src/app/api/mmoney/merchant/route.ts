import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  getMerchantConfig,
  JWT_COOKIE_NAME,
  MSISDN_COOKIE_NAME,
  resolveUpstreamUrl,
} from "@/lib/server/teletok-config";
import { checkRateLimit } from "@/lib/server/security";

export async function POST(req: NextRequest) {
  const cookieStore = await cookies();
  const jwt = cookieStore.get(JWT_COOKIE_NAME)?.value;
  const sessionMsisdn = cookieStore.get(MSISDN_COOKIE_NAME)?.value;

  if (!jwt || !sessionMsisdn) {
    return NextResponse.json(
      { success: false, message: "Customer session expired or missing. Please sign in again." },
      { status: 401 }
    );
  }

  const rl = checkRateLimit(`merchant:${sessionMsisdn}`, 5, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      {
        success: false,
        code: "RATE_LIMITED",
        message: "Too many payment requests. Reconcile transaction history before retrying.",
      },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  const merchant = getMerchantConfig();
  if (!merchant.merchantUserRef) {
    return NextResponse.json(
      {
        success: false,
        code: "MERCHANT_CONFIG_MISSING",
        message:
          "Merchant payment is blocked because RECHARGE_MERCHANT_USER_REF is not configured on the server.",
      },
      { status: 400 }
    );
  }

  let body: {
    senderUserRef?: string;
    amount?: number;
    pin?: string;
    requestId?: string;
    currency?: string;
  };

  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON payment payload." },
      { status: 400 }
    );
  }

  const senderUserRef = body.senderUserRef?.trim();
  const amount = Number(body.amount);
  const pin = body.pin?.trim() || "";

  if (!senderUserRef) {
    return NextResponse.json(
      { success: false, message: "Wallet senderUserRef is required." },
      { status: 400 }
    );
  }
  if (!Number.isFinite(amount) || amount <= 0) {
    return NextResponse.json(
      { success: false, message: "Payment amount must be greater than zero." },
      { status: 400 }
    );
  }
  if (!/^\d{4,6}$/.test(pin)) {
    return NextResponse.json(
      { success: false, message: "Transaction PIN must be 4 to 6 digits." },
      { status: 400 }
    );
  }

  const requestId =
    body.requestId?.trim() ||
    `SLF-PAY-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  const upstreamUrl = resolveUpstreamUrl(
    "mmoney",
    ["mmoney", "api", "v1", "payments", "merchant"],
    ""
  );

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15_000);

  try {
    const upstreamRes = await fetch(upstreamUrl, {
      method: "POST",
      headers: {
        Accept: "*/*",
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwt}`,
        "X-Request-ID": requestId,
      },
      body: JSON.stringify({
        transactionType: "P2M_PAYMENT",
        senderUserRef,
        receiverUserRef: merchant.merchantUserRef,
        merchantId: merchant.merchantId,
        amount,
        currency: body.currency?.trim() || merchant.currency,
        pin,
        channel: "APP",
      }),
      signal: controller.signal,
      cache: "no-store",
    });

    const rawText = await upstreamRes.text();
    const resContentType = upstreamRes.headers.get("content-type") || "application/json";

    if (
      resContentType.toLowerCase().includes("text/html") ||
      rawText.trimStart().toLowerCase().startsWith("<!doctype html") ||
      rawText.trimStart().toLowerCase().startsWith("<html")
    ) {
      return NextResponse.json(
        {
          success: false,
          code: "SPA_FALLBACK",
          requestId,
          message: "Payment upstream returned HTML instead of JSON.",
        },
        { status: 502 }
      );
    }

    return new NextResponse(rawText, {
      status: upstreamRes.status,
      headers: {
        "Content-Type": resContentType,
        "X-Request-ID": requestId,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    const isAbort = err instanceof Error && err.name === "AbortError";
    return NextResponse.json(
      {
        success: false,
        code: isAbort ? "UPSTREAM_TIMEOUT" : "UPSTREAM_UNREACHABLE",
        requestId,
        message: isAbort
          ? "Merchant payment request timed out. Reconcile transaction history before retrying."
          : "Unable to reach mobile-money payment service.",
      },
      { status: isAbort ? 504 : 502 }
    );
  } finally {
    clearTimeout(timer);
  }
}
