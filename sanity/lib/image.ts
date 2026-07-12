import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";

import { dataset, projectId } from "../env";
import type { SanityImageRef } from "../../types/sanity";

const builder = createImageUrlBuilder({ projectId, dataset });

export function urlForImage(source: SanityImageRef | undefined) {
  if (!source?.asset?._ref) return undefined;
  return builder
    .image(source as SanityImageSource)
    .auto("format")
    .fit("max");
}
