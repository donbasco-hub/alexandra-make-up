"use client";

import Image from "next/image";
import { useId, useState } from "react";

import type { DisplayImage } from "@/types/content";

export function BeforeAfterSlider({
  before,
  after,
  label,
}: {
  before: DisplayImage;
  after: DisplayImage;
  label?: string;
}) {
  const [value, setValue] = useState(50);
  const id = useId();

  return (
    <div className="border-nude-soft bg-nude-soft relative aspect-[4/5] w-full overflow-hidden border select-none sm:aspect-[3/4]">
      <Image
        src={after.src}
        alt={after.alt}
        fill
        sizes="(min-width: 768px) 45vw, 100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
      >
        <Image
          src={before.src}
          alt={before.alt}
          fill
          sizes="(min-width: 768px) 45vw, 100vw"
          className="object-cover"
        />
      </div>

      <div
        aria-hidden="true"
        className="bg-bone absolute inset-y-0 w-px shadow-[0_0_0_1px_rgba(0,0,0,0.15)]"
        style={{ left: `${value}%` }}
      >
        <span className="bg-bone text-ink absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-xs">
          ↔
        </span>
      </div>

      <span className="eyebrow-label bg-ink/60 text-bone absolute top-4 left-4 px-2 py-1 text-[0.6rem]">
        Înainte
      </span>
      <span className="eyebrow-label bg-ink/60 text-bone absolute top-4 right-4 px-2 py-1 text-[0.6rem]">
        După
      </span>

      <label htmlFor={id} className="sr-only">
        {label ? `Compară înainte și după — ${label}` : "Compară înainte și după machiaj"}
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
        data-cursor="DRAG"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
