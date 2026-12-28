"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ReceiptText, RefreshCw, Wallet } from "lucide-react";
import Card from "@/components/ui/Card";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/StateViews";
import { getSession } from "@/lib/api/authApi";
import { extractErrorMessage } from "@/lib/api/client";
import { fetchLedgerTransactions } from "@/lib/api/mobilityApi";
import { getMobileMoneyTransactions } from "@/lib/api/walletApi";
import type { LedgerEntry, MobileMoneyTransaction } from "@/lib/api/types";

type LedgerTab = "abmf" | "mmoney";

export default function TransactionsManager() {
  const [tab, setTab] = useState<LedgerTab>("abmf");
  const [msisdn, setMsisdn] = useState<string | null>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [ledger, setLedger] = useState<LedgerEntry[]>([]);
  const [mmoneyTx, setMmoneyTx] = useState<MobileMoneyTransaction[]>([]);
  const [mmPage, setMmPage] = useState(0);

  const loadData = useCallback(async (pageIndex = 0) => {
    setLoading(true);
    setError(null);
    try {
      const session = await getSession();
      if (!session.authenticated || !session.msisdn) {
        setAuthenticated(false);
        setMsisdn(null);
        setLoading(false);
        return;
      }
      setAuthenticated(true);
      setMsisdn(session.msisdn);

      const [abmfRes, mmRes] = await Promise.allSettled([
        fetchLedgerTransactions(session.msisdn),
        getMobileMoneyTransactions(pageIndex, 20),
      ]);

      if (abmfRes.status === "fulfilled") {
        setLedger(abmfRes.value);
      }
      if (mmRes.status === "fulfilled") {
        setMmoneyTx(mmRes.value);
      }
      if (abmfRes.status === "rejected" && mmRes.status === "rejected") {
        setError(extractErrorMessage(abmfRes.reason, "Unable to load transaction ledgers."));
      }
    } catch (err) {
      setError(extractErrorMessage(err, "Unable to load transactions."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      void loadData(mmPage);
    }, 0);
    return () => clearTimeout(id);
  }, [loadData, mmPage]);

  if (loading) {
    return <LoadingState label="Loading ABMF subscriber ledger and mobile-money transactions..." />;
  }

  if (!authenticated) {
    return (
      <Card className="p-8 text-center space-y-4">
        <ReceiptText className="h-10 w-10 text-teal-dark mx-auto" aria-hidden="true" />
        <h2 className="text-xl font-bold text-navy">Sign in to view transaction history</h2>
        <p className="text-sm text-slate-text max-w-md mx-auto">
          ABMF subscriber ledger entries and mobile-money transactions require an authenticated customer session.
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
          title="Unable to refresh transactions"
          description={error}
          onRetry={() => loadData(mmPage)}
        />
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Transaction ledger type"
          className="inline-flex rounded-xl bg-white p-1 border border-slate-mist shadow-[var(--shadow-card)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "abmf"}
            onClick={() => setTab("abmf")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer min-h-[40px] ${
              tab === "abmf" ? "bg-navy text-white" : "text-slate-text hover:text-navy"
            }`}
          >
            ABMF Subscriber Ledger ({ledger.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "mmoney"}
            onClick={() => setTab("mmoney")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer min-h-[40px] ${
              tab === "mmoney" ? "bg-navy text-white" : "text-slate-text hover:text-navy"
            }`}
          >
            Mobile-Money History ({mmoneyTx.length})
          </button>
        </div>

        <Button variant="outline" size="sm" onClick={() => loadData(mmPage)}>
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Refresh
        </Button>
      </div>

      {tab === "abmf" ? (
        <Card className="p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-base font-semibold text-navy">
                ABMF Subscriber Ledger · {msisdn}
              </h2>
              <p className="text-xs text-text-muted">
                Source: <code className="font-mono">/api/proxy/mobility/api/ledger/msisdn/{msisdn}</code>
              </p>
            </div>
          </div>

          {ledger.length === 0 ? (
            <EmptyState
              title="No ABMF ledger movements"
              description="No mobility ledger entries were returned for this MSISDN."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[560px]">
                <thead>
                  <tr className="border-b border-slate-mist text-left text-xs uppercase tracking-[0.08em] text-text-muted">
                    <th className="pb-2.5 font-semibold">Date</th>
                    <th className="pb-2.5 font-semibold">Type</th>
                    <th className="pb-2.5 font-semibold">Description</th>
                    <th className="pb-2.5 font-semibold">Reference</th>
                    <th className="pb-2.5 font-semibold text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-mist/70">
                  {ledger.map((row) => (
                    <tr key={row.id}>
                      <td className="py-3 text-slate-text whitespace-nowrap tabular-nums">
                        {row.date || "—"}
                      </td>
                      <td className="py-3">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-surface-muted text-navy">
                          {row.type}
                        </span>
                      </td>
                      <td className="py-3 text-navy font-medium">{row.description}</td>
                      <td className="py-3 text-slate-text font-mono text-xs">{row.reference || "—"}</td>
                      <td className="py-3 text-right font-semibold text-navy tabular-nums">
                        {row.currency ? `${row.currency} ` : ""}
                        {row.amount.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      ) : (
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Wallet className="h-5 w-5 text-teal-dark" aria-hidden="true" />
              <div>
                <h2 className="text-base font-semibold text-navy">
                  Mobile-Money Transaction History
                </h2>
                <p className="text-xs text-text-muted">
                  Separate from ABMF ledger · Page {mmPage + 1}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={mmPage === 0}
                onClick={() => setMmPage((p) => Math.max(0, p - 1))}
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Prev
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={mmoneyTx.length < 20}
                onClick={() => setMmPage((p) => p + 1)}
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {mmoneyTx.length === 0 ? (
            <EmptyState
              title="No mobile-money transactions"
              description="No mobile-money wallet transactions were returned for this page."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[580px]">
                <thead>
                  <tr className="border-b border-slate-mist text-left text-xs uppercase tracking-[0.08em] text-text-muted">
                    <th className="pb-2.5 font-semibold">Date</th>
                    <th className="pb-2.5 font-semibold">Type</th>
                    <th className="pb-2.5 font-semibold">Status</th>
                    <th className="pb-2.5 font-semibold">Reference</th>
                    <th className="pb-2.5 font-semibold text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-mist/70">
                  {mmoneyTx.map((tx) => (
                    <tr key={tx.id}>
                      <td className="py-3 text-slate-text whitespace-nowrap tabular-nums">
                        {tx.date || "—"}
                      </td>
                      <td className="py-3 font-medium text-navy">{tx.type}</td>
                      <td className="py-3">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-surface-muted text-navy">
                          {tx.status}
                        </span>
                      </td>
                      <td className="py-3 text-slate-text font-mono text-xs">{tx.reference || "—"}</td>
                      <td className="py-3 text-right font-semibold text-navy tabular-nums">
                        {tx.currency} {tx.amount.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
