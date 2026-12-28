"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Gift,
  Lock,
  Smartphone,
  Ticket,
} from "lucide-react";
import Card from "@/components/ui/Card";
import { Button, ButtonLink } from "@/components/ui/Button";
import FormField, { inputBaseClasses } from "@/components/ui/FormField";
import { LoadingState } from "@/components/ui/StateViews";
import { getSession } from "@/lib/api/authApi";
import { extractErrorMessage } from "@/lib/api/client";
import {
  fetchLedgerTransactions,
  getMobilitySubscriberProfile,
  giftWalletCredit,
  rechargeVoucher,
} from "@/lib/api/mobilityApi";

export default function GiftVoucherManager() {
  const [msisdn, setMsisdn] = useState<string | null>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Voucher state
  const [voucherTarget, setVoucherTarget] = useState("");
  const [voucherPin, setVoucherPin] = useState("");
  const [voucherBusy, setVoucherBusy] = useState(false);
  const [voucherError, setVoucherError] = useState<string | null>(null);
  const [voucherSuccess, setVoucherSuccess] = useState<string | null>(null);

  // Gift state
  const [gifteeMsisdn, setGifteeMsisdn] = useState("");
  const [giftAmount, setGiftAmount] = useState("");
  const [giftBusy, setGiftBusy] = useState(false);
  const [giftError, setGiftError] = useState<string | null>(null);
  const [giftSuccess, setGiftSuccess] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getSession().then((s) => {
      if (!active) return;
      setAuthenticated(s.authenticated);
      setMsisdn(s.msisdn);
      if (s.msisdn) setVoucherTarget(s.msisdn);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  async function handleVoucherSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (voucherBusy) return;
    setVoucherError(null);
    setVoucherSuccess(null);

    const target = voucherTarget.trim().replace(/\s+/g, "");
    const pin = voucherPin.trim();

    if (!/^\+?\d{6,16}$/.test(target)) {
      setVoucherError("Enter a valid target subscriber MSISDN.");
      return;
    }
    if (!/^[A-Za-z0-9-]{4,24}$/.test(pin)) {
      setVoucherError("Enter a valid redeemable voucher PIN (4–24 characters).");
      return;
    }

    setVoucherBusy(true);
    try {
      const res = await rechargeVoucher(target, pin);
      // Clear voucher PIN immediately after confirmed success
      setVoucherPin("");
      setVoucherSuccess(
        res.reference
          ? `${res.message} Reference: ${res.reference}`
          : res.message
      );
      if (msisdn) {
        await Promise.allSettled([
          getMobilitySubscriberProfile(msisdn),
          fetchLedgerTransactions(msisdn),
        ]);
      }
    } catch (err) {
      setVoucherError(
        extractErrorMessage(err, "Voucher redemption failed. Verify the PIN and try again.")
      );
    } finally {
      setVoucherBusy(false);
    }
  }

  async function handleGiftSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (giftBusy || !msisdn) return;
    setGiftError(null);
    setGiftSuccess(null);

    const recipient = gifteeMsisdn.trim().replace(/\s+/g, "");
    const amountNum = Number(giftAmount);

    if (!/^\+?\d{6,16}$/.test(recipient)) {
      setGiftError("Enter a valid recipient MSISDN.");
      return;
    }
    if (recipient === msisdn) {
      setGiftError("Recipient MSISDN cannot be the same as your logged-in gifter MSISDN.");
      return;
    }
    if (!Number.isFinite(amountNum) || amountNum <= 0) {
      setGiftError("Gift amount must be greater than zero.");
      return;
    }

    setGiftBusy(true);
    try {
      const res = await giftWalletCredit({
        gifteeMsisdn: recipient,
        gifterMsisdn: msisdn,
        amount: amountNum,
      });
      setGifteeMsisdn("");
      setGiftAmount("");
      setGiftSuccess(
        res.reference
          ? `${res.message} Reference: ${res.reference}`
          : res.message
      );
      await fetchLedgerTransactions(msisdn).catch(() => {});
    } catch (err) {
      setGiftError(
        extractErrorMessage(
          err,
          "Gift request failed or returned an uncertain result. Review the ABMF ledger before retrying."
        )
      );
    } finally {
      setGiftBusy(false);
    }
  }

  if (loading) {
    return <LoadingState label="Checking customer session..." />;
  }

  if (!authenticated || !msisdn) {
    return (
      <Card className="p-8 text-center space-y-4">
        <Gift className="h-10 w-10 text-teal-dark mx-auto" aria-hidden="true" />
        <h2 className="text-xl font-bold text-navy">Sign in to redeem vouchers or gift credit</h2>
        <p className="text-sm text-slate-text max-w-md mx-auto">
          Both voucher redemption and WalletBank credit gifting require an authenticated customer JWT.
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
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
      {/* Redeem a Voucher */}
      <Card className="p-6 sm:p-7">
        <div className="flex items-center gap-3 mb-5">
          <div className="h-10 w-10 rounded-xl bg-teal-soft text-teal-dark flex items-center justify-center shrink-0">
            <Ticket className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-navy">Redeem Voucher</h2>
            <p className="text-xs text-slate-text">
              Sends form-encoded MSISDN and printed voucher PIN to VMS recharge.
            </p>
          </div>
        </div>

        <form onSubmit={handleVoucherSubmit} noValidate className="space-y-4">
          <FormField
            id="voucher-msisdn"
            label="Target Subscriber MSISDN"
            required
            hint="Defaults to your logged-in number; you may enter another subscriber MSISDN."
          >
            <div className="relative">
              <Smartphone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" aria-hidden="true" />
              <input
                id="voucher-msisdn"
                type="tel"
                value={voucherTarget}
                onChange={(e) => setVoucherTarget(e.target.value)}
                className={`${inputBaseClasses} pl-10 tabular-nums`}
              />
            </div>
          </FormField>

          <FormField
            id="voucher-pin"
            label="Voucher PIN"
            required
            hint="Printed redeemable voucher PIN (distinct from login MPIN and wallet PIN)."
          >
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" aria-hidden="true" />
              <input
                id="voucher-pin"
                type="password"
                autoComplete="off"
                value={voucherPin}
                onChange={(e) => setVoucherPin(e.target.value)}
                placeholder="Enter voucher PIN"
                className={`${inputBaseClasses} pl-10 tabular-nums`}
              />
            </div>
          </FormField>

          {voucherError && (
            <div role="alert" className="rounded-xl border border-red-200 bg-error-soft px-4 py-3 text-xs font-medium text-error flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{voucherError}</span>
            </div>
          )}

          {voucherSuccess && (
            <div role="status" className="rounded-xl border border-teal/40 bg-teal-soft px-4 py-3 text-xs font-medium text-navy flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-teal-dark shrink-0 mt-0.5" aria-hidden="true" />
              <span>{voucherSuccess}</span>
            </div>
          )}

          <Button type="submit" variant="primary" disabled={voucherBusy} className="w-full">
            {voucherBusy ? "Redeeming..." : "Redeem Voucher"}
          </Button>
        </form>
      </Card>

      {/* Gift Wallet Credit */}
      <Card className="p-6 sm:p-7">
        <div className="flex items-center gap-3 mb-5">
          <div className="h-10 w-10 rounded-xl bg-navy text-teal-bright flex items-center justify-center shrink-0">
            <Gift className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-navy">Gift WalletBank Credit</h2>
            <p className="text-xs text-slate-text">
              Transfers WalletBank credit (NZD) from your logged-in number to another subscriber.
            </p>
          </div>
        </div>

        <form onSubmit={handleGiftSubmit} noValidate className="space-y-4">
          <FormField
            id="gift-gifter"
            label="Gifter MSISDN (You)"
            hint="Always locked to the logged-in subscriber."
          >
            <input
              id="gift-gifter"
              type="text"
              value={msisdn}
              readOnly
              disabled
              className={`${inputBaseClasses} tabular-nums`}
            />
          </FormField>

          <FormField
            id="gift-giftee"
            label="Recipient MSISDN"
            required
          >
            <input
              id="gift-giftee"
              type="tel"
              value={gifteeMsisdn}
              onChange={(e) => setGifteeMsisdn(e.target.value)}
              placeholder="e.g., 6421000001"
              className={`${inputBaseClasses} tabular-nums`}
            />
          </FormField>

          <FormField
            id="gift-amount"
            label="Gift Amount (NZD)"
            required
            hint="Must be greater than zero."
          >
            <input
              id="gift-amount"
              type="number"
              min={1}
              step="0.01"
              value={giftAmount}
              onChange={(e) => setGiftAmount(e.target.value)}
              placeholder="e.g., 5"
              className={`${inputBaseClasses} tabular-nums`}
            />
          </FormField>

          {giftError && (
            <div role="alert" className="rounded-xl border border-red-200 bg-error-soft px-4 py-3 text-xs font-medium text-error flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{giftError}</span>
            </div>
          )}

          {giftSuccess && (
            <div role="status" className="rounded-xl border border-teal/40 bg-teal-soft px-4 py-3 text-xs font-medium text-navy flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-teal-dark shrink-0 mt-0.5" aria-hidden="true" />
              <span>{giftSuccess}</span>
            </div>
          )}

          <Button type="submit" variant="secondary" disabled={giftBusy} className="w-full">
            {giftBusy ? "Sending Gift..." : "Send WalletBank Gift"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
