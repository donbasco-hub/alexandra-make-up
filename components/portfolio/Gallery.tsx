"use client";

import { useMemo, useState } from "react";

import { FigureImage } from "@/components/ui/FigureImage";
import { cn } from "@/lib/utils";
import { Lightbox } from "@/components/portfolio/Lightbox";
import type { PortfolioCategoryView, PortfolioItemView } from "@/types/content";

export function Gallery({
  items,
  categories,
}: {
  items: PortfolioItemView[];
  categories: PortfolioCategoryView[];
}) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(
    () => (activeCategory ? items.filter((item) => item.categorySlug === activeCategory) : items),
    [items, activeCategory],
  );

  return (
    <div>
      <div role="group" aria-label="Filtrează după categorie" className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setActiveCategory(null)}
          aria-pressed={activeCategory === null}
          className={cn(
            "border px-4 py-2 text-sm tracking-wide transition-colors",
            activeCategory === null
              ? "border-espresso bg-espresso text-pearl"
              : "border-nude-soft text-espresso-soft",
          )}
        >
          Toate
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setActiveCategory(category.slug)}
            aria-pressed={activeCategory === category.slug}
            className={cn(
              "border px-4 py-2 text-sm tracking-wide transition-colors",
              activeCategory === category.slug
                ? "border-espresso bg-espresso text-pearl"
                : "border-nude-soft text-espresso-soft",
            )}
          >
            {category.title}
          </button>
        ))}
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {filteredItems.map((item, i) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => setLightboxIndex(i)}
              className="block w-full text-left"
              aria-label={`Deschide fotografia: ${item.title}`}
            >
              <FigureImage
                image={item.mainImage}
                aspect="portrait"
                className="transition-opacity hover:opacity-90"
              />
            </button>
          </li>
        ))}
      </ul>

      {filteredItems.length === 0 ? (
        <p className="text-taupe-dark mt-10 text-sm">
          Nu există încă lucrări în această categorie.
        </p>
      ) : null}

      <Lightbox
        items={filteredItems}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
