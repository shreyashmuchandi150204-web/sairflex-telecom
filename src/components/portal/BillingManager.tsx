"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { FileText, Info, RefreshCw, Wallet } from "lucide-react";
import Card from "@/components/ui/Card";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/StateViews";
import { getSession } from "@/lib/api/authApi";
import { extractErrorMessage } from "@/lib/api/client";
import { getCustomerWallet, getMobileMoneyTransactions } from "@/lib/api/walletApi";
import type { MobileMoneyTransaction, MobileMoneyWallet } from "@/lib/api/types";

export default function BillingManager() {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [wallet, setWallet] = useState<MobileMoneyWallet | null>(null);
  const [transactions, setTransactions] = useState<MobileMoneyTransaction[]>([]);

  const loadBilling = useCallback(async () => {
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

      const [walletRes, txRes] = await Promise.allSettled([
        getCustomerWallet(),
        getMobileMoneyTransactions(0, 20),
      ]);

      if (walletRes.status === "fulfilled") {
        setWallet(walletRes.value);
      }
      if (txRes.status === "fulfilled") {
        setTransactions(txRes.value);
      }
      if (walletRes.status === "rejected" && txRes.status === "rejected") {
        setError(
          extractErrorMessage(
            txRes.reason,
            "Unable to load mobile-money wallet and payment history."
          )
        );
      }
    } catch (err) {
      setError(extractErrorMessage(err, "Unable to load billing records."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      void loadBilling();
    }, 0);
    return () => clearTimeout(id);
  }, [loadBilling]);

  if (loading) {
    return <LoadingState label="Loading mobile-money wallet and payment history..." />;
  }

  if (!authenticated) {
    return (
      <Card className="p-8 text-center space-y-4">
        <FileText className="h-10 w-10 text-teal-dark mx-auto" aria-hidden="true" />
        <h2 className="text-xl font-bold text-navy">Sign in to view billing &amp; payment history</h2>
        <p className="text-sm text-slate-text max-w-md mx-auto">
          Wallet balance and mobile-money payment records require an authenticated customer session.
        </p>
        <div className="flex justify-center">
          <ButtonLink href="/login?next=/portal/billing" variant="primary">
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
          title="Unable to load billing records"
          description={error}
          onRetry={loadBilling}
        />
      )}

      {/* Unsupported Invoice Notice */}
      <div
        role="status"
        className="rounded-xl border border-amber-200 bg-warning-soft px-4 py-3.5 text-sm text-amber-950 flex items-start gap-3"
      >
        <Info className="h-4 w-4 text-warning shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <span className="font-semibold">Itemized Invoice PDF &amp; Postpaid Bill-Pay Unavailable: </span>
          <span className="text-amber-900">
            The Teletok API guide does not document postpaid invoice generation or PDF download endpoints. Below are your live mobile-money wallet balance and payment history.
          </span>
        </div>
      </div>

      {/* Live Wallet Summary */}
      <Card className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-xl bg-teal-soft text-teal-dark flex items-center justify-center shrink-0">
            <Wallet className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-text-muted">
              Mobile-Money Wallet ({wallet?.status || "UNAVAILABLE"})
            </p>
            <p className="text-2xl font-bold text-navy tabular-nums mt-0.5">
              {wallet ? `${wallet.currency} ${wallet.balance.toFixed(2)}` : "Unavailable"}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Button variant="outline" size="sm" onClick={loadBilling}>
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Refresh
          </Button>
          <ButtonLink href="/portal/transactions" variant="secondary" size="sm">
            View Full Ledgers
          </ButtonLink>
        </div>
      </Card>

      {/* Mobile-Money Payment History */}
      <Card className="p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2.5">
            <FileText className="h-5 w-5 text-teal-dark" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-navy">Mobile-Money Payment History</h2>
          </div>
          <Link href="/portal/recharge" className="text-xs font-semibold text-teal-dark hover:underline">
            Go to Recharge &amp; FWA →
          </Link>
        </div>

        {transactions.length === 0 ? (
          <EmptyState
            title="No mobile-money payment history"
            description="No mobile-money transactions were returned for this account."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[580px]">
              <thead>
                <tr className="border-b border-slate-mist text-left text-xs uppercase tracking-[0.08em] text-text-muted">
                  <th className="pb-3 font-semibold">Date</th>
                  <th className="pb-3 font-semibold">Type</th>
                  <th className="pb-3 font-semibold">Reference</th>
                  <th className="pb-3 font-semibold">Status</th>
                  <th className="pb-3 font-semibold text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-mist/70">
                {transactions.map((tx) => (
                  <tr key={tx.id}>
                    <td className="py-3.5 text-slate-text whitespace-nowrap tabular-nums">
                      {tx.date || "—"}
                    </td>
                    <td className="py-3.5 font-medium text-navy">{tx.type}</td>
                    <td className="py-3.5 text-slate-text font-mono text-xs">
                      {tx.reference || "—"}
                    </td>
                    <td className="py-3.5">
                      <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-surface-muted text-navy">
                        {tx.status}
                      </span>
                    </td>
                    <td className="py-3.5 text-right font-semibold text-navy tabular-nums">
                      {tx.currency} {tx.amount.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
