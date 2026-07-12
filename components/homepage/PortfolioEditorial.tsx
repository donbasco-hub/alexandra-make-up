import Image from "next/image";
import Link from "next/link";

import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import type { PortfolioItemView } from "@/types/content";

/** Asymmetric mosaic spans — deliberately uneven, not a uniform card grid. */
const SPANS = [
  "col-span-7 aspect-[4/5]",
  "col-span-5 aspect-[3/4]",
  "col-span-5 aspect-square",
  "col-span-7 aspect-[16/9]",
];

export function PortfolioEditorial({
  title,
  items,
}: {
  title: string;
  items: PortfolioItemView[];
}) {
  const selection = items.slice(0, 4);

  return (
    <section className="bg-pearl py-24 md:py-32">
      <div className="container-editorial">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="eyebrow-label text-champagne-dark mb-6">Portofoliu selectat</p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="text-display-3 text-espresso max-w-lg text-balance">{title}</h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <ArrowLink href="/portofoliu" className="shrink-0">
              Vezi tot portofoliul →
            </ArrowLink>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-12 gap-4 md:gap-6">
          {selection.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.08} className={cn(SPANS[i % SPANS.length])}>
              <Link
                href="/portofoliu"
                className="group relative block h-full w-full overflow-hidden"
              >
                <Image
                  src={item.mainImage.src}
                  alt={item.mainImage.alt}
                  fill
                  sizes="(min-width: 768px) 55vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="eyebrow-label bg-ink/50 text-bone absolute top-4 left-4 px-2 py-1 text-[0.6rem] tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="from-ink/70 absolute inset-x-0 bottom-0 bg-gradient-to-t to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <p className="text-bone text-sm">{item.title}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
