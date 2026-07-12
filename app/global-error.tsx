"use client";

import "./globals.css";
import { fontSans, fontSerif } from "@/lib/fonts";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="ro" className={`${fontSerif.variable} ${fontSans.variable}`}>
      <body className="bg-pearl flex min-h-screen flex-col items-center justify-center px-6 text-center antialiased">
        <h1 className="text-espresso font-serif text-3xl font-light">
          A apărut o eroare neașteptată
        </h1>
        <p className="text-espresso-soft/85 mt-4 max-w-md">
          Ne cerem scuze pentru neplăcere. Te rugăm să încerci din nou.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="bg-espresso text-pearl mt-8 inline-flex items-center px-7 py-3.5 text-sm"
        >
          Încearcă din nou
        </button>
      </body>
    </html>
  );
}
