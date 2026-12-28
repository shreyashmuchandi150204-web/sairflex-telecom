import { NextRequest, NextResponse } from "next/server";
import {
  JWT_COOKIE_NAME,
  MSISDN_COOKIE_NAME,
  resolveUpstreamUrl,
} from "@/lib/server/teletok-config";
import { checkRateLimit } from "@/lib/server/security";

function extractToken(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") return null;
  const root = payload as Record<string, unknown>;
  const data =
    root.data && typeof root.data === "object"
      ? (root.data as Record<string, unknown>)
      : null;

  const keys = ["token", "accessToken", "access_token", "jwt", "bearerToken"];
  for (const key of keys) {
    const rootVal = root[key];
    if (typeof rootVal === "string" && rootVal.trim().length > 0) {
      return rootVal.trim();
    }
    const dataVal = data?.[key];
    if (typeof dataVal === "string" && dataVal.trim().length > 0) {
      return dataVal.trim();
    }
  }
  return null;
}

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") || "unknown";
}

function isHttpsRequest(req: NextRequest): boolean {
  if (req.nextUrl.protocol === "https:") return true;
  const proto = req.headers.get("x-forwarded-proto");
  return proto?.split(",")[0]?.trim().toLowerCase() === "https";
}

export async function POST(req: NextRequest) {
  let body: {
    username?: string;
    password?: string;
    otp?: string | null;
    mpin?: string | null;
  };

  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON login payload." },
      { status: 400 }
    );
  }

  const username = body.username?.trim();
  if (!username) {
    return NextResponse.json(
      { success: false, message: "Mobile number (MSISDN) is required." },
      { status: 400 }
    );
  }

  const ip = getClientIp(req);
  const rl = checkRateLimit(`login:${ip}:${username}`, 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      {
        success: false,
        code: "RATE_LIMITED",
        message: "Too many login attempts. Please wait a moment and try again.",
      },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  const upstreamUrl = resolveUpstreamUrl(
    "auth",
    ["auth", "loginComposite"],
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
      },
      body: JSON.stringify({
        username,
        password: body.password ?? "",
        otp: body.otp ?? null,
        mpin: body.mpin ?? null,
      }),
      signal: controller.signal,
      cache: "no-store",
    });

    const rawText = await upstreamRes.text();
    const contentType = upstreamRes.headers.get("content-type") || "";
    if (
      contentType.toLowerCase().includes("text/html") ||
      rawText.trimStart().toLowerCase().startsWith("<!doctype html") ||
      rawText.trimStart().toLowerCase().startsWith("<html")
    ) {
      return NextResponse.json(
        {
          success: false,
          code: "SPA_FALLBACK",
          message: "Auth upstream returned HTML instead of JSON.",
        },
        { status: 502 }
      );
    }

    let parsed: Record<string, unknown> | null = null;
    try {
      parsed = JSON.parse(rawText) as Record<string, unknown>;
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid JSON received from auth server." },
        { status: 502 }
      );
    }

    if (!upstreamRes.ok || parsed?.success === false) {
      const msg =
        (typeof parsed?.message === "string" && parsed.message) ||
        (typeof parsed?.error === "string" && parsed.error) ||
        "Authentication failed. Verify your credentials and try again.";
      return NextResponse.json(
        { success: false, message: msg },
        { status: upstreamRes.ok ? 401 : upstreamRes.status }
      );
    }

    const token = extractToken(parsed);
    if (!token) {
      return NextResponse.json(
        {
          success: false,
          message: "Authentication succeeded but no customer JWT was returned.",
        },
        { status: 502 }
      );
    }

    const res = NextResponse.json({
      success: true,
      authenticated: true,
      msisdn: username,
    });

    const secure = process.env.NODE_ENV === "production" && isHttpsRequest(req);
    res.cookies.set(JWT_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure,
      path: "/",
      maxAge: 60 * 60 * 12,
    });
    res.cookies.set(MSISDN_COOKIE_NAME, username, {
      httpOnly: true,
      sameSite: "lax",
      secure,
      path: "/",
      maxAge: 60 * 60 * 12,
    });

    return res;
  } catch (err) {
    const isAbort = err instanceof Error && err.name === "AbortError";
    return NextResponse.json(
      {
        success: false,
        code: isAbort ? "UPSTREAM_TIMEOUT" : "UPSTREAM_UNREACHABLE",
        message: isAbort
          ? "Authentication request timed out."
          : "Unable to connect to authentication service.",
      },
      { status: isAbort ? 504 : 502 }
    );
  } finally {
    clearTimeout(timer);
  }
}
