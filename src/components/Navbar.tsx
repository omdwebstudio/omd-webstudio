"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-ivory/10 bg-ink/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          href="/"
          className="group flex items-baseline gap-2.5 text-ivory focus-visible:outline-champagne"
          aria-label="OMD Webstudio Home"
        >
          <span className="font-serif text-xl tracking-tight text-ivory transition-colors group-hover:text-champagne sm:text-2xl">
            OMD Webstudio
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-soft-grey sm:inline">
            India
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {siteConfig.navigation.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium tracking-wide transition-colors ${
                  isActive
                    ? "text-champagne"
                    : "text-ivory/80 hover:text-ivory"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex">
          <Link
            href={siteConfig.cta.href}
            className="inline-flex items-center gap-2 border border-champagne/60 bg-champagne/10 px-5 py-2.5 text-sm font-medium text-ivory transition-all hover:border-champagne hover:bg-champagne hover:text-ink"
          >
            <span>{siteConfig.cta.label}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center border border-ivory/15 text-ivory transition-colors hover:border-champagne hover:text-champagne md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-ivory/10 bg-ink px-6 py-8 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
            {siteConfig.navigation.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`border-b border-ivory/10 pb-3 font-serif text-2xl transition-colors ${
                    isActive ? "text-champagne" : "text-ivory hover:text-champagne"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href={siteConfig.cta.href}
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 border border-champagne bg-champagne px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-ivory"
            >
              <span>{siteConfig.cta.label}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
