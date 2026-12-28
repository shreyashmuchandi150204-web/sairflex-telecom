import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CreditCard,
  Settings,
  Smartphone,
  User,
} from "lucide-react";
import PortalShell from "@/components/portal/PortalShell";
import Card from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { DEMO_PORTAL_SNAPSHOT } from "@/lib/services/demo-service";
import { formatMur } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Customer Portal Overview",
  description: "Preview SairFlex Telecom self-service overview, quick actions, and sample usage activity.",
};

export default function PortalOverviewPage() {
  const { usage, invoices, recentActivity, subscriptions } = DEMO_PORTAL_SNAPSHOT;
  const dataPct = Math.round((usage.dataUsedGb / usage.dataLimitGb) * 100);
  const dueInvoice = invoices.find((inv) => inv.status === "Due");

  const quickLinks = [
    {
      title: "Dashboard",
      detail: `${dataPct}% sample data used`,
      href: "/portal/dashboard",
      icon: BarChart3,
    },
    {
      title: "Billing & Invoices",
      detail: dueInvoice ? `Sample due: ${formatMur(dueInvoice.amountMur)}` : "All settled",
      href: "/portal/billing",
      icon: CreditCard,
    },
    {
      title: "Account Details",
      detail: `${subscriptions.length} active/standby services`,
      href: "/portal/account",
      icon: User,
    },
    {
      title: "Settings",
      detail: "Alerts, language & security",
      href: "/portal/settings",
      icon: Settings,
    },
  ];

  return (
    <PortalShell
      title="Portal Overview"
      description="Quick access to your sample SairFlex mobile, fiber, and billing tools."
      actions={
        <ButtonLink href="/portal/dashboard" variant="primary" size="sm">
          Open Full Dashboard
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {quickLinks.map((item) => (
          <Link key={item.href} href={item.href} className="group block">
            <Card interactive className="p-5 h-full">
              <div className="h-10 w-10 rounded-xl bg-teal-soft text-teal-dark flex items-center justify-center mb-4">
                <item.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="text-base font-semibold text-navy group-hover:text-teal-dark transition-colors">
                {item.title}
              </h2>
              <p className="text-xs text-slate-text mt-1 tabular-nums">{item.detail}</p>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-7 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-navy">Recent Activity (Sample)</h2>
            <Link href="/portal/dashboard" className="text-xs font-semibold text-teal-dark hover:underline">
              View usage summary
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[440px]">
              <thead>
                <tr className="border-b border-slate-mist text-left text-xs uppercase tracking-[0.08em] text-text-muted">
                  <th className="pb-2.5 font-semibold">Date</th>
                  <th className="pb-2.5 font-semibold">Activity</th>
                  <th className="pb-2.5 font-semibold">Detail</th>
                  <th className="pb-2.5 font-semibold text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-mist/70">
                {recentActivity.map((log) => (
                  <tr key={log.id}>
                    <td className="py-3 text-slate-text whitespace-nowrap">{log.date}</td>
                    <td className="py-3 font-medium text-navy">{log.description}</td>
                    <td className="py-3 text-slate-text tabular-nums">{log.quantity}</td>
                    <td className="py-3 text-right font-semibold text-navy tabular-nums">
                      {formatMur(log.chargeMur)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="lg:col-span-5 p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-navy">Active Services (Sample)</h2>
            <Smartphone className="h-4 w-4 text-teal-dark" aria-hidden="true" />
          </div>
          <div className="space-y-3 flex-1">
            {subscriptions.map((sub) => (
              <div
                key={sub.id}
                className="rounded-xl border border-slate-mist bg-off-white p-3.5 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-navy truncate">{sub.name}</p>
                  <p className="text-xs text-text-muted truncate tabular-nums">
                    {sub.category} · {sub.identifier}
                  </p>
                </div>
                <span
                  className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-medium ${
                    sub.status === "Active"
                      ? "bg-success-soft text-success"
                      : "bg-surface-muted text-slate-text"
                  }`}
                >
                  {sub.status}
                </span>
              </div>
            ))}
          </div>
          <ButtonLink href="/topup" variant="outline" size="sm" className="mt-5 w-full">
            Preview Quick Top-Up
          </ButtonLink>
        </Card>
      </div>
    </PortalShell>
  );
}
