"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, Lock, Mail, Smartphone, User } from "lucide-react";
import Card from "@/components/ui/Card";
import FormField, { inputBaseClasses } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/StateViews";

const serviceChoices = [
  { id: "prepaid", label: "Prepaid Mobile", desc: "Flexible 28-day packs" },
  { id: "postpaid", label: "Postpaid Mobile", desc: "Monthly billing & spend controls" },
  { id: "broadband", label: "Home Fiber", desc: "50 Mbps to 1 Gbps FTTH" },
  { id: "business", label: "Business Solutions", desc: "Dedicated links & VoIP" },
];

export default function RegisterForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>(["prepaid"]);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  function toggleService(id: string) {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setStatus(null);

    if (firstName.trim().length < 2 || lastName.trim().length < 2) {
      setError("Please enter both your first and last name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (mobile.trim() && !/^[+\d\s()-]{7,20}$/.test(mobile.trim())) {
      setError("Please enter a valid mobile number or leave it blank.");
      return;
    }
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password)) {
      setError("Password must be at least 8 characters and include upper, lower, and a number.");
      return;
    }
    if (selectedServices.length === 0) {
      setError("Select at least one service you are interested in.");
      return;
    }
    if (!acceptedTerms) {
      setError("Please accept the Terms of Service and Privacy Policy to continue.");
      return;
    }

    setStatus(
      "Registration details validated successfully. No account was created because POST /api/auth/register is not connected in this preview."
    );
  }

  return (
    <Card className="p-6 sm:p-8 lg:p-9">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-navy">Create your account</h2>
        <p className="mt-1.5 text-sm text-slate-text">
          Set up your profile details and choose the telecom services you need.
        </p>
      </div>

      <DemoNotice className="mb-6" title="Registration Preview">
        This onboarding form validates fields locally only. No user accounts are
        created or stored until an authentication backend is integrated.
      </DemoNotice>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField id="reg-first" label="First Name" required>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" aria-hidden="true" />
              <input
                id="reg-first"
                type="text"
                autoComplete="given-name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Amina"
                className={`${inputBaseClasses} pl-10`}
              />
            </div>
          </FormField>

          <FormField id="reg-last" label="Last Name" required>
            <input
              id="reg-last"
              type="text"
              autoComplete="family-name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Laurent"
              className={inputBaseClasses}
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField id="reg-email" label="Email Address" required>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" aria-hidden="true" />
              <input
                id="reg-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.example"
                className={`${inputBaseClasses} pl-10`}
              />
            </div>
          </FormField>

          <FormField id="reg-mobile" label="Mobile Number" hint="Optional · +230 5000 0000">
            <div className="relative">
              <Smartphone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" aria-hidden="true" />
              <input
                id="reg-mobile"
                type="tel"
                autoComplete="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="+230 5000 0000"
                className={`${inputBaseClasses} pl-10`}
              />
            </div>
          </FormField>
        </div>

        <FormField
          id="reg-password"
          label="Password"
          required
          hint="Minimum 8 characters with uppercase, lowercase, and at least one number."
        >
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" aria-hidden="true" />
            <input
              id="reg-password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a strong password"
              className={`${inputBaseClasses} pl-10`}
            />
          </div>
        </FormField>

        <fieldset>
          <legend className="text-sm font-medium text-navy mb-2.5">
            Services of Interest <span className="text-coral-dark">*</span>
          </legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {serviceChoices.map((service) => {
              const checked = selectedServices.includes(service.id);
              return (
                <label
                  key={service.id}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 cursor-pointer transition-colors ${
                    checked
                      ? "border-teal bg-teal-soft/55"
                      : "border-slate-mist bg-white hover:bg-off-white"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleService(service.id)}
                    className="mt-0.5 h-4 w-4 rounded accent-teal-dark"
                  />
                  <span>
                    <span className="block text-sm font-semibold text-navy">
                      {service.label}
                    </span>
                    <span className="block text-xs text-slate-text">
                      {service.desc}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <label className="flex items-start gap-2.5 text-sm text-slate-text cursor-pointer">
          <input
            type="checkbox"
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded accent-teal-dark"
          />
          <span>
            I agree to the{" "}
            <Link href="/terms" className="text-teal-dark font-medium hover:underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="text-teal-dark font-medium hover:underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>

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

        <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
          Validate Registration
        </Button>
      </form>

      <p className="mt-7 pt-5 border-t border-slate-mist text-sm text-center text-slate-text">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-teal-dark hover:underline">
          Sign in
        </Link>
      </p>
    </Card>
  );
}
