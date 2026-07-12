import { icons } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Setări generale",
  type: "document",
  icon: icons.cog,
  groups: [
    { name: "general", title: "General", default: true },
    { name: "features", title: "Funcționalități" },
  ],
  fields: [
    defineField({
      name: "wordmark",
      title: "Wordmark (nume brand afișat)",
      type: "string",
      group: "general",
      description: "Textul afișat cât timp nu există un logo grafic final.",
      initialValue: "Alexandra Make Up",
    }),
    defineField({
      name: "tagline",
      title: "Slogan scurt",
      type: "string",
      group: "general",
      initialValue: "Studio de machiaj & cursuri, Râmnicu Vâlcea",
    }),
    defineField({
      name: "logo",
      title: "Logo (opțional)",
      type: "image",
      group: "general",
      description: "Dacă este încărcat, înlocuiește wordmark-ul text în header.",
    }),
    defineField({
      name: "defaultOgImage",
      title: "Imagine social media implicită",
      type: "image",
      group: "general",
      options: { hotspot: true },
      description: "Folosită pentru paginile care nu au propria imagine de Open Graph.",
    }),
    defineField({
      name: "showWhatsappButton",
      title: "Afișează butonul WhatsApp plutitor",
      type: "boolean",
      group: "features",
      initialValue: true,
    }),
    defineField({
      name: "showCookieBanner",
      title: "Afișează bannerul de cookie-uri",
      type: "boolean",
      group: "features",
      description: "Activează doar dacă site-ul folosește cookie-uri neesențiale (ex: Analytics).",
      initialValue: true,
    }),
    defineField({
      name: "analyticsEnabled",
      title: "Activează Vercel Analytics & Speed Insights",
      type: "boolean",
      group: "features",
      initialValue: true,
    }),
  ],
  preview: {
    prepare() {
      return { title: "Setări generale" };
    },
  },
});
