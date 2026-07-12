"use client";

import { whatsappHref } from "@/lib/utils";
import { trackWithConsent } from "@/lib/consent";

export function WhatsAppButton({ whatsapp }: { whatsapp: string }) {
  return (
    <a
      href={whatsappHref(whatsapp, "Bună, Alexandra! Am văzut site-ul și doresc informații despre o programare.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Scrie-ne pe WhatsApp"
      onClick={() => trackWithConsent("whatsapp_click", { source: "floating_button" })}
      className="group bg-espresso text-pearl shadow-espresso/20 fixed right-4 z-40 flex h-14 items-center gap-0 overflow-hidden rounded-full shadow-lg transition-[width,gap] duration-300 ease-out hover:gap-3 md:right-8 md:bottom-8 md:w-14 md:hover:w-64"
      style={{ bottom: "max(1rem, env(safe-area-inset-bottom, 0px) + 0.75rem)" }}
    >
      <span className="flex h-14 w-14 shrink-0 items-center justify-center">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 fill-current">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.39 1.26 4.81L2 22l5.42-1.36a9.9 9.9 0 0 0 4.62 1.15h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.13-2.9-7A9.82 9.82 0 0 0 12.04 2Zm0 1.8a8.1 8.1 0 0 1 8.11 8.1c0 4.48-3.64 8.12-8.12 8.12a8.1 8.1 0 0 1-4.13-1.13l-.3-.17-3.02.76.8-2.94-.19-.31a8.06 8.06 0 0 1-1.26-4.34 8.11 8.11 0 0 1 8.11-8.09Zm-3.1 4.35c-.17 0-.44.06-.67.32-.23.26-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.13.17 1.75 2.67 4.24 3.75.6.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.1-.23-.17-.48-.29-.25-.13-1.47-.73-1.7-.81-.23-.08-.4-.13-.56.13-.17.26-.65.81-.79.98-.15.17-.29.19-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.14-.26-.02-.39.11-.52.11-.11.25-.29.37-.43.12-.15.16-.26.24-.43.08-.17.04-.32-.02-.45-.06-.13-.56-1.37-.78-1.87-.2-.48-.41-.42-.56-.42Z" />
        </svg>
      </span>
      <span className="hidden max-w-0 overflow-hidden text-sm whitespace-nowrap opacity-0 transition-[max-width,opacity] duration-300 group-hover:max-w-xs group-hover:opacity-100 md:inline-block">
        Scrie-ne pe WhatsApp
      </span>
    </a>
  );
}
