import Image from "next/image";
import Link from "next/link";

import type { DisplayImage } from "@/types/content";

export function Wordmark({
  wordmark,
  tagline,
  logo,
  className,
  light = false,
}: {
  wordmark: string;
  tagline?: string;
  logo?: DisplayImage;
  className?: string;
  light?: boolean;
}) {
  return (
    <Link href="/" className={className} aria-label={`${wordmark} — pagina principală`}>
      {logo ? (
        <Image
          src={logo.src}
          alt={logo.alt}
          width={160}
          height={48}
          className="h-10 w-auto"
          priority
        />
      ) : (
        <span className="flex flex-col leading-none">
          <span
            className={`font-serif text-xl tracking-wide sm:text-2xl ${light ? "text-bone" : "text-espresso"}`}
          >
            {wordmark}
          </span>
          {tagline ? (
            <span
              className={`mt-1 text-[0.65rem] tracking-[0.15em] uppercase ${light ? "text-bone-dim" : "text-taupe-dark"}`}
            >
              {tagline}
            </span>
          ) : null}
        </span>
      )}
    </Link>
  );
}
