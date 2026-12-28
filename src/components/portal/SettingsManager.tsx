"use client";

import { useState, type FormEvent } from "react";
import { Bell, CheckCircle2, Globe2, Save, Shield } from "lucide-react";
import { DEMO_PORTAL_SNAPSHOT } from "@/lib/services/demo-service";
import type { NotificationPrefs } from "@/lib/services/types";
import Card from "@/components/ui/Card";
import FormField, { inputBaseClasses } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";

type SettingsSection = "notifications" | "security" | "region";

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
  const [section, setSection] = useState<SettingsSection>("notifications");
  const [prefs, setPrefs] = useState<NotificationPrefs>(DEMO_PORTAL_SNAPSHOT.preferences);
  const [pinCurrent, setPinCurrent] = useState("");
  const [pinNext, setPinNext] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function savePreferences(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setNotice(
      "Preferences updated in session state only. Connect PATCH /api/portal/preferences to persist across logins."
    );
  }

  function handlePinUpdate(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setNotice(null);
    if (!/^\d{4,6}$/.test(pinCurrent) || !/^\d{4,6}$/.test(pinNext)) {
      setError("Both PIN fields must contain 4 to 6 digits.");
      return;
    }
    setPinCurrent("");
    setPinNext("");
    setNotice(
      "PIN format validated locally. Connect your Auth API to update security credentials safely."
    );
  }

  const tabs: Array<{ id: SettingsSection; label: string; icon: typeof Bell }> = [
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security & PIN", icon: Shield },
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
        {section === "notifications" && (
          <Card className="p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-navy mb-1">Notification Preferences</h2>
            <p className="text-sm text-slate-text mb-6">
              Control alerts for data thresholds, invoices, and optional updates.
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
              <ToggleRow
                id="pref-email"
                label="Email Statement Summaries"
                description="Receive monthly PDF links by email"
                checked={prefs.emailUpdates}
                onChange={(v) => setPrefs((p) => ({ ...p, emailUpdates: v }))}
              />
              <ToggleRow
                id="pref-news"
                label="Product Announcements"
                description="Optional updates about new fiber corridors and offers"
                checked={prefs.productNews}
                onChange={(v) => setPrefs((p) => ({ ...p, productNews: v }))}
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

        {section === "security" && (
          <Card className="p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-navy mb-1">Security &amp; Verification</h2>
              <p className="text-sm text-slate-text">
                Two-factor authentication and PIN controls require a live identity backend.
              </p>
            </div>

            <ToggleRow
              id="pref-2fa"
              label="Two-Factor Authentication (Placeholder)"
              description="Require a verification code on new device logins once connected"
              checked={prefs.twoFactorEnabled}
              onChange={(v) => setPrefs((p) => ({ ...p, twoFactorEnabled: v }))}
            />

            <form onSubmit={handlePinUpdate} noValidate className="pt-4 border-t border-slate-mist space-y-4">
              <h3 className="text-base font-semibold text-navy">Change Security PIN (Preview)</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField id="pin-current" label="Current PIN" hint="4–6 digits">
                  <input
                    id="pin-current"
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    value={pinCurrent}
                    onChange={(e) => setPinCurrent(e.target.value)}
                    placeholder="••••"
                    className={`${inputBaseClasses} tabular-nums`}
                  />
                </FormField>
                <FormField id="pin-next" label="New PIN" hint="4–6 digits">
                  <input
                    id="pin-next"
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    value={pinNext}
                    onChange={(e) => setPinNext(e.target.value)}
                    placeholder="••••"
                    className={`${inputBaseClasses} tabular-nums`}
                  />
                </FormField>
              </div>
              <Button type="submit" variant="secondary">
                Validate PIN Change
              </Button>
            </form>
          </Card>
        )}

        {section === "region" && (
          <Card className="p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-navy mb-1">Language &amp; Region</h2>
            <p className="text-sm text-slate-text mb-6">
              Select display preferences for future localized portal views.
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

              <FormField id="tz-select" label="Time Zone">
                <select
                  id="tz-select"
                  value={prefs.timezone}
                  onChange={(e) => setPrefs((p) => ({ ...p, timezone: e.target.value }))}
                  className={inputBaseClasses}
                >
                  <option value="Indian/Mauritius (UTC+4)">Mauritius (UTC+4)</option>
                  <option value="UTC">UTC</option>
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
