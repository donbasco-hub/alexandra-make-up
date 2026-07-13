import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import type { HomepageView } from "@/types/content";

const GRAIN_BG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const OVERLAY_GRADIENTS: Record<"light" | "medium" | "dark", string> = {
  light:
    "linear-gradient(180deg, rgba(23,17,13,0.22) 0%, rgba(23,17,13,0.02) 30%, rgba(23,17,13,0.1) 55%, rgba(23,17,13,0.85) 100%)",
  medium:
    "linear-gradient(180deg, rgba(23,17,13,0.4) 0%, rgba(23,17,13,0.08) 30%, rgba(23,17,13,0.18) 55%, rgba(23,17,13,0.94) 100%)",
  dark: "linear-gradient(180deg, rgba(23,17,13,0.6) 0%, rgba(23,17,13,0.2) 30%, rgba(23,17,13,0.3) 55%, rgba(23,17,13,0.97) 100%)",
};

export function HeroCinematic({ homepage }: { homepage: HomepageView }) {
  const showVideo = homepage.heroVideoEnabled && Boolean(homepage.heroVideoUrl);
  const desktopImage = homepage.heroImage;
  const mobileImage = homepage.heroImageMobile ?? homepage.heroImage;
  const centered = homepage.heroTextPosition === "center";

  return (
    <section className="bg-ink relative -mt-20 h-[100svh] min-h-[600px] w-full overflow-hidden">
      {showVideo ? (
        <video
          className="animate-reveal-scale absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={desktopImage?.src}
          data-cursor="PLAY"
        >
          {homepage.heroVideoMobileUrl ? (
            <source media="(max-width: 767px)" src={homepage.heroVideoMobileUrl} />
          ) : null}
          <source src={homepage.heroVideoUrl} />
        </video>
      ) : (
        <>
          {mobileImage ? (
            <Image
              src={mobileImage.src}
              alt={mobileImage.alt}
              fill
              priority
              sizes="100vw"
              className="animate-reveal-scale object-cover sm:hidden"
            />
          ) : null}
          {desktopImage ? (
            <Image
              src={desktopImage.src}
              alt={desktopImage.alt}
              fill
              priority
              sizes="100vw"
              className="animate-reveal-scale hidden object-cover sm:block"
            />
          ) : null}
        </>
      )}

      {/* Discreet cinematic grain — static, so it costs nothing at runtime. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.06] mix-blend-overlay"
        style={{ backgroundImage: GRAIN_BG }}
      />

      {/* Scrim: concentrated low, so the image itself stays vivid up top */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: OVERLAY_GRADIENTS[homepage.heroOverlay] }}
      />

      <div className="container-editorial relative flex h-full flex-col pt-28 sm:pt-32">
        <p className="eyebrow-label text-bone-dim">{homepage.heroEditionCode ?? "AM / 01"}</p>
      </div>

      <div
        className={cn(
          "container-editorial absolute inset-x-0 flex flex-col",
          centered
            ? "top-1/2 -translate-y-1/2 items-center text-center"
            : "bottom-0 pb-16 sm:pb-20 md:pb-24",
        )}
      >
        {homepage.heroSubtitle ? (
          <p className="eyebrow-label text-bone-dim mb-5 max-w-sm sm:mb-6">
            {homepage.heroSubtitle}
          </p>
        ) : null}
        <h1 className="text-display-1 text-bone max-w-4xl text-balance whitespace-pre-line break-words">
          {homepage.heroTitle}
        </h1>

        <div className="mt-9 flex flex-wrap items-center gap-x-10 gap-y-4">
          <Link
            href={homepage.heroPrimaryCta.href}
            className="border-bone text-bone hover:bg-bone hover:text-ink inline-flex items-center gap-3 border px-7 py-3.5 text-sm tracking-wide transition-colors"
          >
            {homepage.heroPrimaryCta.label}
          </Link>
          <Link
            href={homepage.heroSecondaryCta.href}
            className="text-bone-dim hover:text-bone text-sm tracking-wide underline underline-offset-4 transition-colors"
          >
            {homepage.heroSecondaryCta.label}
          </Link>
        </div>

        {!centered ? (
          <div className="mt-8 flex items-center justify-between gap-6">
            {homepage.heroMicrotext ? (
              <p className="text-bone-dim/80 text-xs tracking-[0.15em] uppercase">
                {homepage.heroMicrotext}
              </p>
            ) : (
              <span aria-hidden="true" />
            )}
            <a
              href="#manifest"
              className="text-bone-dim hover:text-bone hidden items-center gap-2 text-xs tracking-[0.2em] uppercase transition-colors sm:inline-flex"
            >
              <span className="bg-bone-dim h-px w-8" aria-hidden="true" />
              Derulează
            </a>
          </div>
        ) : homepage.heroMicrotext ? (
          <p className="text-bone-dim/80 mt-8 text-xs tracking-[0.15em] uppercase">
            {homepage.heroMicrotext}
          </p>
        ) : null}
      </div>
    </section>
  );
}
