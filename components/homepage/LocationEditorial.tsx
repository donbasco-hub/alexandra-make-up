"use client";

import Image from "next/image";

import { Reveal } from "@/components/motion/Reveal";
import { mapsDirectionsHref, mapsSearchHref, telHref, whatsappHref } from "@/lib/utils";
import { trackWithConsent } from "@/lib/consent";
import type { ContactInfoView } from "@/types/content";

export function LocationEditorial({ contact }: { contact: ContactInfoView }) {
  const openMapsHref = contact.googleMapsUrl || mapsSearchHref(contact.address);

  return (
    <section className="bg-pearl overflow-hidden py-4 md:py-8">
      <div className="flex flex-col md:min-h-[80vh] md:flex-row md:items-stretch">
        <div className="bg-nude-soft relative aspect-[4/3] w-full md:aspect-auto md:w-1/2">
          {contact.locationImage ? (
            <Image
              src={contact.locationImage.src}
              alt={contact.locationImage.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          ) : null}
        </div>

        <div className="relative flex w-full flex-col justify-center px-6 py-14 md:w-1/2 md:px-14 lg:px-20">
          <Reveal>
            <p className="eyebrow-label text-champagne-dark mb-6">Studio &amp; locație</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="text-display-3 text-espresso max-w-md text-balance">
              {contact.city}
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-espresso-soft/85 mt-5 max-w-sm text-sm leading-relaxed">
              {contact.address}
            </p>
            <p className="text-taupe-dark mt-2 text-xs tracking-wide uppercase">
              {contact.scheduleNote}
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-9 flex flex-wrap gap-3 text-sm">
            <a
              href={openMapsHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWithConsent("maps_open", { source: "homepage" })}
              className="border-espresso text-espresso hover:bg-espresso hover:text-pearl inline-flex items-center border px-6 py-3 transition-colors"
            >
              Deschide în Google Maps
            </a>
            <a
              href={mapsDirectionsHref(contact.address)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWithConsent("maps_directions", { source: "homepage" })}
              className="border-espresso text-espresso hover:bg-espresso hover:text-pearl inline-flex items-center border px-6 py-3 transition-colors"
            >
              Pornește navigarea
            </a>
            <a
              href={telHref(contact.phone)}
              onClick={() => trackWithConsent("phone_call", { source: "homepage" })}
              className="bg-espresso text-pearl inline-flex items-center px-6 py-3 transition-opacity hover:opacity-90"
            >
              Sună acum
            </a>
          </Reveal>

          <Reveal delay={0.26} className="mt-6 flex flex-col gap-1 text-sm">
            <a
              href={whatsappHref(
                contact.whatsapp,
                "Bună, Alexandra! Am văzut site-ul și doresc informații despre o programare.",
              )}
              onClick={() => trackWithConsent("whatsapp_click", { source: "homepage_location" })}
              className="text-espresso hover:text-champagne-dark w-fit transition-colors"
            >
              WhatsApp
            </a>
            {contact.instagramUrl ? (
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-espresso hover:text-champagne-dark w-fit transition-colors"
              >
                {contact.instagramHandle ?? "Instagram"}
              </a>
            ) : null}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
