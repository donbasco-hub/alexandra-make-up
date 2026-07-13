import Image from "next/image";

import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/motion/Reveal";
import { SignatureMark } from "@/components/ui/SignatureMark";
import type { AboutPageView } from "@/types/content";

export function ArtistSection({ about }: { about: AboutPageView }) {
  return (
    <section className="bg-ivory overflow-hidden py-4 md:py-8">
      <div className="flex flex-col md:min-h-[88vh] md:flex-row-reverse md:items-stretch">
        {about.behindTheScenesVideoUrl ? (
          <div className="bg-nude-soft relative aspect-[4/5] w-full md:aspect-auto md:w-1/2">
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src={about.behindTheScenesVideoUrl}
              autoPlay
              muted
              loop
              playsInline
              poster={about.portrait?.src}
              data-cursor="PLAY"
            />
          </div>
        ) : about.portrait ? (
          <div className="bg-nude-soft relative aspect-[4/5] w-full md:aspect-auto md:w-1/2">
            <Image
              src={about.portrait.src}
              alt={about.portrait.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
            {about.portraitSecondary ? (
              <div className="border-pearl absolute right-6 bottom-6 hidden aspect-[4/5] w-[38%] overflow-hidden border-4 shadow-lg sm:block">
                <Image
                  src={about.portraitSecondary.src}
                  alt={about.portraitSecondary.alt}
                  fill
                  sizes="20vw"
                  className="object-cover"
                />
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="relative flex w-full flex-col justify-center px-6 py-16 md:w-1/2 md:px-14 lg:px-20">
          <Reveal>
            <p className="eyebrow-label text-champagne-dark mb-8">
              Alexandra, artist &amp; fondator
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-display-3 text-espresso max-w-lg text-balance whitespace-pre-line break-words italic">
              {about.intro}
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            {about.signatureImage ? (
              <Image
                src={about.signatureImage.src}
                alt={about.signatureImage.alt}
                width={160}
                height={64}
                className="mt-6 h-12 w-auto object-contain object-left"
              />
            ) : (
              <SignatureMark className="text-champagne-dark mt-6" />
            )}
          </Reveal>
          <Reveal delay={0.18}>
            <ArrowLink href="/despre" className="mt-9">
              Despre Alexandra →
            </ArrowLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
