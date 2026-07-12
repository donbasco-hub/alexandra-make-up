import { Fraunces, Manrope } from "next/font/google";

export const fontSerif = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-serif",
  display: "swap",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

export const fontSans = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

/**
 * Full variable-axis instance of the same family, used only for the
 * homepage's large cinematic headlines (components/homepage/*). Loaded
 * separately (and only imported from those components) so interior pages
 * don't pay for the extra axis data.
 */
export const fontDisplay = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
  weight: "variable",
  axes: ["opsz"],
  style: ["normal", "italic"],
});
