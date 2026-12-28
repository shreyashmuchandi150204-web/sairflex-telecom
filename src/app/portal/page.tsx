import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CreditCard,
  Gift,
  ReceiptText,
  Settings,
  User,
  Zap,
} from "lucide-react";
import PortalShell from "@/components/portal/PortalShell";
import Card from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { LoadingState } from "@/components/ui/StateViews";

export const metadata: Metadata = {
  title: "Customer Portal Overview",
  description: "Access SairFlex Telecom self-service workflows: Mobility bundles, FWA plans, vouchers, gifting, and transaction ledgers.",
};

const portalShortcuts = [
  {
    title: "Dashboard",
    detail: "Subscriber profile, packs & wallet balance",
    href: "/portal/dashboard",
    icon: BarChart3,
  },
  {
    title: "Recharge & Plans",
    detail: "Buy Mobility bundles & FWA plans",
    href: "/portal/recharge",
    icon: Zap,
  },
  {
    title: "Gift & Voucher",
    detail: "Redeem voucher PINs & gift WalletBank credit",
    href: "/portal/gift",
    icon: Gift,
  },
  {
    title: "Transactions",
    detail: "ABMF ledger & mobile-money history",
    href: "/portal/transactions",
    icon: ReceiptText,
  },
  {
    title: "Account Details",
    detail: "CRM customer ID, IMSI & SIM inventory",
    href: "/portal/account",
    icon: User,
  },
  {
    title: "Billing & Invoices",
    detail: "Mobile-money statements & previews",
    href: "/portal/billing",
    icon: CreditCard,
  },
  {
    title: "Settings",
    detail: "Wallet Transaction PIN & preferences",
    href: "/portal/settings",
    icon: Settings,
  },
];

export default function PortalOverviewPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading portal overview..." />}>
      <PortalShell
        title="Portal Overview"
        description="Launch any self-service workflow connected to the Teletok backend."
        actions={
          <ButtonLink href="/portal/recharge" variant="primary" size="sm">
            Buy Mobility Bundle
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        }
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {portalShortcuts.map((item) => (
            <Link key={item.href} href={item.href} className="group block">
              <Card interactive className="p-5 h-full">
                <div className="h-10 w-10 rounded-xl bg-teal-soft text-teal-dark flex items-center justify-center mb-4">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-base font-semibold text-navy group-hover:text-teal-dark transition-colors">
                  {item.title}
                </h2>
                <p className="text-xs text-slate-text mt-1">{item.detail}</p>
              </Card>
            </Link>
          ))}
        </div>
      </PortalShell>
    </Suspense>
  );
}
