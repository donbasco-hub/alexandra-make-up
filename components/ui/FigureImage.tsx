import Image from "next/image";

import { cn } from "@/lib/utils";
import type { DisplayImage } from "@/types/content";

interface FigureImageProps {
  image: DisplayImage;
  aspect?: "portrait" | "square" | "landscape" | "wide";
  className?: string;
  sizes?: string;
  priority?: boolean;
}

const aspectClasses: Record<NonNullable<FigureImageProps["aspect"]>, string> = {
  portrait: "aspect-[4/5]",
  square: "aspect-square",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/9]",
};

export function FigureImage({
  image,
  aspect = "portrait",
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
}: FigureImageProps) {
  return (
    <div className={cn("bg-nude-soft relative overflow-hidden", aspectClasses[aspect], className)}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
