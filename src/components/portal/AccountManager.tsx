"use client";

import { useCallback, useEffect, useState } from "react";
import { Cpu, RefreshCw, ShieldCheck, Smartphone, User } from "lucide-react";
import Card from "@/components/ui/Card";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ErrorState, LoadingState } from "@/components/ui/StateViews";
import { getSession } from "@/lib/api/authApi";
import { extractErrorMessage } from "@/lib/api/client";
import { resolveCustomerId } from "@/lib/api/crmApi";
import { getSimByImsi } from "@/lib/api/inventoryApi";
import { getSubscriberProfile } from "@/lib/api/mobilityApi";
import type {
  CrmCustomer,
  SimInventoryRecord,
  SubscriberProfile,
} from "@/lib/api/types";

export default function AccountManager() {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [customer, setCustomer] = useState<CrmCustomer | null>(null);
  const [profile, setProfile] = useState<SubscriberProfile | null>(null);
  const [sim, setSim] = useState<SimInventoryRecord | null>(null);

  const loadAccount = useCallback(async () => {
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

      const [custRes, profRes] = await Promise.allSettled([
        resolveCustomerId(session.msisdn),
        getSubscriberProfile(session.msisdn),
      ]);

      if (custRes.status === "fulfilled") setCustomer(custRes.value);
      if (profRes.status === "fulfilled") {
        setProfile(profRes.value);
        if (profRes.value.imsi) {
          await getSimByImsi(profRes.value.imsi)
            .then(setSim)
            .catch(() => {});
        }
      }
      if (custRes.status === "rejected" && profRes.status === "rejected") {
        setError(extractErrorMessage(custRes.reason, "Unable to load account details."));
      }
    } catch (err) {
      setError(extractErrorMessage(err, "Unable to load account details."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      void loadAccount();
    }, 0);
    return () => clearTimeout(id);
  }, [loadAccount]);

  if (loading) {
    return <LoadingState label="Loading CRM customer record, subscriber IMSI, and SIM inventory..." />;
  }

  if (!authenticated) {
    return (
      <Card className="p-8 text-center space-y-4">
        <User className="h-10 w-10 text-teal-dark mx-auto" aria-hidden="true" />
        <h2 className="text-xl font-bold text-navy">Sign in to view account details</h2>
        <p className="text-sm text-slate-text max-w-md mx-auto">
          CRM Customer ID, ABMF subscriber profile, and SIM inventory details require an authenticated customer session.
        </p>
        <div className="flex justify-center">
          <ButtonLink href="/login" variant="primary">
            Sign In with OTP / MPIN
          </ButtonLink>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {error && (
        <ErrorState
          title="Unable to resolve account details"
          description={error}
          onRetry={loadAccount}
        />
      )}

      <div className="flex justify-end">
        <Button variant="outline" size="sm" onClick={loadAccount}>
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Refresh Account
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5 flex items-start gap-3.5">
          <div className="h-10 w-10 rounded-xl bg-teal-soft text-teal-dark flex items-center justify-center shrink-0">
            <Smartphone className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-text-muted">MSISDN</p>
            <p className="text-sm font-bold text-navy mt-0.5 tabular-nums">
              {profile?.msisdn || customer?.msisdn || "—"}
            </p>
          </div>
        </Card>

        <Card className="p-5 flex items-start gap-3.5">
          <div className="h-10 w-10 rounded-xl bg-surface-muted text-navy flex items-center justify-center shrink-0">
            <User className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-text-muted">CRM Customer ID</p>
            <p className="text-sm font-bold text-navy mt-0.5 tabular-nums">
              {customer?.customerId || "Unresolved"}
            </p>
          </div>
        </Card>

        <Card className="p-5 flex items-start gap-3.5">
          <div className="h-10 w-10 rounded-xl bg-surface-muted text-navy flex items-center justify-center shrink-0">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-text-muted">ABMF Subscriber ID</p>
            <p className="text-sm font-bold text-navy mt-0.5 tabular-nums">
              {profile?.subscriberId ?? "Unresolved"}
            </p>
          </div>
        </Card>

        <Card className="p-5 flex items-start gap-3.5">
          <div className="h-10 w-10 rounded-xl bg-teal-soft text-teal-dark flex items-center justify-center shrink-0">
            <Cpu className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-text-muted">SIM Service Type</p>
            <p className="text-sm font-bold text-navy mt-0.5">
              {sim?.serviceType || profile?.serviceType || "STANDARD"}
            </p>
          </div>
        </Card>
      </div>

      <Card className="p-6 sm:p-8">
        <h2 className="text-lg font-semibold text-navy mb-4">Resolved Identity &amp; SIM Inventory</h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="rounded-xl border border-slate-mist bg-off-white p-4">
            <dt className="text-xs text-text-muted">Customer Name (CRM)</dt>
            <dd className="font-semibold text-navy mt-1">
              {[customer?.firstName, customer?.lastName].filter(Boolean).join(" ") || "—"}
            </dd>
          </div>
          <div className="rounded-xl border border-slate-mist bg-off-white p-4">
            <dt className="text-xs text-text-muted">Customer Email (CRM)</dt>
            <dd className="font-semibold text-navy mt-1 break-all">
              {customer?.email || "—"}
            </dd>
          </div>
          <div className="rounded-xl border border-slate-mist bg-off-white p-4">
            <dt className="text-xs text-text-muted">Resolved IMSI</dt>
            <dd className="font-semibold text-navy mt-1 tabular-nums">
              {sim?.imsi || profile?.imsi || "—"}
            </dd>
          </div>
          <div className="rounded-xl border border-slate-mist bg-off-white p-4">
            <dt className="text-xs text-text-muted">Inventory ICCID</dt>
            <dd className="font-semibold text-navy mt-1 tabular-nums">
              {sim?.iccid || "—"}
            </dd>
          </div>
        </dl>
      </Card>
    </div>
  );
}
