import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  isValidProxyService,
  JWT_COOKIE_NAME,
  resolveUpstreamUrl,
} from "@/lib/server/teletok-config";

const DEFAULT_TIMEOUT_MS = 15_000;
const TRACKING_TIMEOUT_MS = 10_000;

function looksLikeHtmlFallback(contentType: string | null, text: string): boolean {
  if (contentType && contentType.toLowerCase().includes("text/html")) {
    return true;
  }
  const trimmed = text.trimStart().toLowerCase();
  return trimmed.startsWith("<!doctype html") || trimmed.startsWith("<html");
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

  const upstreamUrl = resolveUpstreamUrl(service, path, req.nextUrl.search);
  const cookieStore = await cookies();
  const jwtCookie = cookieStore.get(JWT_COOKIE_NAME)?.value;

  const headers = new Headers();
  headers.set("Accept", req.headers.get("accept") || "*/*");

  const contentType = req.headers.get("content-type");
  if (contentType) {
    headers.set("Content-Type", contentType);
  }

  const authHeader = req.headers.get("authorization");
  if (authHeader) {
    headers.set("Authorization", authHeader);
  } else if (jwtCookie) {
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
    const hasBody = !["GET", "HEAD"].includes(req.method.toUpperCase());
    const body = hasBody ? await req.text() : undefined;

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
        "Cache-Control": "no-store",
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
