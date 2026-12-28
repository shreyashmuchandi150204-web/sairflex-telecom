import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3, MessageSquare, PhoneCall, Wifi } from "lucide-react";
import PortalShell from "@/components/portal/PortalShell";
import Card from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { DEMO_PORTAL_SNAPSHOT } from "@/lib/services/demo-service";
import { formatMur } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Portal Dashboard",
  description: "Interactive demonstration dashboard with sample usage meters, daily data chart, and subscription summary.",
};

export default function PortalDashboardPage() {
  const { usage, subscriptions, invoices, recentActivity } = DEMO_PORTAL_SNAPSHOT;
  const maxDailyGb = Math.max(...usage.dailyBreakdown.map((d) => d.gb));
  const dataPct = Math.round((usage.dataUsedGb / usage.dataLimitGb) * 100);
  const voicePct = Math.round((usage.voiceUsedMin / usage.voiceLimitMin) * 100);
  const smsPct = Math.round((usage.smsUsed / usage.smsLimit) * 100);
  const dueInvoice = invoices.find((i) => i.status === "Due");

  return (
    <PortalShell
      title="Dashboard"
      description="Consolidated view of sample mobile usage, voice allowances, active subscriptions, and billing status."
      actions={
        <ButtonLink href="/portal/billing" variant="primary" size="sm">
          View Invoices
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
      }
    >
      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <Card className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-text-muted mb-2">
            <span>Mobile Data (Sample)</span>
            <Wifi className="h-4 w-4 text-teal-dark" aria-hidden="true" />
          </div>
          <p className="text-2xl font-bold text-navy tabular-nums">
            {usage.dataUsedGb} <span className="text-sm font-medium text-text-muted">/ {usage.dataLimitGb} GB</span>
          </p>
          <div className="mt-3 h-2 rounded-full bg-surface-muted overflow-hidden" role="progressbar" aria-valuenow={dataPct} aria-valuemin={0} aria-valuemax={100} aria-label="Sample mobile data used">
            <div className="h-full rounded-full bg-teal" style={{ width: `${dataPct}%` }} />
          </div>
          <p className="mt-1.5 text-xs text-slate-text tabular-nums">{dataPct}% of {usage.cycleLabel}</p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-text-muted mb-2">
            <span>Voice Minutes (Sample)</span>
            <PhoneCall className="h-4 w-4 text-teal-dark" aria-hidden="true" />
          </div>
          <p className="text-2xl font-bold text-navy tabular-nums">
            {usage.voiceUsedMin} <span className="text-sm font-medium text-text-muted">/ {usage.voiceLimitMin}m</span>
          </p>
          <div className="mt-3 h-2 rounded-full bg-surface-muted overflow-hidden" role="progressbar" aria-valuenow={voicePct} aria-valuemin={0} aria-valuemax={100} aria-label="Sample voice minutes used">
            <div className="h-full rounded-full bg-navy" style={{ width: `${voicePct}%` }} />
          </div>
          <p className="mt-1.5 text-xs text-slate-text tabular-nums">{voicePct}% used</p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-text-muted mb-2">
            <span>SMS Messages (Sample)</span>
            <MessageSquare className="h-4 w-4 text-coral-dark" aria-hidden="true" />
          </div>
          <p className="text-2xl font-bold text-navy tabular-nums">
            {usage.smsUsed} <span className="text-sm font-medium text-text-muted">/ {usage.smsLimit}</span>
          </p>
          <div className="mt-3 h-2 rounded-full bg-surface-muted overflow-hidden" role="progressbar" aria-valuenow={smsPct} aria-valuemin={0} aria-valuemax={100} aria-label="Sample SMS used">
            <div className="h-full rounded-full bg-coral" style={{ width: `${smsPct}%` }} />
          </div>
          <p className="mt-1.5 text-xs text-slate-text tabular-nums">{smsPct}% used</p>
        </Card>

        <Card variant="navy" className="p-5">
          <div className="flex items-center justify-between text-xs font-medium text-text-on-dark mb-2">
            <span>Sample Statement Due</span>
            <BarChart3 className="h-4 w-4 text-teal-bright" aria-hidden="true" />
          </div>
          <p className="text-2xl font-bold text-white tabular-nums">
            {dueInvoice ? formatMur(dueInvoice.amountMur) : "MUR 0"}
          </p>
          <p className="mt-2 text-xs text-text-on-dark">
            {dueInvoice ? `Illustrative due date: ${dueInvoice.dueDate}` : "No pending sample bill"}
          </p>
          <Link href="/portal/billing" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-teal-bright hover:underline">
            Review invoice
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </Card>
      </div>

      {/* Daily Usage Chart + Services */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-7 p-6">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-base font-semibold text-navy">
                Daily Data Consumption (Sample Week)
              </h2>
              <p className="text-xs text-text-muted mt-0.5">
                Illustrative GB per day — wire <code className="font-mono text-[11px] bg-surface-muted px-1 py-0.5 rounded">GET /api/portal/usage</code> for live telemetry
              </p>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-48 pt-6 border-b border-slate-mist">
            {usage.dailyBreakdown.map((entry) => {
              const heightPct = Math.max(12, Math.round((entry.gb / maxDailyGb) * 100));
              return (
                <div key={entry.day} className="flex flex-col items-center h-full justify-end gap-2">
                  <span className="text-[11px] font-semibold text-navy tabular-nums">
                    {entry.gb}
                  </span>
                  <div
                    className="w-full max-w-[44px] rounded-t-lg bg-gradient-to-t from-navy to-teal transition-all"
                    style={{ height: `${heightPct}%` }}
                    role="img"
                    aria-label={`${entry.day}: ${entry.gb} GB sample usage`}
                  />
                </div>
              );
            })}
          </div>
          <div className="grid grid-cols-7 gap-2 sm:gap-4 mt-2.5 text-center">
            {usage.dailyBreakdown.map((entry) => (
              <span key={entry.day} className="text-xs font-medium text-text-muted">
                {entry.day}
              </span>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-5 p-6">
          <h2 className="text-base font-semibold text-navy mb-4">
            Subscribed Services
          </h2>
          <div className="space-y-3">
            {subscriptions.map((sub) => (
              <div
                key={sub.id}
                className="rounded-xl border border-slate-mist p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-navy truncate">{sub.name}</p>
                  <p className="text-xs text-text-muted mt-0.5 tabular-nums">
                    {sub.identifier} · {sub.renewalDate}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-navy tabular-nums">
                    {formatMur(sub.monthlyPriceMur)}
                  </p>
                  <p className="text-[11px] text-text-muted">{sub.status}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Activity Table */}
      <Card className="p-6">
        <h2 className="text-base font-semibold text-navy mb-4">Recent Account Activity (Sample)</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[520px]">
            <thead>
              <tr className="border-b border-slate-mist text-left text-xs uppercase tracking-[0.08em] text-text-muted">
                <th className="pb-2.5 font-semibold">Date</th>
                <th className="pb-2.5 font-semibold">Category</th>
                <th className="pb-2.5 font-semibold">Description</th>
                <th className="pb-2.5 font-semibold">Reference / Qty</th>
                <th className="pb-2.5 font-semibold text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-mist/70">
              {recentActivity.map((item) => (
                <tr key={item.id}>
                  <td className="py-3 text-slate-text whitespace-nowrap">{item.date}</td>
                  <td className="py-3">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-surface-muted text-navy">
                      {item.category}
                    </span>
                  </td>
                  <td className="py-3 text-navy font-medium">{item.description}</td>
                  <td className="py-3 text-slate-text tabular-nums">{item.quantity}</td>
                  <td className="py-3 text-right font-semibold text-navy tabular-nums">
                    {formatMur(item.chargeMur)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </PortalShell>
  );
}
