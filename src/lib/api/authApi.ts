import { apiRequest, ApiError } from "./client";
import type { ApiSession } from "./types";

const SESSION_STORAGE_KEYS = [
  "customerProfile",
  "customerId",
  "mobilityImsi",
  "sairflexPendingOrder",
];

export function clearCachedSessionContext() {
  if (typeof window === "undefined") return;
  for (const key of SESSION_STORAGE_KEYS) {
    try {
      window.sessionStorage.removeItem(key);
    } catch {
      // ignore storage errors
    }
  }
}

export async function generateOtp(msisdn: string): Promise<{ message: string }> {
  const clean = msisdn.trim();
  if (!clean) {
    throw new ApiError("Mobile number (MSISDN) is required.", 400, "VALIDATION_ERROR");
  }

  const res = await apiRequest<Record<string, unknown>>(
    `/api/proxy/auth/auth/otp/generate?username=${encodeURIComponent(clean)}`,
    {
      method: "POST",
      allowEmptyResponse: true,
    }
  );

  if (res && typeof res === "object" && res.success === false) {
    throw new ApiError(
      typeof res.message === "string" ? res.message : "Failed to generate OTP.",
      400,
      "BAD_REQUEST",
      res
    );
  }

  const msg =
    res && typeof res === "object" && typeof res.message === "string"
      ? res.message
      : "OTP request sent to your mobile number.";

  return { message: msg };
}

export async function loginWithOtp(
  msisdn: string,
  otp: string
): Promise<ApiSession> {
  const cleanMsisdn = msisdn.trim();
  const cleanOtp = otp.trim();
  if (!cleanMsisdn || !cleanOtp) {
    throw new ApiError("Mobile number and OTP are required.", 400, "VALIDATION_ERROR");
  }

  const data = await apiRequest<{ authenticated: boolean; msisdn: string }>(
    "/api/auth/login",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: cleanMsisdn,
        password: "",
        otp: cleanOtp,
        mpin: null,
      }),
    }
  );

  clearCachedSessionContext();
  return { authenticated: Boolean(data.authenticated), msisdn: data.msisdn || cleanMsisdn };
}

export async function loginWithMpin(
  msisdn: string,
  mpin: string
): Promise<ApiSession> {
  const cleanMsisdn = msisdn.trim();
  const cleanMpin = mpin.trim();
  if (!cleanMsisdn || !cleanMpin) {
    throw new ApiError("Mobile number and MPIN are required.", 400, "VALIDATION_ERROR");
  }

  const data = await apiRequest<{ authenticated: boolean; msisdn: string }>(
    "/api/auth/login",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: cleanMsisdn,
        password: "",
        otp: null,
        mpin: cleanMpin,
      }),
    }
  );

  clearCachedSessionContext();
  return { authenticated: Boolean(data.authenticated), msisdn: data.msisdn || cleanMsisdn };
}

export async function getSession(): Promise<ApiSession> {
  try {
    return await apiRequest<ApiSession>("/api/auth/session");
  } catch {
    return { authenticated: false, msisdn: null };
  }
}

export async function logout(): Promise<void> {
  clearCachedSessionContext();
  await apiRequest("/api/auth/logout", {
    method: "POST",
    allowEmptyResponse: true,
  });
}
