"use client";

import { useState, type FormEvent } from "react";
import { Bell, CheckCircle2, Globe2, Save, Shield } from "lucide-react";
import { DEMO_PORTAL_SNAPSHOT } from "@/lib/services/demo-service";
import type { NotificationPrefs } from "@/lib/services/types";
import { setTransactionPin } from "@/lib/api/walletApi";
import { extractErrorMessage } from "@/lib/api/client";
import Card from "@/components/ui/Card";
import FormField, { inputBaseClasses } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";

type SettingsSection = "security" | "notifications" | "region";

function ToggleRow({
  id,
  label,
  description,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-mist bg-off-white px-4 py-3.5">
      <div>
        <label htmlFor={id} className="block text-sm font-semibold text-navy cursor-pointer">
          {label}
        </label>
        <p className="text-xs text-slate-text mt-0.5">{description}</p>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors cursor-pointer ${
          checked ? "bg-teal border-teal-dark" : "bg-slate-mist border-border-strong"
        }`}
      >
        <span
          className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}

export default function SettingsManager() {
  const [section, setSection] = useState<SettingsSection>("security");
  const [prefs, setPrefs] = useState<NotificationPrefs>(DEMO_PORTAL_SNAPSHOT.preferences);

  // Wallet Transaction PIN state
  const [pinMode, setPinMode] = useState<"enroll" | "change">("enroll");
  const [pinCurrent, setPinCurrent] = useState("");
  const [pinNext, setPinNext] = useState("");
  const [pinBusy, setPinBusy] = useState(false);

  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function savePreferences(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setNotice(
      "Display preferences updated in browser session. No backend preferences endpoint is documented in the Teletok guide."
    );
  }

  async function handlePinUpdate(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pinBusy) return;
    setError(null);
    setNotice(null);

    if (pinMode === "enroll") {
      if (!/^\d{6}$/.test(pinNext.trim())) {
        setError("First-time transaction PIN enrollment requires a 6-digit numeric PIN.");
        return;
      }
    } else {
      if (!/^\d{4,6}$/.test(pinCurrent.trim()) || !/^\d{4,6}$/.test(pinNext.trim())) {
        setError("Current and new transaction PINs must be 4 to 6 digits.");
        return;
      }
    }

    setPinBusy(true);
    try {
      const res = await setTransactionPin({
        pin: pinNext.trim(),
        currentPin: pinMode === "change" ? pinCurrent.trim() : undefined,
      });
      setPinCurrent("");
      setPinNext("");
      setNotice(res.message);
    } catch (err) {
      setError(extractErrorMessage(err, "Unable to update wallet transaction PIN."));
    } finally {
      setPinBusy(false);
    }
  }

  const tabs: Array<{ id: SettingsSection; label: string; icon: typeof Bell }> = [
    { id: "security", label: "Transaction PIN", icon: Shield },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "region", label: "Language & Region", icon: Globe2 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <Card className="lg:col-span-3 p-2.5">
        <nav aria-label="Settings sections" className="flex lg:flex-col gap-1 overflow-x-auto">
          {tabs.map((tab) => {
            const active = section === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setSection(tab.id);
                  setError(null);
                  setNotice(null);
                }}
                aria-current={active ? "true" : undefined}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors cursor-pointer min-h-[42px] ${
                  active
                    ? "bg-navy text-white"
                    : "text-slate-text hover:bg-surface-muted hover:text-navy"
                }`}
              >
                <tab.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </Card>

      <div className="lg:col-span-9 space-y-6">
        {section === "security" && (
          <Card className="p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-navy mb-1">
                Wallet Transaction PIN
              </h2>
              <p className="text-sm text-slate-text">
                Calls <code className="font-mono text-xs bg-surface-muted px-1 py-0.5 rounded">PUT /api/proxy/mmoney/mmoney/api/v1/security/pin</code>.
                This wallet transaction PIN is separate from your login MPIN and voucher PIN.
              </p>
            </div>

            <div className="inline-flex rounded-xl bg-surface-muted p-1 border border-slate-mist">
              <button
                type="button"
                onClick={() => {
                  setPinMode("enroll");
                  setError(null);
                  setNotice(null);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  pinMode === "enroll" ? "bg-white text-navy shadow-xs" : "text-slate-text"
                }`}
              >
                First-Time Enrollment (6-digit)
              </button>
              <button
                type="button"
                onClick={() => {
                  setPinMode("change");
                  setError(null);
                  setNotice(null);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  pinMode === "change" ? "bg-white text-navy shadow-xs" : "text-slate-text"
                }`}
              >
                Change Existing PIN
              </button>
            </div>

            <form onSubmit={handlePinUpdate} noValidate className="space-y-4 max-w-md">
              {pinMode === "change" && (
                <FormField id="pin-current" label="Current Transaction PIN" required hint="4–6 digits">
                  <input
                    id="pin-current"
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    value={pinCurrent}
                    onChange={(e) => setPinCurrent(e.target.value)}
                    placeholder="••••••"
                    className={`${inputBaseClasses} tabular-nums`}
                  />
                </FormField>
              )}

              <FormField
                id="pin-next"
                label={pinMode === "enroll" ? "New 6-Digit Transaction PIN" : "New Transaction PIN"}
                required
                hint={pinMode === "enroll" ? "Must be 6 digits" : "4–6 digits"}
              >
                <input
                  id="pin-next"
                  type="password"
                  inputMode="numeric"
                  maxLength={6}
                  value={pinNext}
                  onChange={(e) => setPinNext(e.target.value)}
                  placeholder="••••••"
                  className={`${inputBaseClasses} tabular-nums`}
                />
              </FormField>

              <Button type="submit" variant="primary" disabled={pinBusy}>
                {pinBusy ? "Updating PIN..." : pinMode === "enroll" ? "Set Transaction PIN" : "Change Transaction PIN"}
              </Button>
            </form>
          </Card>
        )}

        {section === "notifications" && (
          <Card className="p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-navy mb-1">Notification Preferences</h2>
            <p className="text-sm text-slate-text mb-6">
              Session-only UI controls (no backend notification preferences endpoint documented).
            </p>
            <form onSubmit={savePreferences} className="space-y-3">
              <ToggleRow
                id="pref-usage"
                label="Usage Threshold Alerts"
                description="Notify at 80% and 100% of mobile data allowance"
                checked={prefs.usageAlerts}
                onChange={(v) => setPrefs((p) => ({ ...p, usageAlerts: v }))}
              />
              <ToggleRow
                id="pref-billing"
                label="Billing Reminders"
                description="Remind before monthly statement due dates"
                checked={prefs.billingReminders}
                onChange={(v) => setPrefs((p) => ({ ...p, billingReminders: v }))}
              />
              <ToggleRow
                id="pref-sms"
                label="SMS Service Alerts"
                description="Receive planned maintenance notices by text"
                checked={prefs.smsAlerts}
                onChange={(v) => setPrefs((p) => ({ ...p, smsAlerts: v }))}
              />
              <div className="pt-4">
                <Button type="submit" variant="primary">
                  <Save className="h-4 w-4" aria-hidden="true" />
                  Save Preferences (Session)
                </Button>
              </div>
            </form>
          </Card>
        )}

        {section === "region" && (
          <Card className="p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-navy mb-1">Language &amp; Region</h2>
            <p className="text-sm text-slate-text mb-6">
              Session-only display preferences.
            </p>
            <form onSubmit={savePreferences} className="space-y-5 max-w-md">
              <FormField id="lang-select" label="Preferred Language">
                <select
                  id="lang-select"
                  value={prefs.preferredLanguage}
                  onChange={(e) =>
                    setPrefs((p) => ({
                      ...p,
                      preferredLanguage: e.target.value as NotificationPrefs["preferredLanguage"],
                    }))
                  }
                  className={inputBaseClasses}
                >
                  <option value="en">English</option>
                  <option value="fr">Français</option>
                  <option value="ta">தமிழ்</option>
                </select>
              </FormField>

              <FormField id="date-select" label="Date Format">
                <select
                  id="date-select"
                  value={prefs.dateFormat}
                  onChange={(e) =>
                    setPrefs((p) => ({
                      ...p,
                      dateFormat: e.target.value as NotificationPrefs["dateFormat"],
                    }))
                  }
                  className={inputBaseClasses}
                >
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </FormField>

              <Button type="submit" variant="primary">
                <Save className="h-4 w-4" aria-hidden="true" />
                Save Regional Settings
              </Button>
            </form>
          </Card>
        )}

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
      </div>
    </div>
  );
}
