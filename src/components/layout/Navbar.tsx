"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/explore", label: "Explore" },
  { href: "/compare", label: "Compare" },
  {
    label: "Simulate",
    children: [
      { href: "/simulate/business", label: "Start a Business" },
      { href: "/simulate/policy", label: "Policy Builder" },
      { href: "/simulate/diplomacy", label: "Negotiation" },
      { href: "/simulate/corporate", label: "Corporate Structure" },
      { href: "/simulate/legal-conflict", label: "Legal Conflict" },
      { href: "/simulate/expansion", label: "Expansion" },
    ],
  },
  { href: "/graph", label: "Graph" },
  {
    label: "Data",
    children: [
      { href: "/data/lab", label: "Data Lab" },
      { href: "/data/index", label: "Youth Index" },
      { href: "/data/index/build", label: "Build Your Index" },
      { href: "/data/youth", label: "Youth Voice Map" },
    ],
  },
  {
    label: "AI",
    children: [
      { href: "/ai", label: "Research Desk" },
      { href: "/ai/red-team", label: "Policy Red Team" },
      { href: "/ai/argument-mapper", label: "Argument Mapper" },
    ],
  },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  const hasActiveChild = (item: typeof navItems[0]) =>
    item.children?.some((c) => isActive(c.href));

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-bg/95 backdrop-blur-sm">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-ink">
            ASEAN Youth
          </span>
          <span className="hidden text-xs font-medium text-muted sm:inline">
            Law & Regional Futures
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            if (item.children) {
              const active = hasActiveChild(item);
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    className={cn(
                      "flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors",
                      active ? "text-ink" : "text-muted hover:text-ink"
                    )}
                  >
                    {item.label}
                    <ChevronDown size={12} />
                  </button>
                  {openDropdown === item.label && (
                    <div className="absolute top-full left-0 min-w-[200px] border border-border bg-bg py-1 shadow-lg">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            "block px-4 py-2 text-sm transition-colors",
                            isActive(child.href)
                              ? "bg-surface font-semibold text-ink"
                              : "text-muted hover:bg-surface hover:text-ink"
                          )}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-2 text-sm font-medium transition-colors",
                  isActive(item.href!) ? "text-ink" : "text-muted hover:text-ink"
                )}
              >
                {item.label}
                {isActive(item.href!) && (
                  <span className="mt-0.5 block h-0.5 w-full bg-accent" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 text-ink md:hidden"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="border-t border-border bg-bg md:hidden">
          <div className="mx-auto max-w-7xl px-4 py-3">
            {navItems.map((item) => {
              if (item.children) {
                return (
                  <div key={item.label}>
                    <p className="py-2 text-xs font-semibold uppercase tracking-wider text-muted">
                      {item.label}
                    </p>
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "block py-1.5 pl-4 text-sm",
                          isActive(child.href) ? "font-semibold text-ink" : "text-muted"
                        )}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href!}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "block py-2 text-sm font-medium",
                    isActive(item.href!) ? "text-ink" : "text-muted"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
