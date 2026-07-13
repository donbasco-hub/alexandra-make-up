"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

import { Reveal } from "@/components/motion/Reveal";
import type { HomepageView } from "@/types/content";

/**
 * Scene 5 — "Beauty Motion": a horizontal detail strip that scrubs gently with
 * scroll progress (the "Beauty Film Scrub" identity element). No scroll
 * hijacking — it's a normal-height section, only its inner strip shifts a few
 * percent as it crosses the viewport.
 */
export function BeautyMotionStrip({ homepage }: { homepage: HomepageView }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ["0%", "0%"] : ["4%", "-8%"]);

  const images = homepage.detailGallery;
  if (images.length === 0) return null;

  return (
    <section ref={sectionRef} className="bg-ink overflow-hidden py-20 md:py-28">
      <div className="container-editorial mb-10 flex items-end justify-between gap-6">
        <Reveal>
          <p className="eyebrow-label text-rose-light">Beauty Motion</p>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="text-bone-dim max-w-xs text-right text-sm leading-relaxed">
            Pensule, textură, privire — detaliile care fac diferența.
          </p>
        </Reveal>
      </div>

      <motion.div style={{ x }} className="flex gap-4 px-6 md:gap-6 md:px-[calc((100vw-1200px)/2)]">
        {images.map((image, i) => (
          <div
            key={image.src + i}
            className="relative aspect-[3/4] w-[64vw] shrink-0 overflow-hidden sm:w-[38vw] md:w-[26vw] lg:w-[22vw]"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 768px) 26vw, 64vw"
              className="object-cover"
            />
          </div>
        ))}
      </motion.div>
    </section>
  );
}
