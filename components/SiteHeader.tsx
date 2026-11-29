"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { NavItem } from "@/types/contentful";

export default function SiteHeader({
  siteName,
  nav,
}: {
  siteName: string;
  nav: NavItem[];
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Close the menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock background scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
        <div className="wrap flex items-center justify-between py-4">
          <Link
            href="/"
            className="flex items-center gap-3 font-display text-lg font-semibold"
            onClick={() => setOpen(false)}
          >
            <span
              aria-hidden
              className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-sm font-bold text-paper"
            >
              KK
            </span>
            <span>{siteName}</span>
          </Link>

          {/* desktop nav */}
          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`text-xs uppercase tracking-[0.18em] transition-colors hover:text-vermilion ${
                  isActive(item.href) ? "text-vermilion" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* mobile toggle */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative z-[70] flex h-10 w-10 flex-col items-center justify-center gap-[5px] md:hidden"
          >
            <span
              className={`h-px w-6 transition-all ${open ? "translate-y-[6px] rotate-45 bg-paper" : "bg-ink"}`}
            />
            <span className={`h-px w-6 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
            <span
              className={`h-px w-6 transition-all ${open ? "-translate-y-[6px] -rotate-45 bg-paper" : "bg-ink"}`}
            />
          </button>
        </div>
      </header>

      {/* mobile overlay — rendered OUTSIDE the backdrop-blur header so that
          `fixed` is relative to the viewport, not the header box. */}
      {open && (
        <nav
          aria-label="Primary"
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-8 bg-ink text-paper md:hidden"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`font-display text-2xl ${
                isActive(item.href) ? "text-vermilion" : "text-paper"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}
