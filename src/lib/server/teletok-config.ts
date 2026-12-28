export type ProxyServiceKey =
  | "auth"
  | "crm"
  | "packs"
  | "mobility"
  | "inventory"
  | "mmoney"
  | "aaa-core";

export const JWT_COOKIE_NAME = "sairflex_jwt";
export const MSISDN_COOKIE_NAME = "sairflex_msisdn";

const DEFAULT_DIRECT_UPSTREAMS: Record<ProxyServiceKey, string> = {
  auth: "http://172.18.12.120:8090",
  crm: "http://172.18.12.120:8088",
  packs: "http://172.18.12.120:8512",
  mobility: "http://172.18.12.120:8512",
  inventory: "http://172.18.12.120:8092",
  mmoney: "http://172.18.12.120:8188",
  "aaa-core": "http://172.18.12.120:8518",
};

const ENV_UPSTREAM_MAP: Record<ProxyServiceKey, string | undefined> = {
  auth: process.env.TELETOK_AUTH_UPSTREAM,
  crm: process.env.TELETOK_CRM_UPSTREAM,
  packs: process.env.TELETOK_PACKS_UPSTREAM,
  mobility: process.env.TELETOK_MOBILITY_UPSTREAM,
  inventory: process.env.TELETOK_INVENTORY_UPSTREAM,
  mmoney: process.env.TELETOK_MMONEY_UPSTREAM,
  "aaa-core": process.env.TELETOK_AAACORE_UPSTREAM,
};

export function isValidProxyService(value: string): value is ProxyServiceKey {
  return value in DEFAULT_DIRECT_UPSTREAMS;
}

/**
 * Resolves the upstream target URL for a proxy request.
 * If TELETOK_ORIGIN is configured (e.g. https://selfcare.teletok.net) and
 * TELETOK_USE_DIRECT_UPSTREAMS is not "true", requests route through
 * `${TELETOK_ORIGIN}/api/proxy/${service}/${path}`.
 * Otherwise, strips `/api/proxy/${service}` and targets the service upstream directly,
 * matching the documented Nginx proxy_pass behavior.
 */
export function resolveUpstreamUrl(
  service: ProxyServiceKey,
  pathSegments: string[],
  search: string
): string {
  const cleanPath = pathSegments.map((s) => encodeURIComponent(s)).join("/");
  const origin = process.env.TELETOK_ORIGIN?.replace(/\/+$/, "");
  const useDirect = process.env.TELETOK_USE_DIRECT_UPSTREAMS === "true";

  if (origin && !useDirect) {
    return `${origin}/api/proxy/${service}/${cleanPath}${search}`;
  }

  const base = (
    ENV_UPSTREAM_MAP[service] || DEFAULT_DIRECT_UPSTREAMS[service]
  ).replace(/\/+$/, "");

  return `${base}/${cleanPath}${search}`;
}

export function getMerchantConfig(): {
  merchantId: number;
  merchantUserRef: string | null;
  currency: string;
} {
  const rawId = process.env.RECHARGE_MERCHANT_ID?.trim();
  const parsedId = rawId ? Number(rawId) : 3;
  const merchantId =
    Number.isFinite(parsedId) && parsedId > 0 ? Math.floor(parsedId) : 3;

  const rawRef = process.env.RECHARGE_MERCHANT_USER_REF?.trim() || "";
  const isPlaceholder =
    !rawRef ||
    rawRef === "usr_merchant_reference" ||
    rawRef.toLowerCase().includes("placeholder");

  return {
    merchantId,
    merchantUserRef: isPlaceholder ? null : rawRef,
    currency: process.env.TELETOK_CURRENCY?.trim() || "NZD",
  };
}
