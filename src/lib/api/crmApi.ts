import { apiRequest, ApiError } from "./client";
import type {
  BenefitType,
  CrmCustomer,
  MobilityBundle,
  ServiceActivationInitiation,
  ServiceActivationSubmission,
} from "./types";

function extractCustomerList(payload: unknown): Record<string, unknown>[] {
  if (Array.isArray(payload)) {
    return payload.filter((x): x is Record<string, unknown> => Boolean(x && typeof x === "object"));
  }
  if (!payload || typeof payload !== "object") return [];
  const root = payload as Record<string, unknown>;

  for (const key of ["data", "content", "customers", "items", "results"]) {
    const val = root[key];
    if (Array.isArray(val)) {
      return val.filter((x): x is Record<string, unknown> => Boolean(x && typeof x === "object"));
    }
    if (val && typeof val === "object") {
      const nested = val as Record<string, unknown>;
      for (const innerKey of ["content", "customers", "items", "results"]) {
        if (Array.isArray(nested[innerKey])) {
          return (nested[innerKey] as unknown[]).filter(
            (x): x is Record<string, unknown> => Boolean(x && typeof x === "object")
          );
        }
      }
      if (nested.customerId !== undefined || nested.id !== undefined) {
        return [nested];
      }
    }
  }

  if (root.customerId !== undefined || root.id !== undefined) {
    return [root];
  }
  return [];
}

function normalizeCustomer(raw: Record<string, unknown>): CrmCustomer | null {
  const rawId = raw.customerId ?? raw.id;
  const numId = typeof rawId === "number" ? rawId : Number(rawId);
  if (!Number.isFinite(numId) || numId <= 0) return null;

  return {
    customerId: String(Math.floor(numId)),
    msisdn: typeof raw.msisdn === "string" ? raw.msisdn : undefined,
    firstName: typeof raw.firstName === "string" ? raw.firstName : undefined,
    lastName: typeof raw.lastName === "string" ? raw.lastName : undefined,
    email: typeof raw.email === "string" ? raw.email : undefined,
    status: typeof raw.status === "string" ? raw.status : undefined,
    raw,
  };
}

/**
 * Step 1: Resolve CRM Customer ID (never substitute ABMF subscriberId).
 */
export async function resolveCustomerId(msisdn: string): Promise<CrmCustomer> {
  const clean = msisdn.trim();
  if (!clean) {
    throw new ApiError("Logged-in MSISDN is required to resolve CRM Customer ID.", 400, "VALIDATION_ERROR");
  }

  if (typeof window !== "undefined") {
    try {
      const cachedId = window.sessionStorage.getItem("customerId");
      const cachedProfileRaw = window.sessionStorage.getItem("customerProfile");
      if (cachedId && Number(cachedId) > 0 && cachedProfileRaw) {
        const parsed = JSON.parse(cachedProfileRaw) as CrmCustomer;
        if (!parsed.msisdn || parsed.msisdn === clean) {
          return { ...parsed, customerId: String(cachedId) };
        }
      }
    } catch {
      // ignore storage errors
    }
  }

  const res = await apiRequest<unknown>(
    `/api/proxy/crm/crm/api/v1/customers/search?keyword=${encodeURIComponent(clean)}`
  );

  const list = extractCustomerList(res);
  const first = list.length > 0 ? normalizeCustomer(list[0]) : null;
  if (!first) {
    throw new ApiError(
      "Could not resolve a valid CRM Customer ID for your account. Order initiation is blocked.",
      404,
      "NOT_FOUND"
    );
  }

  if (typeof window !== "undefined") {
    try {
      const { raw: _omitRaw, ...safeProfile } = first;
      void _omitRaw;
      window.sessionStorage.setItem("customerId", first.customerId);
      window.sessionStorage.setItem("customerProfile", JSON.stringify(safeProfile));
    } catch {
      // ignore storage errors
    }
  }

  return first;
}

function readOfferingPrice(offering: Record<string, unknown>): { amount: number; currency: string } {
  const priceList = Array.isArray(offering.priceList) ? offering.priceList : [];
  const pricing = Array.isArray(offering.pricing) ? offering.pricing : [];
  const source = priceList.length > 0 ? priceList : pricing;

  let total = 0;
  let currency = "NZD";
  for (const item of source) {
    if (!item || typeof item !== "object") continue;
    const rec = item as Record<string, unknown>;
    const rawPrice = rec.price ?? rec.amount ?? rec.value;
    const num = typeof rawPrice === "number" ? rawPrice : Number(rawPrice);
    if (Number.isFinite(num) && num >= 0) {
      total += num;
    }
    if (typeof rec.currency === "string" && rec.currency.trim()) {
      currency = rec.currency.trim();
    }
  }

  if (source.length === 0) {
    const direct = offering.price ?? offering.amount;
    const num = typeof direct === "number" ? direct : Number(direct);
    if (Number.isFinite(num) && num >= 0) {
      total = num;
    }
  }

  return { amount: total, currency };
}

