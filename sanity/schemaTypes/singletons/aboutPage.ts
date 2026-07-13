import { icons } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";

export const aboutPage = defineType({
  name: "aboutPage",
  title: "Despre Alexandra",
  type: "document",
  icon: icons.user,
  groups: [
    { name: "content", title: "Conținut", default: true },
    { name: "media", title: "Fotografii" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "pageTitle",
      title: "Titlu pagină",
      type: "string",
      group: "content",
      initialValue: "Despre Alexandra",
    }),
    defineField({
      name: "intro",
      title: "Introducere",
      type: "text",
      rows: 3,
      group: "content",
    }),
    defineField({
      name: "story",
      title: "Povestea Alexandrei",
      type: "array",
      group: "content",
      of: [defineArrayMember({ type: "block" })],
    }),
    defineField({
      name: "values",
      title: "Valori / principii de lucru",
      type: "array",
      group: "content",
      of: [
        defineArrayMember({
          type: "object",
          name: "value",
          fields: [
            defineField({
              name: "title",
              title: "Titlu",
              type: "string",
              validation: (r) => r.required(),
            }),
            defineField({ name: "description", title: "Descriere", type: "text", rows: 2 }),
          ],
          preview: { select: { title: "title", subtitle: "description" } },
        }),
      ],
    }),
    defineField({
      name: "studioDescription",
      title: "Despre studio",
      type: "array",
      group: "content",
      of: [defineArrayMember({ type: "block" })],
    }),
    defineField({
      name: "portrait",
      title: "Fotografie portret Alexandra (principală)",
      type: "figure",
      group: "media",
    }),
    defineField({
      name: "portraitSecondary",
      title: "Fotografie portret Alexandra (secundară, opțional)",
      type: "figure",
      group: "media",
      description: "Un al doilea portret, folosit ca alternativă sau lângă primul.",
    }),
    defineField({
      name: "signatureImage",
      title: "Semnătură (fotografie sau scan, opțional)",
      type: "figure",
      group: "media",
      description: "O fotografie a semnăturii Alexandrei, dacă există una scanată.",
    }),
    defineField({
      name: "behindTheScenesVideo",
      title: "Video „behind the scenes” (opțional, MP4)",
      type: "file",
      group: "media",
      options: { accept: "video/mp4" },
    }),
    defineField({
      name: "studioGallery",
      title: "Galerie foto studio",
      type: "array",
      group: "media",
      of: [defineArrayMember({ type: "figure" })],
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
      group: "seo",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Despre Alexandra" };
    },
  },
});
