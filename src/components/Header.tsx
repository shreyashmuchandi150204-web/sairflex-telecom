"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, User } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import Logo from "./ui/Logo";
import Container from "./ui/Container";
import { ButtonLink } from "./ui/Button";

export default function Header() {
  const pathname = usePathname();
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const menuOpen = openAtPath === pathname;
  const setMenuOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setOpenAtPath((current) => {
      const wasOpen = current === pathname;
      const shouldOpen = typeof next === "function" ? next(wasOpen) : next;
      return shouldOpen ? pathname : null;
    });
  };

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenAtPath(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-mist/90 bg-white/95 backdrop-blur-md">
      <Container>
        <div className="flex h-16 sm:h-[70px] items-center justify-between gap-4">
          <Logo variant="dark" />

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-1"
          >
            {siteConfig.primaryNav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                    active
                      ? "text-navy bg-surface-muted"
                      : "text-slate-text hover:text-navy hover:bg-surface-muted/70"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 left-3.5 right-3.5 h-0.5 rounded-full bg-teal"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-navy rounded-lg hover:bg-surface-muted transition-colors min-h-[40px]"
            >
              <User className="h-4 w-4 text-teal-dark" aria-hidden="true" />
              Portal
            </Link>
            <ButtonLink href="/contact-us" variant="primary" size="sm">
              Get Started
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-xl border border-slate-mist text-navy hover:bg-surface-muted transition-colors"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-slate-mist bg-white shadow-[var(--shadow-elevated)]"
        >
          <Container className="py-4">
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {siteConfig.primaryNav.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-[15px] font-medium transition-colors min-h-[46px] ${
                      active
                        ? "bg-teal-soft text-navy"
                        : "text-slate-text hover:bg-surface-muted hover:text-navy"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        className="h-2 w-2 rounded-full bg-teal"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 pt-4 border-t border-slate-mist grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <ButtonLink href="/login" variant="outline" className="w-full">
                Customer Portal
              </ButtonLink>
              <ButtonLink href="/contact-us" variant="primary" className="w-full">
                Get Started
              </ButtonLink>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
