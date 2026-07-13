"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import type { NavLinkView } from "@/types/content";

export function MobileNav({
  links,
  primaryCtaLabel,
  light = false,
}: {
  links: NavLinkView[];
  primaryCtaLabel: string;
  light?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Închide meniul" : "Deschide meniul"}
        onClick={() => setOpen((v) => !v)}
        className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5"
      >
        <span
          className={cn(
            "h-px w-6 transition-transform",
            light && !open ? "bg-bone" : "bg-espresso",
            open && "translate-y-[3.5px] rotate-45",
          )}
        />
        <span
          className={cn(
            "h-px w-6 transition-opacity",
            light && !open ? "bg-bone" : "bg-espresso",
            open && "opacity-0",
          )}
        />
        <span
          className={cn(
            "h-px w-6 transition-transform",
            light && !open ? "bg-bone" : "bg-espresso",
            open && "-translate-y-[3.5px] -rotate-45",
          )}
        />
      </button>

      {open ? (
        <div
          id="mobile-menu"
          className="bg-pearl fixed inset-0 z-40 flex flex-col px-6 pt-24 pb-10"
        >
          <nav aria-label="Meniu principal" className="flex flex-col gap-6">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-espresso font-serif text-2xl">
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/programare"
            className="bg-espresso text-pearl mt-auto inline-flex items-center justify-center px-7 py-4 text-center text-sm tracking-wide"
          >
            {primaryCtaLabel}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
