"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/motion/Reveal";
import type { PortfolioItemView } from "@/types/content";

export function PortfolioEditorial({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle?: string;
  items: PortfolioItemView[];
}) {
  const selection = items.slice(0, 8);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    if (openIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenIndex(null);
      // Single focusable control in the dialog (close button) — keep focus trapped on it.
      if (e.key === "Tab") e.preventDefault();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openIndex]);

  if (selection.length === 0) return null;
  const active = openIndex !== null ? selection[openIndex] : null;

  return (
    <section className="bg-pearl overflow-hidden py-24 md:py-32">
      <div className="container-editorial flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Reveal>
            <p className="eyebrow-label text-champagne-dark mb-6">Look Index</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="text-display-3 text-espresso max-w-lg text-balance">{title}</h2>
          </Reveal>
          {subtitle ? (
            <Reveal delay={0.1}>
              <p className="text-espresso-soft/85 mt-4 max-w-sm text-sm leading-relaxed">
                {subtitle}
              </p>
            </Reveal>
          ) : null}
        </div>
        <Reveal delay={0.1}>
          <ArrowLink href="/portofoliu" className="shrink-0">
            Vezi tot portofoliul →
          </ArrowLink>
        </Reveal>
      </div>

      <div className="mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:gap-6 md:px-[calc((100vw-1200px)/2)]">
        {selection.map((item, i) => (
          <Reveal
            key={item.id}
            delay={i * 0.05}
            className="w-[72vw] shrink-0 snap-start sm:w-[42vw] md:w-[30vw] lg:w-[23vw]"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              data-cursor="VIEW"
              className={`group relative block aspect-[3/4] w-full overflow-hidden text-left ${
                i % 3 === 1 ? "md:mt-10" : ""
              }`}
            >
              <Image
                src={item.mainImage.src}
                alt={item.mainImage.alt}
                fill
                sizes="(min-width: 768px) 30vw, 72vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span className="eyebrow-label bg-ink/50 text-bone absolute top-4 left-4 px-2 py-1 text-[0.6rem] tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className="eyebrow-label text-bone absolute top-4 right-4 origin-top-right rotate-90 whitespace-nowrap"
                aria-hidden="true"
              >
                {item.category}
              </span>
              <span className="from-ink/80 absolute inset-x-0 bottom-0 block bg-gradient-to-t to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="text-bone block text-sm">{item.title}</span>
                <span className="text-bone-dim block text-xs">{item.category}</span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="bg-ink/95 fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setOpenIndex(null)}
        >
          <button
            type="button"
            onClick={() => setOpenIndex(null)}
            aria-label="Închide"
            autoFocus
            className="border-bone/40 text-bone hover:bg-bone hover:text-ink absolute top-5 right-5 flex h-11 w-11 items-center justify-center border text-lg transition-colors sm:top-8 sm:right-8"
          >
            ✕
          </button>
          <div
            className="relative aspect-[3/4] max-h-[80vh] w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={active.mainImage.src}
              alt={active.mainImage.alt}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>
          <div
            className="pointer-events-none absolute inset-x-0 bottom-6 text-center sm:bottom-10"
            aria-hidden="true"
          >
            <p className="text-bone text-sm">
              {String(openIndex! + 1).padStart(2, "0")} — {active.title}
            </p>
            <p className="text-bone-dim text-xs">{active.category}</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
