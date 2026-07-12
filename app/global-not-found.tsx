import Link from "next/link";
import type { Metadata } from "next";

import "./globals.css";
import { fontSans, fontSerif } from "@/lib/fonts";
import { siteUrl } from "@/lib/seo/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Pagina nu a fost găsită | Alexandra Make Up",
  description: "Pagina pe care o cauți nu a fost găsită.",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="ro" className={`${fontSerif.variable} ${fontSans.variable}`}>
      <body className="bg-pearl flex min-h-screen flex-col items-center justify-center px-6 text-center antialiased">
        <p className="text-champagne-dark font-serif text-6xl">404</p>
        <h1 className="text-espresso mt-4 font-serif text-3xl font-light">
          Pagina nu a fost găsită
        </h1>
        <p className="text-espresso-soft/85 mt-4 max-w-md">
          Se pare că pagina pe care o cauți nu mai există sau adresa a fost scrisă greșit.
        </p>
        <Link
          href="/"
          className="bg-espresso text-pearl mt-8 inline-flex items-center px-7 py-3.5 text-sm"
        >
          Înapoi la pagina principală
        </Link>
      </body>
    </html>
  );
}
