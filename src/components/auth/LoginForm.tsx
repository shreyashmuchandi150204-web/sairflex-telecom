"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Lock, Mail, CheckCircle2 } from "lucide-react";
import Card from "@/components/ui/Card";
import FormField, { inputBaseClasses } from "@/components/ui/FormField";
import { Button, ButtonLink } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/StateViews";

export default function LoginForm() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetMessage, setResetMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setStatus(null);

    if (!identifier.trim()) {
      setError("Please enter your email address or mobile number.");
      return;
    }
    if (password.length < 6) {
      setError("Please enter a password of at least 6 characters.");
      return;
    }

    setStatus(
      "Input validated. No authentication backend is connected yet, so no session was created. Use the Preview Demo Portal button below to explore the customer dashboard."
    );
  }

  function handleReset(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setResetMessage(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail.trim())) {
      setResetMessage("Please enter a valid email address.");
      return;
    }
    setResetMessage(
      "Email format validated. Connect POST /api/auth/forgot-password to send real recovery links."
    );
  }

  return (
    <Card className="p-6 sm:p-8 lg:p-9">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-navy">Sign in to your account</h2>
        <p className="mt-1.5 text-sm text-slate-text">
          Access your mobile plans, broadband invoices, and account preferences.
        </p>
      </div>

      <DemoNotice className="mb-6" title="Authentication Preview">
        No live identity provider is attached yet. Do not enter real passwords.
        Explore the dashboard directly with sample data below.
      </DemoNotice>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <FormField id="login-identifier" label="Email Address or Mobile Number" required>
          <div className="relative">
            <Mail
              className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted"
              aria-hidden="true"
            />
            <input
              id="login-identifier"
              type="text"
              autoComplete="username"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="name@company.example"
              className={`${inputBaseClasses} pl-10`}
            />
          </div>
        </FormField>

        <FormField id="login-password" label="Password" required>
          <div className="relative">
            <Lock
              className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted"
              aria-hidden="true"
            />
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className={`${inputBaseClasses} pl-10 pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-text-muted hover:text-navy hover:bg-surface-muted transition-colors cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </FormField>

        <div className="flex items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 text-sm text-slate-text cursor-pointer">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border-strong accent-teal-dark"
            />
            <span>Remember me</span>
          </label>
          <button
            type="button"
            onClick={() => setShowReset((prev) => !prev)}
            className="text-sm font-medium text-teal-dark hover:underline cursor-pointer"
          >
            Forgot password?
          </button>
        </div>

        {error && (
          <p role="alert" className="text-sm font-medium text-error bg-error-soft border border-red-200 rounded-xl px-4 py-3">
            {error}
          </p>
        )}

        {status && (
          <div role="status" className="rounded-xl border border-teal/40 bg-teal-soft px-4 py-3.5 text-sm text-navy flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-teal-dark shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">{status}</p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <Button type="submit" variant="secondary" size="lg" className="flex-1">
            Validate Sign In
          </Button>
          <ButtonLink href="/portal/dashboard" variant="primary" size="lg" className="flex-1">
            Preview Demo Portal
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </form>

      {showReset && (
        <div className="mt-6 pt-6 border-t border-slate-mist">
          <h3 className="text-sm font-semibold text-navy mb-2">
            Password Recovery (Preview)
          </h3>
          <form onSubmit={handleReset} noValidate className="flex flex-col sm:flex-row gap-2.5">
            <label htmlFor="reset-email" className="sr-only">
              Recovery email address
            </label>
            <input
              id="reset-email"
              type="email"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              placeholder="Enter account email"
              className={inputBaseClasses}
            />
            <Button type="submit" variant="outline" size="md">
              Request Reset
            </Button>
          </form>
          {resetMessage && (
            <p role="status" className="mt-2 text-xs text-slate-text">
              {resetMessage}
            </p>
          )}
        </div>
      )}

      <p className="mt-7 pt-5 border-t border-slate-mist text-sm text-center text-slate-text">
        New to SairFlex Telecom?{" "}
        <Link href="/register" className="font-semibold text-teal-dark hover:underline">
          Create an account
        </Link>
      </p>
    </Card>
  );
}
