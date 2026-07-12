"use client";

import { useState } from "react";

export function MapEmbed({ address, googleMapsUrl }: { address: string; googleMapsUrl?: string }) {
  const [failed, setFailed] = useState(false);
  const query = encodeURIComponent(address);
  const embedSrc = `https://www.google.com/maps?q=${query}&output=embed`;

  if (failed) {
    return (
      <div className="border-nude-soft bg-ivory flex aspect-[4/3] flex-col items-center justify-center gap-3 border p-8 text-center">
        <p className="text-espresso-soft text-sm">Harta nu a putut fi încărcată momentan.</p>
        {googleMapsUrl ? (
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="decoration-champagne text-sm underline underline-offset-4"
          >
            Deschide locația în Google Maps
          </a>
        ) : null}
      </div>
    );
  }

  return (
    <div className="border-nude-soft bg-ivory aspect-[4/3] w-full overflow-hidden border">
      <iframe
        title="Locația studioului Alexandra Make Up"
        src={embedSrc}
        width="100%"
        height="100%"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
