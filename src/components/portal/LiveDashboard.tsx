"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Package,
  RefreshCw,
  Smartphone,
  Wallet,
  Zap,
} from "lucide-react";
import Card from "@/components/ui/Card";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/StateViews";
import { getSession } from "@/lib/api/authApi";
import { extractErrorMessage } from "@/lib/api/client";
import {
  fetchLedgerTransactions,
  getMobilitySubscriberProfile,
  getPackCatalogDetail,
} from "@/lib/api/mobilityApi";
import { getCustomerWallet } from "@/lib/api/walletApi";
import type {
  LedgerEntry,
  MobileMoneyWallet,
  PackCatalogDetail,
  SubscriberProfile,
} from "@/lib/api/types";
import { DEMO_PORTAL_SNAPSHOT } from "@/lib/services/demo-service";
import { formatMur } from "@/lib/plans";

export default function LiveDashboard() {
  const searchParams = useSearchParams();
  const isDemo = searchParams?.get("demo") === "1";

  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [profile, setProfile] = useState<SubscriberProfile | null>(null);
  const [wallet, setWallet] = useState<MobileMoneyWallet | null>(null);
  const [packCatalog, setPackCatalog] = useState<Record<string, PackCatalogDetail>>({});
  const [ledger, setLedger] = useState<LedgerEntry[]>([]);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const session = await getSession();
      if (!session.authenticated || !session.msisdn) {
        setAuthenticated(false);
        setLoading(false);
        return;
      }

      setAuthenticated(true);
      const [profRes, walletRes, ledgerRes] = await Promise.allSettled([
        getMobilitySubscriberProfile(session.msisdn),
        getCustomerWallet(),
        fetchLedgerTransactions(session.msisdn),
      ]);

      if (profRes.status === "fulfilled") {
        const sub = profRes.value;
        setProfile(sub);

        const distinctPackIds = Array.from(
          new Set(
            sub.packs
              .map((p) => p.packId)
              .filter((id): id is string | number => id !== undefined && id !== null)
              .map(String)
          )
        );

        if (distinctPackIds.length > 0) {
          const catalogResults = await Promise.allSettled(
            distinctPackIds.map((id) => getPackCatalogDetail(id))
          );
          const map: Record<string, PackCatalogDetail> = {};
          for (const res of catalogResults) {
            if (res.status === "fulfilled") {
              map[res.value.packId] = res.value;
            }
          }
          setPackCatalog(map);
        }
      } else {
        setError(extractErrorMessage(profRes.reason, "Failed to load subscriber profile."));
      }

      if (walletRes.status === "fulfilled") {
        setWallet(walletRes.value);
      }
      if (ledgerRes.status === "fulfilled") {
        setLedger(ledgerRes.value);
      }
    } catch (err) {
      setError(extractErrorMessage(err, "Unable to load customer dashboard."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      void loadDashboard();
    }, 0);
    return () => clearTimeout(id);
  }, [loadDashboard]);

  if (loading) {
    return <LoadingState label="Loading subscriber profile, active packs, wallet, and ledger..." />;
  }

  // Offline Demo Fallback ONLY when explicitly requested via ?demo=1
  if (!authenticated && isDemo) {
    const { usage, subscriptions, recentActivity } = DEMO_PORTAL_SNAPSHOT;
    const dataPct = Math.round((usage.dataUsedGb / usage.dataLimitGb) * 100);
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-5">
            <p className="text-xs text-text-muted">Mobile Data (Demo)</p>
            <p className="text-2xl font-bold text-navy mt-1 tabular-nums">
              {usage.dataUsedGb} / {usage.dataLimitGb} GB
            </p>
            <div className="mt-3 h-2 rounded-full bg-surface-muted overflow-hidden">
              <div className="h-full rounded-full bg-teal" style={{ width: `${dataPct}%` }} />
            </div>
          </Card>
          <Card className="p-5">
            <p className="text-xs text-text-muted">Active Services (Demo)</p>
            <p className="text-2xl font-bold text-navy mt-1 tabular-nums">{subscriptions.length}</p>
          </Card>
          <Card variant="navy" className="p-5 sm:col-span-2 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-text-on-dark">Connect to Live Teletok APIs</p>
              <p className="text-lg font-bold text-white mt-0.5">Sign in with OTP or MPIN</p>
            </div>
            <ButtonLink href="/login" variant="primary" size="sm">
              Sign In
            </ButtonLink>
          </Card>
        </div>

        <Card className="p-6">
          <h2 className="text-base font-semibold text-navy mb-4">Sample Activity (Offline Preview)</h2>
          <div className="space-y-2 text-sm">
            {recentActivity.map((item) => (
              <div key={item.id} className="flex justify-between py-2 border-b border-slate-mist/60 last:border-0">
                <span>{item.description}</span>
                <span className="font-semibold tabular-nums">{formatMur(item.chargeMur)}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <Card className="p-8 sm:p-10 text-center space-y-4">
        <Smartphone className="h-10 w-10 text-teal-dark mx-auto" aria-hidden="true" />
        <h2 className="text-xl font-bold text-navy">Sign in to view your live telecom dashboard</h2>
        <p className="text-sm text-slate-text max-w-md mx-auto">
          Authenticate with OTP or MPIN to view real subscriber balances, active packs, mobile-money wallet status, and ledger movements.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href="/login" variant="primary">
            Sign In with OTP / MPIN
          </ButtonLink>
          <ButtonLink href="/portal/dashboard?demo=1" variant="outline">
            Offline UI Preview
          </ButtonLink>
        </div>
      </Card>
    );
  }

  const primaryWallet = profile?.wallets?.[0];

  return (
    <div className="space-y-6">
      {error && (
        <ErrorState
          title="Partial data load error"
          description={error}
          onRetry={loadDashboard}
        />
      )}

      <div className="flex justify-end">
        <Button variant="outline" size="sm" onClick={loadDashboard}>
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Refresh Subscriber Data
        </Button>
      </div>

      {/* Live KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-text-muted mb-2">
            <span>Subscriber MSISDN</span>
            <Smartphone className="h-4 w-4 text-teal-dark" aria-hidden="true" />
          </div>
          <p className="text-xl font-bold text-navy tabular-nums">{profile?.msisdn || "—"}</p>
          <p className="text-xs text-slate-text mt-1 truncate tabular-nums">
            IMSI: {profile?.imsi || "Unavailable"}
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-text-muted mb-2">
            <span>ABMF Wallet Balance</span>
            <BarChart3 className="h-4 w-4 text-teal-dark" aria-hidden="true" />
          </div>
          <p className="text-2xl font-bold text-navy tabular-nums">
            {primaryWallet?.currency || "NZD"} {(primaryWallet?.balance ?? 0).toFixed(2)}
          </p>
          <p className="text-xs text-slate-text mt-1">
            {primaryWallet?.name || "Primary subscriber wallet"}
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-text-muted mb-2">
            <span>Mobile-Money Wallet</span>
            <Wallet className="h-4 w-4 text-teal-dark" aria-hidden="true" />
          </div>
          <p className="text-2xl font-bold text-navy tabular-nums">
            {wallet ? `${wallet.currency} ${wallet.balance.toFixed(2)}` : "Unavailable"}
          </p>
          <p className="text-xs text-slate-text mt-1">
            Status: {wallet?.status || "Not loaded"}
          </p>
        </Card>

        <Card variant="navy" className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-text-on-dark mb-2">
            <span>Active Packs</span>
            <Zap className="h-4 w-4 text-teal-bright" aria-hidden="true" />
          </div>
          <p className="text-2xl font-bold text-white tabular-nums">
            {profile?.packs.length ?? 0}
          </p>
          <Link
            href="/portal/recharge"
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-teal-bright hover:underline"
          >
            Buy Mobility or FWA
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </Card>
      </div>

      {/* Active Packs & Joined Buckets */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-6 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-navy">Active Packs &amp; Catalog</h2>
            <Package className="h-4 w-4 text-teal-dark" aria-hidden="true" />
          </div>

          {!profile?.packs.length ? (
            <EmptyState
              title="No active packs"
              description="Activate a Mobility bundle from the Recharge & Plans page."
              action={
                <ButtonLink href="/portal/recharge" variant="primary" size="sm">
                  Browse Mobility Bundles
                </ButtonLink>
              }
            />
          ) : (
            <div className="space-y-3">
              {profile.packs.map((pack, idx) => {
                const catalog = pack.packId ? packCatalog[String(pack.packId)] : undefined;
                const matchedBuckets = profile.buckets.filter(
                  (b) =>
                    b.sourceId !== undefined &&
                    pack.packInstanceId !== undefined &&
                    String(b.sourceId) === String(pack.packInstanceId)
                );

                return (
                  <div
                    key={String(pack.packInstanceId ?? idx)}
                    className="rounded-xl border border-slate-mist bg-off-white p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-navy">
                          {catalog?.name || pack.name || `Pack #${pack.packId ?? idx + 1}`}
                        </p>
                        <p className="text-xs text-text-muted tabular-nums">
                          Instance: {pack.packInstanceId ?? "—"} · Expiry: {pack.expiryDate || "—"}
                        </p>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-success-soft text-success">
                        {pack.status || "ACTIVE"}
                      </span>
                    </div>

                    {matchedBuckets.length > 0 && (
                      <div className="pt-2 border-t border-slate-mist/70 space-y-1.5">
                        {matchedBuckets.map((bucket, bIdx) => (
                          <div key={String(bucket.id ?? bIdx)} className="flex justify-between text-xs">
                            <span className="text-slate-text">{bucket.name || bucket.type || "Allowance"}</span>
                            <span className="font-semibold text-navy tabular-nums">
                              {bucket.remaining ?? 0}
                              {bucket.total ? ` / ${bucket.total}` : ""} {bucket.unit || ""}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        {/* Recent ABMF Ledger Movements */}
        <Card className="lg:col-span-6 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-navy">Recent ABMF Ledger</h2>
            <Link href="/portal/transactions" className="text-xs font-semibold text-teal-dark hover:underline">
              Full history →
            </Link>
          </div>

          {ledger.length === 0 ? (
            <EmptyState
              title="No recent ledger entries"
              description="Recharge, gift credit, or bundle movements will appear here."
            />
          ) : (
            <div className="divide-y divide-slate-mist/70">
              {ledger.slice(0, 6).map((entry) => (
                <div key={entry.id} className="py-3 flex items-center justify-between gap-3 text-sm">
                  <div className="min-w-0">
                    <p className="font-medium text-navy truncate">{entry.description}</p>
                    <p className="text-xs text-text-muted tabular-nums">
                      {entry.date || "—"} · {entry.type}
                    </p>
                  </div>
                  <span className="font-semibold text-navy tabular-nums shrink-0">
                    {entry.currency ? `${entry.currency} ` : ""}
                    {entry.amount.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
