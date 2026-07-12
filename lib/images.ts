import { urlForImage } from "@/sanity/lib/image";
import type { Figure, SanityImageRef } from "@/types/sanity";
import type { DisplayImage } from "@/types/content";

const FALLBACK_SRC = "/placeholders/generic-editorial.svg";

export function toDisplayImage(figure: Figure | undefined | null): DisplayImage {
  if (!figure?.image?.asset?._ref) {
    return { src: FALLBACK_SRC, alt: figure?.alt || "Fotografie de înlocuit" };
  }
  const url = urlForImage(figure.image)?.width(1600).url();
  return {
    src: url || FALLBACK_SRC,
    alt: figure.alt,
    caption: figure.caption,
  };
}

export function toDisplayImageFromRaw(
  image: SanityImageRef | undefined,
  alt: string,
): DisplayImage {
  if (!image?.asset?._ref) {
    return { src: FALLBACK_SRC, alt };
  }
  const url = urlForImage(image)?.width(1200).url();
  return { src: url || FALLBACK_SRC, alt };
}
