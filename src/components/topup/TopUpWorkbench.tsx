"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, CreditCard, ShieldCheck, Smartphone, Wallet } from "lucide-react";
import { dataBundles, formatMur } from "@/lib/plans";
import Card from "@/components/ui/Card";
import FormField, { inputBaseClasses } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/StateViews";

const presetAmounts = [50, 100, 150, 200, 300, 500];

const paymentChannels = [
  { id: "card", label: "Credit / Debit Card", icon: CreditCard, note: "Visa & Mastercard ready" },
  { id: "bank", label: "Local Bank Transfer", icon: ShieldCheck, note: "Reconciled via backend API" },
  { id: "wallet", label: "Mobile Wallet", icon: Wallet, note: "Pending merchant onboarding" },
];

export default function TopUpWorkbench() {
  const [mode, setMode] = useState<"airtime" | "bundle">("airtime");
  const [mobileNumber, setMobileNumber] = useState("");
  const [amount, setAmount] = useState<number>(150);
  const [customInput, setCustomInput] = useState<string>("150");
  const [selectedBundleId, setSelectedBundleId] = useState<string>(dataBundles[1].id);
  const [channel, setChannel] = useState<string>("card");
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const activeBundle =
    dataBundles.find((b) => b.id === selectedBundleId) ?? dataBundles[0];
  const payableMur =
    mode === "airtime" ? amount : (activeBundle.priceMur ?? 0);

  function handlePreset(val: number) {
    setAmount(val);
    setCustomInput(String(val));
    setStatusMessage(null);
  }

  function handleCustomChange(raw: string) {
    setCustomInput(raw);
    const parsed = Number(raw);
    if (!Number.isNaN(parsed) && parsed >= 0) {
      setAmount(parsed);
    }
    setStatusMessage(null);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setStatusMessage(null);

    if (!/^[+\d\s]{7,16}$/.test(mobileNumber.trim())) {
      setError("Enter a valid mobile number (e.g., +230 5000 0198) to preview your recharge.");
      return;
    }

    if (mode === "airtime" && (amount < 25 || amount > 5000)) {
      setError("Custom airtime top-up amount must be between MUR 25 and MUR 5,000.");
      return;
    }

    setStatusMessage(
      `Order summary validated for ${mobileNumber.trim()} (${formatMur(
        payableMur
      )} via ${channel}). No payment was processed because no live payment gateway is connected.`
    );
  }

  return (
    <div className="space-y-6">
      <DemoNotice title="Payment Gateway Not Connected">
        This interactive top-up flow validates numbers and calculates totals
        client-side only. No cards are charged and no mobile credit is issued.
      </DemoNotice>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <Card className="lg:col-span-8 p-6 sm:p-8">
          <div
            role="tablist"
            aria-label="Recharge type"
            className="inline-flex rounded-xl bg-surface-muted p-1 border border-slate-mist mb-6"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "airtime"}
              onClick={() => {
                setMode("airtime");
                setStatusMessage(null);
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer min-h-[40px] ${
                mode === "airtime"
                  ? "bg-white text-navy shadow-sm"
                  : "text-slate-text hover:text-navy"
              }`}
            >
              Prepaid Airtime
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "bundle"}
              onClick={() => {
                setMode("bundle");
                setStatusMessage(null);
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer min-h-[40px] ${
                mode === "bundle"
                  ? "bg-white text-navy shadow-sm"
                  : "text-slate-text hover:text-navy"
              }`}
            >
              Data Bundle
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <FormField
              id="topup-mobile"
              label="SairFlex Mobile Number"
              required
              hint="Format: +230 5000 0198"
              error={error ?? undefined}
            >
              <div className="relative">
                <Smartphone
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted"
                  aria-hidden="true"
                />
                <input
                  id="topup-mobile"
                  type="tel"
                  value={mobileNumber}
                  onChange={(e) => {
                    setMobileNumber(e.target.value);
                    setError(null);
                  }}
                  placeholder="+230 5000 0198"
                  className={`${inputBaseClasses} pl-10 tabular-nums`}
                />
              </div>
            </FormField>

            {mode === "airtime" ? (
              <div className="space-y-4">
                <p className="text-sm font-medium text-navy">Select Amount (MUR)</p>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                  {presetAmounts.map((val) => {
                    const selected = amount === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => handlePreset(val)}
                        aria-pressed={selected}
                        className={`py-2.5 rounded-xl text-sm font-semibold border transition-colors cursor-pointer min-h-[44px] tabular-nums ${
                          selected
                            ? "bg-navy text-white border-navy"
                            : "bg-white text-navy border-slate-mist hover:bg-surface-muted"
                        }`}
                      >
                        {val}
                      </button>
                    );
                  })}
                </div>
                <FormField
                  id="topup-custom"
                  label="Or enter custom amount (MUR 25 – 5,000)"
                >
                  <input
                    id="topup-custom"
                    type="number"
                    min={25}
                    max={5000}
                    step={5}
                    value={customInput}
                    onChange={(e) => handleCustomChange(e.target.value)}
                    className={`${inputBaseClasses} max-w-xs tabular-nums`}
                  />
                </FormField>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-sm font-medium text-navy">Choose a One-Off Data Pass</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {dataBundles.map((bundle) => {
                    const selected = bundle.id === selectedBundleId;
                    return (
                      <button
                        key={bundle.id}
                        type="button"
                        onClick={() => {
                          setSelectedBundleId(bundle.id);
                          setStatusMessage(null);
                        }}
                        aria-pressed={selected}
                        className={`text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                          selected
                            ? "border-teal bg-teal-soft/60 ring-1 ring-teal/35"
                            : "border-slate-mist bg-white hover:border-border-strong"
                        }`}
                      >
                        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-teal-dark">
                          {bundle.unitLabel}
                        </p>
                        <p className="text-lg font-bold text-navy mt-1">
                          {bundle.headlineValue}
                        </p>
                        <p className="text-xs text-slate-text mt-0.5">{bundle.name}</p>
                        <p className="text-sm font-bold text-navy mt-3 tabular-nums">
                          {formatMur(bundle.priceMur)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="space-y-3">
              <p className="text-sm font-medium text-navy">Preferred Payment Channel</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {paymentChannels.map((ch) => {
                  const selected = channel === ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        setChannel(ch.id);
                        setStatusMessage(null);
                      }}
                      aria-pressed={selected}
                      className={`text-left rounded-xl border p-3.5 transition-colors cursor-pointer ${
                        selected
                          ? "border-navy bg-surface-muted"
                          : "border-slate-mist bg-white hover:bg-off-white"
                      }`}
                    >
                      <ch.icon
                        className={`h-4 w-4 mb-2 ${
                          selected ? "text-teal-dark" : "text-text-muted"
                        }`}
                        aria-hidden="true"
                      />
                      <p className="text-sm font-semibold text-navy">{ch.label}</p>
                      <p className="text-xs text-text-muted mt-0.5">{ch.note}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {statusMessage && (
              <div
                role="status"
                className="rounded-xl border border-teal/40 bg-teal-soft p-4 text-sm text-navy flex items-start gap-3"
              >
                <CheckCircle2 className="h-4 w-4 text-teal-dark shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">{statusMessage}</p>
              </div>
            )}

            <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
              Preview Recharge Summary
            </Button>
          </form>
        </Card>

        <Card variant="navy" className="lg:col-span-4 p-6 sm:p-7 sticky top-24">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-bright mb-2">
            Order Summary
          </p>
          <h2 className="text-xl font-bold text-white mb-5">
            {mode === "airtime" ? "Prepaid Airtime" : activeBundle.name}
          </h2>

          <dl className="space-y-3 text-sm border-b border-white/10 pb-5">
            <div className="flex justify-between gap-2">
              <dt className="text-text-on-dark">Target Number</dt>
              <dd className="text-white font-medium tabular-nums">
                {mobileNumber.trim() || "Not entered"}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-text-on-dark">Channel</dt>
              <dd className="text-white font-medium capitalize">{channel}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-text-on-dark">Item</dt>
              <dd className="text-white font-medium">
                {mode === "airtime"
                  ? "Credit Top-Up"
                  : `${activeBundle.headlineValue} (${activeBundle.unitLabel})`}
              </dd>
            </div>
          </dl>

          <div className="pt-5 flex items-baseline justify-between">
            <span className="text-sm text-text-on-dark">Illustrative Total</span>
            <span className="text-2xl font-bold text-teal-bright tabular-nums">
              {formatMur(payableMur)}
            </span>
          </div>
          <p className="mt-4 text-xs text-text-on-dark/75 leading-relaxed">
            Final taxes, receipts, and payment settlement require backend
            gateway integration (<code className="font-mono text-[11px] bg-white/10 px-1 py-0.5 rounded">POST /api/topup</code>).
          </p>
        </Card>
      </div>
    </div>
  );
}
