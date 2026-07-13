import { Reveal } from "@/components/motion/Reveal";
import type { HomepageView } from "@/types/content";

export function Manifesto({ homepage }: { homepage: HomepageView }) {
  if (!homepage.introTitle && !homepage.introText) return null;

  return (
    <section id="manifest" className="bg-ink scroll-mt-20 py-28 md:py-40">
      <div className="container-editorial">
        <Reveal>
          <p className="eyebrow-label text-rose-light mb-8">Manifest</p>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="text-display-2 text-bone ml-auto max-w-3xl text-balance whitespace-pre-line break-words md:text-right">
            {homepage.introTitle}
          </p>
        </Reveal>
        {homepage.introText ? (
          <Reveal delay={0.16}>
            <p className="text-bone-dim mt-8 ml-auto max-w-md text-base leading-relaxed md:text-right">
              {homepage.introText}
            </p>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
