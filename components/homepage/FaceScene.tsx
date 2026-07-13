import Image from "next/image";

import { Reveal } from "@/components/motion/Reveal";
import type { HomepageView } from "@/types/content";

/** Scene 2 — "The Face": a single dominant close-up with large layered type, not a text-block-next-to-image layout. */
export function FaceScene({ homepage }: { homepage: HomepageView }) {
  if (!homepage.editorialImage) return null;

  return (
    <section className="bg-ink relative h-[85svh] min-h-[520px] w-full overflow-hidden">
      <Image
        src={homepage.editorialImage.src}
        alt={homepage.editorialImage.alt}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(23,17,13,0.55) 0%, rgba(23,17,13,0.05) 40%, rgba(23,17,13,0.65) 100%)",
        }}
      />
      <div className="container-editorial relative flex h-full items-center">
        <Reveal>
          <h2 className="text-display-1 text-bone max-w-2xl text-balance whitespace-pre-line break-words">
            {homepage.editorialTitle}
          </h2>
        </Reveal>
      </div>
    </section>
  );
}
