"use client";

import Image from "next/image";
import { useState } from "react";

import { mapsDirectionsHref, mapsSearchHref, telHref } from "@/lib/utils";
import { trackWithConsent } from "@/lib/consent";
import type { DisplayImage } from "@/types/content";

export function MapEmbed({
  address,
  googleMapsUrl,
  phone,
  fallbackImage,
}: {
  address: string;
  googleMapsUrl?: string;
  phone?: string;
  fallbackImage?: DisplayImage;
}) {
  const [failed, setFailed] = useState(false);
  const query = encodeURIComponent(address);
  const embedSrc = `https://www.google.com/maps?q=${query}&output=embed`;
  const openMapsHref = googleMapsUrl || mapsSearchHref(address);

  return (
    <div className="flex flex-col gap-4">
      <div className="border-nude-soft bg-ivory relative aspect-[4/3] w-full overflow-hidden border">
        {failed ? (
          fallbackImage ? (
            <Image
              src={fallbackImage.src}
              alt={fallbackImage.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center">
              <p className="text-espresso-soft text-sm">Harta nu a putut fi încărcată momentan.</p>
            </div>
          )
        ) : (
          <iframe
            title="Locația studioului Alexandra Make Up"
            src={embedSrc}
            width="100%"
            height="100%"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            onError={() => setFailed(true)}
          />
        )}
      </div>

      <div className="flex flex-wrap gap-3 text-sm">
        <a
          href={openMapsHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWithConsent("maps_open")}
          className="border-espresso text-espresso hover:bg-espresso hover:text-pearl inline-flex items-center border px-5 py-2.5 transition-colors"
        >
          Deschide în Google Maps
        </a>
        <a
          href={mapsDirectionsHref(address)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWithConsent("maps_directions")}
          className="border-espresso text-espresso hover:bg-espresso hover:text-pearl inline-flex items-center border px-5 py-2.5 transition-colors"
        >
          Pornește navigarea
        </a>
        {phone ? (
          <a
            href={telHref(phone)}
            onClick={() => trackWithConsent("phone_call", { source: "map" })}
            className="bg-espresso text-pearl inline-flex items-center px-5 py-2.5 transition-opacity hover:opacity-90"
          >
            Sună acum
          </a>
        ) : null}
      </div>
    </div>
  );
}
