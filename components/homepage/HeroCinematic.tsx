import Image from "next/image";
import Link from "next/link";

import type { HomepageView } from "@/types/content";

export function HeroCinematic({ homepage }: { homepage: HomepageView }) {
  return (
    <section className="bg-ink relative -mt-20 h-[100svh] min-h-[560px] w-full overflow-hidden">
      {homepage.heroVideoUrl ? (
        <video
          className="animate-reveal-scale absolute inset-0 h-full w-full object-cover"
          src={homepage.heroVideoUrl}
          autoPlay
          muted
          loop
          playsInline
          poster={homepage.heroImage?.src}
        />
      ) : homepage.heroImage ? (
        <Image
          src={homepage.heroImage.src}
          alt={homepage.heroImage.alt}
          fill
          priority
          sizes="100vw"
          className="animate-reveal-scale object-cover"
        />
      ) : null}

      {/* Scrim: concentrated low, so the image itself stays vivid up top */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(23,17,13,0.35) 0%, rgba(23,17,13,0.05) 30%, rgba(23,17,13,0.15) 55%, rgba(23,17,13,0.92) 100%)",
        }}
      />

      <div className="container-editorial relative flex h-full flex-col justify-end pb-16 sm:pb-20 md:pb-24">
        <p className="eyebrow-label text-bone-dim mb-5 max-w-sm sm:mb-6">
          Alexandra Make Up — Studio &amp; Academy, Râmnicu Vâlcea
        </p>
        <h1 className="text-display-1 text-bone max-w-4xl text-balance">{homepage.heroTitle}</h1>
        {homepage.heroSubtitle ? (
          <p className="text-bone-dim mt-6 max-w-sm text-base leading-relaxed sm:text-lg">
            {homepage.heroSubtitle}
          </p>
        ) : null}

        <div className="mt-9 flex flex-wrap items-center gap-x-10 gap-y-4">
          <Link
            href={homepage.heroPrimaryCta.href}
            className="border-bone text-bone hover:bg-bone hover:text-ink inline-flex items-center gap-3 border px-7 py-3.5 text-sm tracking-wide transition-colors"
          >
            {homepage.heroPrimaryCta.label}
          </Link>
          <a
            href="#manifest"
            className="text-bone-dim hover:text-bone hidden items-center gap-2 text-xs tracking-[0.2em] uppercase transition-colors sm:inline-flex"
          >
            <span className="bg-bone-dim h-px w-8" aria-hidden="true" />
            Derulează
          </a>
        </div>
      </div>
    </section>
  );
}
