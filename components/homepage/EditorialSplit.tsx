import Image from "next/image";

import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import type { DisplayImage } from "@/types/content";

interface EditorialSplitProps {
  eyebrow: string;
  title: string;
  tagline?: string;
  subtitle?: string;
  description?: string;
  meta?: string;
  image: DisplayImage;
  videoUrl?: string;
  href: string;
  ctaLabel: string;
  reverse?: boolean;
  tone?: "light" | "dark";
}

export function EditorialSplit({
  eyebrow,
  title,
  tagline,
  subtitle,
  description,
  meta,
  image,
  videoUrl,
  href,
  ctaLabel,
  reverse = false,
  tone = "light",
}: EditorialSplitProps) {
  const dark = tone === "dark";

  return (
    <section className={cn("overflow-hidden py-4 md:py-8", dark ? "bg-ink" : "bg-pearl")}>
      <div
        className={cn(
          "flex flex-col md:min-h-[92vh] md:flex-row md:items-stretch",
          reverse && "md:flex-row-reverse",
        )}
      >
        <div className="bg-nude-soft relative aspect-[4/5] w-full md:aspect-auto md:w-[62%]">
          {videoUrl ? (
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src={videoUrl}
              autoPlay
              muted
              loop
              playsInline
              poster={image.src}
              data-cursor="PLAY"
            />
          ) : (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 768px) 62vw, 100vw"
              className="object-cover"
            />
          )}
        </div>

        <div className="relative flex w-full flex-col justify-center px-6 py-12 md:w-[38%] md:px-10 lg:px-14">
          <div
            className={cn(
              "max-w-md border p-8 sm:p-10 md:p-12",
              dark ? "bg-ink border-ink-soft" : "bg-pearl border-nude-soft",
              reverse ? "md:-mr-20 lg:-mr-28" : "md:-ml-20 lg:-ml-28",
            )}
          >
            <Reveal>
              <p
                className={cn(
                  "eyebrow-label mb-6",
                  dark ? "text-rose-light" : "text-champagne-dark",
                )}
              >
                {eyebrow}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                className={cn("text-display-3 text-balance", dark ? "text-bone" : "text-espresso")}
              >
                {title}
              </h2>
            </Reveal>
            {tagline ? (
              <Reveal delay={0.11}>
                <p
                  className={cn(
                    "mt-3 text-base italic",
                    dark ? "text-bone-dim" : "text-espresso-soft",
                  )}
                >
                  {tagline}
                </p>
              </Reveal>
            ) : null}
            {subtitle ? (
              <Reveal delay={0.12}>
                <p
                  className={cn(
                    "eyebrow-label mt-6",
                    dark ? "text-bone-dim" : "text-taupe-dark",
                  )}
                >
                  {subtitle}
                </p>
              </Reveal>
            ) : null}
            {description ? (
              <Reveal delay={0.14}>
                <p
                  className={cn(
                    "mt-6 text-sm leading-relaxed",
                    dark ? "text-bone-dim" : "text-espresso-soft/85",
                  )}
                >
                  {description}
                </p>
              </Reveal>
            ) : null}
            {meta ? (
              <Reveal delay={0.18}>
                <p
                  className={cn(
                    "mt-4 text-xs tracking-wide uppercase",
                    dark ? "text-bone-dim" : "text-taupe-dark",
                  )}
                >
                  {meta}
                </p>
              </Reveal>
            ) : null}
            <Reveal delay={0.22}>
              <ArrowLink href={href} className="mt-8" tone={dark ? "light" : "default"}>
                {ctaLabel} →
              </ArrowLink>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
