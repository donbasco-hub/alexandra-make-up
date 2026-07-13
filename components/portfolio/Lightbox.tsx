"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

import type { PortfolioItemView } from "@/types/content";

interface LightboxProps {
  items: PortfolioItemView[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) {
      dialog.showModal();
    } else if (index === null && dialog.open) {
      dialog.close();
    }
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowRight") onNavigate(((index as number) + 1) % items.length);
      if (event.key === "ArrowLeft")
        onNavigate(((index as number) - 1 + items.length) % items.length);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [index, items.length, onNavigate]);

  const item = index !== null ? items[index] : null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-label={item ? item.title : "Lucrare din portofoliu"}
      className="backdrop:bg-espresso/90 m-auto max-h-[90vh] max-w-[92vw] overflow-visible bg-transparent p-0"
    >
      {item ? (
        <div className="relative flex max-h-[90vh] flex-col items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            aria-label="Închide"
            className="text-pearl absolute -top-10 right-0 text-sm tracking-wide underline underline-offset-4 md:-top-2 md:-right-12"
          >
            Închide ✕
          </button>

          <div className="relative aspect-[4/5] max-h-[75vh] w-[min(80vw,700px)]">
            <Image
              src={item.mainImage.src}
              alt={item.mainImage.alt}
              fill
              sizes="80vw"
              className="object-contain"
            />
          </div>

          {item.additionalImages.length > 0 ? (
            <div className="flex w-[min(80vw,700px)] gap-2 overflow-x-auto pb-1">
              {item.additionalImages.map((image, i) => (
                <div
                  key={i}
                  className="relative aspect-[4/5] w-16 shrink-0 overflow-hidden sm:w-20"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          ) : null}

          <div className="text-pearl flex w-full items-center justify-between">
            <button
              type="button"
              onClick={() => onNavigate((index! - 1 + items.length) % items.length)}
              aria-label="Fotografia anterioară"
              className="px-3 py-2 text-lg"
            >
              ←
            </button>
            <p className="text-center text-sm">{item.title}</p>
            <button
              type="button"
              onClick={() => onNavigate((index! + 1) % items.length)}
              aria-label="Fotografia următoare"
              className="px-3 py-2 text-lg"
            >
              →
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
