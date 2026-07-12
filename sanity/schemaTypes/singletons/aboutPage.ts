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
      title: "Fotografie portret Alexandra",
      type: "figure",
      group: "media",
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
