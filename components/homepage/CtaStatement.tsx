import Link from "next/link";

import { Reveal } from "@/components/motion/Reveal";
import type { HomepageView } from "@/types/content";

export function CtaStatement({ homepage }: { homepage: HomepageView }) {
  return (
    <section className="bg-ink py-28 md:py-40">
      <div className="container-editorial text-center">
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
