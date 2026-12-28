import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  isValidProxyService,
  JWT_COOKIE_NAME,
  MSISDN_COOKIE_NAME,
  resolveUpstreamUrl,
} from "@/lib/server/teletok-config";
import {
  checkRateLimit,
  enforceCustomerIsolation,
  isAllowedProxyRoute,
} from "@/lib/server/security";

const DEFAULT_TIMEOUT_MS = 15_000;
const TRACKING_TIMEOUT_MS = 10_000;

function looksLikeHtmlFallback(contentType: string | null, text: string): boolean {
  if (contentType && contentType.toLowerCase().includes("text/html")) {
    return true;
  }
  const trimmed = text.trimStart().toLowerCase();
  return trimmed.startsWith("<!doctype html") || trimmed.startsWith("<html");
}

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") || "unknown";
}

async function handleProxy(
  req: NextRequest,
  context: { params: Promise<{ service: string; path: string[] }> }
) {
  const { service, path } = await context.params;
  if (!isValidProxyService(service)) {
    return NextResponse.json(
      { success: false, code: "INVALID_PROXY_SERVICE", message: `Unknown proxy service: ${service}` },
      { status: 404 }
    );
  }

  if (!isAllowedProxyRoute(service, path, req.method)) {
    return NextResponse.json(
      {
        success: false,
        code: "FORBIDDEN_PROXY_ROUTE",
        message: "The requested endpoint or HTTP method is not permitted through this proxy.",
      },
      { status: 403 }
    );
  }

  const cookieStore = await cookies();
  const jwtCookie = cookieStore.get(JWT_COOKIE_NAME)?.value;
  const sessionMsisdn = cookieStore.get(MSISDN_COOKIE_NAME)?.value;

  // Rate limit unauthenticated OTP generation requests
  if (service === "auth" && path.join("/") === "auth/otp/generate") {
    const ip = getClientIp(req);
    const username = req.nextUrl.searchParams.get("username")?.trim() || "unknown";
    const rl = checkRateLimit(`otp:${ip}:${username}`, 5, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        {
          success: false,
          code: "RATE_LIMITED",
          message: "Too many OTP requests. Please wait before requesting another OTP.",
        },
        { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
      );
    }
  }

  // All non-auth services require an active HttpOnly customer session
  if (service !== "auth" && (!jwtCookie || !sessionMsisdn)) {
    return NextResponse.json(
      {
        success: false,
        code: "UNAUTHORIZED",
        message: "Customer authentication is required. Please sign in again.",
      },
      { status: 401 }
    );
  }

  const hasBody = !["GET", "HEAD"].includes(req.method.toUpperCase());
  const body = hasBody ? await req.text() : undefined;
  const contentType = req.headers.get("content-type");

  if (service !== "auth" && sessionMsisdn) {
    const isolation = enforceCustomerIsolation({
      service,
      pathSegments: path,
      searchParams: req.nextUrl.searchParams,
      bodyText: body,
      contentType,
      sessionMsisdn,
    });
    if (!isolation.allowed) {
      return NextResponse.json(
        {
          success: false,
          code: "CUSTOMER_ISOLATION_VIOLATION",
          message: isolation.reason || "Access denied for the requested subscriber identifier.",
        },
        { status: 403 }
      );
    }
  }

  const upstreamUrl = resolveUpstreamUrl(service, path, req.nextUrl.search);

  const headers = new Headers();
  headers.set("Accept", req.headers.get("accept") || "*/*");

  if (contentType) {
    headers.set("Content-Type", contentType);
  }

  // Always inject the HttpOnly customer JWT server-side; ignore client-supplied Authorization headers
  if (service !== "auth" && jwtCookie) {
    headers.set("Authorization", `Bearer ${jwtCookie}`);
  }

  const correlationId = req.headers.get("x-correlation-id");
  if (correlationId) headers.set("X-Correlation-Id", correlationId);

  const requestId = req.headers.get("x-request-id");
  if (requestId) headers.set("X-Request-ID", requestId);

  const isTracking = path.some((seg) => seg === "tracking");
  const timeoutMs = isTracking ? TRACKING_TIMEOUT_MS : DEFAULT_TIMEOUT_MS;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const upstreamRes = await fetch(upstreamUrl, {
      method: req.method,
      headers,
      body: hasBody && body && body.length > 0 ? body : undefined,
      signal: controller.signal,
      cache: "no-store",
    });

    const rawText = await upstreamRes.text();
    const resContentType = upstreamRes.headers.get("content-type");

    if (looksLikeHtmlFallback(resContentType, rawText)) {
      return NextResponse.json(
        {
          success: false,
          code: "SPA_FALLBACK",
          message:
            "Upstream returned an HTML page instead of JSON. Verify proxy routing and backend context path.",
        },
        { status: 502 }
      );
    }

    return new NextResponse(rawText, {
      status: upstreamRes.status,
      headers: {
        "Content-Type": resContentType || "application/json",
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (err) {
    const isAbort = err instanceof Error && err.name === "AbortError";
    return NextResponse.json(
      {
        success: false,
        code: isAbort ? "UPSTREAM_TIMEOUT" : "UPSTREAM_UNREACHABLE",
        message: isAbort
          ? "Upstream service timed out while processing the request."
          : "Unable to reach upstream telecom service.",
      },
      { status: isAbort ? 504 : 502 }
    );
  } finally {
    clearTimeout(timer);
  }
}

export const GET = handleProxy;
export const POST = handleProxy;
export const PUT = handleProxy;
export const PATCH = handleProxy;
export const DELETE = handleProxy;
