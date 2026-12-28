import { apiRequest } from "./client";
import type { OrderTrackingResult, OrderTrackingState } from "./types";

const SUCCESS_STATUSES = new Set([
  "COMPLETED",
  "COMPLETE",
  "SUCCESS",
  "SUCCESSFUL",
  "FULFILLED",
]);

const FAILED_STATUSES = new Set([
  "FAILED",
  "FAILURE",
  "ERROR",
  "REJECTED",
  "CANCELLED",
  "CANCELED",
  "ABORTED",
]);

const MAX_ATTEMPTS = 30;
const POLL_INTERVAL_MS = 2_000;
const REQUEST_TIMEOUT_MS = 10_000;

export function mapTrackingStatus(rawStatus: string | undefined): OrderTrackingState {
  const normalized = (rawStatus || "").trim().toUpperCase();
  if (!normalized) return "PENDING";
  if (SUCCESS_STATUSES.has(normalized)) return "COMPLETED";
  if (FAILED_STATUSES.has(normalized)) return "FAILED";
  return "PENDING";
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function checkSingleOrderStatus(
  tmfOrderId: string
): Promise<OrderTrackingResult> {
  const res = await apiRequest<Record<string, unknown>>(
    `/api/proxy/crm/crm/api/v1/service-activations/${encodeURIComponent(tmfOrderId)}/tracking`,
    {
      method: "GET",
      timeoutMs: REQUEST_TIMEOUT_MS,
    }
  );

  const data =
    res.data && typeof res.data === "object"
      ? (res.data as Record<string, unknown>)
      : {};

  const rawStatus =
    typeof data.status === "string" ? data.status : "";
  const state = mapTrackingStatus(rawStatus);
  const serviceOrderId =
    typeof data.serviceOrderId === "string" ? data.serviceOrderId : tmfOrderId;

  const message =
    state === "COMPLETED"
      ? "Service activation completed."
      : state === "FAILED"
        ? `Service order failed (${rawStatus || "FAILED"}).`
        : "Order is still processing. Use Check Status to poll again without creating a duplicate purchase.";

  return {
    tmfOrderId,
    serviceOrderId,
    rawStatus: rawStatus || "PENDING",
    state,
    attempts: 1,
    message,
  };
}

/**
 * Step 8: Poll GET /api/proxy/crm/crm/api/v1/service-activations/{tmfOrderId}/tracking
 * - Max 30 attempts
 * - 2-second interval between attempts
 * - 10-second timeout per request
 * - Retries tracking exceptions and stops on recognized terminal status
 */
export async function pollServiceOrderStatus(
  tmfOrderId: string,
  options?: {
    onAttempt?: (attempt: number, maxAttempts: number, lastStatus: string) => void;
    signal?: AbortSignal;
  }
): Promise<OrderTrackingResult> {
  let lastStatus = "PENDING";
  let lastServiceOrderId = tmfOrderId;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    if (options?.signal?.aborted) {
      return {
        tmfOrderId,
        serviceOrderId: lastServiceOrderId,
        rawStatus: lastStatus,
        state: "PENDING",
        attempts: attempt - 1,
        message: "Polling paused. Retain your service order reference and click Check Status to resume.",
      };
    }

    try {
      const single = await checkSingleOrderStatus(tmfOrderId);
      lastStatus = single.rawStatus;
      lastServiceOrderId = single.serviceOrderId || tmfOrderId;
      options?.onAttempt?.(attempt, MAX_ATTEMPTS, lastStatus);

      if (single.state === "COMPLETED" || single.state === "FAILED") {
        return {
          ...single,
          attempts: attempt,
        };
      }
    } catch {
      options?.onAttempt?.(attempt, MAX_ATTEMPTS, lastStatus);
      // Guide rule: retry tracking exceptions until max attempts are exhausted
    }

    if (attempt < MAX_ATTEMPTS) {
      await sleep(POLL_INTERVAL_MS);
    }
  }

  return {
    tmfOrderId,
    serviceOrderId: lastServiceOrderId,
    rawStatus: lastStatus,
    state: "PENDING",
    attempts: MAX_ATTEMPTS,
    message:
      "Order confirmation is still pending after 30 tracking attempts. Do not resubmit; use Check Status to poll the same order.",
  };
}
