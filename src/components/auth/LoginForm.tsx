"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Info,
  KeyRound,
  Lock,
  Smartphone,
} from "lucide-react";
import Card from "@/components/ui/Card";
import FormField, { inputBaseClasses } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";
import {
  generateOtp,
  loginWithMpin,
  loginWithOtp,
} from "@/lib/api/authApi";
import { extractErrorMessage } from "@/lib/api/client";
import { sanitizeNextPath } from "@/lib/server/security";

type AuthMode = "otp" | "mpin";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextRaw = searchParams?.get("next");
  const redirectTo = sanitizeNextPath(nextRaw, "/portal/dashboard");

  const [mode, setMode] = useState<AuthMode>("otp");
  const [msisdn, setMsisdn] = useState("");
  const [otp, setOtp] = useState("");
  const [mpin, setMpin] = useState("");
  const [showMpin, setShowMpin] = useState(false);
  const [otpRequested, setOtpRequested] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  function validateMsisdn(raw: string): boolean {
    return /^\+?\d{6,16}$/.test(raw.trim().replace(/\s+/g, ""));
  }

  async function handleSendOtp() {
    setError(null);
    setInfo(null);
    const clean = msisdn.trim().replace(/\s+/g, "");
    if (!validateMsisdn(clean)) {
      setError("Enter a valid mobile number (MSISDN, 6–16 digits) before requesting an OTP.");
      return;
    }

    setSendingOtp(true);
    try {
      const res = await generateOtp(clean);
      setOtpRequested(true);
      setInfo(res.message);
    } catch (err) {
      setError(extractErrorMessage(err, "Unable to generate OTP. Please try again."));
    } finally {
      setSendingOtp(false);
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setInfo(null);

    const cleanMsisdn = msisdn.trim().replace(/\s+/g, "");
    if (!validateMsisdn(cleanMsisdn)) {
      setError("Please enter a valid mobile number (MSISDN).");
      return;
    }

    if (mode === "otp") {
      if (!/^\d{4,8}$/.test(otp.trim())) {
        setError("Please enter a valid numeric OTP (4–8 digits).");
        return;
      }
    } else {
      if (!/^\d{4,6}$/.test(mpin.trim())) {
        setError("Please enter your 4–6 digit login MPIN.");
        return;
      }
    }

    setSubmitting(true);
    try {
      if (mode === "otp") {
        await loginWithOtp(cleanMsisdn, otp.trim());
        setOtp("");
      } else {
        await loginWithMpin(cleanMsisdn, mpin.trim());
        setMpin("");
      }
      router.push(redirectTo);
      router.refresh();
    } catch (err) {
      setError(extractErrorMessage(err, "Sign-in failed. Check your credentials and try again."));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="p-6 sm:p-8 lg:p-9">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-navy">Customer Sign In</h2>
        <p className="mt-1.5 text-sm text-slate-text">
          Sign in with your mobile number (MSISDN) using a one-time OTP or your login MPIN.
        </p>
      </div>

      {nextRaw && (
        <div
          role="status"
          className="mb-5 rounded-xl border border-amber-200 bg-warning-soft px-4 py-3 text-xs text-amber-950 flex items-start gap-2.5"
        >
          <Info className="h-4 w-4 text-warning shrink-0 mt-0.5" aria-hidden="true" />
          <span>Please sign in to access the protected Customer Portal.</span>
        </div>
      )}

      {/* Mode Switcher */}
      <div
        role="tablist"
        aria-label="Login method"
        className="inline-flex rounded-xl bg-surface-muted p-1 border border-slate-mist mb-6"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "otp"}
          onClick={() => {
            setMode("otp");
            setError(null);
            setInfo(null);
          }}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer min-h-[40px] ${
            mode === "otp"
              ? "bg-white text-navy shadow-sm"
              : "text-slate-text hover:text-navy"
          }`}
        >
          OTP Login
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "mpin"}
          onClick={() => {
            setMode("mpin");
            setError(null);
            setInfo(null);
          }}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer min-h-[40px] ${
            mode === "mpin"
              ? "bg-white text-navy shadow-sm"
              : "text-slate-text hover:text-navy"
          }`}
        >
          MPIN Login
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <FormField
          id="login-msisdn"
          label="Mobile Number (MSISDN)"
          required
          hint="Enter your subscriber MSISDN without spaces."
        >
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Smartphone
                className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted"
                aria-hidden="true"
              />
              <input
                id="login-msisdn"
                type="tel"
                autoComplete="username"
                value={msisdn}
                onChange={(e) => setMsisdn(e.target.value)}
                placeholder="e.g., 6745550100"
                className={`${inputBaseClasses} pl-10 tabular-nums`}
              />
            </div>
            {mode === "otp" && (
              <Button
                type="button"
                variant="outline"
                size="md"
                disabled={sendingOtp}
                onClick={handleSendOtp}
              >
                {sendingOtp ? "Sending..." : otpRequested ? "Resend OTP" : "Generate OTP"}
              </Button>
            )}
          </div>
        </FormField>

        {mode === "otp" ? (
          <FormField
            id="login-otp"
            label="One-Time Password (OTP)"
            required
            hint="Enter the OTP sent to your mobile number."
          >
            <div className="relative">
              <KeyRound
                className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted"
                aria-hidden="true"
              />
              <input
                id="login-otp"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter OTP"
                className={`${inputBaseClasses} pl-10 tabular-nums`}
              />
            </div>
          </FormField>
        ) : (
          <FormField
            id="login-mpin"
            label="Login MPIN"
            required
            hint="Your login MPIN is separate from your wallet transaction PIN."
          >
            <div className="relative">
              <Lock
                className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted"
                aria-hidden="true"
              />
              <input
                id="login-mpin"
                type={showMpin ? "text" : "password"}
                inputMode="numeric"
                autoComplete="current-password"
                value={mpin}
                onChange={(e) => setMpin(e.target.value)}
                placeholder="Enter login MPIN"
                className={`${inputBaseClasses} pl-10 pr-11 tabular-nums`}
              />
              <button
                type="button"
                onClick={() => setShowMpin((prev) => !prev)}
                aria-label={showMpin ? "Hide MPIN" : "Show MPIN"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-text-muted hover:text-navy hover:bg-surface-muted transition-colors cursor-pointer"
              >
                {showMpin ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </FormField>
        )}

        {error && (
          <p
            role="alert"
            className="text-sm font-medium text-error bg-error-soft border border-red-200 rounded-xl px-4 py-3"
          >
            {error}
          </p>
        )}

        {info && (
          <div
            role="status"
            className="rounded-xl border border-teal/40 bg-teal-soft px-4 py-3.5 text-sm text-navy flex items-start gap-2.5"
          >
            <CheckCircle2 className="h-4 w-4 text-teal-dark shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">{info}</p>
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={submitting}
          className="w-full"
        >
          {submitting
            ? "Signing in..."
            : mode === "otp"
              ? "Sign In with OTP"
              : "Sign In with MPIN"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </form>

      <p className="mt-7 pt-5 border-t border-slate-mist text-sm text-center text-slate-text">
        New to SairFlex Telecom?{" "}
        <Link href="/register" className="font-semibold text-teal-dark hover:underline">
          Create an account
        </Link>
      </p>
    </Card>
  );
}
