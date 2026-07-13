#!/usr/bin/env node
/**
 * Generates original, license-free vector artwork used as demonstrative
 * media across the site (public/placeholders/*.svg). These are NOT stock
 * photography — they are bold abstract editorial compositions (color-blocked
 * duotone grounds, a large single-line fashion-croquis silhouette, brush and
 * botanical motifs) built to read as confident art direction rather than
 * "missing image" boxes, while the outbound network policy for this session
 * blocks every stock-photo/video host (Pexels, Unsplash, etc). See
 * DEMO-MEDIA-SOURCES.md for the full explanation and replacement instructions.
 *
 * Every motif is drawn inside its own nested <svg viewBox="0 0 100 100">
 * viewport positioned with plain x/y/width/height fractions of the canvas —
 * deliberately avoiding transform/scale matrix math, which is error-prone
 * and silently pushes shapes off-canvas at odd aspect ratios.
 *
 * Regenerate with: node scripts/generate-placeholders.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, "..", "public", "placeholders");

const PALETTES = {
  darkRose: { bg: "#1f160f", block: "#4a2c1f", silhouette: "#e8c9b3", accent: "#cf8266", line: "#e8c9b3" },
  darkEspresso: { bg: "#231a15", block: "#382a1f", silhouette: "#d8c4bd", accent: "#c6ad8f", line: "#d8c4bd" },
  ivoryChampagne: { bg: "#efe4d9", block: "#c6ad8f", silhouette: "#211c19", accent: "#8f6a4d", line: "#5c4632" },
  pearlNude: { bg: "#e9dbd0", block: "#b7a89a", silhouette: "#2b2119", accent: "#84695a", line: "#4a3b31" },
  bridal: { bg: "#f0e2da", block: "#cfa896", silhouette: "#4a3730", accent: "#a9836f", line: "#5c4636" },
  glam: { bg: "#291b15", block: "#8a4128", silhouette: "#f3ddca", accent: "#e8a37c", line: "#f3ddca" },
};

/** One continuous line suggesting a fashion-croquis profile in a 0..100 box — abstract, not a real person. */
const PROFILE_PATH =
  "M35 20 C48 15 65 17 73 29 C79 37 76 44 82 48 C86 51 86 55 80 57 C76 59 74 62 76 66 C77 69 74 72 68 73 C63 74 60 77 61 81 C62 85 58 89 52 90 C44 91 27 89 20 78 C13 67 15 51 20 41 C22 35 20 26 35 20 Z";