function collectBenefits(offerings: Record<string, unknown>[], rawBundle: Record<string, unknown>): {
  serviceTypes: string[];
  benefits: BenefitType[];
} {
  const serviceTypes = new Set<string>();
  const benefits = new Set<BenefitType>();

  const inspectBenefitToken = (val: unknown) => {
    if (typeof val !== "string") return;
    const upper = val.toUpperCase();
    if (upper.includes("DATA")) benefits.add("DATA");
    if (upper.includes("VOICE") || upper.includes("CALL") || upper.includes("MIN")) benefits.add("VOICE");
    if (upper.includes("SMS") || upper.includes("TEXT")) benefits.add("SMS");
  };

  if (typeof rawBundle.serviceType === "string") {
    serviceTypes.add(rawBundle.serviceType.toUpperCase());
  }

  for (const off of offerings) {
    const prodSpec =
      off.productSpecification && typeof off.productSpecification === "object"
        ? (off.productSpecification as Record<string, unknown>)
        : null;
    if (prodSpec && typeof prodSpec.serviceType === "string") {
      serviceTypes.add(prodSpec.serviceType.toUpperCase());
    }
    if (typeof off.serviceType === "string") {
      serviceTypes.add(off.serviceType.toUpperCase());
    }

    inspectBenefitToken(off.benefitType);
    inspectBenefitToken(off.category);
    inspectBenefitToken(off.offeringType);

    if (Array.isArray(off.benefits)) {
      for (const b of off.benefits) {
        if (typeof b === "string") inspectBenefitToken(b);
        else if (b && typeof b === "object") {
          const bRec = b as Record<string, unknown>;
          inspectBenefitToken(bRec.type ?? bRec.benefitType ?? bRec.name ?? bRec.category);
        }
      }
    }

    if (Array.isArray(off.characteristics)) {
      for (const ch of off.characteristics) {
        if (ch && typeof ch === "object") {
          const chRec = ch as Record<string, unknown>;
          inspectBenefitToken(chRec.name ?? chRec.key ?? chRec.benefitType ?? chRec.type);
        }
      }
    }
  }

  if (Array.isArray(rawBundle.characteristics)) {
    for (const ch of rawBundle.characteristics) {
      if (ch && typeof ch === "object") {
        const chRec = ch as Record<string, unknown>;
        inspectBenefitToken(chRec.name ?? chRec.key ?? chRec.benefitType ?? chRec.type);
      }
    }
  }

  if (benefits.size === 0) benefits.add("OTHER");
  return {
    serviceTypes: Array.from(serviceTypes),
    benefits: Array.from(benefits),
  };
}

function parseCatalogPage(payload: unknown): {
  items: Record<string, unknown>[];
  totalPages: number;
} {
  if (Array.isArray(payload)) {
    return {
      items: payload.filter((x): x is Record<string, unknown> => Boolean(x && typeof x === "object")),
      totalPages: 1,
    };
  }
  if (!payload || typeof payload !== "object") return { items: [], totalPages: 1 };
  const root = payload as Record<string, unknown>;
  const data =
    root.data && typeof root.data === "object"
      ? (root.data as Record<string, unknown>)
      : root;

  const content = Array.isArray(data.content)
    ? data.content
    : Array.isArray(data.bundles)
      ? data.bundles
      : Array.isArray(root.data)
        ? root.data
        : [];

  const totalPagesRaw = data.totalPages ?? root.totalPages ?? 1;
  const totalPages =
    typeof totalPagesRaw === "number" && totalPagesRaw > 0 ? totalPagesRaw : 1;

  return {
    items: content.filter((x): x is Record<string, unknown> => Boolean(x && typeof x === "object")),
    totalPages,
  };
}

function normalizeBundle(raw: Record<string, unknown>): MobilityBundle | null {
  const idNum = typeof raw.id === "number" ? raw.id : Number(raw.id);
  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  if (!Number.isFinite(idNum) || !name) return null;

  // Exclude WALLET-prefixed bundles from Recharge
  if (name.toUpperCase().startsWith("WALLET")) return null;

  const offerings = Array.isArray(raw.offerings)
    ? raw.offerings.filter((o): o is Record<string, unknown> => Boolean(o && typeof o === "object"))
    : [];

  let amount = 0;
  let currency = "NZD";
  for (const off of offerings) {
    const priced = readOfferingPrice(off);
    amount += priced.amount;
    if (priced.currency) currency = priced.currency;
  }

  const { serviceTypes, benefits } = collectBenefits(offerings, raw);
  const isMobility =
    serviceTypes.length === 0 ||
    serviceTypes.some((s) => s.includes("MOBILE") || s.includes("MOBILITY"));

  if (!isMobility) return null;

  return {
    id: idNum,
    name,
    bundleCode: typeof raw.bundleCode === "string" ? raw.bundleCode : undefined,
    status: typeof raw.status === "string" ? raw.status : "ACTIVE",
    validityDays: typeof raw.validityDays === "number" ? raw.validityDays : undefined,
    serviceTypes,
    benefits,
    amount,
    currency,
    description: typeof raw.description === "string" ? raw.description : undefined,
    offeringsCount: offerings.length,
  };
}

