"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Lock,
  RefreshCw,
  Router,
  Search,
  ShieldCheck,
  Smartphone,
  Wallet,
  X,
} from "lucide-react";
import Card from "@/components/ui/Card";
import { Button, ButtonLink } from "@/components/ui/Button";
import FormField, { inputBaseClasses } from "@/components/ui/FormField";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/StateViews";
import { getSession } from "@/lib/api/authApi";
import { extractErrorMessage } from "@/lib/api/client";
import {
  fetchActiveMobilityBundles,
  initiateServiceActivation,
  resolveCustomerId,
  submitServiceActivation,
} from "@/lib/api/crmApi";
import { filterBundlesForSim, getSimByImsi } from "@/lib/api/inventoryApi";
import {
  fetchLedgerTransactions,
  getMobilitySubscriberProfile,
  getSubscriberProfile,
} from "@/lib/api/mobilityApi";
import {
  checkSingleOrderStatus,
  pollServiceOrderStatus,
} from "@/lib/api/rechargeTracking";
import {
  getCustomerWallet,
  getFwaPlans,
  payMerchantFwa,
} from "@/lib/api/walletApi";
import type {
  CrmCustomer,
  FwaPlan,
  MobileMoneyWallet,
  MobilityBundle,
  OrderTrackingResult,
  SimInventoryRecord,
  SubscriberProfile,
} from "@/lib/api/types";

type RechargeTab = "mobility" | "fwa";
type BundleViewMode = "recommended" | "all";
type BenefitFilter = "ALL" | "DATA" | "VOICE" | "SMS";

type OrderStage =
  | "IDLE"
  | "INITIATING"
  | "SUBMITTING"
  | "PROCESSING"
  | "COMPLETED"
  | "FAILED"
  | "PENDING";

interface PendingOrderRef {
  tmfOrderId: string;
  activationId: string;
  activationReference?: string;
  correlationId: string;
  bundleName: string;
  amount: number;
  currency: string;
}

