import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/motion/Reveal";
import type { HomepageView } from "@/types/content";

export function CtaStatement({ homepage }: { homepage: HomepageView }) {
  const hasBackground = Boolean(homepage.finalCtaImage || homepage.finalCtaVideoUrl);

  return (
    <section className="bg-ink relative overflow-hidden py-28 md:py-40">
      {hasBackground ? (
        <>
          {homepage.finalCtaVideoUrl ? (
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src={homepage.finalCtaVideoUrl}
              autoPlay
              muted
              loop
              playsInline
              poster={homepage.finalCtaImage?.src}
              data-cursor="PLAY"
            />
          ) : homepage.finalCtaImage ? (
            <Image
              src={homepage.finalCtaImage.src}
              alt={homepage.finalCtaImage.alt}
              fill
              sizes="100vw"
              className="object-cover"
            />
          ) : null}
          <div aria-hidden="true" className="bg-ink/70 absolute inset-0" />
        </>
      ) : null}

      <div className="container-editorial relative text-center">
        <Reveal>
          <p className="eyebrow-label text-rose-light mb-8">Programare</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="text-display-1 text-bone mx-auto max-w-4xl text-balance whitespace-pre-line break-words">
            {homepage.finalCtaTitle}
          </h2>
        </Reveal>
        {homepage.finalCtaText ? (
          <Reveal delay={0.16}>
            <p className="text-bone-dim mx-auto mt-8 max-w-md text-base leading-relaxed">
              {homepage.finalCtaText}
            </p>
          </Reveal>
        ) : null}
        <Reveal delay={0.24}>
          <Link
            href="/programare"
            className="border-bone text-bone hover:bg-bone hover:text-ink mt-11 inline-flex items-center gap-3 border px-9 py-4 text-sm tracking-wide transition-colors"
          >
            Programează un machiaj
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