/**
 * Step 4: Load all active Mobility bundles across paginated portal endpoints.
 */
export async function fetchActiveMobilityBundles(): Promise<MobilityBundle[]> {
  const firstPagePayload = await apiRequest<unknown>(
    "/api/proxy/crm/crm/api/v1/catalog/bundles/bundles/portal?status=ACTIVE&page=0&size=100&sort=id%2Cdesc"
  );
  const first = parseCatalogPage(firstPagePayload);
  const allRaw = [...first.items];

  if (first.totalPages > 1) {
    const remainingPages = Array.from({ length: first.totalPages - 1 }, (_, i) => i + 1);
    const pages = await Promise.all(
      remainingPages.map((p) =>
        apiRequest<unknown>(
          `/api/proxy/crm/crm/api/v1/catalog/bundles/bundles/portal?status=ACTIVE&page=${p}&size=100&sort=id%2Cdesc`
        ).then(parseCatalogPage)
      )
    );
    for (const pg of pages) {
      allRaw.push(...pg.items);
    }
  }

  return allRaw
    .map(normalizeBundle)
    .filter((b): b is MobilityBundle => b !== null);
}

/**
 * Step 5 & 6: Initiate CRM Service Order and validate activationId.
 */
export async function initiateServiceActivation(params: {
  customerId: string;
  msisdn: string;
  bundleId: number;
  bundleName: string;
  amount: number;
  imsi: string;
}): Promise<ServiceActivationInitiation> {
  const ts = Date.now();
  const externalId = `SLF-PLANCH-${ts}`;
  const requestId = `SLF-TTK-DR-${ts}`;
  const utcDate = new Date().toISOString().slice(0, 10);

  const res = await apiRequest<Record<string, unknown>>(
    "/api/proxy/crm/crm/api/v1/service-activations/initiate",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Correlation-Id": externalId,
      },
      body: JSON.stringify({
        workflowKey: "NEW_PLAN_CHANGE",
        customerId: String(params.customerId),
        externalId,
        description: "Bundle Activation",
        date: utcDate,
        characteristics: {
          msisdn: params.msisdn,
          bundleId: params.bundleId,
          bundleName: params.bundleName,
          requestId,
          amount: params.amount,
          paymentType: "WALLET",
          imsi: params.imsi,
          action: "unbar",
        },
      }),
    }
  );

  if (res.success === false) {
    throw new ApiError(
      typeof res.message === "string"
        ? res.message
        : "Service order initiation was rejected.",
      400,
      "BAD_REQUEST",
      res
    );
  }

  const data =
    res.data && typeof res.data === "object"
      ? (res.data as Record<string, unknown>)
      : res;

  const rawActivationId = data.activationId;
  if (rawActivationId === undefined || rawActivationId === null || String(rawActivationId).trim() === "") {
    throw new ApiError(
      "Order initiation response did not include a valid activationId. Stopping before submission.",
      502,
      "VALIDATION_ERROR",
      res
    );
  }

  return {
    activationId: String(rawActivationId),
    activationReference:
      typeof data.activationReference === "string" ? data.activationReference : undefined,
    correlationId:
      typeof res.correlationId === "string" ? res.correlationId : externalId,
    status: typeof data.status === "string" ? data.status : undefined,
    workflow: typeof data.workflow === "string" ? data.workflow : undefined,
  };
}

/**
 * Step 7: Submit the initiated service activation (no request body, reuse X-Correlation-Id).
 */
export async function submitServiceActivation(
  activationId: string,
  correlationId: string
): Promise<ServiceActivationSubmission> {
  const res = await apiRequest<Record<string, unknown>>(
    `/api/proxy/crm/crm/api/v1/service-activations/${encodeURIComponent(activationId)}/submit`,
    {
      method: "PUT",
      headers: {
        "X-Correlation-Id": correlationId,
      },
    }
  );

  if (res.success === false) {
    throw new ApiError(
      typeof res.message === "string"
        ? res.message
        : "Service activation submission failed.",
      400,
      "BAD_REQUEST",
      res
    );
  }

  const data =
    res.data && typeof res.data === "object"
      ? (res.data as Record<string, unknown>)
      : res;

  const tmfOrderId = data.tmfOrderId;
  if (typeof tmfOrderId !== "string" && typeof tmfOrderId !== "number") {
    throw new ApiError(
      "Activation submission did not return a tmfOrderId for tracking.",
      502,
      "VALIDATION_ERROR",
      res
    );
  }

  return {
    activationId,
    activationReference:
      typeof data.activationReference === "string" ? data.activationReference : undefined,
    tmfOrderId: String(tmfOrderId),
    correlationId,
    status: typeof data.status === "string" ? data.status : undefined,
  };
}
