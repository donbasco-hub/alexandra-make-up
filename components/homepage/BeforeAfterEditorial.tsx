import { Reveal } from "@/components/motion/Reveal";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import type { HomepageView } from "@/types/content";

export function BeforeAfterEditorial({ homepage }: { homepage: HomepageView }) {
  const pair = homepage.beforeAfterPairs[0];
  if (!pair) return null;

  return (
    <section className="bg-pearl py-24 md:py-32">
      <div className="container-editorial grid gap-10 md:grid-cols-2 md:items-center md:gap-16">
        <Reveal>
          <p className="eyebrow-label text-champagne-dark mb-6">Transformare</p>
          <h2 className="text-display-3 text-espresso max-w-md text-balance">
            {homepage.beforeAfterTitle}
          </h2>
          {homepage.beforeAfterIntro ? (
            <p className="text-espresso-soft/85 mt-6 max-w-sm text-sm leading-relaxed">
              {homepage.beforeAfterIntro}
            </p>
          ) : null}
          {pair.description ? (
            <p className="text-espresso-soft/85 mt-4 max-w-sm text-sm leading-relaxed">
              {pair.description}
            </p>
          ) : null}
          <p className="text-taupe-dark mt-6 text-xs tracking-wide uppercase">
            Trage cursorul pentru a compara
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <BeforeAfterSlider before={pair.before} after={pair.after} label={pair.label} />
        </Reveal>
      </div>
    </section>
  );
}
