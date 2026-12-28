"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, CreditCard, MapPin, Save, Smartphone, ShieldCheck } from "lucide-react";
import { DEMO_PORTAL_SNAPSHOT } from "@/lib/services/demo-service";
import Card from "@/components/ui/Card";
import FormField, { inputBaseClasses } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/StateViews";

export default function AccountManager() {
  const { profile: initial, paymentMethods } = DEMO_PORTAL_SNAPSHOT;
  const [firstName, setFirstName] = useState(initial.firstName);
  const [lastName, setLastName] = useState(initial.lastName);
  const [email, setEmail] = useState(initial.email);
  const [district, setDistrict] = useState(initial.addressDistrict);
  const [postalCode, setPostalCode] = useState(initial.postalCode);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  function handleSave(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setNotice(null);

    if (firstName.trim().length < 2 || lastName.trim().length < 2) {
      setError("First and last name must each be at least 2 characters.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setNotice(
      "Changes validated for this browser session only. Connect PATCH /api/portal/profile to save updates permanently."
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5 flex items-start gap-3.5">
          <div className="h-10 w-10 rounded-xl bg-teal-soft text-teal-dark flex items-center justify-center shrink-0">
            <Smartphone className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-text-muted">Primary Number (Sample)</p>
            <p className="text-sm font-bold text-navy mt-0.5 tabular-nums">{initial.mobileNumber}</p>
          </div>
        </Card>
        <Card className="p-5 flex items-start gap-3.5">
          <div className="h-10 w-10 rounded-xl bg-success-soft text-success flex items-center justify-center shrink-0">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-text-muted">Account Status</p>
            <p className="text-sm font-bold text-navy mt-0.5">{initial.status} · {initial.accountType}</p>
          </div>
        </Card>
        <Card className="p-5 flex items-start gap-3.5">
          <div className="h-10 w-10 rounded-xl bg-surface-muted text-navy flex items-center justify-center shrink-0">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-text-muted">Service District</p>
            <p className="text-sm font-bold text-navy mt-0.5">{district}</p>
          </div>
        </Card>
      </div>

      <Card className="p-6 sm:p-8">
        <h2 className="text-lg font-semibold text-navy mb-1">Profile Information</h2>
        <p className="text-sm text-slate-text mb-6">
          Update contact fields locally to test form validation and layout behavior.
        </p>

        <form onSubmit={handleSave} noValidate className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField id="acct-first" label="First Name" required>
              <input
                id="acct-first"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField id="acct-last" label="Last Name" required>
              <input
                id="acct-last"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className={inputBaseClasses}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField id="acct-email" label="Email Address" required>
              <input
                id="acct-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField
              id="acct-mobile"
              label="Assigned Mobile Number"
              hint="Managed by carrier provisioning backend."
            >
              <input
                id="acct-mobile"
                type="tel"
                value={initial.mobileNumber}
                readOnly
                disabled
                className={inputBaseClasses}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField id="acct-district" label="District">
              <input
                id="acct-district"
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className={inputBaseClasses}
              />
            </FormField>
            <FormField id="acct-postal" label="Postal Code">
              <input
                id="acct-postal"
                type="text"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                className={`${inputBaseClasses} tabular-nums`}
              />
            </FormField>
          </div>

          {error && (
            <p role="alert" className="text-sm font-medium text-error bg-error-soft border border-red-200 rounded-xl px-4 py-3">
              {error}
            </p>
          )}
          {notice && (
            <div role="status" className="rounded-xl border border-teal/40 bg-teal-soft px-4 py-3 text-sm text-navy flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-teal-dark shrink-0 mt-0.5" aria-hidden="true" />
              <p>{notice}</p>
            </div>
          )}

          <Button type="submit" variant="primary">
            <Save className="h-4 w-4" aria-hidden="true" />
            Validate Changes
          </Button>
        </form>
      </Card>

      <Card className="p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-lg font-semibold text-navy">Linked Payment Channels (Placeholders)</h2>
            <p className="text-sm text-slate-text">
              Connect a PCI-compliant payment processor to enable live saved cards or mandates.
            </p>
          </div>
        </div>

        {paymentMethods.length === 0 ? (
          <EmptyState
            title="No payment methods configured"
            description="Add a card or bank mandate once the payment backend is enabled."
          />
        ) : (
          <div className="space-y-3">
            {paymentMethods.map((pm) => (
              <div
                key={pm.id}
                className="rounded-xl border border-slate-mist bg-off-white p-4 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-white border border-slate-mist text-teal-dark flex items-center justify-center shrink-0">
                    <CreditCard className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy">{pm.label}</p>
                    <p className="text-xs text-text-muted tabular-nums">{pm.maskedDetail}</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-warning-soft text-amber-900 border border-amber-200">
                  Not Connected
                </span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
