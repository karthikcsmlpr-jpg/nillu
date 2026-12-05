"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, ShieldAlert } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Analyze Message" },
  { href: "/learn", label: "Learn the Tricks" },
  { href: "/about", label: "How NILLU Works" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#070f1d]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-lg pr-2 transition-colors"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-500/15 text-amber-300 shadow-sm transition-colors group-hover:bg-amber-500/25">
            <Shield className="h-6 w-6" aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-white">
              NILLU
            </span>
            <span className="text-xs font-medium text-amber-300">
              Pause Before You Pay.
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:order-3">
          <Link
            href="/intervene"
            aria-current={pathname === "/intervene" ? "page" : undefined}
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold shadow-sm transition-all sm:text-base ${
              pathname === "/intervene"
                ? "bg-red-500 text-white ring-2 ring-red-300"
                : "border border-red-400/60 bg-red-600/90 text-white hover:bg-red-500"
            }`}
          >
            <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>I May Be Getting Scammed</span>
          </Link>
        </div>

        <nav
          aria-label="Main navigation"
          className="flex w-full items-center gap-1.5 overflow-x-auto pt-1 sm:order-2 sm:w-auto sm:pt-0"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-10 shrink-0 items-center rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors sm:text-base ${
                  isActive
                    ? "bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/40"
                    : "text-slate-200 hover:bg-slate-800/80 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
