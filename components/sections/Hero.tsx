import { ButtonLink } from "@/components/ui/Button";
import { FigureImage } from "@/components/ui/FigureImage";
import type { HomepageView } from "@/types/content";

export function Hero({ homepage }: { homepage: HomepageView }) {
  return (
    <section className="bg-ivory relative overflow-hidden">
      <div className="container-editorial grid items-center gap-10 py-14 md:grid-cols-2 md:py-20 lg:py-28">
        <div className="order-2 md:order-1">
          <h1 className="text-espresso font-serif text-4xl leading-[1.1] font-light text-balance sm:text-5xl lg:text-6xl">
            {homepage.heroTitle}
          </h1>
          {homepage.heroSubtitle ? (
            <p className="text-espresso-soft/85 mt-6 max-w-md text-base leading-relaxed sm:text-lg">
              {homepage.heroSubtitle}
            </p>
          ) : null}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href={homepage.heroPrimaryCta.href} variant="primary">
              {homepage.heroPrimaryCta.label}
            </ButtonLink>
            <ButtonLink href={homepage.heroSecondaryCta.href} variant="secondary">
              {homepage.heroSecondaryCta.label}
            </ButtonLink>
          </div>
        </div>

        <div className="order-1 md:order-2">
          {homepage.heroVideoUrl ? (
            <video
              className="aspect-[4/5] w-full object-cover"
              src={homepage.heroVideoUrl}
              autoPlay
              muted
              loop
              playsInline
              poster={homepage.heroImage?.src}
            />
          ) : homepage.heroImage ? (
            <FigureImage
              image={homepage.heroImage}
              aspect="portrait"
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}
