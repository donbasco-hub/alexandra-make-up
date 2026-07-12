import { icons } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  icon: icons.search,
  description:
    "Optimizări pentru motoarele de căutare. Dacă lași câmpurile goale, se folosesc valorile implicite ale site-ului.",
  fields: [
    defineField({
      name: "seoTitle",
      title: "Titlu SEO",
      type: "string",
      description: "Titlul afișat în Google și în tab-ul browserului. Ideal 50-60 caractere.",
      validation: (rule) =>
        rule.max(70).warning("Titlurile mai lungi de 70 de caractere pot fi trunchiate."),
    }),
    defineField({
      name: "metaDescription",
      title: "Descriere meta",
      type: "text",
      rows: 3,
      description: "Descrierea afișată sub titlu în rezultatele Google. Ideal 140-160 caractere.",
      validation: (rule) =>
        rule.max(180).warning("Descrierile mai lungi de 180 de caractere pot fi trunchiate."),
    }),
    defineField({
      name: "ogImage",
      title: "Imagine social media (Open Graph)",
      type: "image",
      description:
        "Imaginea afișată atunci când pagina este distribuită pe Facebook, Instagram sau WhatsApp. Recomandat 1200×630 px.",
      options: { hotspot: true },
    }),
    defineField({
      name: "noIndex",
      title: "Ascunde din motoarele de căutare",
      type: "boolean",
      description: "Activează doar dacă vrei ca această pagină să NU apară în Google.",
      initialValue: false,
    }),
  ],
});
