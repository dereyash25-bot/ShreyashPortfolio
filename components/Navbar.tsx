"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_ITEMS } from "@/data/portfolio";

interface NavbarProps {
  variant?: "hero" | "page";
}

/** Returns whether a navigation item matches the current pathname. */
function isNavItemActive(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/** Renders the hamburger or close icon for the mobile navigation toggle. */
function MenuToggleIcon({ open }: { open: boolean }) {
  return open ? (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M18 6L6 18M6 6l12 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Navbar({ variant = "page" }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHero = variant === "hero";

  return (
    <header
      className={
        isHero
          ? "relative z-30 w-full"
          : "sticky top-0 z-40 w-full border-b border-white/[0.07] bg-[#080808]/85 backdrop-blur-xl"
      }
    >
      <div
        className={`mx-auto flex items-center justify-end md:justify-center ${
          isHero
            ? "px-6 py-4 sm:px-9 sm:py-5 lg:px-12"
            : "max-w-[1200px] px-5 py-4 sm:px-8"
        }`}
      >
        {/* Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isNavItemActive(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 ${
                  active
                    ? isHero
                      ? "bg-black/25 text-white ring-1 ring-white/25"
                      : "bg-[#FF4D00]/15 text-[#FF621F] ring-1 ring-[#FF4D00]/35"
                    : isHero
                      ? "text-white/85 hover:bg-black/15 hover:text-white"
                      : "text-zinc-400 hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition md:hidden ${
            isHero
              ? "border-white/25 bg-black/20 text-white"
              : "border-white/10 bg-white/[0.04] text-white"
          }`}
        >
          <MenuToggleIcon open={mobileOpen} />
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          className={`mx-4 mb-4 rounded-2xl border p-4 md:hidden ${
            isHero
              ? "border-white/20 bg-[#140703]/95 backdrop-blur-xl"
              : "border-white/10 bg-[#121212]/95 backdrop-blur-xl"
          }`}
        >
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-[#FF4D00]/20 text-[#FF621F]"
                      : "text-zinc-300 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D00]" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
