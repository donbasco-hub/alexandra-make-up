import { icons } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const seoDefaults = defineType({
  name: "seoDefaults",
  title: "SEO — setări implicite",
  type: "document",
  icon: icons.search,
  fields: [
    defineField({
      name: "titleTemplate",
      title: "Șablon titlu",
      type: "string",
      description: "Folosește %s pentru titlul paginii. Ex: „%s | Alexandra Make Up”.",
      initialValue: "%s | Alexandra Make Up",
    }),
    defineField({
      name: "defaultTitle",
      title: "Titlu implicit",
      type: "string",
      initialValue:
        "Alexandra Make Up — Machiaj profesional și cursuri de make-up în Râmnicu Vâlcea",
    }),
    defineField({
      name: "defaultDescription",
      title: "Descriere implicită",
      type: "text",
      rows: 3,
      initialValue:
        "Studio de machiaj profesional și cursuri de make-up în Râmnicu Vâlcea. Machiaj de ocazie, machiaj de mireasă și cursuri de automachiaj și perfecționare.",
    }),
    defineField({
      name: "keywords",
      title: "Cuvinte cheie orientative",
      type: "array",
      of: [{ type: "string" }],
      initialValue: [
        "make-up artist Râmnicu Vâlcea",
        "machiaj profesional Râmnicu Vâlcea",
        "machiaj mireasă Vâlcea",
        "curs automachiaj Râmnicu Vâlcea",
        "curs make-up Vâlcea",
        "curs perfecționare make-up",
      ],
    }),
    defineField({
      name: "twitterHandle",
      title: "Cont X / Twitter (opțional)",
      type: "string",
    }),
    defineField({
      name: "googleSiteVerification",
      title: "Cod verificare Google Search Console",
      type: "string",
      description:
        "Se completează după ce administratorul verifică proprietatea în Google Search Console. Lasă gol până atunci.",
    }),
  ],
  preview: {
    prepare() {
      return { title: "SEO — setări implicite" };
    },
  },
});
