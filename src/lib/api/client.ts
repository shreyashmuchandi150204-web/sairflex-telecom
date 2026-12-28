export type ApiErrorCode =
  | "BAD_REQUEST"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "METHOD_NOT_ALLOWED"
  | "SERVER_ERROR"
  | "NETWORK_ERROR"
  | "TIMEOUT"
  | "INVALID_JSON"
  | "SPA_FALLBACK"
  | "VALIDATION_ERROR"
  | "UNKNOWN";

export class ApiError extends Error {
  readonly status: number;
  readonly code: ApiErrorCode;
  readonly details?: unknown;

  constructor(
    message: string,
    status = 500,
    code: ApiErrorCode = "UNKNOWN",
    details?: unknown
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

type UnauthorizedListener = () => void;
const unauthorizedListeners = new Set<UnauthorizedListener>();

export function onUnauthorized(listener: UnauthorizedListener): () => void {
  unauthorizedListeners.add(listener);
  return () => unauthorizedListeners.delete(listener);
}

function notifyUnauthorized() {
  for (const fn of unauthorizedListeners) {
    try {
      fn();
    } catch {
      // ignore listener errors
    }
  }
}

function mapStatusToCode(status: number): ApiErrorCode {
  if (status === 400) return "BAD_REQUEST";
  if (status === 401) return "UNAUTHORIZED";
  if (status === 403) return "FORBIDDEN";
  if (status === 404) return "NOT_FOUND";
  if (status === 405) return "METHOD_NOT_ALLOWED";
  if (status >= 500) return "SERVER_ERROR";
  return "UNKNOWN";
}

function friendlyMessageForStatus(status: number, fallback?: string): string {
  if (status === 401) {
    return "Your session has expired or is unauthorized. Please sign in again.";
  }
  if (status === 403) {
    return "You do not have permission to perform this action.";
  }
  if (status === 404) {
    return fallback || "The requested telecom service endpoint or record was not found.";
  }
  if (status === 405) {
    return "The request method is not supported by the backend endpoint.";
  }
  if (status >= 500) {
    return fallback || "The telecom backend encountered an internal error. Please try again shortly.";
  }
  return fallback || "The request could not be completed.";
}

export interface ApiRequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: string;
  headers?: Record<string, string>;
  timeoutMs?: number;
  allowEmptyResponse?: boolean;
}

export async function apiRequest<T = unknown>(
  url: string,
  options: ApiRequestOptions = {}
): Promise<T> {
  const {
    method = "GET",
    body,
    headers = {},
    timeoutMs = 15_000,
    allowEmptyResponse = false,
  } = options;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  let res: Response;
  try {
    res = await fetch(url, {
      method,
      headers: {
        Accept: "*/*",
        ...headers,
      },
      body,
      credentials: "same-origin",
      cache: "no-store",
      signal: controller.signal,
    });
  } catch (err) {
    clearTimeout(timer);
    if (err instanceof Error && err.name === "AbortError") {
      throw new ApiError(
        "The request timed out while waiting for the telecom backend.",
        504,
        "TIMEOUT"
      );
    }
    throw new ApiError(
      "Network error while contacting the server. Check your connection and try again.",
      0,
      "NETWORK_ERROR"
    );
  } finally {
    clearTimeout(timer);
  }

  const rawText = await res.text();
  const contentType = res.headers.get("content-type") || "";
  const trimmed = rawText.trimStart().toLowerCase();

  if (
    contentType.toLowerCase().includes("text/html") ||
    trimmed.startsWith("<!doctype html") ||
    trimmed.startsWith("<html")
  ) {
    throw new ApiError(
      "Received an HTML page instead of JSON from the proxy. Verify proxy routing.",
      502,
      "SPA_FALLBACK"
    );
  }

  let parsed: unknown = null;
  if (rawText.trim().length > 0) {
    try {
      parsed = JSON.parse(rawText);
    } catch {
      if (!res.ok) {
        throw new ApiError(
          friendlyMessageForStatus(res.status),
          res.status,
          mapStatusToCode(res.status)
        );
      }
      if (!allowEmptyResponse) {
        throw new ApiError(
          "Received invalid JSON from the backend service.",
          502,
          "INVALID_JSON"
        );
      }
      parsed = rawText;
    }
  }

  if (res.status === 401) {
    notifyUnauthorized();
  }

  const record =
    parsed && typeof parsed === "object"
      ? (parsed as Record<string, unknown>)
      : null;

  if (record?.code === "SPA_FALLBACK") {
    throw new ApiError(
      typeof record.message === "string"
        ? record.message
        : "Upstream proxy returned an HTML SPA fallback.",
      502,
      "SPA_FALLBACK",
      parsed
    );
  }

  if (!res.ok) {
    const serverMessage =
      (typeof record?.message === "string" && record.message) ||
      (typeof record?.error === "string" && record.error) ||
      undefined;
    throw new ApiError(
      friendlyMessageForStatus(res.status, serverMessage),
      res.status,
      mapStatusToCode(res.status),
      parsed
    );
  }

  return parsed as T;
}

export function extractErrorMessage(err: unknown, fallback = "An unexpected error occurred."): string {
  if (err instanceof ApiError) return err.message;
  if (err instanceof Error && err.message) return err.message;
  return fallback;
}
