import Link from "next/link";

import { Wordmark } from "@/components/ui/Wordmark";
import { MobileNav } from "@/components/layout/MobileNav";
import type { NavigationView, SiteSettingsView } from "@/types/content";

export function Header({
  navigation,
  siteSettings,
}: {
  navigation: NavigationView;
  siteSettings: SiteSettingsView;
}) {
  return (
    <header className="border-nude-soft/70 bg-pearl/90 sticky top-0 z-30 border-b backdrop-blur">
      <div className="container-editorial flex h-20 items-center justify-between">
        <Wordmark
          wordmark={siteSettings.wordmark}
          tagline={siteSettings.tagline}
          logo={siteSettings.logo}
        />

        <nav aria-label="Meniu principal" className="hidden items-center gap-9 md:flex">
          {navigation.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-espresso-soft hover:text-espresso text-sm tracking-wide transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/programare"
            className="border-espresso text-espresso hover:bg-espresso hover:text-pearl inline-flex items-center justify-center border px-6 py-2.5 text-sm tracking-wide transition-colors"
          >
            {navigation.primaryCtaLabel}
          </Link>
        </div>

        <MobileNav links={navigation.links} primaryCtaLabel={navigation.primaryCtaLabel} />
      </div>
    </header>
  );
}
