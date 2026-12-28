"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  CreditCard,
  LayoutDashboard,
  Menu,
  Settings,
  Smartphone,
  User,
  X,
  Home,
} from "lucide-react";
import Logo from "@/components/ui/Logo";
import { DemoNotice } from "@/components/ui/StateViews";
import { DEMO_PORTAL_SNAPSHOT } from "@/lib/services/demo-service";

const navItems = [
  { label: "Overview", href: "/portal", icon: Home },
  { label: "Dashboard", href: "/portal/dashboard", icon: LayoutDashboard },
  { label: "Account Details", href: "/portal/account", icon: User },
  { label: "Billing & Invoices", href: "/portal/billing", icon: CreditCard },
  { label: "Settings", href: "/portal/settings", icon: Settings },
];

interface PortalShellProps {
  title: string;
  description: string;
  actions?: ReactNode;
  children: ReactNode;
}

export default function PortalShell({
  title,
  description,
  actions,
  children,
}: PortalShellProps) {
  const pathname = usePathname();
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const sidebarOpen = openAtPath === pathname;
  const setSidebarOpen = (open: boolean) => setOpenAtPath(open ? pathname : null);

  useEffect(() => {
    if (!sidebarOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenAtPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sidebarOpen]);

  const { profile } = DEMO_PORTAL_SNAPSHOT;

  const sidebarContent = (
    <div className="flex h-full flex-col bg-navy-deep text-white">
      <div className="flex items-center justify-between px-5 h-16 border-b border-white/10">
        <Logo variant="light" href="/" />
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close portal sidebar"
          className="lg:hidden p-2 rounded-lg text-text-on-dark hover:bg-white/10"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="px-4 py-5 border-b border-white/10">
        <div className="rounded-xl bg-white/8 border border-white/10 p-3.5 flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-teal/20 text-teal-bright font-bold text-sm flex items-center justify-center shrink-0">
            {profile.firstName[0]}
            {profile.lastName[0]}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white truncate">
              {profile.firstName} {profile.lastName}
            </p>
            <p className="text-xs text-text-on-dark truncate">
              {profile.accountType} · Sample Profile
            </p>
          </div>
        </div>
      </div>

      <nav aria-label="Customer portal" className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors min-h-[44px] ${
                active
                  ? "bg-teal text-navy-deep font-semibold"
                  : "text-text-on-dark hover:bg-white/8 hover:text-white"
              }`}
            >
              <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <div className="pt-4 mt-4 border-t border-white/10 space-y-1">
          <Link
            href="/topup"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-text-on-dark hover:bg-white/8 hover:text-white transition-colors min-h-[44px]"
          >
            <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Quick Top-Up</span>
          </Link>
          <Link
            href="/"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-text-on-dark hover:bg-white/8 hover:text-white transition-colors min-h-[44px]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to Website</span>
          </Link>
        </div>
      </nav>

      <div className="px-5 py-4 border-t border-white/10 text-[11px] text-text-on-dark/75 leading-relaxed">
        Demo Portal · ID: <span className="tabular-nums">{profile.id}</span>
        <br />
        No live auth or billing connected.
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-off-white">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen border-r border-white/10">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-navy-deep/60 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-slate-mist px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open portal navigation"
              aria-expanded={sidebarOpen}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-xl border border-slate-mist text-navy hover:bg-surface-muted shrink-0"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-dark leading-none">
                Customer Portal · Demo
              </p>
              <p className="text-sm font-semibold text-navy truncate mt-1">
                {title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/support"
              className="hidden sm:inline-flex items-center px-3 py-2 text-xs font-medium text-slate-text hover:text-navy rounded-lg hover:bg-surface-muted transition-colors"
            >
              Help Center
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center px-3 py-2 text-xs font-semibold text-navy rounded-lg border border-slate-mist hover:bg-surface-muted transition-colors"
            >
              Exit Preview
            </Link>
          </div>
        </header>

        <main id="main-content" className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy">
                {title}
              </h1>
              <p className="mt-1 text-sm text-slate-text max-w-2xl">
                {description}
              </p>
            </div>
            {actions && <div className="flex flex-wrap gap-2.5 shrink-0">{actions}</div>}
          </div>

          <DemoNotice title="Sample Data Only">
            Account balances, usage totals, invoices, and payment methods shown
            here are illustrative placeholders. No live authentication, billing
            backend, or payment processing is connected.
          </DemoNotice>

          {children}
        </main>
      </div>
    </div>
  );
}
