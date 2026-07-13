"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Wordmark } from "@/components/ui/Wordmark";
import { MobileNav } from "@/components/layout/MobileNav";
import { cn } from "@/lib/utils";
import type { NavigationView, SiteSettingsView } from "@/types/content";

export function Header({
  navigation,
  siteSettings,
}: {
  navigation: NavigationView;
  siteSettings: SiteSettingsView;
}) {
  const pathname = usePathname();
  const isHomepage = pathname === "/";

  // Derive initial state from the route during render (not in an effect):
  // navigation always starts scrolled to top, so "not past hero" is correct
  // the moment `isHomepage` becomes true.
  const [pastHero, setPastHero] = useState(!isHomepage);
  const [lastIsHomepage, setLastIsHomepage] = useState(isHomepage);
  if (isHomepage !== lastIsHomepage) {
    setLastIsHomepage(isHomepage);
    setPastHero(!isHomepage);
  }

  useEffect(() => {
    if (!isHomepage) return;
    function onScroll() {
      setPastHero(window.scrollY > window.innerHeight * 0.8);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHomepage]);

  const transparent = isHomepage && !pastHero;

  return (
    <header
      className={cn(
        "sticky top-0 z-30 border-b transition-colors duration-500",
        transparent
          ? "border-transparent bg-transparent"
          : "border-nude-soft/70 bg-pearl/90 backdrop-blur",
      )}
    >
      <div className="container-editorial flex h-20 items-center justify-between">
        <Wordmark
          wordmark={siteSettings.wordmark}
          tagline={siteSettings.tagline}
          logo={siteSettings.logo}
          light={transparent}
        />

        <nav aria-label="Meniu principal" className="hidden items-center gap-9 md:flex">
          {navigation.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm tracking-wide transition-colors",
                transparent
                  ? "text-bone-dim hover:text-bone"
                  : "text-espresso-soft hover:text-espresso",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/programare"
            className={cn(
              "inline-flex items-center justify-center border px-6 py-2.5 text-sm tracking-wide transition-colors",
              transparent
                ? "border-bone text-bone hover:bg-bone hover:text-ink"
                : "border-espresso text-espresso hover:bg-espresso hover:text-pearl",
            )}
          >
            {navigation.primaryCtaLabel}
          </Link>
        </div>

        <MobileNav
          links={navigation.links}
          primaryCtaLabel={navigation.primaryCtaLabel}
          light={transparent}
        />
      </div>
    </header>
  );
}