export default function RechargeWorkbench() {
  const [activeTab, setActiveTab] = useState<RechargeTab>("mobility");
  const [msisdn, setMsisdn] = useState<string | null>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [loadingContext, setLoadingContext] = useState(true);
  const [contextError, setContextError] = useState<string | null>(null);

  // Mobility context
  const [customer, setCustomer] = useState<CrmCustomer | null>(null);
  const [profile, setProfile] = useState<SubscriberProfile | null>(null);
  const [sim, setSim] = useState<SimInventoryRecord | null>(null);
  const [bundles, setBundles] = useState<MobilityBundle[]>([]);

  // Mobility filters
  const [viewMode, setViewMode] = useState<BundleViewMode>("recommended");
  const [benefitFilter, setBenefitFilter] = useState<BenefitFilter>("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  // Order execution & tracking state
  const [orderStage, setOrderStage] = useState<OrderStage>("IDLE");
  const [pollProgress, setPollProgress] = useState<{
    attempt: number;
    max: number;
    status: string;
  } | null>(null);
  const [orderRef, setOrderRef] = useState<PendingOrderRef | null>(null);
  const [trackingResult, setTrackingResult] = useState<OrderTrackingResult | null>(null);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [checkingPending, setCheckingPending] = useState(false);

  // FWA state
  const [fwaPlans, setFwaPlans] = useState<FwaPlan[]>([]);
  const [wallet, setWallet] = useState<MobileMoneyWallet | null>(null);
  const [fwaLoading, setFwaLoading] = useState(false);
  const [fwaError, setFwaError] = useState<string | null>(null);
  const [selectedFwa, setSelectedFwa] = useState<FwaPlan | null>(null);
  const [fwaPin, setFwaPin] = useState("");
  const [fwaSubmitting, setFwaSubmitting] = useState(false);
  const [fwaResult, setFwaResult] = useState<string | null>(null);
  const [fwaModalError, setFwaModalError] = useState<string | null>(null);

  const loadMobilityContext = useCallback(async () => {
    setLoadingContext(true);
    setContextError(null);
    try {
      const session = await getSession();
      if (!session.authenticated || !session.msisdn) {
        setAuthenticated(false);
        setMsisdn(null);
        setLoadingContext(false);
        return;
      }

      setAuthenticated(true);
      setMsisdn(session.msisdn);

      // Step 1, Step 2, Step 4 can begin with logged-in MSISDN
      const [crmCust, subProfile, catalogBundles] = await Promise.all([
        resolveCustomerId(session.msisdn),
        getSubscriberProfile(session.msisdn),
        fetchActiveMobilityBundles(),
      ]);

      setCustomer(crmCust);
      setProfile(subProfile);
      setBundles(catalogBundles);

      // Step 3: SIM type from inventory using resolved IMSI
      if (subProfile.imsi) {
        try {
          const simRecord = await getSimByImsi(subProfile.imsi);
          setSim(simRecord);
        } catch {
          setSim({
            imsi: subProfile.imsi,
            serviceType: (subProfile.serviceType || "STANDARD").toUpperCase(),
          });
        }
      }

      // Restore any pending order reference in sessionStorage
      if (typeof window !== "undefined") {
        try {
          const raw = window.sessionStorage.getItem("sairflexPendingOrder");
          if (raw) {
            const parsed = JSON.parse(raw) as PendingOrderRef;
            if (parsed.tmfOrderId) {
              setOrderRef(parsed);
              setOrderStage("PENDING");
            }
          }
        } catch {
          // ignore storage errors
        }
      }
    } catch (err) {
      setContextError(
        extractErrorMessage(err, "Unable to load Mobility recharge context.")
      );
    } finally {
      setLoadingContext(false);
    }
  }, []);

  const loadFwaContext = useCallback(async () => {
    if (!authenticated) return;
    setFwaLoading(true);
    setFwaError(null);
    try {
      const [plansRes, walletRes] = await Promise.all([
        getFwaPlans(),
        getCustomerWallet(),
      ]);
      setFwaPlans(plansRes);
      setWallet(walletRes);
    } catch (err) {
      setFwaError(extractErrorMessage(err, "Unable to load FWA plans or mobile-money wallet."));
    } finally {
      setFwaLoading(false);
    }
  }, [authenticated]);

  useEffect(() => {
    const id = setTimeout(() => {
      void loadMobilityContext();
    }, 0);
    return () => clearTimeout(id);
  }, [loadMobilityContext]);

  useEffect(() => {
    if (activeTab === "fwa" && authenticated && fwaPlans.length === 0 && !fwaLoading) {
      const id = setTimeout(() => {
        void loadFwaContext();
      }, 0);
      return () => clearTimeout(id);
    }
  }, [activeTab, authenticated, fwaPlans.length, fwaLoading, loadFwaContext]);

  const effectiveServiceType =
    sim?.serviceType || profile?.serviceType?.toUpperCase() || "STANDARD";

  const filteredBundles = useMemo(() => {
    const simFiltered = filterBundlesForSim(bundles, effectiveServiceType, viewMode);
    const q = searchQuery.trim().toLowerCase();
    return simFiltered.filter((b) => {
      if (benefitFilter !== "ALL" && !b.benefits.includes(benefitFilter)) {
        return false;
      }
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        (b.bundleCode && b.bundleCode.toLowerCase().includes(q)) ||
        (b.description && b.description.toLowerCase().includes(q))
      );
    });
  }, [bundles, effectiveServiceType, viewMode, benefitFilter, searchQuery]);

  async function handleBuyMobilityBundle(bundle: MobilityBundle) {
    if (
      orderStage === "INITIATING" ||
      orderStage === "SUBMITTING" ||
      orderStage === "PROCESSING"
    ) {
      return;
    }

    setOrderError(null);
    setTrackingResult(null);

    if (!msisdn) {
      setOrderError("You must be signed in to purchase a Mobility bundle.");
      return;
    }
    if (!customer?.customerId) {
      setOrderError("Missing valid CRM Customer ID. Order initiation is blocked.");
      return;
    }
    if (!profile?.imsi) {
      setOrderError("Missing subscriber IMSI. Order initiation is blocked.");
      return;
    }

    try {
      // Step 5 & 6: Initiate
      setOrderStage("INITIATING");
      const init = await initiateServiceActivation({
        customerId: customer.customerId,
        msisdn,
        bundleId: bundle.id,
        bundleName: bundle.name,
        amount: bundle.amount,
        imsi: profile.imsi,
      });

      // Step 7: Submit
      setOrderStage("SUBMITTING");
      const submitted = await submitServiceActivation(
        init.activationId,
        init.correlationId
      );

      const refData: PendingOrderRef = {
        tmfOrderId: submitted.tmfOrderId,
        activationId: init.activationId,
        activationReference: submitted.activationReference || init.activationReference,
        correlationId: init.correlationId,
        bundleName: bundle.name,
        amount: bundle.amount,
        currency: bundle.currency,
      };
      setOrderRef(refData);
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem("sairflexPendingOrder", JSON.stringify(refData));
      }

      // Step 8: Poll tracking
      setOrderStage("PROCESSING");
      setPollProgress({ attempt: 0, max: 30, status: "ORDER_SUBMITTED" });

      const finalResult = await pollServiceOrderStatus(submitted.tmfOrderId, {
        onAttempt: (attempt, max, lastStatus) => {
          setPollProgress({ attempt, max, status: lastStatus });
        },
      });

      setTrackingResult(finalResult);
      setOrderStage(finalResult.state);

      if (finalResult.state === "COMPLETED" || finalResult.state === "FAILED") {
        if (typeof window !== "undefined") {
          window.sessionStorage.removeItem("sairflexPendingOrder");
        }
      }

      // Step 9: Refresh subscriber profile and ledger on completion
      if (finalResult.state === "COMPLETED") {
        await Promise.allSettled([
          getMobilitySubscriberProfile(msisdn).then(setProfile),
          fetchLedgerTransactions(msisdn),
        ]);
      }
    } catch (err) {
      setOrderStage("FAILED");
      setOrderError(extractErrorMessage(err, "Mobility bundle purchase failed."));
    }
  }

  async function handleCheckPendingStatus() {
    if (!orderRef?.tmfOrderId || checkingPending) return;
    setCheckingPending(true);
    setOrderError(null);
    try {
      const result = await checkSingleOrderStatus(orderRef.tmfOrderId);
      setTrackingResult(result);
      setOrderStage(result.state);
      if (result.state === "COMPLETED" || result.state === "FAILED") {
        if (typeof window !== "undefined") {
          window.sessionStorage.removeItem("sairflexPendingOrder");
        }
        if (result.state === "COMPLETED" && msisdn) {
          await getMobilitySubscriberProfile(msisdn).then(setProfile).catch(() => {});
        }
      }
    } catch (err) {
      setOrderError(extractErrorMessage(err, "Unable to check order status right now."));
    } finally {
      setCheckingPending(false);
    }
  }

  async function handleFwaPurchase(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedFwa || fwaSubmitting) return;
    setFwaModalError(null);
    setFwaResult(null);

    if (!wallet || wallet.status !== "ACTIVE") {
      setFwaModalError("An ACTIVE mobile-money wallet is required before payment.");
      return;
    }
    if (!wallet.senderUserRef) {
      setFwaModalError("Wallet senderUserRef could not be resolved.");
      return;
    }
    if (wallet.balance < selectedFwa.amount) {
      setFwaModalError(
        `Insufficient wallet balance (${wallet.currency} ${wallet.balance.toFixed(2)}) for ${selectedFwa.name} (${selectedFwa.currency} ${selectedFwa.amount.toFixed(2)}).`
      );
      return;
    }
    if (!/^\d{4,6}$/.test(fwaPin.trim())) {
      setFwaModalError("Enter your 4–6 digit wallet transaction PIN.");
      return;
    }

    setFwaSubmitting(true);
    try {
      const res = await payMerchantFwa({
        senderUserRef: wallet.senderUserRef,
        amount: selectedFwa.amount,
        pin: fwaPin.trim(),
        currency: selectedFwa.currency,
      });
      setFwaPin("");
      setFwaResult(
        `${res.message} Reference: ${res.reference} (Request ID: ${res.requestId}).`
      );
      await getCustomerWallet().then(setWallet).catch(() => {});
    } catch (err) {
      setFwaModalError(extractErrorMessage(err, "Merchant payment failed."));
    } finally {
      setFwaSubmitting(false);
    }
  }

  if (loadingContext) {
    return <LoadingState label="Resolving CRM Customer ID, IMSI, SIM type, and active Mobility bundles..." />;
  }

  if (!authenticated) {
    return (
      <Card className="p-8 text-center space-y-4">
        <Smartphone className="h-10 w-10 text-teal-dark mx-auto" aria-hidden="true" />
        <h2 className="text-xl font-bold text-navy">Sign in to purchase bundles or FWA plans</h2>
        <p className="text-sm text-slate-text max-w-md mx-auto">
          Mobility bundle activation requires your authenticated customer JWT, CRM Customer ID, and subscriber IMSI.
        </p>
        <div className="flex justify-center gap-3">
          <ButtonLink href="/login" variant="primary">
            Sign In with OTP / MPIN
          </ButtonLink>
        </div>
      </Card>
    );
  }

  const isBusy =
    orderStage === "INITIATING" ||
    orderStage === "SUBMITTING" ||
    orderStage === "PROCESSING";

  return (
    <div className="space-y-6">
      {contextError && (
        <ErrorState
          title="Unable to load subscriber context"
          description={contextError}
          onRetry={loadMobilityContext}
        />
      )}

      {/* Subscriber Context Summary Bar */}
      <div className="rounded-xl border border-amber-200 bg-warning-soft px-4 py-3 text-xs text-amber-950">
        <strong>Currency Model Notice:</strong> Public marketing pages display Nauru retail estimates in <strong>AUD</strong>, whereas the Teletok backend catalog and mobile-money examples return backend transaction currencies (such as <strong>NZD</strong>). Backend prices are displayed verbatim without silent currency conversion until AUD settlement is confirmed.
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-xs text-text-muted">Logged-in MSISDN</p>
          <p className="text-sm font-bold text-navy mt-0.5 tabular-nums">{msisdn}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-text-muted">CRM Customer ID</p>
          <p className="text-sm font-bold text-navy mt-0.5 tabular-nums">
            {customer?.customerId || "Unresolved"}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-text-muted">Subscriber IMSI</p>
          <p className="text-sm font-bold text-navy mt-0.5 tabular-nums truncate">
            {profile?.imsi || "Unresolved"}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-text-muted">Inventory SIM Type</p>
          <p className="text-sm font-bold text-teal-dark mt-0.5">{effectiveServiceType}</p>
        </Card>
      </div>

      {/* Mode Tabs + Disabled Top-Up Notice */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Recharge categories"
          className="inline-flex rounded-xl bg-white p-1 border border-slate-mist shadow-[var(--shadow-card)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "mobility"}
            onClick={() => setActiveTab("mobility")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer min-h-[40px] ${
              activeTab === "mobility"
                ? "bg-navy text-white"
                : "text-slate-text hover:text-navy"
            }`}
          >
            Mobility Bundles
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "fwa"}
            onClick={() => setActiveTab("fwa")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer min-h-[40px] ${
              activeTab === "fwa"
                ? "bg-navy text-white"
                : "text-slate-text hover:text-navy"
            }`}
          >
            FWA Plans
          </button>
          <button
            type="button"
            disabled
            title="Amount Top-up is disabled because no dedicated wallet-credit API is implemented"
            className="px-4 py-2 rounded-lg text-sm font-medium text-text-muted opacity-55 cursor-not-allowed min-h-[40px]"
          >
            Amount Top-up (Unavailable)
          </button>
        </div>

        <Button variant="outline" size="sm" onClick={loadMobilityContext}>
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Refresh Context
        </Button>
      </div>

      {/* Order Tracking Banner */}
      {orderStage !== "IDLE" && (
        <Card
          className={`p-5 sm:p-6 border-2 ${
            orderStage === "COMPLETED"
              ? "border-emerald-300 bg-success-soft/50"
              : orderStage === "FAILED"
                ? "border-red-300 bg-error-soft/50"
                : "border-amber-300 bg-warning-soft/60"
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              {orderStage === "COMPLETED" ? (
                <CheckCircle2 className="h-6 w-6 text-success shrink-0 mt-0.5" aria-hidden="true" />
              ) : orderStage === "FAILED" ? (
                <AlertTriangle className="h-6 w-6 text-error shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <Clock className="h-6 w-6 text-warning shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div>
                <p className="text-sm font-bold text-navy">
                  {orderStage === "INITIATING" && "Initiating service order..."}
                  {orderStage === "SUBMITTING" && "Submitting activation to CRM..."}
                  {orderStage === "PROCESSING" &&
                    `Processing order${pollProgress ? ` (poll ${pollProgress.attempt}/${pollProgress.max} · ${pollProgress.status})` : "..."}`}
                  {orderStage === "COMPLETED" && "Order Completed"}
                  {orderStage === "FAILED" && "Order Failed"}
                  {orderStage === "PENDING" && "Order Pending Confirmation"}
                </p>
                {orderRef && (
                  <p className="text-xs text-slate-text mt-1 tabular-nums">
                    Bundle: <strong>{orderRef.bundleName}</strong> · Order ID:{" "}
                    <strong>{orderRef.tmfOrderId}</strong> · Correlation:{" "}
                    <span className="font-mono">{orderRef.correlationId}</span>
                  </p>
                )}
                {(trackingResult?.message || orderError) && (
                  <p className="text-sm text-navy mt-1.5">
                    {orderError || trackingResult?.message}
                  </p>
                )}
              </div>
            </div>

            {orderStage === "PENDING" && orderRef && (
              <Button
                variant="secondary"
                size="sm"
                disabled={checkingPending}
                onClick={handleCheckPendingStatus}
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${checkingPending ? "animate-spin" : ""}`}
                  aria-hidden="true"
                />
                {checkingPending ? "Checking..." : "Check Status"}
              </Button>
            )}
          </div>
        </Card>
      )}

      {activeTab === "mobility" ? (
        <div className="space-y-5">
          {/* Filters */}
          <Card className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="relative flex-1">
              <label htmlFor="bundle-search" className="sr-only">
                Search Mobility bundles
              </label>
              <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted"
                aria-hidden="true"
              />
              <input
                id="bundle-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search active Mobility bundles by name or code..."
                className={`${inputBaseClasses} pl-10`}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-xl bg-surface-muted p-1 border border-slate-mist">
                <button
                  type="button"
                  onClick={() => setViewMode("recommended")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    viewMode === "recommended" ? "bg-white text-navy shadow-xs" : "text-slate-text"
                  }`}
                >
                  Recommended ({effectiveServiceType})
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("all")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    viewMode === "all" ? "bg-white text-navy shadow-xs" : "text-slate-text"
                  }`}
                >
                  All Plans
                </button>
              </div>

              {(["ALL", "DATA", "VOICE", "SMS"] as BenefitFilter[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setBenefitFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                    benefitFilter === cat
                      ? "bg-navy text-white border-navy"
                      : "bg-white text-slate-text border-slate-mist hover:bg-surface-muted"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Card>

          {filteredBundles.length === 0 ? (
            <EmptyState
              title="No matching Mobility bundles"
              description="Try switching between Recommended and All Plans, or clear your search filter."
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredBundles.map((bundle) => (
                <Card key={bundle.id} interactive className="p-6 flex flex-col">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-dark">
                        {bundle.benefits.join(" · ")}
                      </p>
                      <h3 className="text-lg font-bold text-navy mt-1">{bundle.name}</h3>
                    </div>
                    {bundle.validityDays && (
                      <span className="shrink-0 rounded-full bg-surface-muted px-2.5 py-1 text-xs font-medium text-slate-text tabular-nums">
                        {bundle.validityDays}d
                      </span>
                    )}
                  </div>

                  {bundle.description && (
                    <p className="text-xs text-slate-text leading-relaxed mb-4">
                      {bundle.description}
                    </p>
                  )}

                  <div className="mt-auto pt-4 border-t border-slate-mist flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xl font-bold text-navy tabular-nums">
                        {bundle.currency} {bundle.amount.toFixed(2)}
                      </p>
                      <p className="text-[11px] text-text-muted">Wallet service order</p>
                    </div>
                    <Button
                      variant="primary"
                      size="sm"
                      disabled={isBusy || !customer?.customerId || !profile?.imsi}
                      onClick={() => handleBuyMobilityBundle(bundle)}
                    >
                      {isBusy ? "Processing..." : "Buy Bundle"}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {fwaLoading ? (
            <LoadingState label="Loading FWA FTTH catalog and mobile-money wallet..." />
          ) : fwaError ? (
            <ErrorState
              title="Unable to load FWA purchase flow"
              description={fwaError}
              onRetry={loadFwaContext}
            />
          ) : (
            <>
              <Card className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-teal-soft text-teal-dark flex items-center justify-center">
                    <Wallet className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy">
                      Mobile-Money Wallet ({wallet?.status || "UNKNOWN"})
                    </p>
                    <p className="text-xs text-slate-text tabular-nums">
                      Balance: {wallet?.currency || "NZD"} {(wallet?.balance ?? 0).toFixed(2)} · Ref:{" "}
                      {wallet?.senderUserRef || "Unavailable"}
                    </p>
                  </div>
                </div>
                <Link
                  href="/portal/settings"
                  className="text-xs font-semibold text-teal-dark hover:underline"
                >
                  Manage Transaction PIN →
                </Link>
              </Card>

              {fwaPlans.length === 0 ? (
                <EmptyState
                  title="No FWA plans returned"
                  description="No FTTH / FWA plans were returned by aaa-core."
                />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {fwaPlans.map((plan) => (
                    <Card key={plan.id} interactive className="p-6 flex flex-col">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-teal-dark mb-2">
                        <Router className="h-4 w-4" aria-hidden="true" />
                        <span>FWA Plan</span>
                      </div>
                      <h3 className="text-lg font-bold text-navy">{plan.name}</h3>
                      {plan.speedLabel && (
                        <p className="text-xs font-medium text-teal-dark mt-1">{plan.speedLabel}</p>
                      )}
                      {plan.description && (
                        <p className="text-xs text-slate-text mt-2 leading-relaxed flex-1">
                          {plan.description}
                        </p>
                      )}
                      <div className="mt-5 pt-4 border-t border-slate-mist flex items-center justify-between">
                        <span className="text-xl font-bold text-navy tabular-nums">
                          {plan.currency} {plan.amount.toFixed(2)}
                        </span>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => {
                            setSelectedFwa(plan);
                            setFwaPin("");
                            setFwaModalError(null);
                            setFwaResult(null);
                          }}
                        >
                          Pay with Wallet
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* FWA Merchant Payment Modal (includes required Transaction PIN input) */}
      {selectedFwa && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-deep/65 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="fwa-modal-title"
        >
          <Card className="w-full max-w-md p-6 sm:p-7 shadow-2xl">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-mist">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-dark">
                  FWA Merchant Payment
                </p>
                <h3 id="fwa-modal-title" className="text-xl font-bold text-navy mt-1">
                  {selectedFwa.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFwa(null)}
                aria-label="Close FWA payment dialog"
                className="p-2 rounded-lg text-slate-text hover:bg-surface-muted cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleFwaPurchase} noValidate className="mt-5 space-y-4">
              <div className="rounded-xl bg-surface-muted p-4 text-sm flex justify-between items-center">
                <span className="text-slate-text">Payable Amount</span>
                <span className="font-bold text-navy tabular-nums">
                  {selectedFwa.currency} {selectedFwa.amount.toFixed(2)}
                </span>
              </div>

              <FormField
                id="fwa-pin"
                label="Wallet Transaction PIN"
                required
                hint="4–6 digit mobile-money transaction PIN (distinct from login MPIN)."
              >
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" aria-hidden="true" />
                  <input
                    id="fwa-pin"
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    value={fwaPin}
                    onChange={(e) => setFwaPin(e.target.value)}
                    placeholder="••••••"
                    className={`${inputBaseClasses} pl-10 tabular-nums`}
                  />
                </div>
              </FormField>

              <p className="text-[11px] text-text-muted flex items-start gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-teal-dark shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Note: Completing merchant payment confirms payment only and does not automatically prove FWA provisioning completion.
                </span>
              </p>

              {fwaModalError && (
                <p role="alert" className="text-xs font-medium text-error bg-error-soft border border-red-200 rounded-xl px-3.5 py-2.5">
                  {fwaModalError}
                </p>
              )}

              {fwaResult && (
                <div role="status" className="rounded-xl border border-teal/40 bg-teal-soft px-3.5 py-3 text-xs text-navy">
                  {fwaResult}
                </div>
              )}

              <div className="flex justify-end gap-2.5 pt-2">
                <Button variant="outline" size="sm" onClick={() => setSelectedFwa(null)}>
                  Close
                </Button>
                <Button type="submit" variant="primary" size="sm" disabled={fwaSubmitting}>
                  {fwaSubmitting ? "Submitting..." : "Confirm Merchant Payment"}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}
