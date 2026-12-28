import { apiRequest } from "./client";
import type { MobilityBundle, SimInventoryRecord } from "./types";

/**
 * Step 3: Retrieve SIM type from inventory by IMSI.
 */
export async function getSimByImsi(imsi: string): Promise<SimInventoryRecord> {
  const res = await apiRequest<Record<string, unknown>>(
    `/api/proxy/inventory/inv/api/sims/imsi/${encodeURIComponent(imsi.trim())}`
  );

  const dataLayer: Record<string, unknown> =
    res.data && typeof res.data === "object"
      ? (res.data as Record<string, unknown>)
      : res;
  const inner: Record<string, unknown> =
    dataLayer.sim && typeof dataLayer.sim === "object"
      ? (dataLayer.sim as Record<string, unknown>)
      : dataLayer;

  const resolvedImsi =
    typeof inner.imsi === "string" && inner.imsi.trim()
      ? inner.imsi.trim()
      : imsi.trim();

  const serviceType =
    typeof inner.serviceType === "string" && inner.serviceType.trim()
      ? inner.serviceType.trim().toUpperCase()
      : "STANDARD";

  return {
    iccid: typeof inner.iccid === "string" ? inner.iccid : undefined,
    imsi: resolvedImsi,
    serviceType,
    status: typeof inner.status === "string" ? inner.status : undefined,
  };
}

/**
 * Filters Mobility bundles based on SIM serviceType metadata:
 * - Always excludes WALLET-prefixed bundle names.
 * - For DATA_ONLY in "recommended" mode: must include DATA benefit and exclude VOICE or SMS benefits.
 * - "all" mode bypasses the SIM restriction while preserving the WALLET exclusion.
 */
export function filterBundlesForSim(
  bundles: MobilityBundle[],
  serviceType: string | undefined,
  mode: "recommended" | "all"
): MobilityBundle[] {
  const nonWallet = bundles.filter(
    (b) => !b.name.trim().toUpperCase().startsWith("WALLET")
  );

  if (mode === "all") return nonWallet;

  if ((serviceType || "").toUpperCase() === "DATA_ONLY") {
    return nonWallet.filter((bundle) => {
      const hasData = bundle.benefits.includes("DATA");
      const hasVoiceOrSms =
        bundle.benefits.includes("VOICE") || bundle.benefits.includes("SMS");
      return hasData && !hasVoiceOrSms;
    });
  }

  return nonWallet;
}