function seededRand(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function grain(seed, color, w, h) {
  const rand = seededRand(seed);
  const dots = [];
  for (let i = 0; i < 46; i++) {
    const x = Math.round(rand() * w);
    const y = Math.round(rand() * h);
    const r = 0.9 + rand() * 1.8;
    dots.push(`<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" />`);
  }
  return `<g fill="${color}" opacity="0.4">${dots.join("")}</g>`;
}

function colorBlockGround(w, h, p, seed) {
  const rand = seededRand(seed);
  const diagonal = rand() > 0.5;
  const blockPath = diagonal
    ? `M0,0 L${w},0 L${w},${(h * 0.4).toFixed(0)} L0,${(h * 0.74).toFixed(0)} Z`
    : `M${w},0 L${w},${h} L${(w * 0.4).toFixed(0)},${h} L${(w * 0.66).toFixed(0)},0 Z`;
  const circleCx = diagonal ? w * 0.18 : w * 0.84;
  const circleCy = diagonal ? h * 0.86 : h * 0.16;
  return `
    <rect width="${w}" height="${h}" fill="${p.bg}"/>
    <path d="${blockPath}" fill="${p.block}" opacity="0.92"/>
    <circle cx="${circleCx.toFixed(0)}" cy="${circleCy.toFixed(0)}" r="${(Math.min(w, h) * 0.24).toFixed(0)}" fill="${p.accent}" opacity="0.4"/>
  `;
}

/** Nested-viewport helper: draws `inner` (authored in its own local box) scaled/positioned via plain fractions, no transform math. */
function viewport({ xFrac, yFrac, wFrac, hFrac, viewBox, inner }, w, h) {
  const x = (w * xFrac).toFixed(1);
  const y = (h * yFrac).toFixed(1);
  const vw = (w * wFrac).toFixed(1);
  const vh = (h * hFrac).toFixed(1);
  return `<svg x="${x}" y="${y}" width="${vw}" height="${vh}" viewBox="${viewBox}" preserveAspectRatio="xMidYMid meet">${inner}</svg>`;
}

function silhouetteMotif(w, h, p, variant) {
  const fillOpacity = variant === "vivid" ? 0.88 : variant === "muted" ? 0.3 : 0.6;
  return viewport(
    {
      xFrac: 0.24,
      yFrac: 0.16,
      wFrac: 0.56,
      hFrac: 0.56,
      viewBox: "0 0 100 100",
      inner: `<path d="${PROFILE_PATH}" fill="${p.silhouette}" fill-opacity="${fillOpacity}" />`,
    },
    w,
    h,
  );
}

function brushMotif(w, h, p) {
  const inner = `
    <path d="M-10 32 C25 8 55 52 110 28" stroke="${p.accent}" stroke-width="11" fill="none" stroke-linecap="round" opacity="0.85" />
    <path d="M-10 64 C30 82 60 40 110 70" stroke="${p.silhouette}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.5" />
    <circle cx="80" cy="14" r="6" fill="${p.silhouette}" opacity="0.65" />
  `;
  return viewport({ xFrac: 0, yFrac: 0.18, wFrac: 1, hFrac: 0.55, viewBox: "0 0 100 100", inner }, w, h);
}

function botanicalMotif(w, h, p) {
  const leafRows = [16, 30, 44, 58, 72, 86];
  const leaves = leafRows
    .map((y, i) => {
      const dir = i % 2 === 0 ? 1 : -1;
      return `<path d="M50 ${y} C${50 + dir * 8} ${y - 6} ${50 + dir * 16} ${y + 2} ${50 + dir * 20} ${y - 4}" stroke="${p.line}" stroke-width="1.6" fill="none" opacity="0.8" />`;
    })
    .join("");
  const inner = `
    <path d="M50 4 C58 24 44 46 52 68 C58 86 46 96 50 108" stroke="${p.silhouette}" stroke-width="1.8" fill="none" opacity="0.85" />
    ${leaves}
  `;
  return viewport({ xFrac: 0.58, yFrac: 0.04, wFrac: 0.36, hFrac: 0.92, viewBox: "0 0 100 110", inner }, w, h);
}

function architecturalMotif(w, h, p) {
  const bulbs = [14, 30, 46, 62, 78, 94]
    .map((x) => `<circle cx="${x}" cy="52" r="2.4" fill="${p.accent}" opacity="0.9" />`)
    .join("");
  const inner = `
    <ellipse cx="50" cy="30" rx="34" ry="26" fill="none" stroke="${p.silhouette}" stroke-width="1.4" opacity="0.7" />
    <rect x="8" y="50" width="92" height="2.4" fill="${p.silhouette}" opacity="0.6" />
    ${bulbs}
  `;
  return viewport({ xFrac: 0.08, yFrac: 0.22, wFrac: 0.84, hFrac: 0.5, viewBox: "0 0 100 60", inner }, w, h);
}

function eyeMotif(w, h, p) {
  const inner = `
    <path d="M4 32 C24 6 76 6 96 32 C76 52 24 52 4 32 Z" fill="${p.silhouette}" fill-opacity="0.16" stroke="${p.line}" stroke-width="1.6" />
    <circle cx="50" cy="32" r="13" fill="${p.accent}" opacity="0.8" />
    <circle cx="50" cy="32" r="5" fill="${p.bg}" opacity="0.9" />
    ${[0, 1, 2, 3, 4]
      .map((i) => {
        const x = 18 + i * 16;
        return `<path d="M${x} 8 C${x - 2} 0 ${x + 6} -2 ${x + 8} 4" stroke="${p.line}" stroke-width="1.6" fill="none" opacity="0.75" />`;
      })
      .join("")}
  `;
  return viewport({ xFrac: 0.14, yFrac: 0.32, wFrac: 0.72, hFrac: 0.36, viewBox: "0 0 100 55", inner }, w, h);
}

function lipsMotif(w, h, p) {
  const inner = `
    <path d="M6 26 C22 8 40 6 50 14 C60 6 78 8 94 26 C78 22 62 34 50 34 C38 34 22 22 6 26 Z" fill="${p.silhouette}" fill-opacity="0.85" />
    <path d="M6 26 C24 40 40 46 50 46 C60 46 76 40 94 26 C80 46 64 56 50 56 C36 56 20 46 6 26 Z" fill="${p.accent}" fill-opacity="0.9" />
    <path d="M50 14 C50 20 50 28 50 34" stroke="${p.bg}" stroke-width="1.2" opacity="0.5" />
  `;
  return viewport({ xFrac: 0.16, yFrac: 0.34, wFrac: 0.68, hFrac: 0.36, viewBox: "0 0 100 60", inner }, w, h);
}

function brushesMotif(w, h, p) {
  const brushes = [0, 1, 2, 3, 4].map((i) => {
    const x = 10 + i * 18;
    const tilt = (i - 2) * 4;
    const bristleColor = i % 2 === 0 ? p.accent : p.silhouette;
    return `
      <g transform="rotate(${tilt} ${x} 50)">
        <rect x="${x - 3}" y="40" width="6" height="55" rx="3" fill="${p.line}" opacity="0.55" />
        <path d="M${x - 5} 40 C${x - 6} 22 ${x + 6} 22 ${x + 5} 40 Z" fill="${bristleColor}" opacity="0.85" />
      </g>
    `;
  });
  return viewport({ xFrac: 0.18, yFrac: 0.08, wFrac: 0.64, hFrac: 0.84, viewBox: "0 0 100 100", inner: brushes.join("") }, w, h);
}

function baseSvg({ w = 1000, h = 1250, palette, seed = 1, motif = "profile", label }) {
  const p = PALETTES[palette];
  let motifMarkup = "";

  if (motif === "profile") motifMarkup = silhouetteMotif(w, h, p, "default");
  else if (motif === "profileVivid") motifMarkup = silhouetteMotif(w, h, p, "vivid");
  else if (motif === "profileMuted") motifMarkup = silhouetteMotif(w, h, p, "muted");
  else if (motif === "brush") motifMarkup = brushMotif(w, h, p);
  else if (motif === "botanical") motifMarkup = botanicalMotif(w, h, p);
  else if (motif === "architectural") motifMarkup = architecturalMotif(w, h, p);
  else if (motif === "eye") motifMarkup = eyeMotif(w, h, p);
  else if (motif === "lips") motifMarkup = lipsMotif(w, h, p);
  else if (motif === "brushes") motifMarkup = brushesMotif(w, h, p);

  const labelMarkup = label
    ? `<text x="32" y="${h - 30}" font-family="ui-sans-serif, system-ui" font-size="${Math.max(13, w * 0.014).toFixed(0)}" letter-spacing="3" fill="${p.line}" opacity="0.85">${label}</text>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  ${colorBlockGround(w, h, p, seed)}
  ${grain(seed, p.line, w, h)}
  ${motifMarkup}
  <rect x="14" y="14" width="${w - 28}" height="${h - 28}" fill="none" stroke="${p.line}" stroke-opacity="0.3" stroke-width="1.5"/>
  ${labelMarkup}
</svg>`;
}

const IMAGES = [
  { file: "hero-portrait.svg", palette: "darkRose", motif: "profileVivid", seed: 11, label: "ALEXANDRA MAKE UP", w: 1600, h: 2000 },
  { file: "service-bridal.svg", palette: "bridal", motif: "botanical", seed: 21 },
  { file: "service-occasion.svg", palette: "glam", motif: "brush", seed: 22 },
  { file: "course-selfmakeup.svg", palette: "darkEspresso", motif: "profile", seed: 31 },
  { file: "course-refinement.svg", palette: "darkEspresso", motif: "brush", seed: 32 },
  { file: "course-professional.svg", palette: "darkRose", motif: "architectural", seed: 33 },
  { file: "portfolio-bride-1.svg", palette: "bridal", motif: "profileVivid", seed: 41 },
  { file: "portfolio-bride-2.svg", palette: "bridal", motif: "botanical", seed: 42 },
  { file: "portfolio-softglam-1.svg", palette: "ivoryChampagne", motif: "brush", seed: 43 },
  { file: "portfolio-softglam-2.svg", palette: "pearlNude", motif: "profile", seed: 44 },
  { file: "portfolio-glam-1.svg", palette: "glam", motif: "profileVivid", seed: 45 },
  { file: "portfolio-glam-2.svg", palette: "glam", motif: "brush", seed: 46 },
  { file: "portfolio-editorial-1.svg", palette: "darkRose", motif: "brush", seed: 47 },
  { file: "portfolio-editorial-2.svg", palette: "darkEspresso", motif: "profileVivid", seed: 48 },
  { file: "about-portrait.svg", palette: "ivoryChampagne", motif: "profile", seed: 51, w: 1200, h: 1500 },
  { file: "studio-1.svg", palette: "pearlNude", motif: "architectural", seed: 61 },
  { file: "studio-2.svg", palette: "ivoryChampagne", motif: "architectural", seed: 62 },
  { file: "editorial-story.svg", palette: "darkEspresso", motif: "profileVivid", seed: 71, w: 1600, h: 1000 },
  { file: "before-1.svg", palette: "pearlNude", motif: "profileMuted", seed: 81 },
  { file: "after-1.svg", palette: "glam", motif: "profileVivid", seed: 82 },
  { file: "generic-editorial.svg", palette: "ivoryChampagne", motif: "brush", seed: 91 },
  { file: "og-default.svg", palette: "darkRose", motif: "profileVivid", seed: 101, w: 1200, h: 630 },
  { file: "detail-eyes.svg", palette: "glam", motif: "eye", seed: 111, w: 900, h: 1200 },
  { file: "detail-lips.svg", palette: "darkRose", motif: "lips", seed: 112, w: 900, h: 1200 },
  { file: "detail-brushes.svg", palette: "darkEspresso", motif: "brushes", seed: 113, w: 900, h: 1200 },
];

fs.mkdirSync(OUT_DIR, { recursive: true });
for (const img of IMAGES) {
  const svg = baseSvg(img);
  fs.writeFileSync(path.join(OUT_DIR, img.file), svg, "utf8");
  console.log(`wrote ${img.file}`);
}
